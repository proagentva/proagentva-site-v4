import { useState } from "react";
import { MARKET, SOURCES } from "../content/site";
import { count, gsap, useScene } from "../lib/motion";
import { useLead } from "../lib/lead";
import { trackEvent } from "../lib/analytics";
import "./calculator.css";

const FIELDS = [
  { k: "leads", label: "Seller leads a month", min: 10, max: 200, step: 10, fmt: (v) => v },
  { k: "missed", label: "Leads you never reach or follow up", min: 5, max: 50, step: 5, fmt: (v) => `${v}%` },
  { k: "close", label: "Reached leads you close", min: 1, max: 8, step: 1, fmt: (v) => `${v}%` },
  { k: "fee", label: "Average profit per deal", min: 2500, max: 25000, step: 2500, fmt: (v) => `$${v.toLocaleString("en-US")}` },
];
const STATS = [
  { ...MARKET[0], line: "You paid to make the phone ring. Then nobody called back." },
  { ...MARKET[2], line: "Nearly half the people who ask for help never hear back." },
  { ...MARKET[4], line: "The first hour is where the money is." },
];
const usd = (n) => `$${(Math.round(n / 1000) * 1000).toLocaleString("en-US")}`;
const num = (n) => (n < 3 ? n.toFixed(1).replace(/\.0$/, "") : String(Math.round(n)));

// Missed leads in a year × close rate × profit per deal. The low end assumes
// missed leads close half as often as the ones that were reached.
export default function Calculator() {
  const [v, setV] = useState({ leads: 80, missed: 30, close: 4, fee: 10000 });
  const { setCalc, calc } = useLead();
  const root = useScene(({ q, wide }) => {
    q(".hard li").forEach((li) => {
      const b = li.querySelector("b"), [, pre, n, tail] = b.dataset.n.match(/^(\D*)([\d.]+)(.*)$/);
      const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: "top 90%", end: "top 48%", scrub: 0.6 } });
      tl.fromTo(li, { opacity: 0.12, x: wide ? -40 : 0 }, { opacity: 1, x: 0, ease: "none", duration: 1 }, 0);
      count(tl, b, +n, 0, { fmt: (x) => `${pre}${Math.round(x)}${tail}` });
    });
    gsap.from(q(".calc"), { y: 90, rotateX: 14, opacity: 0, transformPerspective: 1200, duration: 1, ease: "power3.out", scrollTrigger: { trigger: q(".calc")[0], start: "top 84%" } });
  });
  const work = (x) => {
    const high = x.leads * (x.missed / 100) * (x.close / 100) * 12;
    return { deals: `${num(high / 2)} to ${num(high)}`, low: usd((high / 2) * x.fee), high: usd(high * x.fee) };
  };
  const r = work(v);
  const change = (k) => (e) => {
    const next = { ...v, [k]: +e.target.value }, w = work(next);
    if (!calc) trackEvent("calculator_used");
    setV(next);
    setCalc(`${next.leads} leads a month, ${next.missed}% missed, ${next.close}% close rate, $${next.fee.toLocaleString("en-US")} per deal. Estimate: ${w.deals} deals, ${w.low} to ${w.high} a year.`);
  };
  return (
    <section ref={root} className="sec cost" id="calculator">
      <div className="wrap cost-grid">
        <div>
          <h2>What are missed leads costing you?</h2>
          <ul className="hard">
            {STATS.map((s) => <li key={s.n}><b data-n={s.n}>{s.n}</b><div><p>{s.t}.</p><p className="line">{s.line}</p><a href={SOURCES[s.s][1]} target="_blank" rel="noopener noreferrer">{SOURCES[s.s][0]}</a></div></li>)}
          </ul>
        </div>
        <div className="calc-col"><div className="calc">
          <p className="calc-t">You could be losing</p>
          <strong aria-live="polite">{r.high}<small>a year, or at least {r.low}</small></strong>
          <p>That's {r.deals} deals from leads you already paid for.</p>
          <div className="sliders">{FIELDS.map((f) => (
            <div key={f.k}>
              <label htmlFor={`c-${f.k}`}>{f.label}<output htmlFor={`c-${f.k}`}>{f.fmt(v[f.k])}</output></label>
              <input id={`c-${f.k}`} type="range" min={f.min} max={f.max} step={f.step} value={v[f.k]} aria-valuetext={String(f.fmt(v[f.k]))} onChange={change(f.k)} style={{ "--p": `${((v[f.k] - f.min) / (f.max - f.min)) * 100}%` }} />
            </div>
          ))}</div>
          <a className="btn amber" href="#audit">Review my numbers for free</a>
          <p className="fine">An estimate from your own numbers, not a promise. The low end assumes missed leads close half as often as the ones you reach.</p>
        </div></div>
      </div>
    </section>
  );
}
