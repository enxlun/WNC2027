import { useMemo, useState, type PointerEvent } from "react";
import { COMMITTEE, TEAMS } from "../data/committee";
import { EVENT } from "../data/event";
import type { CommitteeMember, CommitteeTeam } from "../types";
import { Carousel, MysteryCard } from "./Carousel";
import { Roll } from "./Roll";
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

const SOON_COUNT = 7;

export function Committee() {
  if (EVENT.comingSoon.committee) {
    return (
      <section id="committee" className="section section--blue">
        <div className="container">
          <SectionHead
            eyebrow="CC · Conference committee"
            title={
              <>
                The people
                <br />
                behind it.
              </>
            }
            lead={`Members of ${EVENT.org} are putting WNC 2027 together. The full conference committee will be introduced soon.`}
          />
          <Reveal delay={60}>
            <Carousel label="Conference committee, coming soon" tone="blue">
              {Array.from({ length: SOON_COUNT }, (_, i) => (
                <MysteryCard key={i} index={i + 1} label="CC member" />
              ))}
            </Carousel>
          </Reveal>
          <Reveal className="carousel-note carousel-note--blue" delay={80}>
            <p>Got a question before then? Message @{EVENT.instagram} and the right person will get back to you.</p>
            <a className="btn btn-light" href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
              <Roll>Follow @{EVENT.instagram}</Roll>
            </a>
          </Reveal>
        </div>
      </section>
    );
  }
  return <CommitteeList />;
}

function CommitteeList() {
  const [team, setTeam] = useState<CommitteeTeam | "All">("All");
  const members = useMemo(() => COMMITTEE.filter((m) => team === "All" || m.team === team), [team]);

  return (
    <section id="committee" className="section section--blue">
      <div className="container">
        <SectionHead
          eyebrow="CC · Conference committee"
          title={
            <>
              The people
              <br />
              behind it.
            </>
          }
          lead={`${COMMITTEE.length} members of ${EVENT.org} organise WNC 2027. Got a question? Find the right team below, or message @${EVENT.instagram}.`}
        />

        <Reveal className="chips chips--center chips--inverse" delay={40}>
          {(["All", ...TEAMS] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`chip chip-btn ${team === t ? "is-on" : ""}`}
              aria-pressed={team === t}
              onClick={() => setTeam(t)}
            >
              {t}
            </button>
          ))}
        </Reveal>

        <Reveal delay={60}>
          <Carousel key={team} label="Conference committee" tone="blue">
            {members.map((m) => (
              <Member key={m.id} m={m} />
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}

function Member({ m }: { m: CommitteeMember }) {
  return (
    <article className="person person--cc" onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="person-visual">
        {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <EyeAvatar label={`${m.name} avatar`} />}
        <span className="person-track">{m.team}</span>
      </div>
      <div className="person-body">
        <h3>{m.name}</h3>
        <p className="person-role">{m.role}</p>
        <p className="person-topic">{m.blurb}</p>
        {m.instagram && (
          <a className="person-ig" href={`https://www.instagram.com/${m.instagram}/`} target="_blank" rel="noreferrer">
            @{m.instagram}
          </a>
        )}
      </div>
    </article>
  );
}
