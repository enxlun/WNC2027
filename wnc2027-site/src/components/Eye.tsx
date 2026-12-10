import { useEffect, useId, useRef } from "react";
import type { EyeGeometry } from "../brand/logoPaths";
import { subscribeGaze } from "../hooks/gaze";

export function almondPath({ cx, cy, rx, ry }: EyeGeometry): string {
  return `M${cx - rx} ${cy}Q${cx} ${cy - 2 * ry} ${cx + rx} ${cy}Q${cx} ${cy + 2 * ry} ${cx - rx} ${cy}Z`;
}

interface EyeProps {
  geom: EyeGeometry;
  /** How far the pupil may travel, 0–1 of its natural range */
  look?: number;
  blink?: boolean;
  className?: string;
}

/**
 * The WNC eye. Lives inside an <svg>. The pupil follows the pointer (or glances
 * around when idle), clipped by the almond so it feels like a real eyelid, and
 * the whole eye blinks at random intervals.
 */
export function Eye({ geom, look = 1, blink = true, className }: EyeProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `eye-clip-${uid}`;
  const rootRef = useRef<SVGGElement>(null);
  const lidRef = useRef<SVGGElement>(null);
  const pupilRef = useRef<SVGCircleElement>(null);
  const d = almondPath(geom);

  useEffect(() => {
    const root = rootRef.current;
    const pupil = pupilRef.current;
    if (!root || !pupil) return;
    const maxX = geom.rx * 0.34 * look;
    const maxY = geom.ry * 0.22 * look;
    return subscribeGaze((x, y) => {
      const r = root.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / 260);
      pupil.style.transform = `translate(${((dx / dist) * reach * maxX).toFixed(1)}px, ${((dy / dist) * reach * maxY).toFixed(1)}px)`;
    });
  }, [geom.rx, geom.ry, look]);

  useEffect(() => {
    if (!blink) return;
    const lid = lidRef.current;
    if (!lid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          lid.animate(
            [{ transform: "scaleY(1)" }, { transform: "scaleY(0.06)", offset: 0.45 }, { transform: "scaleY(1)" }],
            { duration: 280, easing: "ease-in-out" },
          );
        }
        schedule();
      }, 2800 + Math.random() * 3600);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [blink]);

  return (
    <g ref={rootRef} className={className}>
      <defs>
        <clipPath id={clipId}>
          <path d={d} />
        </clipPath>
      </defs>
      <g ref={lidRef} className="eye-lid" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <path d={d} className="eye-white" />
        <g clipPath={`url(#${clipId})`}>
          <circle ref={pupilRef} className="eye-pupil" cx={geom.cx} cy={geom.cy} r={geom.pr} />
        </g>
      </g>
    </g>
  );
}
