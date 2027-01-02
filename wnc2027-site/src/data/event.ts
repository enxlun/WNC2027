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
  /** Shown large under the conference committee and in the moving strip below the hero. */
  slogan: "We show up because we care",

  /** Mongolia (Ulaanbaatar) is UTC+8 all year. Drives the countdown. */
  startISO: "2027-01-14T09:00:00+08:00",
  endISO: "2027-01-17T18:00:00+08:00",
  dateLabel: "14 – 17 January 2027",
  expectedDelegates: 50,
  /** Shown as "30+ Sessions" until the agenda is final. */
  expectedSessions: 30,

  instagram: "wnc2027",
  instagramUrl: "https://www.instagram.com/wnc2027/",
  /**
   * Google Form link for registration. Paste it between the quotes, e.g. "https://forms.gle/xxxx".
   * While it is empty, every Register button (main site and /invite) shows "Form coming soon" instead of a dead link.
   */
  registerUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeD2A6JF0Ds_IEzvvM0olFB4lzeKjt3cAOZepiM0U8TQigYdg/viewform",
  registrationDeadline: "TBA",
  /** Last day of the early bird price. Shown on the ticket, the price track and in the FAQ. */
  earlyBirdEnds: "23 December",
  /**
   * Early bird spots. Raise `taken` by one each time a delegate pays the early bird fee;
   * the bar on the ticket fills up, and at taken = total it shows "Sold out".
   */
  earlyBirdSpots: { total: 6, taken: 6 },

  /**
   * Delegate fee tiers, in order. `price: null` keeps a tier's price hidden ("revealed later").
   * `open: true` marks the tier that is on sale now.
   */
  pricing: [
    { id: "early", label: "Early bird", price: 379999, open: false },
    { id: "regular", label: "Regular", price: 409999, open: true },
    { id: "late", label: "Late bird", price: null, open: false },
  ],

  /**
   * Day pass: a second ticket with its own form, shown under the delegate ticket.
   * `price: null` shows "Price to be announced"; `days: null` hides the line about which day it covers.
   */
  dayPass: {
    label: "Day pass",
    price: 169999 as number | null,
    days: "16 or 17 January" as string | null,
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScAlt2Utw1fTMxgkboxvreucvdkXtOW_6OZmYPtbWemtqufsA/viewform",
  },

  /**
   * Sections that are not announced yet. Each one shows a "coming soon" panel instead of its content.
   * Flip a flag to false once the details are confirmed in the matching file in src/data.
   */
  comingSoon: {
    agenda: true,
    facilitators: true,
    committee: false,
    venue: true,
    registration: false,
  },

  /** Shows a slim "draft agenda" bar (only while the agenda itself is shown). Set to false once the agenda is confirmed. */
  draft: true,
} as const;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "agenda", label: "Agenda" },
  { id: "venue", label: "Venue" },
  { id: "facilitators", label: "Facis" },
  { id: "committee", label: "CC" },
  { id: "merch", label: "Merch" },
  { id: "faq", label: "FAQ" },
] as const;

/** 379999 → "379'999" (the apostrophe grouping used on the WNC posters) */
export function formatAmount(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
}

/** 379999 → "379'999₮" */
export function formatPrice(n: number): string {
  return `${formatAmount(n)}₮`;
}

/** Early bird spots still open (0 = sold out). */
export const EARLY_SPOTS_LEFT = Math.max(0, EVENT.earlyBirdSpots.total - (EVENT.earlyBirdSpots.taken as number));

/** The tier on sale now, if any */
type Tier = (typeof EVENT.pricing)[number];
export const OPEN_TIER = EVENT.pricing.find((t): t is Extract<Tier, { price: number }> => t.open && t.price !== null);

/** True while the early bird is the tier on sale. The spots meter, its end date and the "best price" line only show then. */
export const EARLY_OPEN = OPEN_TIER?.id === "early";
