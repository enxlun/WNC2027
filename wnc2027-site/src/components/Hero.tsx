import { useEffect, useState } from "react";
import { EARLY_OPEN, EARLY_SPOTS_LEFT, EVENT, OPEN_TIER, formatPrice } from "../data/event";
import { useCountdown } from "../hooks/useCountdown";
import { KnotFrame } from "./Knot";
import { Wordmark } from "./Logo";
import { RegisterButton } from "./Register";
import { RotatingWords } from "./RotatingWords";
import { Star } from "./Star";

const ROTATE = ["learn", "connect", "decide", "celebrate"] as const;
const SOON = EVENT.comingSoon.registration;

/** The price on sale, under the hero button: "Regular 409'999₮ · early bird sold out" */
const OFFER =
  !SOON && OPEN_TIER
    ? !EARLY_OPEN
      ? `${OPEN_TIER.label} ${formatPrice(OPEN_TIER.price)} · early bird sold out`
      : EARLY_SPOTS_LEFT > 0
        ? `${OPEN_TIER.label} ${formatPrice(OPEN_TIER.price)} · ${EARLY_SPOTS_LEFT} of ${EVENT.earlyBirdSpots.total} spots left · ends ${EVENT.earlyBirdEnds}`
        : `${OPEN_TIER.label} sold out · regular price coming soon`
    : null;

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
      <KnotFrame className="knot-hero" ready={ready} />
      <Star className="star-hero-a" />
      <Star className="star-hero-b" />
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

        {/* The main call to action: straight to the registration form */}
        <div className="hero-register">
          <RegisterButton className="btn btn-solid btn-xl hero-reg-btn" label="Register now" />
          <div className="hero-terms">
            {OFFER && (
              <p className="hero-offer">
                <span className="soon-dot" aria-hidden="true" />
                {OFFER}
              </p>
            )}
            {!SOON && (
              <a className="hero-more" href="#register">
                {EARLY_OPEN ? "Price, steps and early bird spots" : "Price and steps"}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
              </a>
            )}
          </div>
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
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}
