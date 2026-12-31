"use client";
import { useEffect, useRef } from "react";

const COUNT = 12;

export function Orbit() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const tiles = [...root.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0,
      rx = 0;
    const size = new ResizeObserver(() => {
      rx = root.clientWidth * 0.38;
      if (still) draw(0);
    });
    const draw = (t: number) => {
      tiles.forEach((el, i) => {
        const a = (i / COUNT) * Math.PI * 2 + (still ? 0 : t / 4200);
        const depth = (Math.sin(a) + 1) / 2;
        el.style.transform = `translate(-50%, -50%) translate(${Math.cos(a) * rx}px, ${Math.sin(a) * 46 + Math.cos(a) * 14}px) scale(${0.82 + depth * 0.3})`;
        el.style.zIndex = String(Math.round(depth * 10));
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(draw);
    });
    io.observe(root);
    size.observe(root);
    return () => {
      io.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="orbit" ref={ref} aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
