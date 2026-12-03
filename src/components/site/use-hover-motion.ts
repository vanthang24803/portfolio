"use client";

import { useEffect, useRef, type RefObject } from "react";

/* Distances are SVG units, times are seconds, phase is a fraction of one period */
export type Motion =
  | { kind: "wave"; lift: number; period: number; phase: number }
  | { kind: "travel"; from: [number, number]; to: [number, number]; period: number; phase: number }
  | { kind: "pop"; delay: number }
  | { kind: "dim"; amount: number }
  | { kind: "scroll"; speed: number; span: number }
  | { kind: "spin"; radius: number; offset: number }
  | { kind: "sink"; drop: number; fade: number }
  | { kind: "dash"; speed: number }
  | { kind: "glide"; x: number; y: number; period: number; phase: number };

type Clock = { level: number; time: number; travelled: number };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const wrap = (v: number, span: number) => ((v % span) + span) % span;

function apply(el: SVGElement, motion: Motion, { level, time, travelled }: Clock) {
  switch (motion.kind) {
    case "wave": {
      const swing = 0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, time / motion.period - motion.phase));
      el.style.transform = `translateY(${-motion.lift * swing * level}px)`;
      break;
    }
    case "travel": {
      const p = wrap(time / motion.period + motion.phase, 1);
      const x = motion.from[0] + (motion.to[0] - motion.from[0]) * p;
      const y = motion.from[1] + (motion.to[1] - motion.from[1]) * p;
      el.style.transform = `translate(${x * level}px, ${y * level}px)`;
      el.style.opacity = String(1 - level * (1 - clamp(Math.min(p, 1 - p) / 0.15)));
      break;
    }
    case "pop": {
      const shown = level * (1 - Math.pow(1 - clamp((time - motion.delay) / 0.4), 3));
      const bob = Math.sin((time - motion.delay) * 3) * 3;
      el.style.opacity = String(shown);
      el.style.transform = `translateY(${(1 - shown) * 14 + bob * shown}px)`;
      break;
    }
    case "dim":
      el.style.opacity = String(1 - motion.amount * level);
      break;
    case "scroll":
      /* conveyors keep their place when the pointer leaves, so nothing snaps back */
      el.style.transform = `translateX(${wrap(travelled * motion.speed, motion.span)}px)`;
      break;
    case "spin":
      el.setAttribute("rx", String(motion.radius * Math.abs(Math.cos(motion.offset + travelled * 3))));
      break;
    case "sink":
      el.style.transform = `translateY(${motion.drop * level}px)`;
      el.style.opacity = String(1 - motion.fade * level);
      break;
    case "dash":
      el.style.strokeDashoffset = String(-travelled * motion.speed);
      break;
    case "glide": {
      /* out and back along a straight line */
      const swing = 0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, time / motion.period - motion.phase));
      el.style.transform = `translate(${motion.x * swing * level}px, ${motion.y * swing * level}px)`;
      break;
    }
  }
}

/** Drives every [data-motion] element under `ref`: eases in while `active`, eases back to rest after. */
export function useHoverMotion(ref: RefObject<HTMLElement | null>, active: boolean) {
  const clock = useRef<Clock>({ level: 0, time: 0, travelled: 0 });

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = [...root.querySelectorAll<SVGElement>("[data-motion]")].map((el) => ({
      el,
      motion: JSON.parse(el.getAttribute("data-motion")!) as Motion,
    }));
    const state = clock.current;
    const target = active ? 1 : 0;
    if (!active && state.level === 0) return;

    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      state.level += (target - state.level) * (1 - Math.exp(-dt * 7));
      if (Math.abs(target - state.level) < 0.003) state.level = target;
      state.time += dt;
      state.travelled += dt * state.level;
      items.forEach(({ el, motion }) => apply(el, motion, state));

      if (!active && state.level === 0) {
        state.time = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [ref, active]);
}
