import { useEffect, useRef, useState } from "react";

const HOLD = 1700; // ms each word stays
const SWAP = 750; // ms for the roll (matches the CSS transition)

/**
 * A word that rolls to the next one in place ("learn → connect → decide"), from the Hackum landing page hero.
 * All words share one grid cell, and the slot eases to the width of the current word so the line stays centred. The outgoing word
 * rolls up and fades while the next rolls in from below with a slight 3D tilt. Screen readers get the list once;
 * reduced motion shows the first word only.
 */
export function RotatingWords({ words, className = "" }: { words: readonly string[]; className?: string }) {
  const [i, setI] = useState(0);
  const slot = useRef<HTMLSpanElement>(null);

  // Width in em, so it still fits when the font size changes with the screen.
  useEffect(() => {
    const fit = () => {
      const el = slot.current;
      const word = el?.querySelector<HTMLElement>(".rotating-word.is-on");
      if (el && word) el.style.width = `${(word.offsetWidth / parseFloat(getComputedStyle(el).fontSize)).toFixed(3)}em`;
    };
    fit();
    let live = true;
    document.fonts?.ready.then(() => live && fit());
    return () => {
      live = false;
    };
  }, [i]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), HOLD + SWAP);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span ref={slot} className={`rotating ${className}`}>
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
