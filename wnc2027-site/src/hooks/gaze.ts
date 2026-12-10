/**
 * One global pointer listener that every <Eye /> subscribes to. Pointer
 * position is pushed to subscribers without re-rendering React. On
 * touch devices (or when the pointer is idle) the eyes glance around on
 * their own so the logo never feels dead.
 */
export type GazeListener = (x: number, y: number) => void;

const listeners = new Set<GazeListener>();
let started = false;
let lastMove = 0;
let frame = 0;
let px = 0;
let py = 0;

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function emit(x: number, y: number): void {
  listeners.forEach((l) => l(x, y));
}

function start(): void {
  if (started || typeof window === "undefined") return;
  started = true;

  window.addEventListener(
    "pointermove",
    (e: PointerEvent) => {
      lastMove = performance.now();
      px = e.clientX;
      py = e.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          emit(px, py);
        });
      }
    },
    { passive: true },
  );

  window.setInterval(() => {
    if (prefersReducedMotion() || document.hidden) return;
    if (performance.now() - lastMove < 3000) return;
    emit(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
  }, 1900);
}

export function subscribeGaze(listener: GazeListener): () => void {
  start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
