import { Fragment } from "react";
import { Phone, Zap } from "lucide-react";
import { count, gsap, show, useScene } from "../lib/motion";
import Logo from "../ui/Logo";
import House, { Tick } from "../ui/House";
import "./widgets.css";

const TALK = [
  ["Caller", "Hi Dana, it's Hassan. You asked about selling the house on Maple?"],
  ["Seller", "Yes, but it needs a roof. Nobody wants it."],
  ["Caller", "That's fine, we buy as-is. How soon would you like to be out?"],
  ["Seller", "End of next month, if I can."],
];
const WAVE = Array.from({ length: 64 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.9) * 46 + Math.sin(i * 0.37 + 2) * 36));
const TEXTS = [["", "Hi Mark, still thinking about selling 44 Oak Ave?"], ["in", "Maybe. What would you pay?"], ["", "I can have a number for you today. Is it vacant?"], ["in", "Yes. Call me at 4"]];
const NEXT = ["Reply comes in", "Lead tagged in your CRM", "Call booked for 4:00 PM"];
const ADS = [["“Behind on repairs?”", 74, 0], ["“We buy houses”", 88, 0], ["“Sell it as-is, skip the repairs”", 34, 1]];
// The workflow: [app, what happens, x, y] in percent of the board.
const STEPS = [["Meta Ads", "New lead", 9, 50], ["Zapier", "Sorts it", 33, 50], ["HubSpot", "Saves it", 58, 50], ["Twilio", "Texts the seller", 87, 14], ["Slack", "Pings your closer", 87, 50], ["QuickBooks", "Tracks the cost", 87, 86]];
const WIRES = [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]];

export default function Widgets() {
  const root = useScene(({ q, wide }) => {
    if (!wide) q(".bento")[0].tabIndex = 0; // swipeable on phones, so keyboards need to reach it
    // Each window springs up from the page as you reach it, then plays its story.
    const pop = (sel, from) => {
      const c = q(sel)[0];
      gsap.fromTo(c, wide ? { scale: 0.6, opacity: 0, y: 130, transformPerspective: 1300, ...from } : { opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, rotateX: 0, rotateY: 0, rotate: 0, ease: "back.out(1.25)", scrollTrigger: { trigger: c.parentNode, start: "top 96%", end: "top 48%", scrub: 0.7 } });
      return gsap.timeline({ defaults: { duration: 0.3, ease: "power2.out" }, scrollTrigger: { trigger: c.parentNode, start: wide ? "top 58%" : "top 62%", end: wide ? "bottom 72%" : "bottom 82%", scrub: 0.7 } });
    };
    const a = pop(".w-call", { rotateX: 40, rotateY: wide ? 18 : 0 });
    show(a, q(".wave i"), { backgroundColor: "#34466D" }, { backgroundColor: "#FFB53D", duration: 0.05, stagger: 0.035 }, 0);
    count(a, q("[data-w=time]")[0], 42, 0, { dur: 2.2, fmt: (n) => `0:${String(Math.round(n)).padStart(2, "0")}` });
    show(a, q(".talk li"), { opacity: 0.12, x: -18 }, { opacity: 1, x: 0, stagger: 0.5 }, 0.1);
    show(a, q(".talk-end"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, ease: "back.out(2)" }, 2.1);
    const b = pop(".w-sms", { rotateX: 40, rotateY: wide ? -18 : 0 });
    show(b, q(".sms li"), { opacity: 0, y: 26, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, stagger: 0.35, ease: "back.out(1.6)" }, 0);
    show(b, q(".next li"), { opacity: 0, x: -24 }, { opacity: 1, x: 0, stagger: 0.25 }, 1.1);
    const c = pop(".w-ads", { rotateX: 34, rotate: -8 });
    show(c, q(".ad i"), { scaleX: 0 }, { scaleX: 1, stagger: 0.16, duration: 0.5 }, 0);
    show(c, q(".ad.off"), { opacity: 1 }, { opacity: 0.5, stagger: 0.14 }, 0.9);
    show(c, q(".ad em"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: "back.out(2)", stagger: 0.14 }, 0.9);
    const d = pop(".w-zap", { rotateX: 34, rotate: 8 });
    const n = q(".zap-n"), w = q(".zap path.on");
    show(d, n, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, ease: "back.out(2)", stagger: 0.32 }, 0);
    show(d, w, { opacity: 0 }, { opacity: 1, stagger: 0.32, duration: 0.25 }, 0.2);
  });
  return (
    <section ref={root} className="sec wid-sec" id="work">
      <div className="wrap">
        <div className="head"><h2>This is what the work looks like.</h2><p>These four are illustrations of how we work. For actual client results, <a href="#results">see the case studies</a>.</p></div>
        <div className="bento" role="group" aria-label="Examples of our work">
          <div className="b7"><article className="wg w-call">
            <header><Phone /><h3>A seller call</h3><span className="smp">Illustration</span></header>
            <div className="wave" aria-hidden="true">{WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}<b data-w="time">0:42</b></div>
            <ul className="talk">{TALK.map(([w, t]) => <li key={t} className={w === "Seller" ? "s" : ""}><b>{w}</b>{t}</li>)}</ul>
            <p className="talk-end"><House tone="green" />Appointment set for Thursday, 2:00 PM</p>
          </article></div>
          <div className="b5"><article className="wg w-sms">
            <header><Logo name="Twilio" /><h3>A text follow-up</h3><span className="smp">Illustration</span></header>
            <ul className="sms">{TEXTS.map(([c, t]) => <li key={t} className={c}>{t}</li>)}</ul>
            <ol className="next">{NEXT.map((t) => <li key={t}><Tick tone="green" />{t}</li>)}</ol>
          </article></div>
          <div className="b5"><article className="wg w-ads">
            <header><Logo name="Meta Ads" /><h3>Ad testing</h3><span className="smp">Illustration</span></header>
            <p className="ads-x">We test several ads, stop the ones that cost too much per lead, and put the budget behind the winner.</p>
            <ul className="ads">{ADS.map(([t, w, win]) => <li key={t} className={`ad ${win ? "best" : "off"}`}><p>{t}<em>{win ? "Scaled up" : "Stopped"}</em></p><span><i style={{ width: `${w}%` }} /></span></li>)}</ul>
            <p className="ads-k">Bar length: cost per lead. Shorter is better.</p>
          </article></div>
          <div className="b7"><article className="wg w-zap">
            <header><Zap /><h3>One lead sets it all off</h3><span className="smp">Illustration</span></header>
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
