export type SessionKind = "plenary" | "workshop" | "competition" | "social" | "meal" | "logistics";

export interface ConferenceDay {
  /** 1-based day number, matches `Session.day` */
  id: number;
  /** ISO date (yyyy-mm-dd), Mongolia local date (UTC+8) */
  date: string;
  label: string;
  theme: string;
}

export interface Session {
  id: string;
  day: number;
  /** 24h "HH:MM", Mongolia local time (UTC+8) */
  start: string;
  end: string;
  title: string;
  kind: SessionKind;
  /** Must match a `Room.id` in venue.ts so the floor plan can list it */
  roomId: string;
  description: string;
  /** Facilitator ids from facilitators.ts */
  facilitatorIds?: string[];
}

export type Track = "Leadership" | "Movement" | "Skills" | "Wellbeing";

export interface Facilitator {
  id: string;
  name: string;
  role: string;
  track: Track;
  topic: string;
  bio: string;
  instagram?: string;
  /** Optional photo URL. Without one, an eye avatar that follows the cursor is shown. */
  photo?: string;
}

/** One CC announcement poster. The poster already shows the names and role; these fields are for alt text. */
export interface CommitteePoster {
  id: string;
  names: string[];
  role: string;
  /** File in public/, e.g. "cc/01-altka-ccp.webp" (4:5 portrait) */
  image: string;
}

export interface MerchItem {
  id: "hoodie" | "tshirt" | "bottle" | "wristband" | "sticker" | "pin";
  name: string;
  /** Price in MNT. `null` shows "Price TBA". */
  price: number | null;
  /** Picture in public/, e.g. "merch/hoodie.webp" (4:3 works best). Without one, a "?" silhouette is shown. */
  image?: string;
}

export interface Room {
  id: string;
  name: string;
  kind: "hall" | "breakout" | "service";
  capacity?: number;
  note: string;
}

export interface FaqItem {
  id: string;
  category: "Before you come" | "At the venue" | "Money & registration";
  q: string;
  a: string;
}

export interface PackingItem {
  id: string;
  label: string;
  hint?: string;
}
