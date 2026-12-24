import { useCallback, useState } from "react";
import { About } from "./components/About";
import { Agenda } from "./components/Agenda";
import { Committee } from "./components/Committee";
import { Cursor } from "./components/Cursor";
import { DraftNotice } from "./components/DraftNotice";
import { Facilitators } from "./components/Facilitators";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Merch } from "./components/Merch";
import { Nav } from "./components/Nav";
import { Register } from "./components/Register";
import { StickyRegister } from "./components/StickyRegister";
import { Venue } from "./components/Venue";
import { ROOMS } from "./data/venue";

const INTRO_KEY = "wnc27-intro-seen";

function shouldPlayIntro(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (window.sessionStorage.getItem(INTRO_KEY)) return false;
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage blocked: just play it */
  }
  document.documentElement.classList.add("intro-on");
  return true;
}

export default function App() {
  const [intro] = useState(shouldPlayIntro);
  const [roomId, setRoomId] = useState<string>(ROOMS[0]?.id ?? "main");
  const [faci, setFaci] = useState<{ id: string | null; nonce: number }>({ id: null, nonce: 0 });

  const goRoom = useCallback((id: string) => {
    setRoomId(id);
    document.getElementById("venue")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const goFaci = useCallback((id: string) => {
    setFaci((prev) => ({ id, nonce: prev.nonce + 1 }));
  }, []);

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero intro={intro} />
        <Marquee />
        <About />
        <Agenda onRoom={goRoom} onFaci={goFaci} />
        <Venue roomId={roomId} onRoomChange={setRoomId} />
        <Facilitators focusId={faci.id} nonce={faci.nonce} />
        <Committee />
        <Merch />
        <Faq />
        <Register />
      </main>
      <Footer />
      <StickyRegister />
      <DraftNotice />
      <Cursor />
    </>
  );
}
