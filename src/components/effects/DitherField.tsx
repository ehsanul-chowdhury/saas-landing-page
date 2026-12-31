"use client";
import { useEffect, useRef, useState } from "react";
import { BAYER, createPass, cssColor, media } from "./webgl";

const CELL = 2.5;
const FRAME = 32;
const SCROLL_FRAME = 64;
const SCROLL_REST = 120;

const FRAGMENT = `
precision highp float;
uniform vec2 size, cells;
uniform float time, bias, contrast;
uniform vec3 accent, paper, mouse;
${BAYER}
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float aspect = size.x / size.y;
  vec2 p = cell / cells * vec2(aspect, 1.0);

  vec2 away = p - mouse.xy * vec2(aspect, 1.0);
  p += away * exp(-dot(away, away) * 10.0) * 0.22 * mouse.z;

  float v = bias
    + 0.20 * sin(dot(p, normalize(vec2(0.55, 1.0))) * 5.2 - time * 0.11)
    + 0.12 * sin(dot(p, normalize(vec2(1.0, 0.28))) * 8.4 + time * 0.07);
  gl_FragColor = vec4(v > bayer(cell) ? accent : mix(accent, paper, contrast), 1.0);
}`;

type Props = { bias?: number; contrast?: number; wide?: boolean };

export function DitherField({ bias = 0.66, contrast = 0.8, wide = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [restored, setRestored] = useState(0);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const lose = (e: Event) => {
      e.preventDefault();
      canvas.style.opacity = "0";
    };
    const restore = () => setRestored((n) => n + 1);
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", restore);
    const unlisten = () => {
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", restore);
    };
    const pass = createPass(canvas, FRAGMENT, false);
    if (!pass) return unlisten;
    const { gl, at, draw } = pass;
    gl.uniform3fv(at("accent"), cssColor("--dither-a", host));
    gl.uniform3fv(at("paper"), cssColor("--dither-b", host));
    gl.uniform1f(at("bias"), bias);
    gl.uniform1f(at("contrast"), contrast);
    const uTime = at("time"),
      uMouse = at("mouse"),
      uSize = at("size"),
      uCells = at("cells");

    const still = media("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0.5, y: 0.5, z: 0 };
    const target = { x: 0.5, y: 0.5, z: 0 };
    let time = 0,
      last = 0,
      frame = 0,
      scrolledAt = 0,
      onScreen = false;

    const render = () => {
      gl.uniform1f(uTime, time);
      gl.uniform3f(uMouse, pointer.x, pointer.y, pointer.z);
      draw();
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const pace = now - scrolledAt < SCROLL_REST ? SCROLL_FRAME : FRAME;
      if (now - last < pace) return;
      const dt = Math.min((now - last) / 1000, 0.5);
      last = now;
      time += dt;
      const ease = 1 - Math.exp(-dt * 8);
      pointer.x += (target.x - pointer.x) * ease;
      pointer.y += (target.y - pointer.y) * ease;
      pointer.z += (target.z - pointer.z) * ease;
      render();
    };

    const resize = new ResizeObserver(() => {
      const w = Math.max(1, host.clientWidth),
        h = Math.max(1, host.clientHeight);
      canvas.width = Math.ceil(w / CELL);
      canvas.height = Math.ceil(h / CELL);
      canvas.style.width = `${canvas.width * CELL}px`;
      canvas.style.height = `${canvas.height * CELL}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uSize, w, h);
      gl.uniform2f(uCells, canvas.width, canvas.height);
      render();
      canvas.style.opacity = "1";
    });
    resize.observe(host);

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      onScreen = entry.isIntersecting;
      if (onScreen && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visible.observe(host);

    const scroll = () => {
      scrolledAt = performance.now();
    };
    addEventListener("scroll", scroll, { passive: true });

    const move = (e: PointerEvent) => {
      if (!onScreen) return;
      const box = host.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = 1 - (e.clientY - box.top) / box.height;
      target.z = 1;
    };
    const leave = () => {
      target.z = 0;
    };
    const source: Window | HTMLElement = wide ? window : host;
    if (!still && media("(hover: hover) and (pointer: fine)")) {
      source.addEventListener("pointermove", move as EventListener, { passive: true });
      if (!wide) source.addEventListener("pointerleave", leave);
    }
    return () => {
      unlisten();
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      removeEventListener("scroll", scroll);
      source.removeEventListener("pointermove", move as EventListener);
      source.removeEventListener("pointerleave", leave);
    };
  }, [bias, contrast, wide, restored]);

  return <canvas ref={ref} className="dither" aria-hidden="true" />;
}
