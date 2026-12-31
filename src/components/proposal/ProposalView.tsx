"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { euro, type Proposal } from "@/content/proposals";
import { site } from "@/config/site";

const sections = ["Overview", "Scope", "Timeline", "Investment", "Accept"];

export function ProposalView({ p }: { p: Proposal }) {
  const [on, setOn] = useState(() => p.options.map((o) => o.on));
  const [accepted, setAccepted] = useState(false);
  const total = p.options.reduce((sum, o, i) => sum + (on[i] ? o.price : 0), 0);
  const toggle = (i: number) => {
    setOn(on.map((v, j) => (i === j ? !v : v)));
    setAccepted(false);
  };

  return (
    <div className="prop" style={{ "--accent": p.accent } as CSSProperties}>
      <section className="prop-bar" aria-label="About this sample">
        <span>
          This is a sample made with {site.name}. {p.client} isn&apos;t a real company.
        </span>
        <Link href={site.signupUrl}>Make your own</Link>
      </section>
      <aside>
        <b className="wordmark">{p.mark}</b>
        <nav aria-label="Proposal">
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>
              {s}
            </a>
          ))}
        </nav>
        <p>
          <span>Total</span>
          <strong>{euro(total)}</strong>
        </p>
      </aside>
      <main>
        <section className="prop-cover">
          <Image src={p.image} alt="" fill preload sizes="(max-width: 899px) 100vw, 80vw" />
          <h1>
            {p.headline[0]}
            <br />
            {p.headline[1]}
          </h1>
          <dl>
            <div>
              <dt>Client</dt>
              <dd>{p.client}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{p.weeks} weeks</dd>
            </div>
            <div>
              <dt>Valid until</dt>
              <dd>{p.validUntil}</dd>
            </div>
          </dl>
        </section>
        <section id="overview">
          <h2>Overview</h2>
          <p className="prop-lead">{p.about}</p>
        </section>
        <section id="scope">
          <h2>Scope</h2>
          <div className="prop-scope">
            {p.options.map((o, i) => (
              <div key={o.name} className={on[i] ? "" : "is-off"}>
                <h3>{o.name}</h3>
                <p>{o.detail}</p>
                <small>{on[i] ? "Included" : "Not included"}</small>
              </div>
            ))}
          </div>
        </section>
        <section id="timeline">
          <h2>Timeline</h2>
          <ol className="prop-time">
            {p.timeline.map((t) => (
              <li key={t.name}>
                <span>{t.name}</span>
                <em>
                  <i
                    style={{
                      marginLeft: `${((t.from - 1) / p.weeks) * 100}%`,
                      width: `${((t.to - t.from + 1) / p.weeks) * 100}%`,
                    }}
                  />
                </em>
                <small>{t.from === t.to ? `Week ${t.from}` : `Weeks ${t.from} to ${t.to}`}</small>
              </li>
            ))}
          </ol>
        </section>
        <section id="investment">
          <h2>Investment</h2>
          <div className="prop-price">
            <div>
              {p.options.map((o, i) => (
                <label key={o.name}>
                  <input
                    className="switch"
                    type="checkbox"
                    role="switch"
                    checked={on[i]}
                    disabled={o.fixed}
                    onChange={() => toggle(i)}
                  />
                  <span>
                    <b>{o.name}</b>
                    {o.fixed && <small>Always included</small>}
                  </span>
                  <span>{euro(o.price)}</span>
                </label>
              ))}
            </div>
            <p aria-live="polite">
              <span>Total, excluding VAT</span>
              <strong>{euro(total)}</strong>
              <span>
                Three payments of about {euro(Math.round(total / 3))}. The first is due on signing.
              </span>
            </p>
          </div>
        </section>
        <section id="accept">
          <h2>Ready when you are.</h2>
          {accepted ? (
            <p className="prop-done" role="status">
              That&apos;s how it feels for your client. Because this is a sample, nothing was signed
              or sent.
            </p>
          ) : (
            <button type="button" onClick={() => setAccepted(true)}>
              Accept for {euro(total)}
            </button>
          )}
        </section>
      </main>
    </div>
  );
}
