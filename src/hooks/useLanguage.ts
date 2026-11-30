"use client";

import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/data/content";

const STORAGE_KEY = "stanley-efl-lang";

export function useLanguage() {
  const [locale, setLocaleState] = useState<Locale>("zh-TW");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "zh-TW" || saved === "en") {
        setLocaleState(saved);
      } else {
        const browserLang = (navigator.language || "").toLowerCase();
        const detected: Locale = browserLang.startsWith("zh") ? "zh-TW" : "en";
        setLocaleState(detected);
      }
    } catch {
      setLocaleState("zh-TW");
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = locale === "zh-TW" ? "zh-Hant-TW" : "en";
  }, [locale, mounted]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private contexts
    }
  }, []);

  return { locale, setLocale, mounted };
}
