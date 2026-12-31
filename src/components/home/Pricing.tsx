import { Cta } from "@/components/ui/Cta";
import { mailto, plans } from "@/content/pricing";

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <header className="split-head">
        <h2>
          <span>Pay per proposal.</span> <span>Nothing renews.</span>
        </h2>
        <p>No seats and no subscription. Build for free and pay when you publish.</p>
      </header>
      <div className="plans">
        {plans.map((p) => (
          <article key={p.name} className={`plan card rise ${p.badge ? "is-featured" : ""}`}>
            <h3>
              {p.name}
              {p.badge && <span>{p.badge}</span>}
            </h3>
            <p className="plan-line">{p.line}</p>
            <p className="plan-price">
              <strong>{p.price}</strong> {p.unit}
            </p>
            <Cta href={p.href} inverted={!!p.badge} className="plan-cta">
              {p.action}
            </Cta>
            <p className="plan-lead">{p.lead}</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m3 8.500 3.200 3L13 4.500" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="plan-more card rise">
        <p>
          <b>Sending more than five a month?</b> We&apos;ll work out a price with you. Full refund
          within 14 days on every plan.
        </p>
        <Cta href={mailto("Pricing for our studio")} quiet>
          Talk to us
        </Cta>
      </div>
    </section>
  );
}
