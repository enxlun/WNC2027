/**
 * Single source of truth for the event. Edit this file, the page updates.
 */
export const EVENT = {
  name: "WNC 2027",
  fullName: "Winter National Conference 2027",
  org: "AIESEC in Mongolia",
  /** Where it happens. The exact venue is announced later (see `comingSoon.venue`). */
  place: "Mongolia",
  tagline: "Eyes open. Mongolia's young leaders, one winter, one room.",

  /** Mongolia (Ulaanbaatar) is UTC+8 all year. Drives the countdown. */
  startISO: "2027-01-13T09:00:00+08:00",
  endISO: "2027-01-17T18:00:00+08:00",
  dateLabel: "13 – 17 January 2027",
  expectedDelegates: 300,

  instagram: "wnc2027",
  instagramUrl: "https://www.instagram.com/wnc2027/",
  /** Point this at the real registration form once it opens (Google Form, Typeform, AIESEC platform…) */
  registerUrl: "#register",
  registrationDeadline: "TBA",

  /**
   * Sections that are not announced yet. Each one shows a "coming soon" panel instead of its content.
   * Flip a flag to false once the details are confirmed in the matching file in src/data.
   */
  comingSoon: {
    facilitators: true,
    committee: true,
    venue: true,
    registration: true,
  },

  /** Shows a slim "draft agenda" bar. Set to false once the agenda is confirmed. */
  draft: true,
} as const;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "agenda", label: "Agenda" },
  { id: "venue", label: "Venue" },
  { id: "facilitators", label: "Facis" },
  { id: "committee", label: "CC" },
  { id: "faq", label: "FAQ" },
] as const;
