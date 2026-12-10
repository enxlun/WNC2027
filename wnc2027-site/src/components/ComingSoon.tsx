import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { EVENT } from "../data/event";
import { EyeAvatar } from "./Logo";
import { Reveal } from "./Reveal";
import { Roll } from "./Roll";

/**
 * "Coming soon" panel for sections that are not announced yet.
 * Ported from the Hackum landing page's join card: an outlined card on a band, with floating
 * icons in the corners that bob on their own rhythm and lean toward the pointer by depth.
 * Here the icons are WNC eyes, which also follow the cursor.
 */
type Float = { s: number; d: number; style: CSSProperties; rot: number; hideSm?: boolean };
const FLOATS: Float[] = [
  { s: 92, d: 1.2, style: { left: "-26px", top: "-30px" }, rot: -12 },
  { s: 74, d: 0.8, style: { right: "-22px", top: "-26px" }, rot: 10 },
  { s: 66, d: 1.0, style: { left: "-20px", bottom: "-24px" }, rot: 8, hideSm: true },
  { s: 86, d: 1.4, style: { right: "-28px", bottom: "-30px" }, rot: -8, hideSm: true },
];

interface ComingSoonProps {
  tone?: "light" | "blue";
  title: ReactNode;
  body: ReactNode;
  kicker?: string;
  /** Extra buttons after the Instagram one */
  children?: ReactNode;
  className?: string;
}

export function ComingSoon({ tone = "light", title, body, kicker = "Coming soon", children, className = "" }: ComingSoonProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Pointer parallax by depth (desktop with motion only), like the Hackum join section.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    const floats = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const b = root.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width - 0.5;
        const ny = (e.clientY - b.top) / b.height - 0.5;
        floats.forEach((el) => {
          const d = Number(el.dataset.depth);
          el.style.transform = `translate(${(nx * 34 * d).toFixed(1)}px, ${(ny * 26 * d).toFixed(1)}px)`;
        });
      });
    };
    const onLeave = () => floats.forEach((el) => (el.style.transform = ""));
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Reveal className={`soon soon--${tone} ${className}`}>
      <div ref={ref} className="soon-card">
        {FLOATS.map((f, i) => (
          <div
            key={i}
            data-depth={f.d}
            aria-hidden="true"
            className={`soon-float ${f.hideSm ? "soon-float--sm-hide" : ""}`}
            style={{ ...f.style, width: f.s, height: f.s }}
          >
            <span className="soon-bubble" style={{ "--rot": `${f.rot}deg`, "--dur": `${2.6 + (i % 4) * 0.5}s`, "--y": i % 2 ? "10px" : "-10px" } as CSSProperties}>
              <EyeAvatar label="" />
            </span>
          </div>
        ))}

        <p className="soon-pill">
          <span className="soon-dot" aria-hidden="true" />
          {kicker}
        </p>
        <h3 className="soon-title">{title}</h3>
        <p className="soon-body">{body}</p>
        <div className="soon-cta">
          <a className={`btn ${tone === "blue" ? "btn-light" : "btn-solid"}`} href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
            <Roll>Follow @{EVENT.instagram}</Roll>
          </a>
          {children}
        </div>
      </div>
    </Reveal>
  );
}
