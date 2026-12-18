import type { CommitteePoster } from "../types";

/**
 * The conference committee (CC), in announcement order. The first poster opens in the centre
 * of the carousel, so keep the CCP first. Poster images live in public/cc (880 × 1100 webp).
 */
export const COMMITTEE: CommitteePoster[] = [
  { id: "altka", names: ["Altka"], role: "CCP, Conference Committee President", image: "cc/01-altka-ccp.webp" },
  { id: "khishigee", names: ["Khishigee"], role: "CCVP Business Development", image: "cc/02-khishigee-business-development.webp" },
  { id: "mira-yesu", names: ["Mira", "Yesu"], role: "CCVPs Delegate Service", image: "cc/03-mira-yesu-delegate-service.webp" },
  { id: "topaz", names: ["Topaz"], role: "CCVP Finance & Legality", image: "cc/04-topaz-finance-legality.webp" },
  { id: "enkhluun", names: ["Enkhluun"], role: "CCVP Marketing & Showcasing", image: "cc/05-enkhluun-marketing-showcasing.webp" },
  { id: "tselmuun-baaskaa", names: ["Tselmuun", "Baaskaa"], role: "CCVPs Program & Logistic", image: "cc/06-tselmuun-baaskaa-program-logistic.webp" },
  { id: "khishigmaa", names: ["Khishigmaa"], role: "CC member, Delegate Service", image: "cc/07-khishigmaa-delegate-service.webp" },
  { id: "erkaa", names: ["Erkaa"], role: "CC member, Logistics", image: "cc/08-erkaa-logistics.webp" },
];

/** Head count across all posters (two posters show two people). */
export const COMMITTEE_SIZE = COMMITTEE.reduce((n, p) => n + p.names.length, 0);
