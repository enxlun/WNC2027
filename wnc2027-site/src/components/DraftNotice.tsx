import { useState } from "react";
import { EVENT } from "../data/event";

/** Shown while EVENT.draft is true so nobody mistakes sample copy for confirmed details. */
export function DraftNotice() {
  const [hidden, setHidden] = useState(false);
  if (!EVENT.draft || EVENT.comingSoon.agenda || hidden) return null;
  return (
    <div className="draft-notice" role="note">
      <span>
        <strong>Draft agenda.</strong> Session times are a preview and may still change.
      </span>
      <button type="button" onClick={() => setHidden(true)} aria-label="Dismiss notice">
        ×
      </button>
    </div>
  );
}
