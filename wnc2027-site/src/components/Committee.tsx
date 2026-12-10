import { useMemo, useState, type CSSProperties, type PointerEvent } from "react";
import { COMMITTEE, TEAMS } from "../data/committee";
import { EVENT } from "../data/event";
import type { CommitteeMember, CommitteeTeam } from "../types";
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
          <ComingSoon
            tone="blue"
            title="The CC team is coming soon."
            body={`Got a question before then? Message @${EVENT.instagram} and the right person will get back to you.`}
          />
        </div>
      </section>
    );
  }
  return <CommitteeList />;
}

function CommitteeList() {
  const [team, setTeam] = useState<CommitteeTeam | "All">("All");
  const groups = useMemo(
    () =>
      TEAMS.filter((t) => team === "All" || t === team)
        .map((t) => ({ team: t, members: COMMITTEE.filter((m) => m.team === t) }))
        .filter((g) => g.members.length > 0),
    [team],
  );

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

        <div className="teams">
          {groups.map((g) => (
            <div key={g.team} className="team">
              <h3 className="team-name">
                {g.team}
                <span>{g.members.length}</span>
              </h3>
              <ul className="card-grid cc-grid">
                {g.members.map((m, i) => (
                  <Member key={m.id} m={m} delay={i * 60} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Member({ m, delay }: { m: CommitteeMember; delay: number }) {
  return (
    <li className="person person--cc" style={{ "--delay": `${delay}ms` } as CSSProperties} onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="person-visual">
        {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <EyeAvatar label={`${m.name} avatar`} />}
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
    </li>
  );
}
