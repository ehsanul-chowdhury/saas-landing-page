"use client";
import { useEffect, useRef } from "react";
import { BAYER, createPass, cssColor, media } from "./webgl";

const CELL = 3;
const POINTS = 24;
const RADIUS = 0.045;
const SPACING = (RADIUS * 2) / (POINTS - 1);
const REST_AFTER = 60;

const FRAGMENT = `
precision highp float;
uniform vec2 cells;
uniform float aspect;
uniform vec3 ink;
uniform vec4 pts[${POINTS}];
${BAYER}
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 p = (cell + 0.5) / cells * vec2(aspect, 1.0);
  float v = 0.0;
  for (int i = 0; i < ${POINTS - 1}; i++) {
    vec4 a = pts[i], b = pts[i + 1];
    vec2 seg = b.xy - a.xy;
    float t = clamp(dot(p - a.xy, seg) / max(dot(seg, seg), 1e-6), 0.0, 1.0);
    float d = length(p - a.xy - seg * t);
    float r = mix(a.z, b.z, t);
    v = max(v, mix(a.w, b.w, t) * exp(-d * d / max(r * r, 1e-6)));
  }
  float alpha = step(bayer(cell), v) * step(0.002, v) * 0.1;
  gl_FragColor = vec4(ink * alpha, alpha);
}`;

export function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (media("(prefers-reduced-motion: reduce)") || !media("(hover: hover) and (pointer: fine)"))
      return;
    const canvas = ref.current!;
    const pass = createPass(canvas, FRAGMENT, true);
    if (!pass) return;
    const { gl, at, draw } = pass;
    gl.uniform3fv(at("ink"), cssColor("--coral"));
    const uCells = at("cells"),
      uAspect = at("aspect"),
      uPts = at("pts");

    const chain = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }));
    const data = new Float32Array(POINTS * 4);
    const head = { x: 0, y: 0 };
    let aspect = 1,
      strength = 0,
      movedAt = 0,
      last = 0,
      frame = 0,
      started = false;

    const resize = () => {
      canvas.width = Math.ceil(innerWidth / CELL);
      canvas.height = Math.ceil(innerHeight / CELL);
      canvas.style.width = `${canvas.width * CELL}px`;
      canvas.style.height = `${canvas.height * CELL}px`;
      aspect = innerWidth / innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uCells, canvas.width, canvas.height);
      gl.uniform1f(uAspect, aspect);
    };

    const tick = (now: number) => {
      const steps = Math.min(Math.max(now - last, 1), 50) * 0.06;
      last = now;
      const target = now - movedAt < REST_AFTER ? 1 : 0;
      strength += (target - strength) * (1 - 0.88 ** steps);
      const ease = 1 - 0.7 ** steps;

      chain.forEach((point, i) => {
        const lead = i ? chain[i - 1] : head;
        point.x += (lead.x - point.x) * ease;
        point.y += (lead.y - point.y) * ease;
        if (i) {
          const dx = point.x - lead.x,
            dy = point.y - lead.y,
            gap = Math.hypot(dx, dy);
          if (gap > SPACING) {
            point.x = lead.x + (dx / gap) * SPACING;
            point.y = lead.y + (dy / gap) * SPACING;
          }
        }
        const along = i / (POINTS - 1);
        data.set(
          [point.x, point.y, RADIUS * (1 - 0.22 * along), 0.75 * (1 - 0.7 * along) * strength],
          i * 4,
        );
      });
      if (!target && strength < 0.002) {
        data.fill(0);
        strength = 0;
      }
      gl.uniform4fv(uPts, data);
      draw();
      frame = strength ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      head.x = (e.clientX / innerWidth) * aspect;
      head.y = 1 - e.clientY / innerHeight;
      movedAt = performance.now();
      if (!started) {
        started = true;
        chain.forEach((p) => Object.assign(p, head));
      }
      if (!frame) {
        last = movedAt;
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="cursor-trail" aria-hidden="true" />;
}
