/**
 * Cloudflare Worker proxy for the 1-minute AI Speaking Evaluation Test.
 * Calls the Gemini Interactions REST API using your server-side GEMINI_API_KEY
 * so API keys are never exposed in the static GitHub Pages bundle.
 */

const MAX_AUDIO_BYTES = 5 * 1024 * 1024; // 5 MB max for ~60s compressed speech
const MAX_DURATION_SECONDS = 65;
const DEFAULT_RATE_LIMIT_MAX = 6;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_RATE_LIMIT_ENTRIES = 1000;

// Best-effort per-isolate rate limiter (zero extra bindings required).
const rateLimitBuckets = new Map();

function checkRateLimit(request, env) {
  const maxRequests = Math.max(1, Number(env.RATE_LIMIT_MAX) || DEFAULT_RATE_LIMIT_MAX);
  const windowMs = Math.max(
    1000,
    Number(env.RATE_LIMIT_WINDOW_MS) || DEFAULT_RATE_LIMIT_WINDOW_MS
  );
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown";

  const now = Date.now();
  const cutoff = now - windowMs;

  if (rateLimitBuckets.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [key, timestamps] of rateLimitBuckets) {
      const recent = timestamps.filter((ts) => ts > cutoff);
      if (recent.length === 0) rateLimitBuckets.delete(key);
      else rateLimitBuckets.set(key, recent);
    }
  }

  const recent = (rateLimitBuckets.get(ip) || []).filter((ts) => ts > cutoff);
  if (recent.length >= maxRequests) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((recent[0] + windowMs - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  rateLimitBuckets.set(ip, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

const SUPPORTED_AUDIO_MIMES = new Set([
  "audio/wav",
  "audio/mp3",
  "audio/aiff",
  "audio/aac",
  "audio/ogg",
  "audio/flac",
  "audio/mpeg",
  "audio/m4a",
  "audio/l16",
  "audio/opus",
  "audio/alaw",
  "audio/mulaw",
  "audio/webm",
]);

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    cefrLevel: {
      type: "string",
      description: "Estimated CEFR speaking level such as A2, B1, B1+, B2, C1.",
    },
    summary: {
      type: "string",
      description: "2-3 sentence constructive overall evaluation.",
    },
    strengths: {
      type: "array",
      items: { type: "string" },
      minItems: 2,
      maxItems: 4,
      description: "Specific strengths observed in the speaker's recording.",
    },
    focusAreas: {
      type: "array",
      items: { type: "string" },
      minItems: 2,
      maxItems: 4,
      description: "Concrete, actionable areas to improve next.",
    },
    scores: {
      type: "object",
      properties: {
        fluency: { type: "integer", description: "0 to 100 score for fluency and pacing." },
        vocabulary: { type: "integer", description: "0 to 100 score for lexical range." },
        grammar: { type: "integer", description: "0 to 100 score for grammatical accuracy." },
        pronunciation: { type: "integer", description: "0 to 100 score for clarity and pronunciation." },
      },
      required: ["fluency", "vocabulary", "grammar", "pronunciation"],
    },
    transcript: {
      type: "string",
      description: "Clean verbatim English transcript of what the learner said.",
    },
  },
  required: ["cefrLevel", "summary", "strengths", "focusAreas", "scores", "transcript"],
};

function getAllowedOrigins(env) {
  const raw =
    env.ALLOWED_ORIGINS ||
    "http://localhost:3000,http://localhost:3001,https://stanleyc05.github.io";
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildCorsHeaders(requestOrigin, allowedOrigins) {
  const originAllowed =
    requestOrigin && allowedOrigins.includes(requestOrigin) ? requestOrigin : "";
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (originAllowed) {
    headers["Access-Control-Allow-Origin"] = originAllowed;
  }
  return { headers, originAllowed: Boolean(originAllowed) };
}

function jsonResponse(payload, status, corsHeaders) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders,
    },
  });
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 8192;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, chunk);
  }
  return btoa(binary);
}

function normalizeAudioMimeType(rawMime) {
  const base = String(rawMime || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (base === "audio/mp4" || base === "audio/x-m4a") {
    return "audio/m4a";
  }
  if (SUPPORTED_AUDIO_MIMES.has(base)) {
    return base;
  }
  return "audio/webm";
}

function extractModelText(data) {
  if (Array.isArray(data?.steps)) {
    for (let i = data.steps.length - 1; i >= 0; i -= 1) {
      const step = data.steps[i];
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        const text = step.content
          .filter((block) => block?.type === "text" && typeof block.text === "string")
          .map((block) => block.text)
          .join("\n")
          .trim();
        if (text) return text;
      }
    }
  }
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  return "";
}

