import { count, scrubbed, show, useScene } from "../lib/motion";
import "./how.css";

const STEPS = [
  { t: "Audit", s: "We find where your leads and hours slip away. Free, 30 minutes.", x: 205, y: 205, r: 118, c: ["#8DBEFF", "#2C7DEB", "#123F86"], from: [-560, -240] },
  { t: "Plan", s: "You get one plan: who does what, the numbers we track, and the price.", x: 398, y: 176, r: 96, c: ["#FFE0A0", "#FFB53D", "#B8700B"], from: [580, -320] },
  { t: "Launch", s: "Your team starts, inside the tools you already use.", x: 418, y: 378, r: 116, c: ["#FFB795", "#FF7A45", "#A63A12"], from: [620, 340] },
  { t: "Improve", s: "We check the work, report the numbers and fix what's slow.", x: 216, y: 396, r: 100, c: ["#D6F38E", "#9ED337", "#4F7B0D"], from: [-600, 380] },
];
const BONDS = [[0, 1], [1, 2], [2, 3], [3, 0]];
const MONTHS = 12, usd = (n) => `$${(Math.round(n / 1000) * 1000).toLocaleString("en-US")}`;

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
    // The four pull into one piece, which floats left as the chart comes in.
    tl.to(q(".lab"), { opacity: 0, duration: 0.25 }, 4.5);
    STEPS.forEach((s, i) => tl.to(q(`.m${i}.ball`), { x: 300 - s.x, y: 300 - s.y, duration: 0.75, ease: "back.in(1.1)" }, 4.65));
    tl.to(q(".bond"), { opacity: 0, duration: 0.2 }, 4.65);
    tl.fromTo(q(".core"), { attr: { transform: "translate(300 300) scale(0)" } }, { attr: { transform: "translate(300 300) scale(1)" }, duration: 0.5, ease: "back.out(1.9)", immediateRender: true }, 5.3);
    tl.to(q(".mol-box"), wide ? { x: () => -stage.offsetWidth * 0.27, scale: 0.82, duration: 0.9 } : { y: () => -stage.offsetHeight * 0.13, scale: 0.44, duration: 0.9 }, 5.95);
    tl.to(q(".how-h1"), { opacity: 0, y: -30, duration: 0.35 }, 5.7);
    show(tl, q(".grow"), wide ? { opacity: 0, x: 260 } : { opacity: 0, y: 160 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power2.out" }, 6.2);
    show(tl, q(".grow-b i"), { scaleY: 0 }, { scaleY: 1, duration: 0.45, stagger: 0.09, ease: "power2.out" }, 6.7);
    show(tl, q(".grow-b b"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.36 }, 6.85);
    count(tl, q("[data-g]")[0], 480000, 6.7, { dur: 1.45, fmt: usd });
    tl.to({}, { duration: 0.9 }, 8.2);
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
        <div className="grow">
          <h3><span data-g>$480,000</span> more a year.</h3>
          <p>That's what 4 more deals a month at $10,000 each adds up to.</p>
          <div className="grow-b" aria-hidden="true">{Array.from({ length: MONTHS }, (_, i) => <div key={i}>{(i + 1) % 3 === 0 && <b>${(i + 1) * 40}K</b>}<i style={{ height: `${((i + 1) / MONTHS) * 84}%` }} /></div>)}</div>
          <p className="fine">An example, not a promise. Month 1 to month 12.</p>
        </div>
      </div>
    </section>
  );
}
