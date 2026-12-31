"use client";
import { useState } from "react";
import { DitherField } from "@/components/effects/DitherField";
import { Tabs } from "@/components/ui/Tabs";
import { useAutoplay } from "@/components/ui/useAutoplay";

const steps = [
  {
    tab: "Add notes",
    title: "Paste the call notes.",
    body: "It reads what the client asked for, the budget they hinted at and the date they need, and drafts a brief from it in your own words. A few sentences work just as well.",
  },
  {
    tab: "Draft",
    title: "Watch it fill in.",
    body: "Scope, timeline, pricing and terms get written one after another. You can start editing the first page while the last one is still on its way.",
  },
  {
    tab: "Refine",
    title: "Make it sound like you.",
    body: "Change a line, swap a project, move a date. The page updates as you type, so what you see is what your client gets.",
  },
];

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="m3 8.500 3.200 3L13 4.500" />
  </svg>
);

export function Make() {
  const [active, setActive] = useState(0);
  const autoplay = useAutoplay();
  const cls = (i: number) => `gfx ${i === active ? "is-on" : ""}`;
  return (
    <section className="make" id="how">
      <header className="split-head">
        <h2>
          <span>The AI writes</span> <span>your first draft.</span>
        </h2>
        <p>
          Give it your call notes, or a few sentences about the job. It fills every page with real
          scope, dates and prices, then hands you a full proposal to shape.
        </p>
      </header>
      <div className="make-cols rise" {...autoplay.area}>
        <div className="make-stage" aria-hidden="true">
          <DitherField bias={0.66} wide />
          <div className="make-card">
            <div className={cls(0)}>
              <div className="mini mini-notes">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>call-notes.txt</span>
                <b className="bar" />
                <i className="skel" />
                <i className="skel" style={{ width: "65%" }} />
              </div>
              <svg className="make-wire" viewBox="0 0 64 60">
                <path d="M2 12c30 0 30 18 60 18" />
                <path d="M2 30h60" />
                <path d="M2 48c30 0 30-18 60-18" />
                <path className="pulse" pathLength="100" d="M2 12c30 0 30 18 60 18" />
                <path className="pulse" pathLength="100" d="M2 48c30 0 30-18 60-18" />
              </svg>
              <div className="mini mini-brief">
                <span>
                  <b>€</b> Budget found
                </span>
                <span>
                  <b>10</b> weeks
                </span>
                <span>
                  <Check /> Scope drafted
                </span>
              </div>
            </div>
            <div className={`${cls(1)} gfx-run`}>
              <p>Writing the proposal</p>
              <ul>
                {["Overview", "Scope", "Timeline", "Investment", "Team", "Terms"].map((n, i) => (
                  <li key={n} data-state={i < 3 ? "done" : i === 3 ? "writing" : "queued"}>
                    <em>{i < 3 ? <Check /> : <i />}</em>
                    <b>{n}</b>
                    <span>{i < 3 ? "written" : i === 3 ? "writing…" : ""}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={cls(2)}>
              <div className="mini mini-field">
                <small>Start date</small>
                <span>4 May</span>
              </div>
              <svg className="make-wire" viewBox="0 0 64 60">
                <path d="M2 30h60" />
                <path className="pulse" pathLength="100" d="M2 30h60" />
              </svg>
              <div className="mini mini-page">
                <small>
                  <i className="dot" />
                  Live page
                </small>
                <b className="bar" />
                <i className="skel" />
                <i className="skel" style={{ width: "70%" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="make-copy">
          <Tabs
            labels={steps.map((s) => s.tab)}
            active={active}
            onSelect={setActive}
            autoplay={autoplay}
            seconds={6}
            label="Drafting steps"
            nextLabel="Next drafting step"
          />
          <div className="make-text">
            {steps.map((s, i) => (
              <div key={s.tab} className={i === active ? "is-on" : ""} aria-hidden={i !== active}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
