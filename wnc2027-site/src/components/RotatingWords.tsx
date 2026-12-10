import { useEffect, useState } from "react";

const HOLD = 1700; // ms each word stays
const SWAP = 750; // ms for the roll (matches the CSS transition)

/**
 * A word that rolls to the next one in place ("learn → connect → decide"), from the Hackum landing page hero.
 * All words share one grid cell, so the slot is as wide as the longest word and nothing shifts. The outgoing word
 * rolls up and fades while the next rolls in from below with a slight 3D tilt. Screen readers get the list once;
 * reduced motion shows the first word only.
 */
export function RotatingWords({ words, className = "" }: { words: readonly string[]; className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), HOLD + SWAP);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className={`rotating ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, n) => {
        const state = n === i ? "is-on" : n === (i - 1 + words.length) % words.length ? "is-out" : "";
        return (
          <span key={w} aria-hidden="true" className={`rotating-word ${state}`}>
            {w}
          </span>
        );
      })}
    </span>
  );
}
