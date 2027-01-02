import { EVENT } from "../data/event";
import { Star } from "./Star";

const WORDS = ["Winter National Conference", EVENT.org, EVENT.slogan, EVENT.dateLabel, EVENT.place, `@${EVENT.instagram}`];

export function Marquee() {
  const row = (
    <ul className="marquee-row" aria-hidden="true">
      {[...WORDS, ...WORDS].map((w, i) => (
        <li key={i}>
          <span>{w}</span>
          {/* Eye, star, eye, star… */}
          {i % 2 ? (
            <Star className="star-marquee" />
          ) : (
            <svg viewBox="0 0 60 36" className="marquee-eye">
              <path d="M2 18Q30-10 58 18Q30 46 2 18Z" fill="currentColor" opacity=".25" />
              <circle cx="30" cy="18" r="9" fill="currentColor" />
            </svg>
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
