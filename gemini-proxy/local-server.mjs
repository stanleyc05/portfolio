/**
 * Zero-dependency local Node 20 runner for gemini-proxy/worker.mjs.
 * Reads server-side secrets from gemini-proxy/.dev.vars (never logged).
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import worker from "./worker.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEV_VARS_PATH = path.join(__dirname, ".dev.vars");
const MAX_REQUEST_BYTES = 6 * 1024 * 1024; // 6 MB cap above worker's 5 MB audio limit

function loadDevVars(filePath) {
  const vars = {};
  if (!fs.existsSync(filePath)) return vars;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) vars[key] = value;
  }
  return vars;
}

const fileVars = loadDevVars(DEV_VARS_PATH);
const env = {
  ...fileVars,
  ...process.env,
};

const HOST = env.PROXY_HOST || "127.0.0.1";
const PORT = Number(env.PROXY_PORT || 8787);

function buildWebHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(nodeHeaders)) {
    const lower = key.toLowerCase();
    if (lower === "host" || lower === "content-length" || lower === "connection") {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else if (typeof value === "string") {
      headers.set(key, value);
    }
  }
  return headers;
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let aborted = false;

    req.on("data", (chunk) => {
      if (aborted) return;
      total += chunk.length;
      if (total > MAX_REQUEST_BYTES) {
        aborted = true;
        reject(Object.assign(new Error("Payload too large"), { code: "TOO_LARGE" }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      if (!aborted) resolve(Buffer.concat(chunks));
    });

    req.on("error", (err) => {
      if (!aborted) reject(err);
    });
  });
}

const server = http.createServer(async (req, res) => {
  const method = (req.method || "GET").toUpperCase();
  const originHost = req.headers.host || `${HOST}:${PORT}`;
  const url = `http://${originHost}${req.url || "/"}`;

  let body;
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    try {
      body = await readRequestBody(req);
    } catch (err) {
      if (err && typeof err === "object" && "code" in err && err.code === "TOO_LARGE") {
        res.writeHead(413, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "Request body exceeds the 6 MB limit." }));
        return;
      }
      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Failed to read request body." }));
      return;
    }
  }

  try {
    const webRequest = new Request(url, {
      method,
      headers: buildWebHeaders(req.headers),
      body,
    });

    const webResponse = await worker.fetch(webRequest, env);
    const responseHeaders = {};
    webResponse.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    const responseBuffer = Buffer.from(await webResponse.arrayBuffer());
    res.writeHead(webResponse.status, responseHeaders);
    res.end(responseBuffer);
  } catch (err) {
    console.error("Local proxy error:", err instanceof Error ? err.message : "Unknown error");
    res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Internal proxy error." }));
  }
});

server.listen(PORT, HOST, () => {
  const hasKey = Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 0);
  console.log(
    `Speaking eval local proxy listening on http://${HOST}:${PORT} (GEMINI_API_KEY configured: ${hasKey ? "yes" : "no"})`
  );
});
