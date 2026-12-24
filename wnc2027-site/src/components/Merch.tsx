import type { ReactNode } from "react";
import { EVENT, formatPrice } from "../data/event";
import { MERCH } from "../data/merch";
import type { MerchItem } from "../types";
import { Reveal, SectionHead } from "./Reveal";
import { Roll } from "./Roll";
import { Star } from "./Star";

const ALL_TBA = MERCH.every((m) => !m.image);

export function Merch() {
  return (
    <section id="merch" className="section section--tint merch">
      <div className="container">
        <SectionHead
          eyebrow={`Merch shop${ALL_TBA ? " · Coming soon" : ""}`}
          title={
            <>
              Take WNC
              <br />
              <span className="merch-title-end">
                home.
                <Star className="star-merch" />
              </span>
            </>
          }
          lead={ALL_TBA ? "The official WNC 2027 merch. Designs and prices are still to be announced." : "The official WNC 2027 merch."}
        />

        <ul className="merch-grid">
          {MERCH.map((m, i) => (
            <Reveal key={m.id} as="li" delay={(i % 3) * 80}>
              <MerchCard item={m} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="carousel-note" delay={80}>
          <p>We will show the designs on Instagram as soon as they are ready.</p>
          <a className="btn btn-solid" href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
            <Roll>Follow @{EVENT.instagram}</Roll>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function MerchCard({ item }: { item: MerchItem }) {
  return (
    <article className="merch-card">
      <div className="merch-visual">
        {item.image ? (
          <img src={item.image} alt={`WNC 2027 ${item.name.toLowerCase()}`} loading="lazy" decoding="async" />
        ) : (
          <>
            <svg viewBox="0 0 200 200" className="merch-art" aria-hidden="true">
              {SILHOUETTES[item.id]}
            </svg>
            <span className="merch-tag">TBA</span>
          </>
        )}
      </div>
      <div className="merch-body">
        <h3>{item.name}</h3>
        {!item.image && <p className="merch-note">Design TBA</p>}
        <p className="merch-price">{item.price === null ? "Price TBA" : formatPrice(item.price)}</p>
      </div>
    </article>
  );
}

/** The "?" printed where the design will go */
function Q({ x = 100, y, size }: { x?: number; y: number; size: number }) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor="middle" className="m-q">
      ?
    </text>
  );
}

/** Plain product shapes (200 × 200), shown until there is a real picture. */
const SILHOUETTES: Record<MerchItem["id"], ReactNode> = {
  hoodie: (
    <>
      <path
        className="m-fill"
        d="M74 48L48 60Q38 65 34 78L17 146Q15 154 23 156L38 160Q46 162 48 154L58 114V172Q58 180 66 180H134Q142 180 142 172V114L152 154Q154 162 162 160L177 156Q185 154 183 146L166 78Q162 65 152 60L126 48Z"
      />
      <path className="m-fill m-edge" d="M100 16C74 16 62 38 70 62Q82 80 100 80Q118 80 130 62C138 38 126 16 100 16Z" />
      <path className="m-dark" d="M100 28C84 28 77 43 82 58Q90 70 100 70Q110 70 118 58C123 43 116 28 100 28Z" />
      <path className="m-line" d="M91 77V98M109 77V94M58 169H142M76 146H124L132 169M76 146L68 169" />
      <Q y={136} size={42} />
    </>
  ),
  tshirt: (
    <>
      <path
        className="m-fill"
        d="M72 28L38 42Q32 45 29 51L11 90Q9 96 14 99L38 110Q44 112 47 107L54 94V168Q54 176 62 176H138Q146 176 146 168V94L153 107Q156 112 162 110L186 99Q191 96 189 90L171 51Q168 45 162 42L128 28Q118 44 100 44Q82 44 72 28Z"
      />
      <path className="m-line" d="M64 32Q77 54 100 54Q123 54 136 32M54 94V78M146 94V78" />
      <Q y={136} size={68} />
    </>
  ),
  bottle: (
    <>
      <path className="m-loop" d="M84 28V20Q84 12 92 12H108Q116 12 116 20V28" />
      <rect className="m-dark" x="76" y="26" width="48" height="24" rx="6" />
      <path className="m-fill" d="M80 54H120Q138 60 138 80V170Q138 186 122 186H78Q62 186 62 170V80Q62 60 80 54Z" />
      <path className="m-line" d="M62 84H138M62 168H138" />
      <Q y={148} size={62} />
    </>
  ),
  wristband: (
    <>
      <path className="m-dark" d="M29.6 96A78 38 0 1 1 170.4 96A78 38 0 0 0 29.6 96Z" />
      <path className="m-fill" d="M22 79.5V120A78 38 0 0 0 178 120V79.5A78 38 0 0 1 22 79.5Z" />
      <path className="m-line" d="M22 88A78 38 0 0 0 178 88M22 112A78 38 0 0 0 178 112" />
      <Q y={147} size={27} />
      <Q x={62} y={140} size={27} />
      <Q x={138} y={140} size={27} />
    </>
  ),
  sticker: (
    <g transform="rotate(-7 100 100)">
      <path className="m-fill" d="M28 44Q28 28 44 28H156Q172 28 172 44V124L124 172H44Q28 172 28 156Z" />
      <path className="m-line" d="M124 162H46Q38 162 38 154V46Q38 38 46 38H154Q162 38 162 46V124" />
      <path className="m-peel" d="M124 172Q130 148 124 124Q148 130 172 124Z" />
      <Q x={94} y={130} size={86} />
    </g>
  ),
  pin: (
    <>
      <circle className="m-fill" cx="100" cy="100" r="76" />
      <circle className="m-line" cx="100" cy="100" r="65" />
      <path className="m-shine" d="M50 82A54 54 0 0 1 78 51" />
      <Q y={131} size={88} />
    </>
  ),
};
