import { useMemo, useState } from "react";
import { EVENT } from "../data/event";
import { FAQ } from "../data/faq";
import type { FaqItem } from "../types";
import { Reveal, SectionHead } from "./Reveal";

const CATEGORIES = ["All", ...Array.from(new Set(FAQ.map((f) => f.category)))] as const;

export function Faq() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<string | null>("q1");

  const items = useMemo<FaqItem[]>(() => {
    const q = query.trim().toLowerCase();
    return FAQ.filter((f) => cat === "All" || f.category === cat).filter(
      (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
    );
  }, [query, cat]);

  return (
    <section id="faq" className="section">
      <div className="container faq-layout">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Good
              <br />
              questions.
            </>
          }
          lead={
            <>
              Not answered here? Message{" "}
              <a href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
                @{EVENT.instagram}
              </a>
              .
            </>
          }
        />

        <div>
          <Reveal className="faq-tools" delay={40}>
            <label className="search">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M13 13l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="sr-only">Search the FAQ</span>
              <input type="search" placeholder="Search: visa, food, dress code…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="chips" role="group" aria-label="FAQ category">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" className={`chip chip-btn ${cat === c ? "is-on" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="faq-list" delay={80}>
            {items.length === 0 ? (
              <div className="empty">
                <p>No answer for that yet. Ask us directly.</p>
                <a className="btn btn-solid" href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
                  Message @{EVENT.instagram}
                </a>
              </div>
            ) : (
              items.map((f) => {
                const isOpen = open === f.id;
                return (
                  <div key={f.id} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                    <h3>
                      <button type="button" aria-expanded={isOpen} aria-controls={`faq-${f.id}`} onClick={() => setOpen(isOpen ? null : f.id)}>
                        <span>{f.q}</span>
                        <span className="plus" aria-hidden="true" />
                      </button>
                    </h3>
                    <div id={`faq-${f.id}`} className="faq-a" role="region" hidden={!isOpen}>
                      <p>{f.a}</p>
                      <small>{f.category}</small>
                    </div>
                  </div>
                );
              })
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
