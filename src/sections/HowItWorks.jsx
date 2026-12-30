import { scrubbed, show, useScene } from "../lib/motion";
import { Tick } from "../ui/House";
import "./how.css";

const STEPS = [
  { t: "Audit", s: "We find where your leads and hours slip away. Free, 30 minutes.", x: 205, y: 205, r: 118, c: ["#8DBEFF", "#2C7DEB", "#123F86"], from: [-560, -240] },
  { t: "Plan", s: "You get one plan: who does what, the numbers we track, and the price.", x: 398, y: 176, r: 96, c: ["#FFE0A0", "#FFB53D", "#B8700B"], from: [580, -320] },
  { t: "Launch", s: "Your team starts, inside the tools you already use.", x: 418, y: 378, r: 116, c: ["#FFB795", "#FF7A45", "#A63A12"], from: [620, 340] },
  { t: "Improve", s: "We check the work, report the numbers and fix what's slow.", x: 216, y: 396, r: 100, c: ["#D6F38E", "#9ED337", "#4F7B0D"], from: [-600, 380] },
];
const BONDS = [[0, 1], [1, 2], [2, 3], [3, 0]];
const SHIFT = [
  ["New seller leads", "Wait in your inbox", "Answered and logged"],
  ["Old leads", "Forgotten after one call", "On a follow-up plan"],
  ["Your CRM", "Duplicates and gaps", "Clean and up to date"],
  ["Contracts", "Chased at the last minute", "Tracked to closing"],
  ["Your numbers", "You have to ask around", "One regular report"],
];

export default function HowItWorks() {
  const root = useScene(({ el, q, wide }) => {
    const tl = scrubbed(el), stage = q(".how-stage")[0];
    const caps = q(".how-cap li");
    STEPS.forEach((s, i) => {
      const at = 0.1 + i * 1.05, ball = q(`.m${i}`);
      show(tl, ball, { x: s.from[0], y: s.from[1], opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "back.out(1.15)" }, at);
      if (i) show(tl, q(`.b${i - 1}`), { opacity: 0 }, { opacity: 1, duration: 0.12 }, at + 0.55);
      show(tl, caps[i], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, at + 0.4);
      tl.to(caps[i], { opacity: 0, y: -26, duration: 0.25, ease: "power2.in" }, i < 3 ? at + 1.15 : 4.6);
    });
    show(tl, q(".b3"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 3.85);
    tl.fromTo(q(".mol"), { rotate: -14, svgOrigin: "300 300" }, { rotate: 0, duration: 3.9, ease: "none" }, 0);
    // The four pull into one piece, which floats left as the before and after comes in.
    tl.to(q(".lab"), { opacity: 0, duration: 0.25 }, 4.5);
    STEPS.forEach((s, i) => tl.to(q(`.m${i}.ball`), { x: 300 - s.x, y: 300 - s.y, duration: 0.75, ease: "back.in(1.1)" }, 4.65));
    tl.to(q(".bond"), { opacity: 0, duration: 0.2 }, 4.65);
    tl.fromTo(q(".core"), { attr: { transform: "translate(300 300) scale(0)" } }, { attr: { transform: "translate(300 300) scale(1)" }, duration: 0.5, ease: "back.out(1.9)", immediateRender: true }, 5.3);
    tl.to(q(".mol-box"), wide ? { x: () => -stage.offsetWidth * 0.27, scale: 0.82, duration: 0.9 } : { y: () => -stage.offsetHeight * 0.3, scale: 0.3, opacity: 0, duration: 0.7 }, 5.95);
    tl.to(q(".how-h1"), { opacity: 0, y: -30, duration: 0.35 }, 5.7);
    show(tl, q(".shift"), wide ? { opacity: 0, x: 220 } : { opacity: 0, y: 140 }, { opacity: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" }, 6.0);
    q(".shift li").forEach((li, i) => {
      const [old, now] = [li.querySelector("u"), li.querySelector("span")], at = 6.6 + i * 0.24;
      show(tl, old, { backgroundSize: "0% 2px", opacity: 1 }, { backgroundSize: "100% 2px", opacity: 0.66, duration: 0.25, ease: "none" }, at);
      show(tl, now, { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(1.6)" }, at + 0.12);
    });
    show(tl, q(".shift figure"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35 }, 7.8);
    tl.to({}, { duration: 0.7 }, 8.2);
  });
  return (
    <section ref={root} className="how" id="how">
      <div className="how-stage">
        <h2 className="how-h1">Four steps. Then it runs.</h2>
        <div className="mol-box"><div className="mol-float">
          <svg viewBox="0 0 600 600" className="mol-svg" aria-hidden="true">
            <defs>
              <filter id="goo" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur in="SourceGraphic" stdDeviation="13" result="b" /><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="g" /><feComposite in="SourceGraphic" in2="g" operator="atop" /></filter>
              {STEPS.map((s, i) => <radialGradient key={i} id={`mg${i}`} cx=".34" cy=".27" r=".85"><stop offset="0" stopColor={s.c[0]} /><stop offset=".45" stopColor={s.c[1]} /><stop offset="1" stopColor={s.c[2]} /></radialGradient>)}
              <radialGradient id="mgc" cx=".34" cy=".27" r=".85"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#D5E1F4" /></radialGradient>
            </defs>
            <g className="mol">
              <g filter="url(#goo)">
                {BONDS.map(([a, b], i) => <line key={i} className={`bond b${i}`} x1={STEPS[a].x} y1={STEPS[a].y} x2={STEPS[b].x} y2={STEPS[b].y} stroke={STEPS[a].c[1]} strokeWidth="58" />)}
                {STEPS.map((s, i) => <circle key={i} className={`m${i} ball`} cx={s.x} cy={s.y} r={s.r} fill={`url(#mg${i})`} />)}
              </g>
              {STEPS.map((s, i) => <text key={i} className={`m${i} lab`} x={s.x} y={s.y + 12} textAnchor="middle">{s.t}</text>)}
            </g>
            <g className="core" transform="translate(300 300) scale(0)"><circle r="172" fill="url(#mgc)" /><image href="/img/logo.webp" x="-115" y="-115" width="230" height="230" /></g>
          </svg>
        </div></div>
        <ol className="how-cap">{STEPS.map((s) => <li key={s.t}><b>{s.t}.</b> {s.s}</li>)}</ol>
        <div className="shift">
          <h3>What changes once it runs.</h3>
          <ul>{SHIFT.map(([what, old, now]) => <li key={what}><b>{what}</b><s><u>{old}</u></s><span><Tick tone="green" />{now}</span></li>)}</ul>
          <figure><blockquote>“They took over my systems and automated everything, which freed up my time to close more deals.”</blockquote><figcaption>Simon Davey, Vista Property Solutions</figcaption></figure>
        </div>
      </div>
    </section>
  );
}
