import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useInView } from "../hooks/useInView";

/**
 * Horizontal card carousel. The active card sits in the middle, on top of the others;
 * the cards beside it shrink, tilt back and tuck underneath. It wraps around, plays on its
 * own (paused on hover, focus, off-screen and for reduced motion), and can be dragged,
 * swiped, clicked or driven with the arrow keys.
 */
interface CarouselProps {
  label: string;
  children: ReactNode;
  tone?: "light" | "blue";
  /** Milliseconds between automatic slides. 0 turns autoplay off. */
  autoplay?: number;
  /** Jump to this card (e.g. arriving from the agenda). Changing `focusNonce` repeats the jump. */
  focusIndex?: number;
  focusNonce?: number;
  className?: string;
}

const DRAG_START = 8; // px before a press becomes a drag
const DRAG_SWITCH = 60; // px of drag that moves one card

export function Carousel({ label, children, tone = "light", autoplay = 3800, focusIndex, focusNonce, className = "" }: CarouselProps) {
  const items = Children.toArray(children);
  const n = items.length;
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const press = useRef<{ x: number; id: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.3, rootMargin: "0px", once: false });

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (active >= n) setActive(0);
  }, [active, n]);

  useEffect(() => {
    if (focusIndex !== undefined && focusIndex >= 0) go(focusIndex);
  }, [focusIndex, focusNonce, go]);

  useEffect(() => {
    if (!autoplay || hold || dragging || !inView || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), autoplay);
    return () => window.clearInterval(t);
  }, [autoplay, hold, dragging, inView, n, active]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    press.current = { x: e.clientX, id: e.pointerId, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    const dx = e.clientX - p.x;
    if (!p.moved && Math.abs(dx) > DRAG_START) {
      p.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (p.moved) setDragX(dx);
  };
  const endPress = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    press.current = null;
    if (!p.moved) return;
    const dx = e.clientX - p.x;
    const steps = Math.max(1, Math.round(Math.abs(dx) / (DRAG_SWITCH * 2.2)));
    if (dx <= -DRAG_SWITCH) go(active + steps);
    else if (dx >= DRAG_SWITCH) go(active - steps);
    justDragged.current = true;
    window.setTimeout(() => (justDragged.current = false), 0);
    setDragX(0);
    setDragging(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  return (
    <div
      ref={viewRef}
      className={`carousel carousel--${tone} ${dragging ? "is-dragging" : ""} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <div
        className="carousel-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPress}
        onPointerCancel={endPress}
        onClickCapture={(e: MouseEvent) => {
          if (justDragged.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <ul className="carousel-track" style={{ "--drag": `${dragX}px` } as CSSProperties}>
          {items.map((child, i) => {
            let off = i - active;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const abs = Math.abs(off);
            return (
              <li
                key={i}
                className={`carousel-card ${off === 0 ? "is-active" : ""} ${abs > 2 ? "is-far" : ""}`}
                style={{ "--off": off, "--abs": abs, zIndex: 20 - abs } as CSSProperties}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                aria-current={off === 0 ? "true" : undefined}
                onFocus={() => off !== 0 && go(i)}
                onClickCapture={(e) => {
                  if (off !== 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    go(i);
                  }
                }}
              >
                {child}
              </li>
            );
          })}
        </ul>
      </div>

      {n > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-arrow" aria-label="Previous" onClick={() => go(active - 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="carousel-dots" role="group" aria-label="Choose a card">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel-dot ${i === active ? "is-on" : ""}`}
                aria-label={`Card ${i + 1}`}
                aria-pressed={i === active}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="carousel-arrow" aria-label="Next" onClick={() => go(active + 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Card {active + 1} of {n}
      </p>
    </div>
  );
}

/** Placeholder card for people who are not announced yet. */
export function MysteryCard({ index, label }: { index: number; label: string }) {
  return (
    <article className="person person--mystery">
      <div className="person-visual mystery-visual">
        <span className="mystery-q" aria-hidden="true">
          ?
        </span>
        <span className="mystery-q mystery-q--sm mystery-q--a" aria-hidden="true">
          ?
        </span>
        <span className="mystery-q mystery-q--sm mystery-q--b" aria-hidden="true">
          ?
        </span>
        <span className="person-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <span className="person-track">Soon</span>
      </div>
      <div className="person-body">
        <h3>
          ???<span className="sr-only"> (not announced yet)</span>
        </h3>
        <p className="person-role">{label}</p>
        <p className="person-topic">Soon to be released</p>
      </div>
    </article>
  );
}
