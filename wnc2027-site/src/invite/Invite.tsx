import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { EyeAvatar, WMark, Wordmark } from "../components/Logo";
import { RegisterButton, Ticket, TierTrack } from "../components/Register";
import { Roll } from "../components/Roll";
import { EVENT, OPEN_TIER } from "../data/event";

/**
 * /invite: the e-mail invitation. An envelope sealed with the WNC eye; tap it and the seal pops,
 * the flap folds back, the letter slides out and unfolds into the full invitation.
 * The logo leads to the main site. The main site never links back here.
 */
type Phase = "closed" | "opening" | "out" | "open";

/** The main WNC site, on the same app (relative so it also works from a sub-path) */
const HOME = "../";

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Invite() {
  const [phase, setPhase] = useState<Phase>("closed");
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const open = () => {
    if (phase !== "closed") return;
    if (prefersReduced()) {
      setPhase("open");
      return;
    }
    setPhase("opening"); // seal pops, flap folds back, letter slides up
    timers.current.push(window.setTimeout(() => setPhase("out"), 2000)); // envelope drops away
    timers.current.push(window.setTimeout(() => setPhase("open"), 2650)); // letter unfolds
  };

  const replay = () => {
    clear();
    window.scrollTo({ top: 0 });
    setPhase("closed");
  };

  useEffect(() => clear, []);

  // No scrolling while the envelope is on screen.
  useEffect(() => {
    document.documentElement.classList.toggle("invite-locked", phase !== "open");
  }, [phase]);

  return (
    <div className={`invite is-${phase}`}>
      <Snow />

      <header className="inv-top">
        <a href={HOME} className="inv-logo" aria-label="Go to the WNC 2027 website">
          <WMark />
          <span className="inv-logo-text">
            WNC<span>2027</span>
          </span>
        </a>
      </header>

      {phase !== "open" ? (
        <div className="inv-stage">
          <p className="inv-kicker">
            <span className="soon-dot" aria-hidden="true" />
            You have mail
          </p>

          <div className="env-wrap">
            <button type="button" className="env" onClick={open} aria-label="Open the invitation" disabled={phase !== "closed"}>
              <span className="env-back" />
              <span className="env-letter">
                <span className="env-letter-k">{EVENT.name}</span>
                <span className="env-letter-t">You're invited</span>
                <span className="env-letter-lines" />
              </span>
              <span className="env-front">
                <span className="env-addr">
                  <span>To</span> You
                  <br />
                  <span>From</span> {EVENT.org}
                </span>
                <span className="env-stamp">
                  <EyeAvatar label="" />
                  <span>WNC · 2027</span>
                </span>
              </span>
              <span className="env-flap" />
              <span className="env-seal">
                <WMark />
              </span>
            </button>
          </div>

          <p className="inv-hint">Tap the envelope to open</p>
        </div>
      ) : (
        <Letter onReplay={replay} />
      )}
    </div>
  );
}

function Letter({ onReplay }: { onReplay: () => void }) {
  const line = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <main className="letter-wrap">
      <article className="letter" aria-labelledby="letter-title">
        <a href={HOME} className="letter-logo l-line" style={line(0)} aria-label="Go to the WNC 2027 website">
          <Wordmark />
        </a>

        <p className="l-eyebrow l-line" style={line(1)}>
          Invitation · {EVENT.fullName}
        </p>
        <h1 id="letter-title" className="l-title l-line" style={line(2)}>
          You're
          <br />
          <span className="l-title-u">
            invited.
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 16C60 6 120 4 170 9s96 8 126 2" />
            </svg>
          </span>
        </h1>

        <p className="l-greet l-line" style={line(3)}>
          Dear friend,
        </p>
        <p className="l-body l-line" style={line(4)}>
          {EVENT.org} warmly invites you to <strong>{EVENT.fullName}</strong>: four days where Mongolia's young leaders
          come together in one room, one winter, to learn, decide and celebrate the year ahead.
        </p>

        <dl className="l-details l-line" style={line(5)}>
          <div>
            <dt>When</dt>
            <dd>{EVENT.dateLabel}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{EVENT.place} · venue announced soon</dd>
          </div>
          <div>
            <dt>Hosted by</dt>
            <dd>{EVENT.org}</dd>
          </div>
        </dl>

        <div className="l-line l-ticket" style={line(6)}>
          <Ticket delay={700} />
        </div>
        <div className="l-line" style={line(7)}>
          <TierTrack />
        </div>

        <div className="l-cta l-line" style={line(8)}>
          {!OPEN_TIER && <RegisterButton className="btn btn-solid btn-lg" label="Register now" />}
          <a className="btn btn-ghost btn-lg" href={HOME}>
            <Roll>Explore WNC 2027</Roll>
          </a>
        </div>

        <p className="l-sign l-line" style={line(9)}>
          See you this winter,
          <br />
          <strong>The WNC 2027 Conference Committee</strong>
          <br />
          {EVENT.org}
        </p>
      </article>

      <footer className="inv-foot">
        <a href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
          @{EVENT.instagram}
        </a>
        <span aria-hidden="true">·</span>
        <button type="button" onClick={onReplay}>
          Close the envelope again
        </button>
      </footer>
    </main>
  );
}

/** Light snowfall behind everything. Positions are fixed per flake so it looks the same on every render. */
function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        left: (i * 37 + 11) % 100,
        size: 3 + ((i * 7) % 6),
        dur: 9 + ((i * 13) % 9),
        delay: -((i * 29) % 17),
        drift: ((i % 5) - 2) * 14,
        o: 0.35 + ((i * 3) % 5) / 10,
      })),
    [],
  );
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.o,
              animationDuration: `${f.dur}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
