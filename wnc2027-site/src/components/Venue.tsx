import { useMemo, useState, type KeyboardEvent } from "react";
import { DAYS, KIND_META, SESSIONS } from "../data/agenda";
import { EVENT } from "../data/event";
import { PACKING, ROOMS, VENUE } from "../data/venue";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Room } from "../types";
import { ComingSoon } from "./ComingSoon";
import { Reveal, SectionHead } from "./Reveal";

/** Sample floor plan geometry, one entry per Room in data/venue.ts */
const PLAN: Record<string, { x: number; y: number; w: number; h: number; label: string }> = {
  main: { x: 24, y: 24, w: 300, h: 196, label: "Main Hall" },
  "breakout-a": { x: 344, y: 24, w: 120, h: 92, label: "Breakout A" },
  "breakout-b": { x: 484, y: 24, w: 112, h: 92, label: "Breakout B" },
  "breakout-c": { x: 344, y: 128, w: 252, h: 92, label: "Breakout C" },
  dining: { x: 24, y: 246, w: 210, h: 110, label: "Dining Hall" },
  lobby: { x: 254, y: 246, w: 150, h: 110, label: "Lobby" },
  lounge: { x: 424, y: 246, w: 172, h: 110, label: "Lounge" },
};

type Tab = "getting" | "stay" | "pack";

const TABS: { id: Tab; label: string }[] = [
  { id: "getting", label: "Getting here" },
  { id: "stay", label: "Where to stay" },
  { id: "pack", label: "Pack for winter" },
];

