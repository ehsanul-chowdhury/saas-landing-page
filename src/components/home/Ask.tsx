"use client";
import { useEffect, useRef, useState } from "react";

const COLS = 40;
const ROWS = 15;

type Cell = "gone" | "dot" | "dark" | "key" | "quiet";
type Label = { name: string; value: string; x: number; y?: number; key?: boolean };
type Chat = {
  question: string;
  answer: string;
  caption: string;
  labels: Label[];
  cell: (x: number, y: number) => Cell;
};

const minutes = [2, 7, 3, 15, 0];
const progress = [37, 27, 13];
const prices = [3, 6, 10, 12, 14];

const chats: Chat[] = [
  {
    question: "Why has Halden gone quiet?",
    answer:
      "Probably price. Finance came back to Investment three times this week and hasn't opened Terms.",
    caption: "Time on each page",
    labels: [
      { name: "Overview", value: "0:40", x: 0 },
      { name: "Scope", value: "2:10", x: 8 },
      { name: "Timeline", value: "0:55", x: 16 },
      { name: "Investment", value: "4:35", x: 24, key: true },
      { name: "Terms", value: "0:00", x: 32 },
    ],
    cell: (x, y) => {
      const page = Math.floor(x / 8);
      if (x % 8 === 7 || ROWS - y > minutes[page]) return "dot";
      return page === 3 ? "key" : "dark";
    },
  },
  {
    question: "What's likely to close this month?",
    answer:
      "Two of the three. Trailhead needs an answer about dates before Friday, and Halden is stuck on price.",
    caption: "How close each deal is to a signature",
    labels: [
      { name: "Norrland Lodge", value: "€25,200", x: 0, y: 0 },
      { name: "Trailhead Guides", value: "€16,800", x: 0, y: 5, key: true },
      { name: "Halden Outdoor", value: "€23,500", x: 0, y: 10 },
    ],
    cell: (x, y) => {
      const deal = Math.floor(y / 5);
      if (y % 5 < 3) return "gone";
      if (x >= progress[deal]) return "dot";
      return deal === 0 ? "dark" : deal === 1 ? "key" : "quiet";
    },
  },
  {
    question: "What do we charge for twelve templates?",
    answer:
      "Usually just under €14,000. The two proposals that closed fastest were both below that.",
    caption: "Price of your last five proposals, on a scale from €12,000",
    labels: [
      { name: "Lowest", value: "€12,600", x: 0 },
      { name: "Typical", value: "€13,900", x: 16, key: true },
      { name: "Highest", value: "€14,800", x: 32 },
    ],
    cell: (x, y) => {
      const proposal = Math.floor(x / 8);
      if (x % 8 === 7 || ROWS - y > prices[proposal]) return "dot";
      return proposal === 2 ? "key" : "dark";
    },
  },
];

const wall = Array.from({ length: COLS * ROWS }, (_, i) => [i % COLS, Math.floor(i / COLS)]);

export function Ask() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [asked, setAsked] = useState(false);
  const { caption, labels, cell } = chats[active];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ask">
      <div className="ask-board" ref={ref}>
        <div className="ask-copy">
          <h2>Ask anything about a deal.</h2>
          <p className="ask-hint">Pick a question to see the answer.</p>
          <ul className={seen && !asked ? "is-waiting" : undefined}>
            {chats.map(({ question, answer }, i) => (
              <li key={question} className={i === active ? "is-open" : undefined}>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`ask-answer-${i}`}
                  onClick={() => {
                    setActive(i);
                    setAsked(true);
                  }}
                >
                  <span>{question}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 2.500v11M2.500 8h11" />
                  </svg>
                </button>
                <div className="ask-answer" id={`ask-answer-${i}`} inert={i !== active}>
                  <p>{answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <figcaption>{caption}</figcaption>
          <div className="ask-plot">
            <svg viewBox={`0 0 ${COLS} ${ROWS}`} aria-hidden="true">
              {wall.map(([x, y]) => (
                <rect
                  key={`${x}-${y}`}
                  className={`is-${seen ? cell(x, y) : "dot"}`}
                  x={x + 0.06}
                  y={y + 0.06}
                  width="0.88"
                  height="0.88"
                  style={{ transitionDelay: `${x * 9 + (ROWS - y) * 14}ms` }}
                />
              ))}
            </svg>
            <dl key={active}>
              {labels.map(({ name, value, x, y = ROWS, key }) => (
                <div
                  key={name}
                  className={y < ROWS ? "is-row" : undefined}
                  style={{ left: `${(x / COLS) * 100}%`, top: `${(y / ROWS) * 100}%` }}
                >
                  <dt>{name}</dt>
                  <dd className={key ? "is-key" : undefined}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </figure>
      </div>
    </section>
  );
}
