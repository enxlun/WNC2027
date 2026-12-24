import { useEffect, useState } from "react";
import { EARLY_OPEN, EARLY_SPOTS_LEFT, EVENT, OPEN_TIER, formatPrice } from "../data/event";
import { RegisterButton } from "./Register";

const EARLY_GONE = EARLY_OPEN && EARLY_SPOTS_LEFT === 0;

/**
 * Phones and tablets: a register bar pinned to the bottom of the screen, so the button is always
 * one tap away. It stays out of the way while the hero button or the Register section is on screen.
 * (On desktop the nav keeps its own Register button, so the bar is hidden there with CSS.)
 */
export function StickyRegister() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const watched = [document.querySelector(".hero-register"), document.getElementById("register"), document.querySelector(".footer")].filter(
      (el): el is Element => !!el,
    );
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (EVENT.comingSoon.registration || !EVENT.registerUrl) return null;

  return (
    <div className={`sticky-reg ${show ? "is-on" : ""}`} aria-hidden={!show} inert={!show}>
      {OPEN_TIER && (
        <p className="sticky-reg-offer">
          <strong>{EARLY_GONE ? "Sold out" : formatPrice(OPEN_TIER.price)}</strong>
          <span>{EARLY_GONE ? `${OPEN_TIER.label} is over` : EARLY_OPEN ? `${OPEN_TIER.label} · ${EARLY_SPOTS_LEFT} spots left` : `${OPEN_TIER.label} price`}</span>
        </p>
      )}
      <RegisterButton className="btn btn-light sticky-reg-btn" label="Register" />
    </div>
  );
}