export function Venue({ roomId, onRoomChange }: { roomId: string; onRoomChange: (id: string) => void }) {
  const soon = EVENT.comingSoon.venue;
  const [tab, setTab] = useState<Tab>("getting");
  const [checked, setChecked] = useLocalStorage<string[]>("wnc27-packing", []);
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]!;

  const roomSessions = useMemo(
    () =>
      SESSIONS.filter((s) => s.roomId === room.id).sort(
        (a, b) => a.day - b.day || a.start.localeCompare(b.start),
      ),
    [room.id],
  );

  const done = checked.filter((id) => PACKING.some((p) => p.id === id)).length;
  const pct = Math.round((done / PACKING.length) * 100);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE.mapsQuery)}`;

  const tabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length]!;
    setTab(next.id);
    document.getElementById(`venue-tab-${next.id}`)?.focus();
  };

  return (
    <section id="venue" className="section section--tint">
      <div className="container">
        <SectionHead
          eyebrow="Venue"
          title={
            <>
              Where it
              <br />
              happens.
            </>
          }
          lead={
            soon
              ? `WNC 2027 takes place in ${VENUE.area}. The exact venue will be announced soon, here is how you will get there.`
              : "Explore the floor plan. Pick a room to see what is happening in it across the four days."
          }
        />

        {soon ? (
          <div className="venue-grid venue-grid--soon">
            <Reveal className="venue-card">
              <p className="eyebrow eyebrow--blue">The venue</p>
              <h3 className="venue-name">{VENUE.name}</h3>
              <p className="venue-area">{VENUE.area}</p>
              <p className="venue-address">{VENUE.address}</p>
              <p className="eyebrow eyebrow--blue">Getting there</p>
              <ul className="chips ways">
                {VENUE.getting.map((g) => (
                  <li key={g.title} className="chip">
                    {g.title}
                  </li>
                ))}
              </ul>
            </Reveal>
            <ComingSoon
              title="Venue coming soon."
              body={`We will share the venue, the address, a map and the floor plan here and on @${EVENT.instagram} once everything is confirmed.`}
            />
          </div>
        ) : (
        <div className="venue-grid">
          <Reveal className="venue-card">
            <p className="eyebrow eyebrow--blue">The venue</p>
            <h3 className="venue-name">{VENUE.name}</h3>
            <p className="venue-area">{VENUE.area}</p>
            <p className="venue-address">{VENUE.address}</p>
            <ul className="highlights">
              {VENUE.highlights.map((h) => (
                <li key={h.label}>
                  <span>{h.label}</span>
                  <strong>{h.value}</strong>
                </li>
              ))}
            </ul>
            <a className="btn btn-solid" href={mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Reveal>

          <Reveal className="plan-card" delay={90}>
            <div className="plan-head">
              <p className="eyebrow eyebrow--blue">Floor plan</p>
              <span className="plan-note">Sample layout</span>
            </div>
            <svg viewBox="0 0 620 380" className="plan" role="group" aria-label="Venue floor plan. Select a room.">
              <rect x="1" y="1" width="618" height="378" rx="18" className="plan-outline" />
              {ROOMS.map((r) => {
                const g = PLAN[r.id];
                if (!g) return null;
                const on = r.id === room.id;
                return (
                  <g
                    key={r.id}
                    className={`plan-room ${on ? "is-on" : ""} plan-${r.kind}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={on}
                    aria-label={r.name}
                    onClick={() => onRoomChange(r.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onRoomChange(r.id);
                      }
                    }}
                  >
                    <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="12" />
                    <text x={g.x + g.w / 2} y={g.y + g.h / 2} textAnchor="middle" dominantBaseline="middle">
                      {g.label}
                    </text>
                  </g>
                );
              })}
              <g className="plan-entrance" aria-hidden="true">
                <path d="M304 367l25 0m0 0l-6-5m6 5l-6 5" />
                <text x="340" y="371">ENTRANCE</text>
              </g>
            </svg>
          </Reveal>

          <Reveal className="room-card" delay={140}>
            <RoomPanel room={room} />
            {roomSessions.length === 0 ? (
              <p className="room-empty">Nothing scheduled in this room.</p>
            ) : (
              <ul className="room-sessions">
                {roomSessions.map((s) => {
                  const d = DAYS.find((x) => x.id === s.day);
                  return (
                    <li key={s.id} className={`kind-${s.kind}`}>
                      <span className="rs-time">
                        {d?.label.split(" ").slice(0, 1)} {s.start}
                      </span>
                      <span className="rs-title">{s.title}</span>
                      <span className={`badge badge-${s.kind}`}>{KIND_META[s.kind].label}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>
        </div>
        )}

        <Reveal className="info-tabs" delay={60}>
          <div className="tab-row" role="tablist" aria-label="Travel and packing" onKeyDown={tabKey}>
            {TABS.map((t) => (
              <button
                key={t.id}
                id={`venue-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls={`venue-panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                className={`tab ${tab === t.id ? "is-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
                {t.id === "pack" && <span className="tab-count">{done}/{PACKING.length}</span>}
              </button>
            ))}
          </div>

          <div id={`venue-panel-${tab}`} role="tabpanel" aria-labelledby={`venue-tab-${tab}`} className="tab-panel">
            {tab === "getting" && <InfoList items={VENUE.getting} />}
            {tab === "stay" && <InfoList items={VENUE.stay} />}
            {tab === "pack" && (
              <div className="pack">
                <div className="pack-progress" aria-live="polite">
                  <div className="ring" style={{ "--p": pct } as React.CSSProperties}>
                    <span>{pct}%</span>
                  </div>
                  <div>
                    <strong>{done === PACKING.length ? "Packed. See you there." : "Packing checklist"}</strong>
                    <p>Saved on this device. Expect cold: Mongolian winter nights can fall well below −20 °C.</p>
                  </div>
                  {done > 0 && (
                    <button type="button" className="chip-clear" onClick={() => setChecked([])}>
                      Reset
                    </button>
                  )}
                </div>
                <ul className="pack-list">
                  {PACKING.map((p) => {
                    const on = checked.includes(p.id);
                    return (
                      <li key={p.id}>
                        <label className={on ? "is-on" : ""}>
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => setChecked((prev) => (on ? prev.filter((x) => x !== p.id) : [...prev, p.id]))}
                          />
                          <span className="box" aria-hidden="true">
                            <svg viewBox="0 0 16 16">
                              <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span className="pack-text">
                            <span className="pack-label">{p.label}</span>
                            {p.hint && <small>{p.hint}</small>}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RoomPanel({ room }: { room: Room }) {
  return (
    <>
      <p className="eyebrow eyebrow--blue">{room.kind === "hall" ? "Main space" : room.kind === "breakout" ? "Workshop room" : "Service area"}</p>
      <h3 className="room-name">{room.name}</h3>
      <p className="room-note">
        {room.note}
        {room.capacity ? <strong>Up to {room.capacity} people</strong> : null}
      </p>
    </>
  );
}

function InfoList({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <ul className="info-list">
      {items.map((it, i) => (
        <li key={it.title}>
          <span className="info-n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h4>{it.title}</h4>
            <p>{it.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
