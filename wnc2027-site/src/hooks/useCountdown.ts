import { useEffect, useState } from "react";

export type CountdownPhase = "before" | "live" | "after";

export interface Countdown {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function compute(startMs: number, endMs: number, now: number): Countdown {
  const phase: CountdownPhase = now < startMs ? "before" : now <= endMs ? "live" : "after";
  const diff = phase === "before" ? startMs - now : 0;
  const s = Math.floor(diff / 1000);
  return {
    phase,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function useCountdown(startISO: string, endISO: string): Countdown {
  const startMs = Date.parse(startISO);
  const endMs = Date.parse(endISO);
  const [state, setState] = useState<Countdown>(() => compute(startMs, endMs, Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => setState(compute(startMs, endMs, Date.now())), 1000);
    return () => window.clearInterval(id);
  }, [startMs, endMs]);

  return state;
}
