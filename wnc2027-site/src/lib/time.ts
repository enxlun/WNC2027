import type { ConferenceDay, Session } from "../types";

/** Sessions are authored in Ulaanbaatar local time (UTC+8, no DST). */
export function sessionWindow(day: ConferenceDay, s: Session): { start: number; end: number } {
  return {
    start: Date.parse(`${day.date}T${s.start}:00+08:00`),
    end: Date.parse(`${day.date}T${s.end}:00+08:00`),
  };
}

export function minutesBetween(start: string, end: string): number {
  const [sh = 0, sm = 0] = start.split(":").map(Number);
  const [eh = 0, em = 0] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}

export function formatDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}
