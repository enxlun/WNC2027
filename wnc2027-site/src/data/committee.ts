import type { CommitteeMember, CommitteeTeam } from "../types";

export const TEAMS: CommitteeTeam[] = ["Core", "Programme", "Experience", "Partnerships", "Communications"];

/** Sample conference committee (CC). Replace with the real team and add `photo` URLs. */
export const COMMITTEE: CommitteeMember[] = [
  { id: "c01", name: "Name Surname", role: "Conference President", team: "Core", blurb: "Leads the whole conference and is the first call for anything big." },
  { id: "c02", name: "Name Surname", role: "Vice President, Operations", team: "Core", blurb: "Keeps logistics, venue and timelines on track." },
  { id: "c03", name: "Name Surname", role: "Programme Lead", team: "Programme", blurb: "Owns the agenda, plenaries and workshop tracks." },
  { id: "c04", name: "Name Surname", role: "Faci Coordinator", team: "Programme", blurb: "Looks after facilitators before and during the conference." },
  { id: "c05", name: "Name Surname", role: "Delegate Experience Lead", team: "Experience", blurb: "Registration, accommodation, meals and the gala." },
  { id: "c06", name: "Name Surname", role: "Logistics Coordinator", team: "Experience", blurb: "Transport, rooms and everything that needs to move." },
  { id: "c07", name: "Name Surname", role: "Partnerships Lead", team: "Partnerships", blurb: "Brings in the partners and sponsors that make WNC possible." },
  { id: "c08", name: "Name Surname", role: "Finance Coordinator", team: "Partnerships", blurb: "Budget, fees and payments." },
  { id: "c09", name: "Name Surname", role: "Communications Lead", team: "Communications", blurb: "Runs @wnc2027 and every announcement you see." },
  { id: "c10", name: "Name Surname", role: "Content & Design", team: "Communications", blurb: "Photos, video and the look of WNC 2027." },
];
