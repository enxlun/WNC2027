import { useEffect, useState } from "react";
import { EVENT } from "../data/event";
import { useCountdown } from "../hooks/useCountdown";
import { Wordmark } from "./Logo";
import { Roll } from "./Roll";
import { RotatingWords } from "./RotatingWords";

const ROTATE = ["learn", "connect", "decide", "celebrate"] as const;

function Tile({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="cd-tile">
      <span className="cd-num" key={text}>
        {text}
      </span>
      <span className="cd-label">{label}</span>
    </div>
  );
}

export function Hero({ intro }: { intro: boolean }) {
  const cd = useCountdown(EVENT.startISO, EVENT.endISO);
  const [ready, setReady] = useState(!intro);

  useEffect(() => {
    if (!intro) return;
    const id = window.setTimeout(() => setReady(true), 3000);
    return () => window.clearTimeout(id);
  }, [intro]);

  return (
    <section id="home" className={`hero ${ready ? "is-ready" : ""}`}>
      <div className="hero-stage">
        <h1 className="sr-only">
          {EVENT.fullName}, {EVENT.org}
        </h1>
        <Wordmark animate={intro} className="hero-logo" />
      </div>

      <div className="hero-body">
        <p className="hero-kicker">
          <span>{EVENT.fullName}</span>
          <span className="dot" aria-hidden="true" />
          <span>{EVENT.org}</span>
        </p>
        <p className="hero-tagline">{EVENT.tagline}</p>
        <p className="hero-rotate">
          Four days to <RotatingWords words={ROTATE} />
        </p>

        <div className="hero-chips">
          <span className="chip chip-solid">{EVENT.dateLabel}</span>
          <span className="chip">{EVENT.place}</span>
        </div>

        {cd.phase === "before" ? (
          <div className="countdown" role="timer" aria-label="Time until WNC 2027 begins">
            <Tile value={cd.days} label="Days" />
            <Tile value={cd.hours} label="Hours" />
            <Tile value={cd.minutes} label="Min" />
            <Tile value={cd.seconds} label="Sec" />
          </div>
        ) : (
          <p className="countdown-note">{cd.phase === "live" ? "WNC 2027 is happening right now" : "See you at the next one"}</p>
        )}

        <div className="hero-cta">
          <a className="btn btn-solid btn-lg" href="#register" data-cursor-magnetic>
            {EVENT.comingSoon.registration ? (
              <>
                <span className="soon-dot" aria-hidden="true" />
                <Roll>Registration coming soon</Roll>
              </>
            ) : (
              <Roll>Register now</Roll>
            )}
          </a>
          <a className="btn btn-ghost btn-lg" href="#agenda" data-cursor-magnetic>
            <Roll>See the agenda</Roll>
          </a>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}
