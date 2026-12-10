import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SESSIONS } from "../data/agenda";
import { EVENT } from "../data/event";
import { FACILITATORS, TRACKS } from "../data/facilitators";
import type { Facilitator, Track } from "../types";
import { ComingSoon } from "./ComingSoon";
import { EyeAvatar } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

function tilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2)}deg`);
}
function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function Facilitators(props: { focusId: string | null; nonce: number }) {
  if (EVENT.comingSoon.facilitators) {
    return (
      <section id="facilitators" className="section">
        <div className="container">
          <SectionHead
            eyebrow="Facilitators"
            title={
              <>
                Meet your
                <br />
                facis.
              </>
            }
            lead="The people leading plenaries, workshops and the case competition are being confirmed now."
          />
          <ComingSoon
            title="Facis are coming soon."
            body={`Names, topics and sessions will be announced here and on @${EVENT.instagram}. Turn on post notifications so you do not miss the reveal.`}
          />
        </div>
      </section>
    );
  }
  return <FacilitatorsList {...props} />;
}

function FacilitatorsList({ focusId, nonce }: { focusId: string | null; nonce: number }) {
  const [track, setTrack] = useState<Track | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useMemo(() => FACILITATORS.filter((f) => track === "All" || f.track === track), [track]);

  // Arrive from the agenda: clear filters, open and scroll to the card.
  useEffect(() => {
    if (!focusId) return;
    setTrack("All");
    setOpenId(focusId);
    const t = window.setTimeout(() => {
      document.getElementById(`faci-${focusId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [focusId, nonce]);

  return (
    <section id="facilitators" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Facilitators"
          title={
            <>
              Meet your
              <br />
              facis.
            </>
          }
          lead="The people leading plenaries, workshops and the case competition. Filter by track and open a card to read more."
        />

        <Reveal className="chips chips--center" delay={40}>
          {(["All", ...TRACKS] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`chip chip-btn ${track === t ? "is-on" : ""}`}
              aria-pressed={track === t}
              onClick={() => setTrack(t)}
            >
              {t}
            </button>
          ))}
        </Reveal>

        <ul className="card-grid faci-grid">
          {list.map((f, i) => (
            <FaciCard
              key={f.id}
              f={f}
              index={FACILITATORS.indexOf(f) + 1}
              delay={i * 50}
              isOpen={openId === f.id}
              highlight={focusId === f.id}
              nonce={nonce}
              onToggle={() => setOpenId(openId === f.id ? null : f.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaciCard({
  f,
  index,
  delay,
  isOpen,
  highlight,
  nonce,
  onToggle,
}: {
  f: Facilitator;
  index: number;
  delay: number;
  isOpen: boolean;
  highlight: boolean;
  nonce: number;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const sessions = SESSIONS.filter((s) => s.facilitatorIds?.includes(f.id));

  useEffect(() => {
    if (!highlight || !ref.current) return;
    ref.current.classList.remove("pulse");
    void ref.current.offsetWidth; // restart animation
    ref.current.classList.add("pulse");
  }, [highlight, nonce]);

  return (
    <li
      ref={ref}
      id={`faci-${f.id}`}
      className={`person track-${f.track.toLowerCase()} ${isOpen ? "is-open" : ""}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      onPointerMove={tilt}
      onPointerLeave={untilt}
    >
      <div className="person-visual">
        {f.photo ? <img src={f.photo} alt={f.name} loading="lazy" /> : <EyeAvatar label={`${f.name} avatar`} />}
        <span className="person-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="person-track">{f.track}</span>
      </div>
      <div className="person-body">
        <h3>{f.name}</h3>
        <p className="person-role">{f.role}</p>
        <p className="person-topic">{f.topic}</p>
        <button type="button" className="more" aria-expanded={isOpen} aria-controls={`bio-${f.id}`} onClick={onToggle}>
          {isOpen ? "Close" : "Read more"}
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div id={`bio-${f.id}`} className="person-more" hidden={!isOpen}>
          <p>{f.bio}</p>
          {sessions.length > 0 && (
            <ul>
              {sessions.map((s) => (
                <li key={s.id}>
                  Day {s.day} · {s.start} · {s.title}
                </li>
              ))}
            </ul>
          )}
          {f.instagram && (
            <a href={`https://www.instagram.com/${f.instagram}/`} target="_blank" rel="noreferrer">
              @{f.instagram}
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
