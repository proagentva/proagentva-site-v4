import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Phone address bars resize the page as you scroll. Ignore that, so scenes don't jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts a number up or down with the scroll and writes it into the element.
export function count(tl, el, to, at, { from = 0, dur = 1, fmt = (n) => Math.round(n).toLocaleString("en-US") } = {}) {
  const o = { n: from };
  el.textContent = fmt(from);
  tl.to(o, { n: to, duration: dur, ease: "power2.out", onUpdate: () => { el.textContent = fmt(o.n); } }, at);
}

// Types text in step with the scroll.
export function type(tl, el, text, at, dur) {
  const o = { n: 0 };
  el.textContent = "";
  tl.to(o, { n: text.length, duration: dur, ease: "none", onUpdate: () => { el.textContent = text.slice(0, Math.round(o.n)); } }, at);
}

export { gsap, ScrollTrigger };