const worker = {
  async fetch(request, env) {
    const requestOrigin = request.headers.get("Origin") || "";
    const allowedOrigins = getAllowedOrigins(env);
    const { headers: corsHeaders, originAllowed } = buildCorsHeaders(
      requestOrigin,
      allowedOrigins
    );

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: requestOrigin && !originAllowed ? 403 : 204,
        headers: corsHeaders,
      });
    }

    if (requestOrigin && !originAllowed) {
      return jsonResponse({ error: "Origin not allowed." }, 403, corsHeaders);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed. Use POST." }, 405, corsHeaders);
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse(
        { error: "Server missing GEMINI_API_KEY secret." },
        500,
        corsHeaders
      );
    }

    const rateLimit = checkRateLimit(request, env);
    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          error: `Too many requests. Please wait ${rateLimit.retryAfterSeconds} seconds and try again.`,
        },
        429,
        {
          ...corsHeaders,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        }
      );
    }

    let formData;
    try {
      formData = await request.formData();
    } catch {
      return jsonResponse(
        { error: "Invalid multipart/form-data payload." },
        400,
        corsHeaders
      );
    }

    const audio = formData.get("audio");
    if (!audio || typeof audio === "string" || typeof audio.arrayBuffer !== "function") {
      return jsonResponse({ error: "Missing audio file field." }, 400, corsHeaders);
    }

    if (audio.size === 0) {
      return jsonResponse({ error: "Audio file is empty." }, 400, corsHeaders);
    }

    if (audio.size > MAX_AUDIO_BYTES) {
      return jsonResponse(
        { error: "Audio file exceeds the 5 MB limit." },
        413,
        corsHeaders
      );
    }

    const durationSeconds = Number(formData.get("durationSeconds") || 0);
    if (Number.isFinite(durationSeconds) && durationSeconds > MAX_DURATION_SECONDS) {
      return jsonResponse(
        { error: "Recording exceeds the 60-second speaking limit." },
        400,
        corsHeaders
      );
    }

    const promptText = String(formData.get("promptText") || "").slice(0, 500);
    const track = String(formData.get("track") || "conversation").slice(0, 40);
    const locale = formData.get("locale") === "zh-TW" ? "zh-TW" : "en";
    const feedbackLanguage =
      locale === "zh-TW" ? "Traditional Chinese (繁體中文)" : "English";

    const buffer = await audio.arrayBuffer();
    const base64Audio = arrayBufferToBase64(buffer);
    const mimeType = normalizeAudioMimeType(audio.type);
    const primaryModel = env.GEMINI_MODEL || "gemini-4-hydrogen";
    const fallbackModels = (
      env.GEMINI_FALLBACK_MODELS || "gemini-4-hydrogen,gemini-3.5-flash-lite,gemini-3.6-flash"
    )
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const modelCandidates = [
      primaryModel,
      ...fallbackModels.filter((candidate) => candidate !== primaryModel),
    ];

    const systemInstruction = [
      "You are an encouraging, experienced EFL speaking examiner evaluating a short 1-minute English placement sample for a 1-on-1 online English tutor.",
      `Write summary, strengths, and focusAreas in ${feedbackLanguage}. Keep the transcript in English verbatim.`,
      "Assess honestly across fluency, vocabulary, grammar, and pronunciation (0-100 integers) and estimate a realistic CEFR level (A1, A2, B1, B1+, B2, B2+, C1).",
      "If the audio contains silence or unintelligible speech, reflect that kindly in summary and suggest re-recording.",
    ].join(" ");

    const userPrompt = [
      `Course track: ${track}`,
      `Prompt given to learner: ${promptText || "(General English introduction)"}`,
      `Reported duration: ${Number.isFinite(durationSeconds) ? Math.round(durationSeconds) : 0} seconds`,
      "Listen to the audio recording and return the structured JSON evaluation.",
    ].join("\n");

    const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);
    let geminiRes = null;
    let lastStatus = 0;

    for (let i = 0; i < modelCandidates.length; i += 1) {
      const model = modelCandidates[i];
      try {
        geminiRes = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/interactions",
          {
            method: "POST",
            headers: {
              "x-goog-api-key": env.GEMINI_API_KEY,
              "Content-Type": "application/json",
              "Api-Revision": "2026-05-20",
            },
            body: JSON.stringify({
              model,
              store: false,
              system_instruction: systemInstruction,
              input: [
                { type: "text", text: userPrompt },
                {
                  type: "audio",
                  data: base64Audio,
                  mime_type: mimeType,
                },
              ],
              response_format: {
                type: "text",
                mime_type: "application/json",
                schema: RESPONSE_SCHEMA,
              },
            }),
          }
        );
      } catch {
        geminiRes = null;
        lastStatus = 0;
        if (i < modelCandidates.length - 1) continue;
        return jsonResponse(
          { error: "Unable to reach Gemini API." },
          502,
          corsHeaders
        );
      }

      if (geminiRes.ok) {
        break;
      }

      lastStatus = geminiRes.status;
      const errorText = await geminiRes.text().catch(() => "");
      console.error(
        `Gemini API error (${model}):`,
        geminiRes.status,
        errorText.slice(0, 500)
      );

      if (!RETRYABLE_STATUSES.has(geminiRes.status) || i === modelCandidates.length - 1) {
        return jsonResponse(
          { error: `AI evaluation service returned ${geminiRes.status}.` },
          502,
          corsHeaders
        );
      }
    }

    if (!geminiRes || !geminiRes.ok) {
      return jsonResponse(
        { error: `AI evaluation service returned ${lastStatus || 502}.` },
        502,
        corsHeaders
      );
    }

    const data = await geminiRes.json();
    const text = extractModelText(data);
    if (!text) {
      return jsonResponse(
        { error: "AI returned an empty evaluation response." },
        502,
        corsHeaders
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return jsonResponse(
        { error: "AI response was not valid JSON." },
        502,
        corsHeaders
      );
    }

    return jsonResponse(parsed, 200, corsHeaders);
  },
};

export default worker;
