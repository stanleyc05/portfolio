"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_SPEAKING_SECONDS, pickSupportedMimeType } from "@/lib/speakingEval";

export type RecorderStatus = "idle" | "requesting" | "recording" | "recorded" | "error";

export type RecorderErrorCode =
  | "unsupported"
  | "permission-denied"
  | "recording-failed"
  | null;

export interface UseAudioRecorderResult {
  status: RecorderStatus;
  errorCode: RecorderErrorCode;
  elapsedSeconds: number;
  audioBlob: Blob | null;
  audioUrl: string | null;
  audioLevel: number;
  hitTimeLimit: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  resetRecording: () => void;
}

export function useAudioRecorder(
  maxSeconds: number = MAX_SPEAKING_SECONDS
): UseAudioRecorderResult {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [errorCode, setErrorCode] = useState<RecorderErrorCode>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [hitTimeLimit, setHitTimeLimit] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const stoppingRef = useRef(false);
  const discardedRef = useRef(false);

  const revokeAudioUrl = useCallback(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
  }, []);

  const cleanupStreamAndMeter = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    analyserRef.current = null;
    if (audioContextRef.current) {
      const ctx = audioContextRef.current;
      audioContextRef.current = null;
      void ctx.close().catch(() => {});
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  const stopRecording = useCallback(() => {
    if (stoppingRef.current) return;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state === "recording") {
      stoppingRef.current = true;
      recorder.stop();
    }
  }, []);

  const resetRecording = useCallback(() => {
    discardedRef.current = true;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state === "recording") {
      try {
        recorder.stop();
      } catch {
        // Ignore stop errors during reset
      }
    }
    mediaRecorderRef.current = null;
    stoppingRef.current = false;
    chunksRef.current = [];
    cleanupStreamAndMeter();
    revokeAudioUrl();
    setAudioBlob(null);
    setAudioUrl(null);
    setElapsedSeconds(0);
    setHitTimeLimit(false);
    setErrorCode(null);
    setStatus("idle");
  }, [cleanupStreamAndMeter, revokeAudioUrl]);

  const startRecording = useCallback(async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setErrorCode("unsupported");
      setStatus("error");
      return;
    }

    discardedRef.current = false;
    stoppingRef.current = false;
    chunksRef.current = [];
    revokeAudioUrl();
    cleanupStreamAndMeter();
    setAudioBlob(null);
    setAudioUrl(null);
    setElapsedSeconds(0);
    setHitTimeLimit(false);
    setErrorCode(null);
    setStatus("requesting");

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      if (discardedRef.current) return;
      const errName =
        err instanceof DOMException || err instanceof Error ? err.name : "";
      if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
        setErrorCode("permission-denied");
      } else {
        setErrorCode("recording-failed");
      }
      setStatus("error");
      return;
    }

    if (discardedRef.current) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
      return;
    }

    mediaStreamRef.current = stream;

    const mimeType = pickSupportedMimeType();
    let recorder: MediaRecorder;
    try {
      recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
    } catch {
      cleanupStreamAndMeter();
      setErrorCode("recording-failed");
      setStatus("error");
      return;
    }

    mediaRecorderRef.current = recorder;

    // Optional Web Audio live level meter
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);
        audioContextRef.current = ctx;
        analyserRef.current = analyser;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const tickMeter = () => {
          const activeAnalyser = analyserRef.current;
          if (!activeAnalyser) return;
          activeAnalyser.getByteTimeDomainData(dataArray);
          let sumSq = 0;
          for (let i = 0; i < dataArray.length; i += 1) {
            const normalized = (dataArray[i] - 128) / 128;
            sumSq += normalized * normalized;
          }
          const rms = Math.sqrt(sumSq / dataArray.length);
          const scaled = Math.min(1, rms * 3.4);
          setAudioLevel(scaled);
          rafRef.current = window.requestAnimationFrame(tickMeter);
        };
        rafRef.current = window.requestAnimationFrame(tickMeter);
      }
    } catch {
      // Gracefully skip live meter when AudioContext is unavailable
    }

    recorder.ondataavailable = (event: BlobEvent) => {
      if (event.data && event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onerror = () => {
      if (discardedRef.current) return;
      cleanupStreamAndMeter();
      setErrorCode("recording-failed");
      setStatus("error");
    };

    recorder.onstop = () => {
      const elapsedExact = (Date.now() - startedAtRef.current) / 1000;
      const finalSeconds = Math.min(maxSeconds, Math.max(0, Math.round(elapsedExact)));
      const resolvedMime = recorder.mimeType || mimeType || "audio/webm";
      const chunks = chunksRef.current;
      chunksRef.current = [];
      mediaRecorderRef.current = null;
      stoppingRef.current = false;
      cleanupStreamAndMeter();

      if (discardedRef.current) {
        return;
      }

      if (chunks.length === 0) {
        setErrorCode("recording-failed");
        setStatus("error");
        return;
      }

      const blob = new Blob(chunks, { type: resolvedMime });
      const url = URL.createObjectURL(blob);
      revokeAudioUrl();
      audioUrlRef.current = url;
      setElapsedSeconds(finalSeconds);
      setAudioBlob(blob);
      setAudioUrl(url);
      setStatus("recorded");
    };

    startedAtRef.current = Date.now();
    recorder.start(250);
    setStatus("recording");

    timerRef.current = window.setInterval(() => {
      const elapsedFloat = (Date.now() - startedAtRef.current) / 1000;
      const displayElapsed = Math.min(maxSeconds, Math.floor(elapsedFloat));
      setElapsedSeconds(displayElapsed);
      if (elapsedFloat >= maxSeconds) {
        setHitTimeLimit(true);
        stopRecording();
      }
    }, 100);
  }, [cleanupStreamAndMeter, maxSeconds, revokeAudioUrl, stopRecording]);

  useEffect(() => {
    return () => {
      discardedRef.current = true;
      const recorder = mediaRecorderRef.current;
      if (recorder && recorder.state === "recording") {
        try {
          recorder.stop();
        } catch {
          // Ignore stop errors on unmount
        }
      }
      mediaRecorderRef.current = null;
      cleanupStreamAndMeter();
      revokeAudioUrl();
    };
  }, [cleanupStreamAndMeter, revokeAudioUrl]);

  return {
    status,
    errorCode,
    elapsedSeconds,
    audioBlob,
    audioUrl,
    audioLevel,
    hitTimeLimit,
    startRecording,
    stopRecording,
    resetRecording,
  };
}
