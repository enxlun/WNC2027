import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], label, summary, input, select";

/**
 * Custom cursor from the Hackum landing page: a precise dot and an eased ring. Over interactive elements the ring
 * grows and tints; elements with data-cursor-magnetic lean a few pixels toward the pointer.
 * Desktop hover pointers with motion only; everyone else keeps the normal cursor.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const target = { x: -100, y: -100 };
    const d = { x: -100, y: -100 };
    const r = { x: -100, y: -100 };
    let magnet: HTMLElement | null = null;
    let raf = 0;

    const pull = (v: number) => Math.max(-5, Math.min(5, v * 0.1));
    const tick = () => {
      d.x += (target.x - d.x) * 0.55;
      d.y += (target.y - d.y) * 0.55;
      r.x += (target.x - r.x) * 0.16;
      r.y += (target.y - r.y) * 0.16;
      dot.style.transform = `translate(${d.x}px, ${d.y}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${r.x}px, ${r.y}px) translate(-50%, -50%)`;
      if (magnet) {
        const b = magnet.getBoundingClientRect();
        magnet.style.translate = `${pull(target.x - (b.left + b.width / 2))}px ${pull(target.y - (b.top + b.height / 2))}px`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      html.classList.add("cursor-in");
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      html.classList.toggle("cursor-link", !!t?.closest(INTERACTIVE));
      const m = t?.closest<HTMLElement>("[data-cursor-magnetic]") ?? null;
      if (m !== magnet) {
        if (magnet) magnet.style.translate = "";
        magnet = m;
      }
    };
    const leave = () => html.classList.remove("cursor-in");
    const down = () => html.classList.add("cursor-down");
    const up = () => html.classList.remove("cursor-down");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    html.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      if (magnet) magnet.style.translate = "";
      html.classList.remove("has-cursor", "cursor-in", "cursor-link", "cursor-down");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      html.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
