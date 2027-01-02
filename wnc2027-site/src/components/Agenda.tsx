import { useMemo, useState, type KeyboardEvent } from "react";
import { DAYS, KIND_META, SESSIONS } from "../data/agenda";
import { EVENT } from "../data/event";
import { FACILITATORS } from "../data/facilitators";
import { ROOMS } from "../data/venue";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { formatDuration, minutesBetween, sessionWindow } from "../lib/time";
import type { Session, SessionKind } from "../types";
import { KnotFrame } from "./Knot";
import { Reveal, SectionHead } from "./Reveal";
import { Roll } from "./Roll";

const KINDS = Object.keys(KIND_META) as SessionKind[];
const roomName = (id: string) => ROOMS.find((r) => r.id === id)?.name ?? id;
const faciName = (id: string) => FACILITATORS.find((f) => f.id === id);

interface AgendaProps {
  onRoom: (roomId: string) => void;
  onFaci: (faciId: string) => void;
}

export function Agenda(props: AgendaProps) {
  return EVENT.comingSoon.agenda ? <AgendaSoon /> : <AgendaFull {...props} />;
}

/** Shown while EVENT.comingSoon.agenda is true: the four dates, and a "coming soon" note. */
function AgendaSoon() {
  return (
    <section id="agenda" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Agenda · Coming soon"
          title={
            <>
              The plan,
              <br />
              day by day.
            </>
          }
          lead={`Four days and ${EVENT.expectedSessions}+ sessions, ${EVENT.dateLabel}. The full programme is being finalised and will be released here soon.`}
        />
        <ol className="dates">
          {DAYS.map((d, i) => (
            <Reveal as="li" key={d.id} delay={i * 80}>
              <KnotFrame corner="tr" className="knot-date" />
              <span className="date-day">Day {d.id}</span>
              <strong className="date-n">{Number(d.date.slice(-2))}</strong>
              <span className="date-label">{new Date(d.date).toLocaleDateString("en", { weekday: "long", timeZone: "UTC" })}</span>
            </Reveal>
          ))}
        </ol>
        <Reveal className="dates-note">
          <p>
            <span className="soon-pill">
              <span className="soon-dot" aria-hidden="true" />
              Coming soon
            </span>
            Sessions, times and rooms will be released here and on @{EVENT.instagram}.
          </p>
          <a className="btn btn-solid" href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
            <Roll>Follow @{EVENT.instagram}</Roll>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function AgendaFull({ onRoom, onFaci }: AgendaProps) {
  const [day, setDay] = useState<number>(1);
  const [kinds, setKinds] = useState<SessionKind[]>([]);
  const [onlyMine, setOnlyMine] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [saved, setSaved] = useLocalStorage<string[]>("wnc27-saved-sessions", []);
  const now = Date.now();

  const currentDay = DAYS.find((d) => d.id === day) ?? DAYS[0]!;

  const visible = useMemo(
    () =>
      SESSIONS.filter((s) => s.day === day)
        .filter((s) => kinds.length === 0 || kinds.includes(s.kind))
        .filter((s) => !onlyMine || saved.includes(s.id))
        .sort((a, b) => a.start.localeCompare(b.start)),
    [day, kinds, onlyMine, saved],
  );

  const toggleKind = (k: SessionKind) => setKinds((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  const toggleSaved = (id: string) => setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const idx = DAYS.findIndex((d) => d.id === day);
    const next = DAYS[(idx + dir + DAYS.length) % DAYS.length]!;
    setDay(next.id);
    document.getElementById(`day-tab-${next.id}`)?.focus();
  };

  return (
    <section id="agenda" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Agenda"
          title={
            <>
              The plan,
              <br />
              day by day.
            </>
          }
          lead="Tap a session for details, star the ones you do not want to miss and your own schedule is saved on this device. Times are Mongolia time (UTC+8). This is a draft programme and may still change."
        />

        <Reveal className="agenda">
          <div className="day-tabs" role="tablist" aria-label="Conference days" onKeyDown={onTabKey}>
            {DAYS.map((d) => {
              const count = saved.filter((id) => SESSIONS.find((s) => s.id === id)?.day === d.id).length;
              return (
                <button
                  key={d.id}
                  id={`day-tab-${d.id}`}
                  role="tab"
                  type="button"
                  aria-selected={day === d.id}
                  aria-controls="agenda-panel"
                  tabIndex={day === d.id ? 0 : -1}
                  className={`day-tab ${day === d.id ? "is-active" : ""}`}
                  onClick={() => setDay(d.id)}
                >
                  <span className="day-tab-n">Day {d.id}</span>
                  <span className="day-tab-date">{d.label}</span>
                  <span className="day-tab-theme">{d.theme}</span>
                  {count > 0 && <span className="day-tab-count">{count} ★</span>}
                </button>
              );
            })}
          </div>

          <div className="agenda-tools">
            <div className="chips" role="group" aria-label="Filter by session type">
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`chip chip-btn kind-${k} ${kinds.includes(k) ? "is-on" : ""}`}
                  aria-pressed={kinds.includes(k)}
                  onClick={() => toggleKind(k)}
                >
                  {KIND_META[k].label}
                </button>
              ))}
              {kinds.length > 0 && (
                <button type="button" className="chip-clear" onClick={() => setKinds([])}>
                  Clear
                </button>
              )}
            </div>
            <label className="switch">
              <input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} />
              <span className="switch-ui" aria-hidden="true" />
              <span>My schedule ({saved.length})</span>
            </label>
          </div>

          <div id="agenda-panel" role="tabpanel" aria-labelledby={`day-tab-${day}`} className="timeline">
            <p className="timeline-theme">
              <span>{currentDay.label}</span> · {currentDay.theme}
            </p>

            {visible.length === 0 ? (
              <div className="empty">
                <p>{onlyMine ? "You have not starred anything on this day yet." : "No sessions match these filters."}</p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setKinds([]);
                    setOnlyMine(false);
                  }}
                >
                  Show everything
                </button>
              </div>
            ) : (
              <ol className="sessions">
                {visible.map((s) => (
                  <SessionRow
                    key={s.id}
                    session={s}
                    isOpen={open === s.id}
                    isSaved={saved.includes(s.id)}
                    status={sessionStatus(currentDay, s, now)}
                    onOpen={() => setOpen(open === s.id ? null : s.id)}
                    onSave={() => toggleSaved(s.id)}
                    onRoom={onRoom}
                    onFaci={onFaci}
                  />
                ))}
              </ol>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type Status = "live" | "next" | "past" | "later";

function sessionStatus(day: (typeof DAYS)[number], s: Session, now: number): Status {
  const w = sessionWindow(day, s);
  if (now >= w.start && now <= w.end) return "live";
  if (now > w.end) return "past";
  return w.start - now < 3600_000 ? "next" : "later";
}

interface RowProps {
  session: Session;
  isOpen: boolean;
  isSaved: boolean;
  status: Status;
  onOpen: () => void;
  onSave: () => void;
  onRoom: (roomId: string) => void;
  onFaci: (faciId: string) => void;
}

function SessionRow({ session: s, isOpen, isSaved, status, onOpen, onSave, onRoom, onFaci }: RowProps) {
  const panelId = `panel-${s.id}`;
  return (
    <li className={`session kind-${s.kind} ${isOpen ? "is-open" : ""} ${status === "past" ? "is-past" : ""}`}>
      <div className="session-time">
        <strong>{s.start}</strong>
        <span>{s.end}</span>
      </div>
      <div className="session-main">
        <div className="session-top">
          <button type="button" className="session-title" aria-expanded={isOpen} aria-controls={panelId} onClick={onOpen}>
            {s.title}
            <svg viewBox="0 0 12 12" aria-hidden="true" className="chev">
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className={`star ${isSaved ? "is-on" : ""}`}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${s.title} from my schedule` : `Add ${s.title} to my schedule`}
            onClick={onSave}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z" />
            </svg>
          </button>
        </div>
        <div className="session-meta">
          <span className={`badge badge-${s.kind}`}>{KIND_META[s.kind].label}</span>
          {status === "live" && <span className="badge badge-live">Live now</span>}
          {status === "next" && <span className="badge badge-next">Up next</span>}
          {!EVENT.comingSoon.venue && (
            <button type="button" className="room-link" onClick={() => onRoom(s.roomId)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.5 8.5 4.5 8.5S12.5 9.2 12.5 6A4.5 4.5 0 0 0 8 1.5zm0 6.2A1.7 1.7 0 1 1 8 4.3a1.7 1.7 0 0 1 0 3.4z" />
              </svg>
              {roomName(s.roomId)}
            </button>
          )}
          <span className="dur">{formatDuration(minutesBetween(s.start, s.end))}</span>
        </div>

        <div id={panelId} className="session-panel" hidden={!isOpen}>
          <p>{s.description}</p>
          {!EVENT.comingSoon.facilitators && s.facilitatorIds && s.facilitatorIds.length > 0 && (
            <p className="session-faci">
              <span>With</span>
              {s.facilitatorIds.map((id) => {
                const f = faciName(id);
                return f ? (
                  <button key={id} type="button" className="chip chip-btn" onClick={() => onFaci(id)}>
                    {f.name}
                  </button>
                ) : null;
              })}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
