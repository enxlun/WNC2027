import { DAYS } from "../data/agenda";
import { EVENT } from "../data/event";
import { FACILITATORS } from "../data/facilitators";
import { useCountUp } from "../hooks/useCountUp";
import { useInView } from "../hooks/useInView";
import { KnotFrame } from "./Knot";
import { Reveal, SectionHead } from "./Reveal";
import { Star } from "./Star";

function Stat({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const n = useCountUp(value, inView);
  return (
    <div ref={ref} className="stat">
      <span className="stat-num">
        {n}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

const PILLARS = [
  { n: "01", title: "Learn", body: "Plenaries and workshop tracks on leadership, the movement and practical skills you can use at home." },
  { n: "02", title: "Connect", body: "Meet members from every local committee across Mongolia at meals, culture night and the winter gala." },
  { n: "03", title: "Decide", body: "Help shape the direction of AIESEC in Mongolia and leave with a plan for your own committee." },
];

export function About() {
  return (
    <section id="about" className="section section--blue">
      <Star className="star-about" />
      <div className="container">
        <SectionHead
          eyebrow="About WNC 2027"
          title={
            <>
              Four days.
              <br />
              One national
              <br />
              conference.
            </>
          }
          lead={`${EVENT.fullName} is the national gathering of ${EVENT.org}: four winter days in ${EVENT.place} for members, alumni and guests to learn together, meet each other and decide what comes next.`}
        />

        <Reveal className="stats" delay={80}>
          <Stat value={EVENT.expectedDelegates} suffix="+" label="Delegates expected" />
          <Stat value={DAYS.length} label="Days" />
          <Stat value={EVENT.expectedSessions} suffix="+" label="Sessions" />
          {!EVENT.comingSoon.facilitators && <Stat value={FACILITATORS.length} label="Facilitators" />}
        </Reveal>

        <div className="pillars">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} className="pillar" delay={i * 90}>
              <KnotFrame corner="tr" className="knot-pillar" />
              <span className="pillar-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
