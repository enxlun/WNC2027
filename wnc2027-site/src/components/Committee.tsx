import type { PointerEvent } from "react";
import { COMMITTEE, COMMITTEE_SIZE } from "../data/committee";
import { EVENT } from "../data/event";
import type { CommitteePoster } from "../types";
import { Carousel, MysteryCard } from "./Carousel";
import { KnotFrame } from "./Knot";
import { Roll } from "./Roll";
import { Reveal, SectionHead } from "./Reveal";

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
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
const TITLE = (
  <>
    The people
    <br />
    behind it.
  </>
);

export function Committee() {
  if (EVENT.comingSoon.committee) {
    return (
      <section id="committee" className="section section--blue">
        <KnotFrame corner="tr" className="knot-section" />
        <KnotFrame corner="bl" className="knot-section" />
        <div className="container">
          <SectionHead
            eyebrow="CC · Conference committee"
            title={TITLE}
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

  return (
    <section id="committee" className="section section--blue">
      <KnotFrame corner="tr" className="knot-section" />
      <KnotFrame corner="bl" className="knot-section" />
      <div className="container">
        <SectionHead
          eyebrow="CC · Meet the conference committee"
          title={TITLE}
          lead={`${COMMITTEE_SIZE} members of ${EVENT.org} are putting WNC 2027 together. Swipe through the team, and message @${EVENT.instagram} with any question.`}
        />
        <Reveal delay={60}>
          {/* The first poster (the CCP) opens in the centre */}
          <Carousel label="Conference committee" tone="blue" className="carousel--posters">
            {COMMITTEE.map((p) => (
              <Poster key={p.id} p={p} />
            ))}
          </Carousel>
        </Reveal>
        <Reveal className="slogan" delay={80}>
          <p>{EVENT.slogan}.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Poster({ p }: { p: CommitteePoster }) {
  const names = p.names.join(" and ");
  return (
    <figure className="cc-poster" onPointerMove={tilt} onPointerLeave={untilt}>
      <img
        src={p.image}
        alt={`${names}, ${p.role}`}
        width={880}
        height={1100}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </figure>
  );
}
