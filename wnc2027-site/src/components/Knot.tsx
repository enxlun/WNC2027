import { useInView } from "../hooks/useInView";

/**
 * The WNC corner knot: one unbroken line that ties itself into a corner. Traced on a 4 × 4 grid (8 units a step).
 * Drawn as a top-right corner; the other corners are mirrored in CSS.
 */
const KNOT = "M0 0V16H32V24H24V0H32V8H8V0H16V32H32";

type Corner = "tl" | "tr" | "br" | "bl";
const ALL: readonly Corner[] = ["tl", "tr", "br", "bl"];
const EDGES = ["top", "right", "bottom", "left"] as const;

interface KnotFrameProps {
  /** One corner gives a knot with two arms that fade out; leave it out for a full frame. */
  corner?: Corner;
  /** Hold the drawing back until true (the hero waits for the logo intro). */
  ready?: boolean;
  /** Sets the placement, size and colour (see "Corner knot" in global.css). */
  className?: string;
}

/** Decorative line frame. Fills its positioned parent and draws itself in when scrolled into view. */
export function KnotFrame({ corner, ready = true, className = "" }: KnotFrameProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className={`knot-frame ${corner ? `knot-frame--${corner}` : ""} ${inView && ready ? "in" : ""} ${className}`}>
      {EDGES.map((e) => (
        <span key={e} className={`knot-edge knot-edge--${e}`} />
      ))}
      {(corner ? [corner] : ALL).map((c) => (
        <svg key={c} viewBox="-1 -1 34 34" className={`knot knot--${c}`}>
          <path d={KNOT} pathLength={1} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      ))}
    </div>
  );
}
