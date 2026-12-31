import Image from "next/image";

export const shotNames = [
  "Overview",
  "Scope",
  "Timeline",
  "Investment",
  "Work",
  "Team",
  "Terms",
  "Sign",
];

const Head = ({ title, text }: { title: string; text: string }) => (
  <header className="shot-head">
    <h3>{title}</h3>
    <p>{text}</p>
  </header>
);

export function Shot({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="shot shot-cover">
          <Image
            src="/images/cover.jpg"
            alt=""
            fill
            sizes="(max-width: 1400px) 92vw, 1296px"
            preload
          />
          <b className="wordmark">HALDEN</b>
          <h3>
            A quieter way
            <br />
            up the mountain.
          </h3>
          <dl>
            <div>
              <dt>Client</dt>
              <dd>Halden Outdoor</dd>
            </div>
            <div>
              <dt>Project</dt>
              <dd>Brand and website</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>10 weeks</dd>
            </div>
            <div>
              <dt>Valid until</dt>
              <dd>30 March</dd>
            </div>
          </dl>
        </div>
      );
    case 1:
      return (
        <div className="shot">
          <Head title="Scope" text="Everything we'll make, and just as clearly, what we won't." />
          <div className="shot-cards">
            {[
              ["Identity", "Wordmark, color, type and the rules that hold them together."],
              ["Website", "Twelve templates, designed and built, ready for your team to edit."],
              ["Launch kit", "Social, email and store signage for the first six weeks."],
            ].map(([t, d], i) => (
              <div key={t} className={i === 0 ? "is-accent" : ""}>
                <i />
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 2:
      return (
        <div className="shot">
          <Head title="Timeline" text="Ten weeks, four hand-ins. You'll see work every Friday." />
          <div className="shot-gantt">
            {[
              ["Research", 0, 20],
              ["Identity", 15, 35],
              ["Website", 40, 45],
              ["Launch", 82, 18],
            ].map(([t, x, w], i) => (
              <div key={t}>
                <span>{t}</span>
                <em>
                  <i
                    className={i === 1 ? "is-accent" : ""}
                    style={{ marginLeft: `${x}%`, width: `${w}%` }}
                  />
                </em>
              </div>
            ))}
          </div>
        </div>
      );
    case 3:
      return (
        <div className="shot">
          <Head title="Investment" text="Pick what you need. The total follows along." />
          <div className="shot-price">
            <ul>
              {[
                ["Identity", "€9,500", true],
                ["Website", "€14,000", true],
                ["Launch kit", "€3,200", false],
              ].map(([t, p, on]) => (
                <li key={String(t)}>
                  <i className={on ? "is-on" : ""} />
                  <b>{t}</b>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div>
              <span>Total</span>
              <strong>€23,500</strong>
              <span>Three payments, first one on signing</span>
            </div>
          </div>
        </div>
      );
    case 4:
      return (
        <div className="shot">
          <Head
            title="Work"
            text="Three projects close to yours, and what each one had to solve."
          />
          <div className="shot-work">
            {[
              ["/images/example-a.jpg", "Norrland"],
              ["/images/example-b.jpg", "Trailhead"],
              ["/images/walkthrough.jpg", "Riverrun"],
            ].map(([s, t]) => (
              <figure key={s}>
                <div>
                  <Image src={s} alt="" fill sizes="30vw" />
                </div>
                <figcaption>{t}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      );
    case 5:
      return (
        <div className="shot">
          <Head title="Team" text="The people in this document are the people on the project." />
          <div className="shot-team">
            {[
              ["Lead", "Design"],
              ["Build", "Engineering"],
              ["Words", "Copy"],
              ["Days", "Producer"],
            ].map(([a, b], i) => (
              <div key={b}>
                <i className={i === 0 ? "is-accent" : ""} />
                <b>{b}</b>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 6:
      return (
        <div className="shot">
          <Head title="Terms" text="Written so you can read them without a lawyer in the room." />
          <div className="shot-terms">
            {[
              ["Ownership", "Everything is yours once the last invoice is paid."],
              ["Changes", "Two rounds per hand-in. More is fine, we'll quote it first."],
              ["Stopping", "Either of us can stop with two weeks' notice."],
            ].map(([t, d]) => (
              <div key={t}>
                <b>{t}</b>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="shot shot-sign">
          <h3>Ready when you are.</h3>
          <svg viewBox="0 0 300 90" aria-hidden="true">
            <path d="M12 62c22-46 40-58 44-44s-30 58-22 58 28-44 38-44-12 34-2 34 20-32 30-32-8 30 4 30 16-22 26-22 0 20 12 20 40-34 60-34-26 34-8 34 40-14 92-26" />
          </svg>
          <span>Accept and sign</span>
        </div>
      );
  }
}

export function ShotStack({ active }: { active: number }) {
  return (
    <div className="shots" role="img" aria-label={`Sample proposal, ${shotNames[active]} page`}>
      {shotNames.map((n, i) => (
        <div key={n} className={`shot-slot ${i === active ? "is-active" : ""}`} aria-hidden="true">
          <Shot index={i} />
        </div>
      ))}
    </div>
  );
}
