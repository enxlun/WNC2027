import type { Facilitator, Track } from "../types";

export const TRACKS: Track[] = ["Leadership", "Movement", "Skills", "Wellbeing"];

/** Sample facilitators. Replace names, bios and add `photo` URLs when confirmed. */
export const FACILITATORS: Facilitator[] = [
  { id: "f01", name: "Facilitator Name 01", role: "Plenary host", track: "Movement", topic: "Where the movement goes next", bio: "Hosts the opening, state-of-the-movement and closing plenaries. Replace this with a two-line bio." },
  { id: "f02", name: "Facilitator Name 02", role: "Keynote speaker", track: "Leadership", topic: "Leading in the cold", bio: "Opens Day 1 with a keynote on resilient leadership. Replace this with the speaker's real background." },
  { id: "f03", name: "Facilitator Name 03", role: "Workshop facilitator", track: "Leadership", topic: "Leading a team through change", bio: "Runs a hands-on workshop on guiding a local committee through a hard year." },
  { id: "f04", name: "Facilitator Name 04", role: "Workshop facilitator", track: "Skills", topic: "Storytelling that moves people", bio: "Shows how to turn your work into stories delegates, partners and members remember." },
  { id: "f05", name: "Facilitator Name 05", role: "Workshop facilitator", track: "Movement", topic: "Growing members, not just numbers", bio: "Explores how to build a local committee people want to stay in." },
  { id: "f06", name: "Facilitator Name 06", role: "Workshop facilitator", track: "Skills", topic: "From idea to plan", bio: "Practical planning tools you can use the week you get home." },
  { id: "f07", name: "Facilitator Name 07", role: "Case jury lead", track: "Skills", topic: "Case competition", bio: "Leads the jury for the Day 2 case competition and gives live feedback." },
  { id: "f08", name: "Facilitator Name 08", role: "Wellbeing facilitator", track: "Wellbeing", topic: "Energy, rest and burnout", bio: "A calm session on sustainable leadership and looking after yourself." },
];
