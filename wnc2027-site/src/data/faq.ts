import type { FaqItem } from "../types";
import { EARLY_OPEN, EVENT, OPEN_TIER, formatPrice } from "./event";

const LATE_HIDDEN = EVENT.pricing.some((t) => t.id === "late" && t.price === null);

/** Follows the tier that is on sale in event.ts */
const FEE = !OPEN_TIER
  ? "The fees are to be announced."
  : EARLY_OPEN
    ? `The early bird fee is ${formatPrice(OPEN_TIER.price)}, until ${EVENT.earlyBirdEnds}. Regular and late bird prices will be revealed later, so register early.`
    : `The ${OPEN_TIER.label.toLowerCase()} fee is ${formatPrice(OPEN_TIER.price)} per delegate.${LATE_HIDDEN ? " The late bird price will be revealed later." : ""}`;

const DAY = EVENT.dayPass;
const DAY_PASS = `The day pass is a separate ticket${DAY.price === null ? "" : ` and costs ${formatPrice(DAY.price)}`}.${DAY.days ? ` It is valid for one day: ${DAY.days}.` : ""} It has its own form, linked in the Register section.`;

/** Sample FAQ. Fill in real answers once policies and fees are confirmed. */
export const FAQ: FaqItem[] = [
  { id: "q1", category: "Before you come", q: "Who can attend WNC 2027?", a: "WNC is AIESEC in Mongolia's national conference for members, alumni and invited guests. Registration details will be shared with each local committee." },
  { id: "q2", category: "Before you come", q: "What should I pack for a Mongolian winter?", a: "Warm layers, insulated boots, a hat, gloves and a scarf. Use the packing checklist in the Venue section, it saves your ticks on this device." },
  { id: "q3", category: "Before you come", q: "Do I need a visa?", a: "Delegates travelling from outside Mongolia should check entry rules for their passport well in advance. Contact the CC if you need an invitation letter." },
  { id: "q4", category: "At the venue", q: "Is food included?", a: "Meals shown on the agenda are planned for registered delegates. Tell us about dietary needs when you register." },
  { id: "q5", category: "At the venue", q: "What is the dress code?", a: "Smart casual for sessions. The winter gala is dressy. Bring something comfortable and warm for walking outside." },
  { id: "q6", category: "At the venue", q: "Is there a code of conduct?", a: "Yes. WNC is a safe, respectful space for everyone. Anyone who feels unsafe can speak to any CC member at once." },
  { id: "q7", category: "Money & registration", q: "How do I register?", a: "Use the Register button at the bottom of this page. It opens our Google Form: fill it in with your details and any dietary needs." },
  { id: "q8", category: "Money & registration", q: "How much is the delegate fee?", a: `There are three prices: early bird, regular and late bird. ${FEE} Follow @wnc2027 for updates.` },
  { id: "q10", category: "Money & registration", q: "Is there a day pass?", a: `Yes. ${DAY_PASS}` },
  { id: "q9", category: "Money & registration", q: "What if I can't come after registering?", a: "Message the CC as early as you can through Instagram and we will explain what is possible." },
];
