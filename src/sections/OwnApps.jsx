import { useRef } from "react";
import { calm, count, gsap, ScrollTrigger, type, useIso, whenNear } from "../lib/motion";
import GetArv, { ADDRESS } from "./GetArv";
import CrmPro from "./CrmPro";
import "./own-apps.css";

const usd = (n) => `$${(Math.round(n / 500) * 500).toLocaleString("en-US")}`;

// Get ARV on the left, CRM Pro on the right, words in the middle. One scroll
// tells one story: price a house, send the offer, follow it to a contract.
export default function OwnApps() {
  const root = useRef(null);

  useIso(() => {
    if (calm()) { root.current.classList.add("still"); return; }
    return whenNear(root.current, () => {
    const q = gsap.utils.selector(root);
    const el = (s) => q(s)[0];
    const mm = gsap.matchMedia(root);

    mm.add({ wide: "(min-width: 900px)", narrow: "(max-width: 899px)" }, (ctx) => {
      const { wide } = ctx.conditions;
      const arv = el("[data-win=arv]"), crm = el("[data-win=crm]"), stage = el(".apps-stage");

      // The windows drift in from both sides while the section arrives.
      const enter = { trigger: root.current, start: "top 95%", end: "top top", scrub: 0.6 };
      if (wide) {
        gsap.from(q(".slot-l"), { xPercent: -45, opacity: 0, filter: "blur(16px)", ease: "power1.out", scrollTrigger: enter });
        gsap.from(q(".slot-r"), { xPercent: 45, opacity: 0, filter: "blur(16px)", ease: "power1.out", scrollTrigger: enter });
      } else gsap.from(q(".slot-l"), { yPercent: 30, opacity: 0, ease: "power1.out", scrollTrigger: enter });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 0.7 },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
      });

      // Focus: the window being talked about comes forward, the other falls back.
      const near = (w, side) => ({ rotateY: side * 5, z: 30, opacity: 1, filter: "blur(0px) brightness(1)" });
      const far = (side) => ({ rotateY: side * 20, z: -140, opacity: 0.75, filter: "blur(3px) brightness(.55)" });
      const flat = { rotateY: 0, z: 0, opacity: 1, filter: "blur(0px) brightness(1)" };
      const rest = (side) => ({ rotateY: side * 13, z: 0, opacity: 1, filter: "blur(0px) brightness(1)" });
      if (wide) {
        gsap.set(arv, rest(1)); gsap.set(crm, rest(-1));
        tl.to(arv, near(arv, 1), 0.5).to(crm, far(-1), 0.5);
        tl.to([arv, crm], flat, 6.5);
        tl.to(arv, far(1), 8.6).to(crm, near(crm, -1), 8.6);
        tl.to(arv, rest(1), 12.9).to(crm, rest(-1), 12.9);
      } else {
        const w = () => stage.offsetWidth;
        tl.to(q(".slot-l"), { x: () => -w(), duration: 1 }, 6.9).fromTo(q(".slot-r"), { x: w }, { x: 0, duration: 1, immediateRender: true }, 6.9);
      }
      tl.fromTo(q(".glow-l"), { opacity: 0.35 }, { opacity: 1 }, 0.5).to(q(".glow-l"), { opacity: 0.25 }, 8.6);
      tl.fromTo(q(".glow-r"), { opacity: 0.35 }, { opacity: 0.15 }, 0.5).to(q(".glow-r"), { opacity: 1 }, 8.6);
      tl.to(q(".glow-l, .glow-r"), { opacity: 0.6 }, 12.9);

      // Sets the hidden state on every target now, then reveals them in turn.
      const show = (t, from, to, at) => { gsap.set(t, from); tl.to(t, to, at); };

      // Words in the middle.
      const lines = q(".say");
      gsap.set(lines.slice(1), { opacity: 0, yPercent: 24, filter: "blur(8px)" });
      [0.5, 6.5, 8.6, 12.9].forEach((at, i) => {
        tl.to(lines[i], { opacity: 0, yPercent: -24, filter: "blur(8px)", duration: 0.45, ease: "power2.in" }, at);
        tl.to(lines[i + 1], { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.55, ease: "power2.out" }, at + 0.45);
      });

      // Get ARV: type the address, find the comps, land on an offer.
      tl.to(q(".ghost"), { opacity: 0, duration: 0.05 }, 1.0);
      type(tl, el(".typed"), ADDRESS, 1.0, 1.1);
      tl.set(q(".caret"), { visibility: "hidden" }, 2.2);
      tl.to(q(".arv-go"), { scale: 0.9, duration: 0.12 }, 2.25).to(q(".arv-go"), { scale: 1, duration: 0.18 }, 2.37);
      show(q(".arv-map svg"), { scale: 1.5, opacity: 0.22 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" }, 2.4);
      show(q(".subject"), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.8)" }, 2.7);
      show(q(".radius"), { attr: { r: 0 }, opacity: 0 }, { attr: { r: 150 }, opacity: 1, duration: 0.9, ease: "power2.out" }, 3.0);
      show(q(".comp"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.25, ease: "back.out(2)" }, 3.3);
      show(q(".link"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.25 }, 3.4);
      show(q(".arv-comps li"), { yPercent: -70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.25, ease: "power2.out" }, 3.6);
      show(q(".arv-card"), { opacity: 0.16 }, { opacity: 1, duration: 0.4 }, 4.5);
      count(tl, el("[data-n=arv]"), 285000, 4.5, { dur: 0.9, fmt: usd });
      show(q(".arv-math span"), { opacity: 0, xPercent: -14 }, { opacity: 1, xPercent: 0, duration: 0.35, stagger: 0.25, ease: "power2.out" }, 5.2);
      show(q(".arv-offer"), { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 5.8);
      count(tl, el("[data-n=offer]"), 161500, 5.8, { from: 285000, dur: 0.5, fmt: usd });

      // The offer leaves Get ARV and lands on the lead in CRM Pro. Positions are
      // read from layout, not from the tilted windows, so it lands exactly.
      const at = (node) => { let x = node.offsetWidth / 2, y = node.offsetHeight / 2; for (let n = node; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y }; };
      const chip = q(".chip"), from = () => at(el(".arv-offer")), to = () => at(el(".l-main"));
      tl.set(chip, { x: () => from().x, y: () => from().y }, 0);
      tl.fromTo(chip, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.2 }, 6.7);
      tl.to(chip, { x: () => (from().x + to().x) / 2, duration: 0.6, ease: "power1.in" }, 6.9).to(chip, { x: () => to().x, duration: 0.6, ease: "power1.out" }, 7.5);
      tl.to(chip, { y: () => Math.min(from().y, to().y) - stage.offsetHeight * (wide ? 0.14 : 0.04), duration: 0.6, ease: "power2.out" }, 6.9).to(chip, { y: () => to().y, duration: 0.6, ease: "power2.in" }, 7.5);
      tl.fromTo(chip, { rotate: 0 }, { rotate: 6, duration: 0.6 }, 6.9).to(chip, { rotate: 0, duration: 0.6 }, 7.5);
      tl.to(chip, { scale: 0.4, opacity: 0, duration: 0.2, ease: "power2.in" }, 8.05);

      // CRM Pro: leads arrive, the deal gets followed up, then signed.
      show(q(".l-a, .l-b, .l-c"), { opacity: 0, y: "-3em" }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.18, ease: "power2.out" }, 6.7);
      show(q(".l-main"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.7)" }, 7.1);
      tl.to(q(".l-main"), { scale: 1.1, duration: 0.14 }, 8.1).to(q(".l-main"), { scale: 1, duration: 0.25 }, 8.24);
      const tags = q(".tag i");
      gsap.set(tags.slice(1), { opacity: 0 });
      tl.to(tags[0], { opacity: 0, duration: 0.1 }, 8.12).to(tags[1], { opacity: 1, duration: 0.1 }, 8.14);
      const cols = q(".crm-board > div:not(.lead)");
      const slide = (n, t) => tl.to(q(".l-main"), { x: () => cols[n].offsetLeft - cols[0].offsetLeft, duration: 0.7 }, t).to(q(".l-main"), { rotate: 4, duration: 0.3 }, t).to(q(".l-main"), { rotate: 0, duration: 0.35 }, t + 0.35);
      slide(1, 9.2);
      show(q(".crm-touch"), { opacity: 0.16 }, { opacity: 1, duration: 0.3 }, 9.6);
      show(q(".crm-touch li span"), { scale: 0.5, backgroundColor: "#22304F", color: "rgba(8,18,8,0)" }, { scale: 1, backgroundColor: "#9ED337", color: "rgba(8,18,8,1)", duration: 0.28, stagger: 0.24, ease: "back.out(2)" }, 9.8);
      slide(2, 11.0);
      tl.to(tags[1], { opacity: 0, duration: 0.1 }, 11.5).to(tags[2], { opacity: 1, duration: 0.1 }, 11.52);
      tl.to(q(".l-main"), { backgroundColor: "#2C5A2E", borderColor: "#9ED337", duration: 0.25 }, 11.5);
      show(q(".crm-dash"), { opacity: 0.16 }, { opacity: 1, duration: 0.3 }, 11.6);
      show(q(".crm-bars i"), { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.07, ease: "power2.out" }, 11.7);
      count(tl, el("[data-n=leads]"), 84, 11.7, { dur: 0.8 });
      count(tl, el("[data-n=deals]"), 6, 11.7, { dur: 0.8 });
      tl.to({}, { duration: 0.9 }, 13.9);
      if (wide) tl.to(q(".slot-l"), { xPercent: 4 }, 0.5).to(q(".slot-l"), { xPercent: 0 }, 6.5).to(q(".slot-r"), { xPercent: -4 }, 8.6).to(q(".slot-r"), { xPercent: 0 }, 12.9);
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
    });
  }, []);

  return (
    <section ref={root} className="apps" id="apps" aria-label="Our own apps: Get ARV and CRM Pro">
      <div className="apps-stage">
        <i className="glow-l" /><i className="glow-r" />
        <div className="slot slot-l" aria-hidden="true"><div className="float"><GetArv /></div></div>
        <div className="words">
          <div className="say"><h2>We build our own software.</h2><p>Two apps, made for the way wholesalers work.</p></div>
          <div className="say"><h2>Know your number.</h2><p>Type an address. <b className="o">Get ARV</b> finds the comps and does the math.</p></div>
          <div className="say"><h2>Then we go after it.</h2><p>Your team takes the number and works the seller.</p></div>
          <div className="say"><h2>No lead goes quiet.</h2><p><b className="b">CRM Pro</b> keeps every call, text and offer in one place.</p></div>
          <div className="say"><h2>They’re yours too.</h2><p>Free to use while you work with us.</p></div>
        </div>
        <div className="slot slot-r" aria-hidden="true"><div className="float two"><CrmPro /></div></div>
        <div className="chip" aria-hidden="true">Offer <b>$161,500</b></div>
      </div>
    </section>
  );
}
