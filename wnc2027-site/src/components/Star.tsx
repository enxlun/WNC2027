/**
 * The WNC star, traced from the supplied artwork. It takes the text colour, so set `color` in CSS.
 * It is an accent: one or two per section at most (see "Star accents" in global.css for the placements).
 */
export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 330 346.5" className={`accent-star ${className}`} aria-hidden="true">
      <path
        fill="currentColor"
        d="M199.8 134.3L251.7 11.3A7.7 7.7 0 0 0 238.8 3.3L151.2 104.1L73.4 26.5A7.7 7.7 0 0 0 60.8 34.6L102.6 146.7L6.4 167.8A7.7 7.7 0 0 0 6.2 182.8L102.6 206.4L56.4 335.4A7.7 7.7 0 0 0 69.9 342.5L153.3 227.1L227.5 314.2A7.7 7.7 0 0 0 240.7 306.8L205.5 200.9L324.6 168.5A7.7 7.7 0 0 0 323.8 153.5Z"
      />
    </svg>
  );
}
