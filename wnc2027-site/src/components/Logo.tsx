import type { CSSProperties } from "react";
import { LOCKUP, W_MARK } from "../brand/logoPaths";
import { Eye } from "./Eye";

interface WordmarkProps {
  /** Play the reveal: giant pupil → eye → W → WNC. 2027 */
  animate?: boolean;
  className?: string;
}

/** Full "WNC. 2027" lockup, rebuilt as live SVG from the supplied logo animation. */
export function Wordmark({ animate = false, className = "" }: WordmarkProps) {
  const { width, height, parts, eye } = LOCKUP;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`wordmark ${animate ? "is-anim" : ""} ${className}`}
      style={{ "--dx": `${width / 2 - eye.cx}px`, "--dy": `${height / 2 - eye.cy}px` } as CSSProperties}
      role="img"
      aria-label="WNC 2027"
    >
      <g className="wm-parts">
        {parts.map((p, i) => (
          <path
            key={p.id}
            d={p.d}
            fillRule="evenodd"
            className={`wm-part wm-${p.id}`}
            style={{ "--i": i, transformOrigin: `${eye.cx}px ${eye.cy}px` } as CSSProperties}
          />
        ))}
      </g>
      <g className="wm-eye" style={{ transformOrigin: `${eye.cx}px ${eye.cy}px` }}>
        <Eye geom={eye} />
      </g>
    </svg>
  );
}

/** The W + eye mark on its own (nav, small uses). */
export function WMark({ className = "" }: { className?: string }) {
  const { width, height, d, eye } = W_MARK;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`wmark ${className}`} role="img" aria-label="WNC">
      <path d={d} fillRule="evenodd" className="wm-part" />
      <Eye geom={eye} look={0.9} />
    </svg>
  );
}

/** A stand-alone eye used as a placeholder avatar until real photos are supplied. */
export function EyeAvatar({ label }: { label: string }) {
  const geom = { cx: 100, cy: 60, rx: 86, ry: 36, pr: 29 };
  return (
    <svg viewBox="0 0 200 120" className="eye-avatar" role="img" aria-label={label}>
      <Eye geom={geom} look={1.2} />
    </svg>
  );
}
