"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Autoplay } from "./useAutoplay";

type Props = {
  labels: string[];
  active: number;
  onSelect: (i: number) => void;
  autoplay: Autoplay;
  seconds: number;
  label: string;
  nextLabel: string;
};

export function Tabs({ labels, active, onSelect, autoplay, seconds, label, nextLabel }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<CSSProperties>({ opacity: 0 });
  const [visible, setVisible] = useState(false);
  const [more, setMore] = useState({ left: false, right: false });
  const { playing, running, stop, toggle } = autoplay;
  const following = (active + 1) % labels.length;
  const choose = (i: number) => {
    stop();
    onSelect(i);
  };
  const measure = () => {
    const { scrollLeft, scrollWidth, clientWidth } = bar.current!;
    const left = scrollLeft > 4;
    const right = scrollLeft + clientWidth < scrollWidth - 4;
    setMore((m) => (m.left === left && m.right === right ? m : { left, right }));
  };

  useEffect(() => {
    const el = bar.current!;
    const place = () => {
      const b = el.querySelectorAll("button")[active];
      setPill({
        width: b.offsetWidth,
        height: b.offsetHeight,
        transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)`,
      });
      el.scrollTo({
        left: b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2,
        behavior: "smooth",
      });
      measure();
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div className="tabs" ref={root}>
      <div
        className={`tabbar ${more.left ? "more-left" : ""} ${more.right ? "more-right" : ""}`}
        ref={bar}
        role="group"
        aria-label={label}
        onScroll={measure}
      >
        <i className="tab-pill" style={pill} aria-hidden="true" />
        {labels.map((l, i) => (
          <button key={l} type="button" aria-pressed={i === active} onClick={() => choose(i)}>
            {l}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="tab-control tab-next"
        aria-label={nextLabel}
        onClick={() => choose(following)}
      >
        <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </button>
      <button
        type="button"
        className="tab-control tab-play"
        aria-label={`${playing ? "Pause" : "Play"} ${label.toLowerCase()}`}
        onClick={toggle}
      >
        <svg className="ring" viewBox="0 0 40 40" aria-hidden="true">
          <circle className="ring-track" cx="20" cy="20" r="16.5" />
          <circle
            key={active}
            className="ring-fill"
            cx="20"
            cy="20"
            r="16.5"
            pathLength="1"
            onAnimationEnd={() => onSelect(following)}
            style={{
              animationDuration: `${seconds}s`,
              animationPlayState: visible && running ? "running" : "paused",
            }}
          />
        </svg>
        <svg className="play-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d={playing ? "M4.500 3.500h2.500v9H4.500zM9 3.500h2.500v9H9z" : "M5.500 3v10L13 8z"}
          />
        </svg>
      </button>
    </div>
  );
}
