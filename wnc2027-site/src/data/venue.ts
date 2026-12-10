import type { PackingItem, Room } from "../types";

/**
 * Venue details. While EVENT.comingSoon.venue is true only `area` and `getting` are shown.
 * Fill in name, address and mapsQuery once the venue is confirmed.
 */
export const VENUE = {
  name: "Venue coming soon",
  area: "Mongolia",
  address: "The exact venue and address will be announced on @wnc2027.",
  mapsQuery: "Mongolia",
  highlights: [
    { label: "Main hall", value: "All plenaries & the gala" },
    { label: "Breakouts", value: "3 workshop rooms" },
    { label: "Heating", value: "Indoors, all day" },
    { label: "Wi-Fi", value: "Free for delegates" },
  ],
  getting: [
    { title: "On foot", body: "Staying close by? Walking is the easiest way in. Pavements get icy in January, so wear non-slip boots and give yourself a few extra minutes." },
    { title: "By car or taxi", body: "Come by car or grab a taxi (a taxi app works well). Winter traffic is slow, so leave early, especially on the first and last day." },
    { title: "By bus", body: "Public buses are the cheapest way to get there. We will share the nearest stop and routes as soon as the venue is announced." },
  ],
  stay: [
    { title: "Delegate accommodation", body: "Details of rooms, sharing and check-in time will be confirmed to registered delegates." },
    { title: "Arriving early or staying late?", body: "Ask the CC through Instagram and we will share nearby options." },
  ],
} as const;

export const ROOMS: Room[] = [
  { id: "main", name: "Main Hall", kind: "hall", capacity: 350, note: "Plenaries, case competition and the winter gala." },
  { id: "breakout-a", name: "Breakout A", kind: "breakout", capacity: 80, note: "Workshop room." },
  { id: "breakout-b", name: "Breakout B", kind: "breakout", capacity: 80, note: "Workshop room." },
  { id: "breakout-c", name: "Breakout C", kind: "breakout", capacity: 60, note: "Quiet room for reflection sessions." },
  { id: "dining", name: "Dining Hall", kind: "service", note: "Breakfast, lunch and dinner." },
  { id: "lobby", name: "Lobby & Registration", kind: "service", note: "Check-in, info desk, coat storage." },
  { id: "lounge", name: "Lounge", kind: "service", note: "Icebreaker night, rest area and photo corner." },
];

export const PACKING: PackingItem[] = [
  { id: "coat", label: "A proper winter coat", hint: "Mongolian winter nights can fall below −25 °C." },
  { id: "layers", label: "Thermal base layers" },
  { id: "boots", label: "Insulated, non-slip boots", hint: "Pavements get icy." },
  { id: "hat", label: "Hat, gloves and a scarf" },
  { id: "id", label: "ID / passport and your confirmation" },
  { id: "charger", label: "Phone charger & power bank", hint: "Cold drains batteries fast." },
  { id: "gala", label: "Something nice for the winter gala" },
  { id: "bottle", label: "Reusable bottle" },
  { id: "meds", label: "Any personal medication" },
  { id: "bag", label: "A light bag for workshops" },
];
