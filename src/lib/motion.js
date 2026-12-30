import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Phone address bars resize the page as you scroll. Ignore that, so scenes don't jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
export const calm = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs fn once the element is about two screens away, so a long page starts fast.
export function whenNear(el, fn) {
  let undo;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); undo = fn(); } }, { rootMargin: "180% 0px" });
  io.observe(el);
  return () => { io.disconnect(); undo?.(); };
}

// Sets up a section's scroll animation, rebuilds it when the layout changes
// between phone and desktop, and cleans up. With reduced motion the section
// gets the class "still" and shows its finished state.
export function useScene(build) {
  const root = useRef(null);
  useIso(() => {
    const el = root.current;
    if (calm()) { el.classList.add("still"); return; }
    return whenNear(el, () => {
      const mm = gsap.matchMedia(root);
      mm.add({ wide: "(min-width: 900px)", narrow: "(max-width: 899px)" }, (ctx) => build({ el, q: gsap.utils.selector(root), wide: ctx.conditions.wide }));
      return () => mm.revert();
    });
  }, []);
  return root;
}

// A timeline tied to a tall section with a sticky stage inside.
export const scrubbed = (trigger, extra = {}) => gsap.timeline({
  defaults: { ease: "power2.inOut", duration: 0.7 },
  scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true, ...extra },
});

// Hides targets now and reveals them later, so nothing flashes early.
export const show = (tl, t, from, to, at) => { gsap.set(t, from); tl.to(t, to, at); };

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

// True while the element is on screen; `once` keeps it true after the first time.
export function useInView({ once = false, margin = "0px 0px -15% 0px" } = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting && once) io.disconnect(); }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [once, margin]);
  return [ref, seen];
}

export { gsap, ScrollTrigger };
