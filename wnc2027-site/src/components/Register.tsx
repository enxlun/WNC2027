import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { EARLY_OPEN, EVENT, OPEN_TIER, formatAmount, formatPrice } from "../data/event";
import { useCountUp } from "../hooks/useCountUp";
import { useInView } from "../hooks/useInView";
import { DayPass } from "./DayPass";
import { KnotFrame } from "./Knot";
import { EyeAvatar } from "./Logo";
import { Reveal } from "./Reveal";
import { Roll } from "./Roll";
import { Star } from "./Star";

const SOON = EVENT.comingSoon.registration;
const FORM = EVENT.registerUrl as string;
const PRICE = OPEN_TIER ? formatPrice(OPEN_TIER.price) : null;
const SPOTS: number = EVENT.earlyBirdSpots.total;
const TAKEN = Math.min(SPOTS, Math.max(0, EVENT.earlyBirdSpots.taken as number));
const LEFT = SPOTS - TAKEN;
const SOLD_OUT = LEFT === 0;
/** "now open" until the form link is in, so the ticket never promises a sale it cannot make yet */
const ON_SALE = FORM ? "on sale now" : "now open";

const STEPS = [
  SOON
    ? { n: "1", title: "Get notified", body: `Follow @${EVENT.instagram}. We will post the moment registration opens.` }
    : { n: "1", title: "Register", body: "Fill in the registration form (Google Form) with your details and any dietary needs." },
  {
    n: "2",
    title: "Confirm",
    body: EARLY_OPEN
      ? `Pay the delegate fee and keep your confirmation. Register by ${EVENT.earlyBirdEnds} to get the early bird price of ${PRICE}.`
      : OPEN_TIER
        ? `Pay the ${OPEN_TIER.label.toLowerCase()} price of ${PRICE} and keep your confirmation.`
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
        {SOON ? "Registration opens soon" : "Form coming soon"}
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
 * The ticket for the tier on sale: price counts up when it scrolls into view, a light sweeps across it,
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
              {OPEN_TIER.label} · {EARLY_OPEN && SOLD_OUT ? "sold out" : ON_SALE}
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
          <p className="tkt-per">per delegate{EARLY_OPEN && " · the best price WNC 2027 will have"}</p>

          {EARLY_OPEN && (
            <div className={`tkt-stock ${LEFT > 0 && LEFT <= 2 ? "is-low" : ""}`}>
              <div className="tkt-stock-head">
                <span>Early bird spots</span>
                <strong>{SOLD_OUT ? "Sold out" : `${LEFT} of ${SPOTS} left`}</strong>
              </div>
              <div
                className="tkt-stock-bar"
                role="meter"
                aria-label="Early bird spots taken"
                aria-valuemin={0}
                aria-valuemax={SPOTS}
                aria-valuenow={TAKEN}
                aria-valuetext={`${TAKEN} of ${SPOTS} taken, ${LEFT} left`}
                style={{ "--n": SPOTS } as CSSProperties}
              >
                {Array.from({ length: SPOTS }, (_, i) => (
                  <span key={i} className={i < TAKEN ? "is-taken" : ""} style={{ "--i": i } as CSSProperties} />
                ))}
              </div>
              <p className="tkt-stock-note">
                {SOLD_OUT
                  ? "All early bird spots are taken. Regular price coming soon."
                  : <>Ends <strong>{EVENT.earlyBirdEnds}</strong> or when all {SPOTS} spots are taken, whichever comes first.</>}
              </p>
            </div>
          )}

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

function tierNote(t: (typeof EVENT.pricing)[number]): string {
  const early = t.id === "early";
  if (t.open && early && SOLD_OUT) return "Sold out";
  if (t.open) return early ? `${LEFT} of ${SPOTS} spots left` : FORM ? "On sale now" : "Now open";
  return t.price === null ? "Revealed later" : "Closed";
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
            <span className="track-note">{tierNote(t)}</span>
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
      <KnotFrame corner="tr" className="knot-section" />
      <KnotFrame corner="bl" className="knot-section" />
      <div className="container register">
        <Reveal className="section-head">
          <p className="eyebrow">Register{SOON ? " · Coming soon" : OPEN_TIER ? ` · ${OPEN_TIER.label} ${EARLY_OPEN ? "open" : "price now open"}` : ""}</p>
          <h2 className="display">
            See you in
            <br />
            <span className="register-title-end">
              {EVENT.place}.
              <Star className="star-register" />
            </span>
          </h2>
          <p className="lead">
            {EVENT.dateLabel}, with {EVENT.org}. Register, confirm, and we will see you there.
          </p>
        </Reveal>

        {/* One ticket fills the row; a second child sits beside it on wide screens and below it on small ones. */}
        <Reveal className="passes">
          <Ticket />
          {!SOON && <DayPass />}
          {!ticket && <RegisterButton />}
        </Reveal>

        <Reveal className="price-panel">
          <TierTrack />
        </Reveal>

        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90}>
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="register-foot">
          <dl className="register-facts">
            <div>
              <dt>{SOON ? "Opens" : EARLY_OPEN ? "Early bird ends" : "Deadline"}</dt>
              <dd>{SOON ? "Coming soon" : EARLY_OPEN ? EVENT.earlyBirdEnds : EVENT.registrationDeadline}</dd>
            </div>
            {!ticket && (
              <div>
                <dt>Delegate fee</dt>
                <dd>{PRICE ? `From ${PRICE}` : "To be announced"}</dd>
              </div>
            )}
            <div>
              <dt>Questions</dt>
              <dd>DM @{EVENT.instagram}</dd>
            </div>
          </dl>
          <a className="btn btn-outline-light btn-lg" href={EVENT.instagramUrl} target="_blank" rel="noreferrer" data-cursor-magnetic>
            <Roll>{SOON ? `Get notified on @${EVENT.instagram}` : `Follow @${EVENT.instagram}`}</Roll>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
