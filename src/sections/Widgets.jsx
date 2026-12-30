import { Fragment } from "react";
import { Phone, Zap } from "lucide-react";
import { count, gsap, show, useScene } from "../lib/motion";
import Logo from "../ui/Logo";
import House from "../ui/House";
import "./widgets.css";

const TALK = [
  ["Caller", "Hi Dana, it's Hassan. You asked about selling the house on Maple?"],
  ["Seller", "Yes, but it needs a roof. Nobody wants it."],
  ["Caller", "That's fine, we buy as-is. How soon would you like to be out?"],
  ["Seller", "End of next month, if I can."],
];
const WAVE = Array.from({ length: 64 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.9) * 46 + Math.sin(i * 0.37 + 2) * 36));
const TEXTS = [["", "Hi Mark, still thinking about selling 44 Oak Ave?"], ["in", "Maybe. What would you pay?"], ["", "I can have a number for you today. Is it vacant?"], ["in", "Yes. Call me at 4"]];
const ADS = [22, 30, 27, 41, 48, 57, 62, 78, 90];
const usd = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
// The workflow: [app, what happens, x, y] in percent of the board.
const STEPS = [["Meta Ads", "New lead", 9, 50], ["Zapier", "Sorts it", 33, 50], ["HubSpot", "Saves it", 58, 50], ["Twilio", "Texts the seller", 87, 14], ["Slack", "Pings your closer", 87, 50], ["QuickBooks", "Tracks the cost", 87, 86]];
const WIRES = [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]];

export default function Widgets() {
  const root = useScene(({ q, wide }) => {
    // Each window springs up from the page as you reach it, then plays its story.
    const pop = (sel, from) => {
      const c = q(sel)[0];
      gsap.fromTo(c, { scale: 0.45, opacity: 0, y: 170, transformPerspective: 1300, ...from }, { scale: 1, opacity: 1, y: 0, rotateX: 0, rotateY: 0, rotate: 0, ease: "back.out(1.25)", scrollTrigger: { trigger: c.parentNode, start: "top 96%", end: "top 48%", scrub: 0.7 } });
      return gsap.timeline({ defaults: { duration: 0.3, ease: "power2.out" }, scrollTrigger: { trigger: c.parentNode, start: wide ? "top 58%" : "top 62%", end: wide ? "bottom 72%" : "bottom 82%", scrub: 0.7 } });
    };
    const a = pop(".w-call", { rotateX: 40, rotateY: wide ? 18 : 0 });
    show(a, q(".wave i"), { backgroundColor: "#34466D" }, { backgroundColor: "#FFB53D", duration: 0.05, stagger: 0.035 }, 0);
    count(a, q("[data-w=time]")[0], 42, 0, { dur: 2.2, fmt: (n) => `0:${String(Math.round(n)).padStart(2, "0")}` });
    show(a, q(".talk li"), { opacity: 0.12, x: -18 }, { opacity: 1, x: 0, stagger: 0.5 }, 0.1);
    show(a, q(".talk-end"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, ease: "back.out(2)" }, 2.1);
    const b = pop(".w-sms", { rotateX: 40, rotateY: wide ? -18 : 0 });
    show(b, q(".sms li"), { opacity: 0, y: 26, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, stagger: 0.35, ease: "back.out(1.6)" }, 0);
    q(".funnel b").forEach((n, i) => count(b, n, +n.dataset.n, 0.4 + i * 0.35, { dur: 0.7 }));
    show(b, q(".funnel i"), { scaleX: 0 }, { scaleX: 1, stagger: 0.35, duration: 0.6 }, 0.4);
    const c = pop(".w-ads", { rotateX: 34, rotate: -8 });
    show(c, q(".ads-bars i"), { scaleY: 0 }, { scaleY: 1, stagger: 0.09, duration: 0.45 }, 0);
    count(c, q("[data-w=leads]")[0], 142, 0, { dur: 1.2 }); count(c, q("[data-w=cpl]")[0], 21, 0, { from: 64, dur: 1.2, fmt: usd }); count(c, q("[data-w=deals]")[0], 3, 0.5, { dur: 0.7 });
    const d = pop(".w-zap", { rotateX: 34, rotate: 8 });
    const n = q(".zap-n"), w = q(".zap path.on");
    show(d, n, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, ease: "back.out(2)", stagger: 0.32 }, 0);
    show(d, w, { opacity: 0 }, { opacity: 1, stagger: 0.32, duration: 0.25 }, 0.2);
  });
  return (
    <section ref={root} className="sec wid-sec" id="work">
      <div className="wrap">
        <div className="head"><h2>Don't take our word. Watch the work.</h2></div>
        <div className="bento">
          <div className="b7"><article className="wg w-call">
            <header><Phone /><h3>Call recording</h3><span className="smp">Sample call</span></header>
            <div className="wave" aria-hidden="true">{WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}<b data-w="time">0:42</b></div>
            <ul className="talk">{TALK.map(([w, t]) => <li key={t} className={w === "Seller" ? "s" : ""}><b>{w}</b>{t}</li>)}</ul>
            <p className="talk-end"><House tone="green" />Appointment set for Thursday, 2:00 PM</p>
          </article></div>
          <div className="b5"><article className="wg w-sms">
            <header><Logo name="Twilio" /><h3>Text campaign</h3><span className="smp">Sample numbers</span></header>
            <ul className="sms">{TEXTS.map(([c, t]) => <li key={t} className={c}>{t}</li>)}</ul>
            <ul className="funnel">{[[1200, "sent", 100], [96, "replied", 62], [14, "want an offer", 34], [2, "contracts", 16]].map(([n, t, w]) => <li key={t}><i style={{ width: `${w}%` }} /><b data-n={n}>{n.toLocaleString("en-US")}</b> {t}</li>)}</ul>
          </article></div>
          <div className="b5"><article className="wg w-ads">
            <header><Logo name="Meta Ads" /><h3>Meta ads</h3><span className="smp">Sample numbers</span></header>
            <div className="ads-n"><p><b data-w="leads">142</b>seller leads</p><p><b data-w="cpl">$21</b>per lead</p><p><b data-w="deals">3</b>contracts</p></div>
            <div className="ads-bars" aria-hidden="true">{ADS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            <p className="ads-x">Leads a week, as we cut what wasn't working</p>
          </article></div>
          <div className="b7"><article className="wg w-zap">
            <header><Zap /><h3>One lead sets it all off</h3><span className="smp">Example workflow</span></header>
            <div className="zap">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{WIRES.map(([a, b]) => { const [, , x1, y1] = STEPS[a], [, , x2, y2] = STEPS[b], m = (x1 + x2) / 2, d = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; return <Fragment key={`${a}${b}`}><path d={d} /><path className="on" d={d} /></Fragment>; })}</svg>
              {STEPS.map(([n, t, x, y]) => <div key={n} className="zap-p" style={{ left: `${x}%`, top: `${y}%` }}><div className="zap-n"><span className="tile"><Logo name={n} /></span><b>{n}</b><small>{t}</small></div></div>)}
            </div>
          </article></div>
        </div>
      </div>
    </section>
  );
}
