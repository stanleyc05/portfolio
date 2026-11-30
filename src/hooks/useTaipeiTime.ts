"use client";

import { useEffect, useState } from "react";

function formatTaipeiTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Taipei",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function useTaipeiTime() {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    setTime(formatTaipeiTime());
    const id = window.setInterval(() => {
      setTime(formatTaipeiTime());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
