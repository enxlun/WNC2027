import type { ConferenceDay, Session, SessionKind } from "../types";

export const DAYS: ConferenceDay[] = [
  { id: 1, date: "2027-01-14", label: "Thu 14 Jan", theme: "Arrive & awaken" },
  { id: 2, date: "2027-01-15", label: "Fri 15 Jan", theme: "Learn & build" },
  { id: 3, date: "2027-01-16", label: "Sat 16 Jan", theme: "Decide & celebrate" },
  { id: 4, date: "2027-01-17", label: "Sun 17 Jan", theme: "Plan & head home" },
];

export const KIND_META: Record<SessionKind, { label: string; hint: string }> = {
  plenary: { label: "Plenary", hint: "Everyone, main hall" },
  workshop: { label: "Workshop", hint: "Pick your track" },
  competition: { label: "Competition", hint: "Teams & cases" },
  social: { label: "Social", hint: "Meet the movement" },
  meal: { label: "Food", hint: "Warm things" },
  logistics: { label: "Logistics", hint: "Check-in & moves" },
};

/** Draft programme. Replace titles, times and rooms with the confirmed agenda. */
export const SESSIONS: Session[] = [
  // Day 1 · Thu 14 Jan
  { id: "d1-checkin", day: 1, start: "09:00", end: "11:00", title: "Delegate check-in & welcome desk", kind: "logistics", roomId: "lobby", description: "Collect your badge, conference pack and room details. Warm drinks while you wait." },
  { id: "d1-opening", day: 1, start: "11:30", end: "13:00", title: "Opening plenary", kind: "plenary", roomId: "main", description: "The official start of WNC 2027: welcome from the conference committee, what to expect and the four days ahead.", facilitatorIds: ["f01"] },
  { id: "d1-lunch", day: 1, start: "13:00", end: "14:15", title: "Lunch", kind: "meal", roomId: "dining", description: "Sit with someone from another local committee." },
  { id: "d1-keynote", day: 1, start: "14:30", end: "16:00", title: "Keynote: leading in the cold", kind: "plenary", roomId: "main", description: "A keynote on leading teams when conditions are hard and motivation is low.", facilitatorIds: ["f02"] },
  { id: "d1-ws-a", day: 1, start: "16:30", end: "18:00", title: "Workshop block A", kind: "workshop", roomId: "breakout-a", description: "Choose one: leadership, movement or skills. Small groups, hands-on.", facilitatorIds: ["f03", "f04"] },
  { id: "d1-dinner", day: 1, start: "18:30", end: "20:00", title: "Dinner", kind: "meal", roomId: "dining", description: "A seated dinner to close the first day." },
  { id: "d1-social", day: 1, start: "20:30", end: "22:30", title: "Icebreaker night", kind: "social", roomId: "lounge", description: "Games, music and the first (of many) group photos." },

  // Day 2 · Fri 15 Jan
  { id: "d2-breakfast", day: 2, start: "08:00", end: "09:00", title: "Breakfast", kind: "meal", roomId: "dining", description: "Eat well, it is a long day." },
  { id: "d2-plenary", day: 2, start: "09:15", end: "10:30", title: "State of the movement", kind: "plenary", roomId: "main", description: "Where AIESEC in Mongolia stands today and the direction for the year ahead.", facilitatorIds: ["f01"] },
  { id: "d2-ws-b", day: 2, start: "10:45", end: "12:30", title: "Workshop block B", kind: "workshop", roomId: "breakout-b", description: "Second round of tracks. Take a different one than yesterday.", facilitatorIds: ["f05", "f06"] },
  { id: "d2-lunch", day: 2, start: "12:30", end: "13:45", title: "Lunch", kind: "meal", roomId: "dining", description: "Lunch and free networking time." },
  { id: "d2-case", day: 2, start: "14:00", end: "17:00", title: "Case competition: round one", kind: "competition", roomId: "main", description: "Teams of mixed committees solve a real challenge and pitch to a jury.", facilitatorIds: ["f07"] },
  { id: "d2-lc", day: 2, start: "17:15", end: "18:30", title: "Local committee time", kind: "workshop", roomId: "breakout-a", description: "Sit with your own LC and turn what you learned so far into ideas for home." },
  { id: "d2-dinner", day: 2, start: "18:30", end: "19:45", title: "Dinner", kind: "meal", roomId: "dining", description: "Dinner together." },
  { id: "d2-social", day: 2, start: "20:00", end: "22:30", title: "Culture night", kind: "social", roomId: "lounge", description: "Each local committee brings a song, a game or a story." },

  // Day 3 · Sat 16 Jan
  { id: "d3-breakfast", day: 3, start: "08:00", end: "09:00", title: "Breakfast", kind: "meal", roomId: "dining", description: "Breakfast." },
  { id: "d3-plenary", day: 3, start: "09:15", end: "12:30", title: "National plenary & decisions", kind: "plenary", roomId: "main", description: "The big conversations and votes that shape AIESEC in Mongolia's year.", facilitatorIds: ["f01"] },
  { id: "d3-lunch", day: 3, start: "12:30", end: "13:45", title: "Lunch", kind: "meal", roomId: "dining", description: "Lunch." },
  { id: "d3-final", day: 3, start: "14:00", end: "16:00", title: "Case competition final", kind: "competition", roomId: "main", description: "The best teams pitch live. Everyone watches, the jury decides.", facilitatorIds: ["f07"] },
  { id: "d3-wellbeing", day: 3, start: "16:15", end: "17:15", title: "Wellbeing & reflection", kind: "workshop", roomId: "breakout-c", description: "A calmer session to reflect on what you learned so far.", facilitatorIds: ["f08"] },
  { id: "d3-prep", day: 3, start: "17:15", end: "19:00", title: "Free time & gala prep", kind: "logistics", roomId: "lobby", description: "Rest, get ready and meet in the lobby before the gala." },
  { id: "d3-gala", day: 3, start: "19:30", end: "23:00", title: "Winter gala", kind: "social", roomId: "main", description: "Dress up. Awards, dinner and a party in the main hall." },

  // Day 4 · Sun 17 Jan
  { id: "d4-breakfast", day: 4, start: "08:30", end: "09:30", title: "Breakfast & checkout", kind: "meal", roomId: "dining", description: "Pack up, eat and bring your things to the lobby." },
  { id: "d4-planning", day: 4, start: "09:45", end: "11:15", title: "Action planning workshop", kind: "workshop", roomId: "breakout-a", description: "Turn four days of ideas into a plan for your local committee.", facilitatorIds: ["f03", "f06"] },
  { id: "d4-closing", day: 4, start: "11:30", end: "13:00", title: "Closing plenary & announcements", kind: "plenary", roomId: "main", description: "Competition results, key decisions and what happens next.", facilitatorIds: ["f01", "f02"] },
  { id: "d4-lunch", day: 4, start: "13:00", end: "14:30", title: "Farewell lunch", kind: "meal", roomId: "dining", description: "One last meal together before everyone heads home." },
  { id: "d4-depart", day: 4, start: "14:30", end: "18:00", title: "Departures", kind: "logistics", roomId: "lobby", description: "Safe travels. Check the winter road notes in the FAQ before you leave." },
];
