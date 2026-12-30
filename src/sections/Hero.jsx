import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { MARKET, SOURCES, STATS, VSL_ID } from "../content/site";
import { calm, gsap, useIso, useScene } from "../lib/motion";
import House from "../ui/House";
import "./hero.css";

const LINES = [["Your", "next", "deal", "is"], ["already", "in", "your", "CRM."], ["Nobody's", "calling", "it."]];

function Ticker({ items, back }) {
  const row = (hide) => <ul aria-hidden={hide || undefined}>{items.map((m) => <li key={m.n}><b>{m.n}</b> {m.t}</li>)}</ul>;
  return <div className={`ticker ${back ? "back" : ""}`}><div>{row(false)}{row(true)}</div></div>;
}

// The final figures are in the page from the start; they count up once on load.
function Stats() {
  const ref = useRef(null);
  useIso(() => {
    if (calm()) return;
    const tweens = [...ref.current.querySelectorAll("b span")].map((el, i) => {
      const { n } = STATS[i], o = { v: 0 }, set = () => { el.textContent = o.v.toFixed(n % 1 ? 1 : 0); };
      set();
      return gsap.to(o, { v: n, duration: 1.3, delay: 0.7 + i * 0.12, ease: "power2.out", onUpdate: set });
    });
    return () => tweens.forEach((t) => t.progress(1).kill());
  }, []);
  return <ul ref={ref} className="stats">{STATS.map((s) => <li key={s.t}><b>{s.pre}<span>{s.n}</span>{s.post}</b>{s.t}</li>)}</ul>;
}

function Video() {
  const [on, setOn] = useState(false);
  return (
    <div className="vsl-frame">
      {on && VSL_ID ? <iframe src={`https://www.youtube-nocookie.com/embed/${VSL_ID}?autoplay=1&rel=0`} title="How Pro Agent VA works" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : (
          <button type="button" onClick={() => setOn(true)}>
            <img src="/img/saif.webp" alt="" width="560" height="560" />
            <span className="vsl-text"><b>How we find the deals you already paid for.</b><small>{on ? "The video is on its way." : "Saif Shah, founder"}</small></span>
            <span className="vsl-play"><Play fill="currentColor" /><span className="sr">Play the video</span></span>
          </button>
        )}
    </div>
  );
}

export default function Hero() {
  const root = useScene(({ q, el, wide }) => {
    gsap.fromTo(q(".vsl-frame"), { rotateX: wide ? 34 : 20, scale: wide ? 0.8 : 0.92, y: 60 }, { rotateX: 0, scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: q(".vsl")[0], start: "top 98%", end: "top 16%", scrub: 0.5 } });
    gsap.to(q(".hero-in"), { yPercent: -14, opacity: 0.15, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${innerHeight * 0.9}`, scrub: true } });
  });
  let w = 0;
  return (
    <section ref={root} className="hero" id="top">
      <div className="hero-first">
        <div className="hero-field" aria-hidden="true">{Array.from({ length: 84 }, (_, i) => <House key={i} tone={["amber", "orange", "blue"][(i * 7) % 3]} style={{ "--d": `${-((i * 37) % 90) / 10}s`, "--t": `${7 + ((i * 13) % 6)}s` }} />)}</div>
        <div className="hero-in">
          <h1 aria-label="Your next deal is already in your CRM. Nobody's calling it.">
            {LINES.map((l, i) => <span key={i} className={`line ${i === 2 ? "hot" : ""}`} aria-hidden="true">{l.map((t) => <span key={t} className="w"><span style={{ "--i": w++ }}>{t}</span></span>)}</span>)}
          </h1>
          <p className="hero-sub">We manage lead response, follow-ups, marketing and technology for real estate investors — so you can focus on closing deals.</p>
          <div className="hero-act"><a className="btn amber" href="#audit">Get your free operations audit</a><a className="more" href="#vsl">Watch the video</a></div>
        </div>
        <Stats />
      </div>
      <div className="tickers">
          <Ticker items={MARKET.slice(0, 3)} />
        <Ticker items={MARKET.slice(2)} back />
          <p className="src">Studies: {Object.values(SOURCES).map(([t, u], i) => <span key={t}>{i > 0 && ", "}<a href={u} target="_blank" rel="noopener noreferrer">{t}</a></span>)}</p>
      </div>
      <div className="vsl" id="vsl"><Video /></div>
    </section>
  );
}
