"use client";

import { useEffect, useState } from "react";
import { invitationCopy } from "@/data/invitation-copy";
import type { WeddingLocale } from "@/types/wedding";

const units = [
  { seconds: 86400, modulo: Infinity },
  { seconds: 3600, modulo: 24 },
  { seconds: 60, modulo: 60 },
  { seconds: 1, modulo: 60 },
];

export function EventCountdown({ targetDate, locale }: { targetDate: string; locale: WeddingLocale }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  const copy = invitationCopy[locale].event;

  useEffect(() => {
    const target = Date.parse(targetDate);
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const seconds = Number.isFinite(target)
        ? Math.max(0, Math.ceil((target - Date.now()) / 1000))
        : 0;
      setRemaining(seconds);
      if (seconds > 0) timer = setTimeout(tick, 1000);
    }

    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [targetDate]);

  return (
    <div className="event-countdown" role="timer" aria-label={copy.countdown} aria-live="off">
      {units.map(({ seconds, modulo }, index) => {
        const label = copy.countdownUnits[index];
        const value = remaining === null
          ? "--"
          : String(Math.floor(remaining / seconds) % modulo).padStart(2, "0");

        return (
          <div className="event-countdown-unit" key={label}>
            <span className="event-countdown-number">{value}</span>
            <span className="event-countdown-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
