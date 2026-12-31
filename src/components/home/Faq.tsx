"use client";
import { useState } from "react";
import { site } from "@/config/site";
import { Cta } from "@/components/ui/Cta";
import { faq } from "@/content/faq";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <header className="split-head">
        <h2>
          <span>Everything you&apos;d</span> <span>ask before paying.</span>
        </h2>
        <p>How {site.name} works, what it costs and what happens after you send.</p>
      </header>
      <div className="faq-body">
        <div className="faq-list rise">
          {faq.map(({ question: q, answer: a }, i) => (
            <div key={q} className={`faq-row ${open === i ? "is-open" : ""}`}>
              <h3>
                <button
                  type="button"
                  id={`q${i}`}
                  aria-expanded={open === i}
                  aria-controls={`a${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{q}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 2.500v11M2.500 8h11" />
                  </svg>
                </button>
              </h3>
              <div className="faq-panel" id={`a${i}`} role="region" aria-labelledby={`q${i}`}>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside>
          <h3>Still not sure?</h3>
          <p>Write to us and a person will answer.</p>
          <Cta href={`mailto:${site.email}`} inverted>
            {site.email}
          </Cta>
        </aside>
      </div>
    </section>
  );
}
