"use client";

import { useSyncExternalStore } from "react";
import { secondsSinceUpdate, secondsUntilUpdate } from "@/lib/schedule";

/** Temps laissé à GitHub pour collecter les données et reconstruire le site. */
const PUBLISHING_TIME = 10 * 60;

const everySecond = (callback: () => void) => {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
};
const currentSecond = () => Math.floor(Date.now() / 1000);
const unknown = () => null;

export function UpdateCountdown({ generatedAt }: { generatedAt: string }) {
  const now = useSyncExternalStore<number | null>(everySecond, currentSecond, unknown);

  let label = "Prochaine mise à jour dans";
  let value = "…";
  if (now !== null) {
    const elapsed = secondsSinceUpdate(now);
    const outdated = Date.parse(generatedAt) / 1000 < now - elapsed;
    if (outdated && elapsed < PUBLISHING_TIME) {
      label = "Mise à jour en cours";
      value = "Rechargez la page dans quelques minutes";
    } else {
      const left = secondsUntilUpdate(now);
      const pad = (part: number) => String(part).padStart(2, "0");
      value = `${Math.floor(left / 3600)} h ${pad(Math.floor((left % 3600) / 60))} min ${pad(left % 60)} s`;
    }
  }

  return (
    <p className="mt-6 text-sm text-neutral-700 dark:text-neutral-400">
      {label}
      <span
        role="timer"
        className="mt-1 block text-2xl font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white"
      >
        {value}
      </span>
    </p>
  );
}
