import { useEffect, useState } from "react";
import { EVENT, NAV_LINKS } from "../data/event";
import { useScrollProgress, useScrollSpy } from "../hooks/useScrollSpy";
import { WMark } from "./Logo";
import { Roll } from "./Roll";

// Extra ids so the highlight clears when you are on the hero or the register section.
const IDS = [...NAV_LINKS.map((l) => l.id), "home", "register"];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="nav-inner">
        <a href="#home" className="nav-logo" aria-label="WNC 2027 home" onClick={() => setOpen(false)}>
          <WMark />
          <span className="nav-logo-text">
            WNC<span>2027</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "is-active" : ""}>
              <Roll>{l.label}</Roll>
            </a>
          ))}
        </nav>

        <a href="#register" className="btn btn-solid nav-cta" data-cursor-magnetic>
          <Roll>Register</Roll>
          {EVENT.comingSoon.registration && <span className="nav-soon">Soon</span>}
        </a>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        {NAV_LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} style={{ "--i": i } as React.CSSProperties} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#register" className="btn btn-solid" onClick={() => setOpen(false)}>
          {EVENT.comingSoon.registration ? "Registration coming soon" : "Register"}
        </a>
        <a href={EVENT.instagramUrl} className="mobile-ig" target="_blank" rel="noreferrer">
          @{EVENT.instagram}
        </a>
      </div>
    </header>
  );
}
