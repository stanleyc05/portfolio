"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

interface FloatingLineButtonProps {
  label: string;
}

export function FloatingLineButton({ label }: FloatingLineButtonProps) {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contactEl = document.getElementById("contact");
    let observer: IntersectionObserver | null = null;
    if (contactEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setContactVisible(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );
      observer.observe(contactEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !contactVisible;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={SITE_CONFIG.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#06C755] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition-transform hover:bg-[#05b34c] active:scale-[0.97]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{label}</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
