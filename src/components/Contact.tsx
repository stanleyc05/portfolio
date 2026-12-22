"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Mic, X } from "lucide-react";
import { SITE_CONFIG, type CourseTrack, type CourseTrackId, type SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { formatClock, type SpeakingEvaluationResult } from "@/lib/speakingEval";
import { PillButton } from "./PillButton";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface ContactProps {
  content: SiteContent["contact"];
  tracks: CourseTrack[];
  selectedTrack: CourseTrackId;
  onChangeTrack: (trackId: CourseTrackId) => void;
  speakingEvaluation?: SpeakingEvaluationResult | null;
  onClearSpeakingEvaluation?: () => void;
}

type SubmitState = "idle" | "submitting" | "success" | "demo-success" | "error";

export function Contact({
  content,
  tracks,
  selectedTrack,
  onChangeTrack,
  speakingEvaluation = null,
  onClearSpeakingEvaluation,
}: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [timeSlot, setTimeSlot] = useState(content.form.timeSlots[0]?.value ?? "weekday-evening");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyLineId = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.lineId);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) {
      setSubmitState("success");
      return;
    }

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitState("submitting");

    const payload: Record<string, unknown> = {
      _subject: `New Trial Inquiry: ${name} (${selectedTrack})`,
      name,
      contact: contactInfo,
      track: selectedTrack,
      timeSlot,
      message,
    };

    if (speakingEvaluation) {
      payload.speakingCheckLevel = speakingEvaluation.cefrLevel;
      payload.speakingCheckDurationSec = speakingEvaluation.durationSeconds;
      payload.speakingCheckPrompt = speakingEvaluation.promptText;
      payload.speakingCheckSummary = speakingEvaluation.summary;
      payload.speakingCheckStrengths = speakingEvaluation.strengths.join("; ");
      payload.speakingCheckFocusAreas = speakingEvaluation.focusAreas.join("; ");
      payload.speakingCheckIsDemo = Boolean(speakingEvaluation.isDemo);
      if (speakingEvaluation.transcript) {
        payload.speakingCheckTranscript = speakingEvaluation.transcript;
      }
    }

    if (!SITE_CONFIG.formEndpoint) {
      window.setTimeout(() => {
        setSubmitState("demo-success");
      }, 450);
      return;
    }

    try {
      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitState("success");
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    }
  };

  const handleReset = () => {
    setName("");
    setContactInfo("");
    setMessage("");
    setSubmitState("idle");
  };

  return (
    <ScrollAct
      id="contact"
      className="relative bg-gradient-to-b from-transparent via-zinc-100/60 to-zinc-100/70 py-20 dark:via-zinc-900/45 dark:to-zinc-900/60 md:py-32"
    >
      <div className="page-container relative z-10">
        <SectionHeader index={content.index} label={content.label} />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="max-w-4xl"
        >
          <h2 className="font-display text-[clamp(2rem,3.3vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50">
            {content.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg lg:text-[19px]">
            {content.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: LINE Official Account & Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              hoverLift={false}
              className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200/70 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950/85 sm:p-10 lg:p-11"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06C755]/12 px-3 py-1 text-xs font-semibold text-[#059c42] dark:bg-[#06C755]/15 dark:text-[#2ee077]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {content.lineCard.badge}
                </span>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 sm:text-[28px]">
                  {content.lineCard.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {content.lineCard.subtitle}
                </p>

                {/* Scannable QR Code Frame */}
                <div className="mt-7 flex flex-col items-center rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-900/70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SITE_CONFIG.lineQrPath}
                    alt={`LINE QR Code for ${SITE_CONFIG.lineId}`}
                    className="h-48 w-48 rounded-xl sm:h-52 sm:w-52"
                  />
                  <p className="mt-3 text-center text-xs text-zinc-400 dark:text-zinc-500">
                    {content.lineCard.qrCaption}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {/* LINE ID + One-Click Copy */}
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-zinc-50 px-4 py-3.5 dark:bg-zinc-900/70">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                      {content.lineCard.idLabel}
                    </p>
                    <p className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {SITE_CONFIG.lineId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyLineId}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200/80 transition-colors hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700 dark:hover:bg-zinc-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#06C755]" />
                        <span>{content.lineCard.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{content.lineCard.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <PillButton
                  href={SITE_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="line"
                  className="w-full py-3.5 text-[15px]"
                >
                  {content.lineCard.openLineCta}
                </PillButton>

                {/* Direct Email Row */}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 text-zinc-400" />
                    <span>{content.lineCard.emailLabel}</span>
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">
                    {SITE_CONFIG.email}
                  </span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Balanced Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              hoverLift={false}
              className="h-full rounded-3xl border border-zinc-200/70 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950/85 sm:p-10 lg:p-11"
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 sm:text-[28px]">
                {content.form.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {content.form.subtitle}
              </p>

              {submitState === "success" || submitState === "demo-success" ? (
                <div className="mt-8 rounded-2xl bg-zinc-50 p-7 dark:bg-zinc-900/70">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#06C755]/15 text-[#06C755]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                    {content.form.successTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {content.form.successBody}
                  </p>
                  {submitState === "demo-success" && (
                    <p className="mt-4 rounded-xl bg-white px-3.5 py-2.5 text-xs leading-relaxed text-zinc-500 ring-1 ring-zinc-200/70 dark:bg-zinc-950 dark:text-zinc-400 dark:ring-zinc-800">
                      {content.form.demoNote}
                    </p>
                  )}
                  <div className="mt-6">
                    <PillButton variant="secondary" onClick={handleReset} showExpandingArrow={false}>
                      {content.form.resetLabel}
                    </PillButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  {/* Anti-spam honeypot field (hidden from real users) */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-1.5 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
                      >
                        {content.form.nameLabel} *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={content.form.namePlaceholder}
                        className="form-field w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="mb-1.5 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
                      >
                        {content.form.contactLabel} *
                      </label>
                      <input
                        id="inquiry-contact"
                        name="contact"
                        type="text"
                        required
                        autoComplete="email"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder={content.form.contactPlaceholder}
                        className="form-field w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-track"
                        className="mb-1.5 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
                      >
                        {content.form.trackLabel}
                      </label>
                      <select
                        id="inquiry-track"
                        name="track"
                        value={selectedTrack}
                        onChange={(e) => onChangeTrack(e.target.value as CourseTrackId)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                      >
                        {tracks.map((track) => (
                          <option key={track.id} value={track.id}>
                            {track.shortLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-time"
                        className="mb-1.5 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
                      >
                        {content.form.timeSlotLabel}
                      </label>
                      <select
                        id="inquiry-time"
                        name="timeSlot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                      >
                        {content.form.timeSlots.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-1.5 block text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      {content.form.messageLabel} *
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={content.form.messagePlaceholder}
                      className="form-field w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-[15px] leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-400 dark:focus:bg-zinc-900"
                    />
                  </div>

                  {/* Optional Speaking Evaluation Attachment */}
                  {speakingEvaluation ? (
                    <div className="rounded-xl border border-[#06C755]/30 bg-[#06C755]/6 px-4 py-3 dark:border-[#06C755]/35 dark:bg-[#06C755]/10">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#059c42] dark:text-[#2ee077]">
                            <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{content.form.speakingAttachedLabel}</span>
                            <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-bold text-zinc-900 tabular-nums dark:bg-zinc-950/80 dark:text-zinc-100">
                              {speakingEvaluation.cefrLevel} · {formatClock(speakingEvaluation.durationSeconds)}
                            </span>
                            {speakingEvaluation.isDemo && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                                Demo
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {speakingEvaluation.summary}
                          </p>
                        </div>
                        {onClearSpeakingEvaluation && (
                          <button
                            type="button"
                            onClick={onClearSpeakingEvaluation}
                            aria-label={content.form.speakingRemoveLabel}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200/80 transition-colors hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:text-zinc-50"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                            <span>{content.form.speakingRemoveLabel}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 px-4 py-2.5 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Mic className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                        <span>{content.form.speakingOptionalHint}</span>
                      </span>
                      <a
                        href="#speaking-check"
                        className="font-semibold text-zinc-900 underline underline-offset-2 transition-opacity hover:opacity-75 dark:text-zinc-100"
                      >
                        {content.form.speakingOptionalLink}
                      </a>
                    </div>
                  )}

                  {submitState === "error" && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700 dark:bg-red-950/50 dark:text-red-300"
                    >
                      {content.form.errorBody}
                    </p>
                  )}

                  <div className="pt-2">
                    <PillButton
                      type="submit"
                      variant="primary"
                      disabled={submitState === "submitting"}
                      className="w-full px-8 py-3.5 text-[15px] sm:w-auto"
                    >
                      {submitState === "submitting"
                        ? content.form.submittingLabel
                        : content.form.submitLabel}
                    </PillButton>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </ScrollAct>
  );
}
