import type { ReactNode } from "react";

/** Roll-over label for links and buttons, from the Hackum landing page (CSS: `.roll`). The copy is aria-hidden so it is read once. */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
