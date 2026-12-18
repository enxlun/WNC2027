import { useEffect, useState, type PointerEvent } from "react";
import { EVENT, OPEN_TIER, formatAmount, formatPrice } from "../data/event";
import { useCountUp } from "../hooks/useCountUp";
import { useInView } from "../hooks/useInView";
import { EyeAvatar } from "./Logo";
import { Reveal } from "./Reveal";
import { Roll } from "./Roll";

const SOON = EVENT.comingSoon.registration;
const FORM = EVENT.registerUrl as string;
const EARLY = OPEN_TIER ? formatPrice(OPEN_TIER.price) : null;

const STEPS = [
  SOON
    ? { n: "1", title: "Get notified", body: `Follow @${EVENT.instagram}. We will post the moment registration opens.` }
    : { n: "1", title: "Register", body: "Fill in the registration form (Google Form) with your details and any dietary needs." },
  {
    n: "2",
    title: "Confirm",
    body: EARLY
      ? `Pay the delegate fee and keep your confirmation. Register by ${EVENT.earlyBirdEnds} to get the early bird price of ${EARLY}.`
      : "Pay the delegate fee once it is announced and keep your confirmation.",
  },
  { n: "3", title: "Get ready", body: "Pack for winter, star your sessions and meet us in Mongolia." },
];

/** The main "Register" button. Opens the Google Form, or says it opens soon while EVENT.registerUrl is empty. */
export function RegisterButton({ className = "btn btn-light btn-lg", label = "Register now" }: { className?: string; label?: string }) {
  if (SOON || !FORM) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        <span className="soon-dot" aria-hidden="true" />
        {SOON ? "Registration opens soon" : "Form opens soon"}
      </span>
    );
  }
  return (
    <a className={className} href={FORM} target="_blank" rel="noreferrer" data-cursor-magnetic>
      <Roll>{label}</Roll>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </a>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The early bird ticket: price counts up when it scrolls into view, a light sweeps across it,
 * and it tilts toward the mouse. Used on the main site (Register) and on /invite.
 * Renders nothing while no tier is on sale.
 */
export function Ticket({ delay = 250 }: { delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setLive(true), delay);
    return () => window.clearTimeout(t);
  }, [inView, delay]);
  const amount = useCountUp(OPEN_TIER?.price ?? 0, live, 1600);

  if (!OPEN_TIER || SOON) return null;

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = e.currentTarget.style;
    s.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    s.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    s.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
    s.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
  };
  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    const s = e.currentTarget.style;
    s.setProperty("--rx", "0deg");
    s.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} className={`tkt-wrap ${live ? "is-live" : ""}`} onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="tkt">
        <div className="tkt-main">
          <div className="tkt-top">
            <span className="tkt-pill">
              <span className="soon-dot" aria-hidden="true" />
              {OPEN_TIER.label} · on sale now
            </span>
            <span className="tkt-type">Delegate pass</span>
          </div>

          <p className="tkt-price">
            <span className="sr-only">{formatPrice(OPEN_TIER.price)}</span>
            <span className="tkt-ghost" aria-hidden="true">
              {formatAmount(OPEN_TIER.price)}
              <span className="tkt-cur">₮</span>
            </span>
            <span aria-hidden="true">
              {formatAmount(amount)}
              <span className="tkt-cur">₮</span>
            </span>
          </p>
          <p className="tkt-per">
            per delegate · early bird ends <strong>{EVENT.earlyBirdEnds}</strong>
          </p>

          <dl className="tkt-meta">
            <div>
              <dt>When</dt>
              <dd>{EVENT.dateLabel}</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{EVENT.place}</dd>
            </div>
            <div>
              <dt>Host</dt>
              <dd>{EVENT.org}</dd>
            </div>
          </dl>

          <RegisterButton className="btn btn-light btn-lg tkt-btn" label="Get your ticket" />
        </div>

        <div className="tkt-stub" aria-hidden="true">
          <span>Admit one</span>
          <EyeAvatar label="" />
          <span>WNC · 2027</span>
          <span className="tkt-barcode" />
        </div>

        <span className="tkt-glare" aria-hidden="true" />
        <span className="tkt-shine" aria-hidden="true" />
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7.2" width="10" height="6.8" rx="1.8" />
      <path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

/** Early bird → Regular → Late bird, as a track: the tier on sale glows, the rest stay locked until revealed. */
export function TierTrack() {
  if (SOON) return null;
  return (
    <ol className="track" aria-label="Delegate fee">
      {EVENT.pricing.map((t) => {
        const state = t.open ? "is-open" : t.price === null ? "is-locked" : "is-closed";
        return (
          <li key={t.id} className={`track-step ${state}`}>
            <span className="track-node" aria-hidden="true">
              {t.open ? <span className="track-dot" /> : t.price === null ? <LockIcon /> : null}
            </span>
            <span className="track-label">{t.label}</span>
            {t.price === null ? (
              <strong className="track-price">
                <span className="track-blur" aria-hidden="true">
                  •••'•••₮
                </span>
              </strong>
            ) : (
              <strong className="track-price">{formatPrice(t.price)}</strong>
            )}
            <span className="track-note">{t.open ? `Until ${EVENT.earlyBirdEnds}` : t.price === null ? "Revealed later" : "Closed"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Register() {
  const ticket = !SOON && !!OPEN_TIER;
  return (
    <section id="register" className="section section--ink">
      <div className="container">
        <Reveal className="register">
          <div className="register-main">
            <p className="eyebrow">Register{SOON ? " · Coming soon" : EARLY ? " · Early bird open" : ""}</p>
            <h2 className="display">
              See you in
              <br />
              {EVENT.place}.
            </h2>
            <p className="lead">
              {EVENT.dateLabel} · {EVENT.org}
            </p>

            <Ticket />
            <TierTrack />

            <div className="hero-cta">
              {!ticket && <RegisterButton />}
              <a className="btn btn-outline-light btn-lg" href={EVENT.instagramUrl} target="_blank" rel="noreferrer" data-cursor-magnetic>
                <Roll>{SOON ? `Get notified on @${EVENT.instagram}` : `Follow @${EVENT.instagram}`}</Roll>
              </a>
            </div>
            <dl className="register-facts">
              <div>
                <dt>{SOON ? "Opens" : "Deadline"}</dt>
                <dd>{SOON ? "Coming soon" : EVENT.registrationDeadline}</dd>
              </div>
              {!ticket && (
                <div>
                  <dt>Delegate fee</dt>
                  <dd>{EARLY ? `From ${EARLY}` : "To be announced"}</dd>
                </div>
              )}
              <div>
                <dt>Questions</dt>
                <dd>DM @{EVENT.instagram}</dd>
              </div>
            </dl>
          </div>

          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="step-n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
