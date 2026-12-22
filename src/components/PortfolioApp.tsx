"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { CONTENT, type CourseTrackId } from "@/data/content";
import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";
import { Contact } from "./Contact";
import { Courses } from "./Courses";
import { Credentials } from "./Credentials";
import { FAQ } from "./FAQ";
import { FloatingLineButton } from "./FloatingLineButton";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Manifesto } from "./Manifesto";
import { Navbar } from "./Navbar";
import { Process } from "./Process";
import { SmoothScroll } from "./SmoothScroll";
import { SpeakingEvaluation } from "./SpeakingEvaluation";
import type { SpeakingEvaluationResult } from "@/lib/speakingEval";

const SECTION_IDS = [
  "top",
  "credentials",
  "courses",
  "process",
  "faq",
  "speaking-check",
  "contact",
] as const;

export function PortfolioApp() {
  const { locale, setLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [selectedTrack, setSelectedTrack] = useState<CourseTrackId>("business");
  const [speakingResult, setSpeakingResult] = useState<SpeakingEvaluationResult | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const ratio = visibleMap.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId === "top" ? "" : bestId);
        }
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const t = CONTENT[locale];

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <div className="relative min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50">
        <Navbar
          content={t.nav}
          locale={locale}
          onChangeLocale={setLocale}
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <main className="relative z-10">
          <Hero content={t.hero} />
          <Manifesto content={t.manifesto} />
          <Credentials content={t.credentials} />
          <Courses
            content={t.courses}
            onSelectTrackForContact={(trackId) => setSelectedTrack(trackId)}
          />
          <Process content={t.process} />
          <FAQ content={t.faq} />
          <SpeakingEvaluation
            content={t.speakingEval}
            locale={locale}
            selectedTrack={selectedTrack}
            attachedResult={speakingResult}
            onAttachResult={setSpeakingResult}
          />
          <Contact
            content={t.contact}
            tracks={t.courses.tracks}
            selectedTrack={selectedTrack}
            onChangeTrack={setSelectedTrack}
            speakingEvaluation={speakingResult}
            onClearSpeakingEvaluation={() => setSpeakingResult(null)}
          />
        </main>

        <div className="relative z-10">
          <Footer content={t.footer} navLinks={t.nav.links} />
        </div>
        <FloatingLineButton label={t.floatingLine.label} />
      </div>
    </MotionConfig>
  );
}
