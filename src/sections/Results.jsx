import { Headset } from "lucide-react";
import { count, gsap, show, useScene } from "../lib/motion";
import House, { Tick } from "../ui/House";
import "./results.css";

const usdK = (n) => `$${(Math.round(n / 1000) * 1000).toLocaleString("en-US")}`;
const CARDS = Array.from({ length: 9 }, (_, i) => ({ x: [-34, 28, -8, 36, -30, 6, -40, 38, 14][i], y: [-30, -34, -12, 4, 10, 26, 36, 34, -40][i], r: [-14, 11, -6, 16, -19, 8, 12, -9, 20][i], dup: [1, 4, 7].includes(i) }));

const Case = ({ who, problem, did, see, children }) => (
  <div className="res-t">
    <p className="who">{who}</p>{children}
    <dl><div><dt>The problem</dt><dd>{problem}</dd></div><div><dt>What we did</dt><dd>{did}</dd></div></dl>
    {see && <a href="#reviews">{see}</a>}
  </div>
);

// Each result is a full-size card. The next one slides over the last.
export default function Results() {
  const root = useScene(({ q, wide }) => {
    const cards = q(".res");
    const story = (i) => gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" }, scrollTrigger: { trigger: cards[i].parentNode, start: "top 66%", end: wide ? "top 3%" : "top 8%", scrub: 0.7 } });
    if (wide) cards.slice(0, 2).forEach((c, i) => gsap.to(c, { scale: 0.92, filter: "brightness(.38)", ease: "none", scrollTrigger: { trigger: cards[i + 1].parentNode, start: "top 80%", end: "top 12%", scrub: true } }));

    const a = story(0);
    show(a, q(".caller"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, ease: "back.out(1.8)" }, 0);
    show(a, q(".dots .house"), { opacity: 0.12, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.12, stagger: 0.011, ease: "none" }, 0.4);
    count(a, q("[data-r=leads]")[0], 160, 0.4, { dur: 1.9 });

    const b = story(1);
    show(b, q(".spend"), { scaleY: 0 }, { scaleY: 1 }, 0);
    show(b, q(".earn"), { scaleY: 0.134 }, { scaleY: 1, duration: 1.5, ease: "power2.inOut" }, 0.5);
    show(b, q(".earn-w"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.4);
    count(b, q("[data-r=earn]")[0], 150000, 0.5, { from: 20000, dur: 1.5, fmt: usdK });
    show(b, q(".coin"), { opacity: 0, y: 160, scale: 0.4 }, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.6 }, 0.7);

    const c = story(2);
    const box = q(".mess")[0], cell = q(".mc");
    cell.forEach((m, i) => {
      const k = CARDS[i], clean = CARDS.slice(0, i).filter((x) => !x.dup).length;
      gsap.set(m, { x: () => (k.x / 100) * box.offsetWidth, y: () => (k.y / 100) * box.offsetHeight, rotate: k.r });
      if (k.dup) c.to(m, { scale: 0, opacity: 0, rotate: k.r * 4, duration: 0.4, ease: "power2.in" }, 0.35 + i * 0.05);
      else c.to(m, { x: 0, y: () => (clean - 2.5) * Math.min(66, box.offsetHeight / 6.4), rotate: 0, scale: 1, duration: 0.8, ease: "power3.inOut" }, 0.6 + clean * 0.08);
    });
    show(c, q(".mc .tickh"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.1, ease: "back.out(2)" }, 1.5);
    c.to({}, { duration: 0.2 });
  });
  return (
    <section ref={root} className="sec results" id="results">
      <div className="wrap">
        <div className="head mid"><h2>Real clients. Real results.</h2></div>
        <div className="res-list">
          <div className="res-w"><article className="res r-call">
            <Case who="Executive Pro Home Buyers" problem="Ryan and his partner were following up with every buyer and seller themselves. It was more than two people could keep up with." did="Three cold callers reach and qualify sellers. We also cover follow-up, data entry and day-to-day operations." see="Hear it from Ryan">
              <h3><span data-r="leads">160</span> seller leads a month.</h3>
            </Case>
            <div className="res-v" aria-hidden="true"><div className="callers">{[0, 1, 2].map((i) => <span key={i} className="caller"><Headset /></span>)}</div><div className="dots">{Array.from({ length: 160 }, (_, i) => <House key={i} tone={["amber", "orange", "amber", "blue"][(i * 7) % 4]} />)}</div></div>
          </article></div>
          <div className="res-w"><article className="res r-ads">
            <Case who="A U.S. wholesaler, name kept private" problem="They judged their ads by lead count, so nobody knew what a qualified lead really cost." did="We built and ran the campaigns around qualified leads, at $15 to $25 each, over one quarter.">
              <h3>$20,000 in ads became <span data-r="earn">$150,000</span>+ in commissions.</h3>
            </Case>
            <div className="res-v bars" aria-hidden="true"><div><i className="spend" /><b>Ad spend</b></div><div className="earn-w"><i className="earn" /><b>Commissions</b></div>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="coin" style={{ "--n": i }}>$</span>)}</div>
          </article></div>
          <div className="res-w"><article className="res r-crm">
            <Case who="Norman Taylor, home buyer in Maryland" problem="His CRM needed a full cleanup, and chasing leads took time he needed for contracts." did="We cleaned the whole CRM, then ran the leads and follow-up in it. When something changes, he hears about it in real time." see="Hear it from Norman">
              <h3>A clean CRM that runs without him.</h3>
            </Case>
            <div className="res-v mess" aria-hidden="true">{CARDS.map((k, i) => <div key={i} className={`mc ${k.dup ? "dup" : ""}`}><House tone={k.dup ? "dim" : ["blue", "orange", "amber"][i % 3]} /><i /><i />{k.dup ? <em>Duplicate</em> : <Tick tone="green" />}</div>)}</div>
          </article></div>
        </div>
        <p className="fine res-n">These are individual clients' results. Yours depend on your market, budget and team.</p>
      </div>
    </section>
  );
}
