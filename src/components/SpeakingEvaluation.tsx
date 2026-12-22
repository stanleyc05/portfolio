"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  Mic,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Target,
} from "lucide-react";
import {
  SITE_CONFIG,
  type CourseTrackId,
  type Locale,
  type SiteContent,
} from "@/data/content";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import {
  MAX_SPEAKING_SECONDS,
  MIN_SPEAKING_SECONDS,
  evaluateSpeakingRecording,
  formatClock,
  type SpeakingEvaluationResult,
} from "@/lib/speakingEval";
import { PillButton } from "./PillButton";
import { PromptEffortSlider } from "./PromptEffortSlider";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface SpeakingEvaluationProps {
  content: SiteContent["speakingEval"];
  locale: Locale;
  selectedTrack: CourseTrackId;
  attachedResult: SpeakingEvaluationResult | null;
  onAttachResult: (result: SpeakingEvaluationResult | null) => void;
}

type EvalState = "idle" | "evaluating" | "done" | "error";

const METER_BAR_WEIGHTS = [
  0.35, 0.62, 0.85, 0.55, 0.92, 0.7, 1.0, 0.72, 0.88, 0.52, 0.65, 0.38,
] as const;

export function SpeakingEvaluation({
  content,
  locale,
  selectedTrack,
  attachedResult,
  onAttachResult,
}: SpeakingEvaluationProps) {
  const reducedMotion = useReducedMotion();
  const [optedIn, setOptedIn] = useState(Boolean(attachedResult));
  const [promptIndex, setPromptIndex] = useState(() => {
    const found = content.prompts.findIndex((p) => p.track === selectedTrack);
    return found >= 0 ? found : 0;
  });
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [evalState, setEvalState] = useState<EvalState>("idle");
  const [localResult, setLocalResult] = useState<SpeakingEvaluationResult | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  const recorder = useAudioRecorder(MAX_SPEAKING_SECONDS);

  const activeResult = localResult ?? attachedResult;
  const isAttached =
    Boolean(activeResult) &&
    Boolean(attachedResult) &&
    attachedResult?.evaluatedAt === activeResult?.evaluatedAt;

  // Sync prompt to selected course track while user hasn't started recording or viewing a result
  useEffect(() => {
    if (recorder.status === "idle" && !activeResult) {
      const match = content.prompts.findIndex((p) => p.track === selectedTrack);
      if (match >= 0) {
        setPromptIndex(match);
      }
    }
  }, [selectedTrack, content.prompts, recorder.status, activeResult]);

  const currentPrompt = useMemo(
    () => content.prompts[promptIndex] ?? content.prompts[0],
    [content.prompts, promptIndex]
  );

  const remainingSeconds = Math.max(0, MAX_SPEAKING_SECONDS - recorder.elapsedSeconds);
  const progressPercent = Math.min(100, (recorder.elapsedSeconds / MAX_SPEAKING_SECONDS) * 100);
  const isTooShort =
    recorder.status === "recorded" && recorder.elapsedSeconds < MIN_SPEAKING_SECONDS;

  const recorderErrorMessage = useMemo(() => {
    if (recorder.status !== "error" || !recorder.errorCode) return null;
    if (recorder.errorCode === "unsupported") return content.recorder.errors.unsupported;
    if (recorder.errorCode === "permission-denied") {
      return content.recorder.errors.permissionDenied;
    }
    return content.recorder.errors.recordingFailed;
  }, [recorder.status, recorder.errorCode, content.recorder.errors]);

  const handleSelectPrompt = (nextIndex: number) => {
    if (recorder.status === "recording" || recorder.status === "requesting") return;
    if (nextIndex === promptIndex) return;
    setSlideDirection(nextIndex > promptIndex ? 1 : -1);
    setPromptIndex(nextIndex);
  };

  const handleOptInStart = () => {
    setEvalError(null);
    setOptedIn(true);
  };

  const handleCancelAndClose = () => {
    recorder.resetRecording();
    setEvalState("idle");
    setEvalError(null);
    setShowTranscript(false);
    if (!attachedResult) {
      setLocalResult(null);
    }
    setOptedIn(false);
  };

  const handleRerecord = () => {
    recorder.resetRecording();
    setLocalResult(null);
    onAttachResult(null);
    setEvalState("idle");
    setEvalError(null);
    setShowTranscript(false);
    setOptedIn(true);
  };

  const handleDiscard = () => {
    recorder.resetRecording();
    setLocalResult(null);
    onAttachResult(null);
    setEvalState("idle");
    setEvalError(null);
    setShowTranscript(false);
    setOptedIn(false);
  };

  const handleEvaluate = async () => {
    if (!recorder.audioBlob || !currentPrompt || isTooShort) return;
    setEvalState("evaluating");
    setEvalError(null);

    try {
      const evaluation = await evaluateSpeakingRecording({
        audioBlob: recorder.audioBlob,
        durationSeconds: recorder.elapsedSeconds,
        promptId: currentPrompt.id,
        promptText: currentPrompt.question,
        track: selectedTrack,
        locale,
        endpoint: SITE_CONFIG.speakingEvalEndpoint,
      });
      setLocalResult(evaluation);
      setEvalState("done");
    } catch (error) {
      setEvalState("error");
      const detail = error instanceof Error ? error.message.trim() : "";
      setEvalError(
        detail
          ? `${content.recorder.errors.evaluationFailed} (${detail})`
          : content.recorder.errors.evaluationFailed
      );
    }
  };

  const handleAttachAndContinue = () => {
    if (!activeResult) return;
    onAttachResult(activeResult);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const scoreEntries = activeResult?.scores
    ? [
        { key: "fluency", label: content.result.scoreLabels.fluency, value: activeResult.scores.fluency },
        {
          key: "vocabulary",
          label: content.result.scoreLabels.vocabulary,
          value: activeResult.scores.vocabulary,
        },
        { key: "grammar", label: content.result.scoreLabels.grammar, value: activeResult.scores.grammar },
        {
          key: "pronunciation",
          label: content.result.scoreLabels.pronunciation,
          value: activeResult.scores.pronunciation,
        },
      ]
    : [];

  return (
    <ScrollAct id="speaking-check" className="py-20 md:py-32">
      <div className="page-container">
        <SectionHeader
          index={content.index}
          label={content.label}
          actionLabel={content.actionLabel}
          actionHref="#contact"
        />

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

        <SpotlightCard
          hoverLift={false}
          className="mt-10 rounded-3xl border border-zinc-200/70 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-950/85 sm:p-10 lg:p-11"
        >
          <AnimatePresence mode="wait">
            {!optedIn && !activeResult ? (
              /* View 1: Opt-In Gate */
              <motion.div
                key="opt-in"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    {content.optionalBadge}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 sm:text-[28px]">
                    {content.optIn.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                    {content.optIn.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {content.optIn.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#06C755]" aria-hidden="true" />
                        {item}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 inline-flex items-start gap-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                    <span>{content.optIn.privacyNote}</span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                  <PillButton
                    type="button"
                    variant="primary"
                    onClick={handleOptInStart}
                    className="w-full px-7 py-3.5 text-[15px] sm:w-auto lg:w-full"
                  >
                    {content.optIn.startCta}
                  </PillButton>
                  <PillButton
                    href="#contact"
                    variant="secondary"
                    showExpandingArrow={false}
                    className="w-full px-7 py-3.5 text-[15px] sm:w-auto lg:w-full"
                  >
                    {content.optIn.skipCta}
                  </PillButton>
                </div>
              </motion.div>
            ) : !activeResult ? (
              /* View 2: Prompt & 1-Minute Recorder Studio */
              <motion.div
                key="recorder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="space-y-8"
              >
                {/* Prompt Header */}
                {currentPrompt && (
                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-5 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                          {content.recorder.promptLabel}
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
                          {currentPrompt.badge}
                        </span>
                      </div>

                      <PromptEffortSlider
                        prompts={content.prompts}
                        activeIndex={promptIndex}
                        onChange={handleSelectPrompt}
                        disabled={
                          recorder.status === "recording" || recorder.status === "requesting"
                        }
                        ariaLabel={content.recorder.switchPromptLabel}
                      />
                    </div>

                    <div className="mt-4 overflow-hidden">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={currentPrompt.id}
                          initial={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: slideDirection * 18 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: slideDirection * -18 }
                          }
                          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        >
                          <p
                            lang="en"
                            className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-zinc-900 dark:text-zinc-50 sm:text-2xl"
                          >
                            “{currentPrompt.question}”
                          </p>
                          <p className="mt-2.5 text-sm text-zinc-500 dark:text-zinc-400">
                            {currentPrompt.hint}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Recorder Deck */}
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div aria-live="polite" className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-3 w-3 rounded-full ${
                          recorder.status === "recording"
                            ? "animate-pulse bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]"
                            : recorder.status === "recorded"
                              ? "bg-[#06C755]"
                              : "bg-zinc-300 dark:bg-zinc-700"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {recorder.status === "requesting" && content.recorder.requestingMic}
                        {recorder.status === "recording" && content.recorder.recordingLabel}
                        {recorder.status === "recorded" &&
                          (recorder.hitTimeLimit
                            ? content.recorder.autoStoppedNote
                            : `${content.recorder.elapsedLabel} · ${formatClock(recorder.elapsedSeconds)}`)}
                        {(recorder.status === "idle" || recorder.status === "error") &&
                          content.recorder.readyHint}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                        {recorder.status === "recorded"
                          ? content.recorder.elapsedLabel
                          : content.recorder.remainingLabel}
                      </span>
                      <span className="font-display text-3xl font-semibold tracking-tight text-zinc-900 tabular-nums dark:text-zinc-50 sm:text-4xl">
                        {recorder.status === "recorded"
                          ? formatClock(recorder.elapsedSeconds)
                          : formatClock(remainingSeconds)}
                      </span>
                    </div>
                  </div>

                  {/* 60-second progress bar */}
                  <div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
                      <div
                        className={`h-full rounded-full transition-all duration-150 ${
                          recorder.status === "recording"
                            ? "bg-red-500"
                            : recorder.status === "recorded"
                              ? "bg-[#06C755]"
                              : "bg-zinc-400 dark:bg-zinc-600"
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
                      {content.recorder.maxLimitNote}
                    </p>
                  </div>

                  {/* Live Audio Level Bars while recording */}
                  {recorder.status === "recording" && (
                    <div
                      aria-hidden="true"
                      className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-zinc-50 px-4 dark:bg-zinc-900/60"
                    >
                      {METER_BAR_WEIGHTS.map((weight, i) => {
                        const heightPct = reducedMotion
                          ? 38
                          : Math.max(16, Math.min(100, (0.14 + recorder.audioLevel * weight) * 100));
                        return (
                          <span
                            key={i}
                            className="w-1.5 rounded-full bg-zinc-900 transition-[height] duration-75 dark:bg-zinc-100"
                            style={{ height: `${heightPct}%` }}
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Playback Preview */}
                  {recorder.status === "recorded" && recorder.audioUrl && (
                    <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-5">
                      <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {content.recorder.playbackLabel}
                      </p>
                      <audio controls src={recorder.audioUrl} className="w-full" />
                    </div>
                  )}

                  {/* Warnings & Errors */}
                  {isTooShort && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{content.recorder.minDurationWarning}</span>
                    </div>
                  )}

                  {(recorderErrorMessage || evalError) && (
                    <div
                      role="alert"
                      className="flex flex-col gap-2 rounded-xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{evalError || recorderErrorMessage}</span>
                      </div>
                      <a
                        href="#contact"
                        className="shrink-0 text-xs font-semibold underline underline-offset-2"
                      >
                        {content.actionLabel}
                      </a>
                    </div>
                  )}

                  {/* Action Controls */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {(recorder.status === "idle" || recorder.status === "error") && (
                      <>
                        <button
                          type="button"
                          onClick={() => void recorder.startRecording()}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-semibold tracking-tight text-zinc-50 transition-all hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          <Mic className="h-4 w-4" aria-hidden="true" />
                          <span>{content.recorder.startRecordCta}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelAndClose}
                          className="inline-flex cursor-pointer items-center justify-center rounded-full bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          {content.recorder.cancelCta}
                        </button>
                      </>
                    )}

                    {recorder.status === "requesting" && (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-semibold text-zinc-50 opacity-70 dark:bg-zinc-50 dark:text-zinc-950"
                      >
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>{content.recorder.requestingMic}</span>
                      </button>
                    )}

                    {recorder.status === "recording" && (
                      <button
                        type="button"
                        onClick={recorder.stopRecording}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-[15px] font-semibold text-white transition-all hover:bg-red-700 active:scale-[0.98]"
                      >
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>{content.recorder.stopRecordCta}</span>
                      </button>
                    )}

                    {recorder.status === "recorded" && (
                      <>
                        <button
                          type="button"
                          disabled={isTooShort || evalState === "evaluating"}
                          onClick={() => void handleEvaluate()}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-semibold text-zinc-50 transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          {evalState === "evaluating" ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              <span>{content.recorder.evaluatingLabel}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-4 w-4" aria-hidden="true" />
                              <span>{content.recorder.evaluateCta}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={evalState === "evaluating"}
                          onClick={handleRerecord}
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-200/80 disabled:opacity-50 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{content.recorder.rerecordCta}</span>
                        </button>

                        <button
                          type="button"
                          disabled={evalState === "evaluating"}
                          onClick={handleCancelAndClose}
                          className="inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 disabled:opacity-50 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          {content.recorder.cancelCta}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* View 3: Evaluation Result Summary */
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="space-y-7"
              >
                {/* Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1 text-xs font-semibold text-zinc-50 dark:bg-zinc-50 dark:text-zinc-950">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {content.result.badge}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 tabular-nums dark:bg-zinc-900 dark:text-zinc-300">
                      {content.result.durationLabel} · {formatClock(activeResult.durationSeconds)}
                    </span>
                    {activeResult.isDemo && (
                      <span className="inline-flex items-center rounded-full border border-amber-300/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-200">
                        {content.result.demoBadge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900/70">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {content.result.cefrLabel}
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {activeResult.cefrLevel}
                    </span>
                  </div>
                </div>

                {/* Overall Summary */}
                <div className="rounded-2xl bg-zinc-50 p-5 dark:bg-zinc-900/60 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    {content.result.summaryLabel}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                    {activeResult.summary}
                  </p>
                </div>

                {/* Optional 4-Skill Score Grid */}
                {scoreEntries.length > 0 && (
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      {content.result.scoresLabel}
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {scoreEntries.map((score) => (
                        <div
                          key={score.key}
                          className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                              {score.label}
                            </span>
                            <span className="font-display text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                              {score.value}
                            </span>
                          </div>
                          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                            <div
                              className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                              style={{ width: `${score.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Strengths & Focus Areas */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      <CheckCircle2 className="h-4 w-4 text-[#06C755]" aria-hidden="true" />
                      {content.result.strengthsLabel}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {activeResult.strengths.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      <Target className="h-4 w-4 text-zinc-700 dark:text-zinc-300" aria-hidden="true" />
                      {content.result.focusAreasLabel}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {activeResult.focusAreas.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Collapsible Transcript */}
                {activeResult.transcript && (
                  <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setShowTranscript((open) => !open)}
                      aria-expanded={showTranscript}
                      className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900/60"
                    >
                      <span>
                        {showTranscript
                          ? content.result.transcriptToggleHide
                          : content.result.transcriptToggleShow}
                      </span>
                      {showTranscript ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    {showTranscript && (
                      <div className="border-t border-zinc-200/80 px-5 py-4 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                        {activeResult.transcript}
                      </div>
                    )}
                  </div>
                )}

                {/* Demo Banner */}
                {activeResult.isDemo && (
                  <p className="rounded-xl border border-amber-200/70 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
                    {content.result.demoNote}
                  </p>
                )}

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {isAttached ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06C755]/12 px-4 py-2.5 text-sm font-semibold text-[#059c42] dark:bg-[#06C755]/15 dark:text-[#2ee077]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {content.result.attachedCta}
                      </span>
                      <PillButton
                        href="#contact"
                        variant="primary"
                        className="px-6 py-3 text-[15px]"
                      >
                        {content.result.goToBookingCta}
                      </PillButton>
                    </>
                  ) : (
                    <PillButton
                      type="button"
                      variant="primary"
                      onClick={handleAttachAndContinue}
                      className="px-6 py-3 text-[15px]"
                    >
                      {content.result.attachCta}
                    </PillButton>
                  )}

                  <button
                    type="button"
                    onClick={handleRerecord}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{content.result.rerecordCta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDiscard}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {content.result.discardCta}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </ScrollAct>
  );
}
