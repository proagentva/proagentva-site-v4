import { US_STATES } from "../content/usMap";
import { CLIENTS, VIDEOS } from "../content/site";
import { gsap, scrubbed, show, useScene } from "../lib/motion";
import House, { HOUSE } from "../ui/House";
import "./trust.css";

const LABEL = { NJ: [34, 2], DE: [36, 20], MD: [-34, 22] };
const SMALL = { NJ: 0.62, DE: 0.62, MD: 0.62 };
const TONES = ["amber", "orange", "blue", "green"];

export default function Trust() {
  const root = useScene(({ q, wide }) => {
    const t = q(".map-wrap")[0];
    gsap.fromTo(q(".map"), { rotateX: wide ? 52 : 34, scale: 0.86 }, { rotateX: wide ? 20 : 8, scale: 1, ease: "none", scrollTrigger: { trigger: t, start: "top 95%", end: "center 50%", scrub: 0.6 } });
    const tl = scrubbed(t, { start: "top 72%", end: "center 48%" });
    show(tl, q(".st-on"), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.18, ease: "none" }, 0);
    show(tl, q(".pin"), { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.18, ease: "back.out(1.7)" }, 0.12);
    q(".says figure").forEach((f) => gsap.from(f, { y: 46, opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: f, start: "top 88%" } }));
  });
  const on = US_STATES.filter((s) => s.a);
  const strip = (hide) => <ul aria-hidden={hide || undefined}>{[...CLIENTS, ...CLIENTS].map((c, i) => <li key={i} aria-hidden={i > 3 || undefined}><House tone={TONES[i % 4]} />{c}</li>)}</ul>;
  return (
    <section ref={root} className="trust">
      <div className="strip"><div>{strip(false)}{strip(true)}</div></div>
      <h2>Trusted by teams in 10 states.</h2>
      <div className="map-wrap">
        <svg viewBox="0 0 975 610" className="map" role="img" aria-label={`States we've worked in: ${on.map((s) => s.n).join(", ")}`}>
          <defs><filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="11" /></filter></defs>
          {US_STATES.map((s) => <path key={s.n} d={s.d} className="st" />)}
          {on.map((s) => <g key={s.n} className="st-on"><path d={s.d} className="halo" filter="url(#glow)" /><path d={s.d} className="lit" /></g>)}
          {on.map((s, i) => (
            <g key={s.a} transform={`translate(${s.c[0]} ${s.c[1]})`}><g className="pin">
              <path d={HOUSE} transform={`scale(${(SMALL[s.a] || 1) * 1.5}) translate(-12 -22)`} className={i % 2 ? "o" : "a"} />
              <text x={(LABEL[s.a] || [0, 20])[0]} y={(LABEL[s.a] || [0, 20])[1]} textAnchor="middle">{s.a}</text>
            </g></g>
          ))}
        </svg>
      </div>
      <div className="says">{VIDEOS.map((v) => <figure key={v.id}><blockquote>“{v.short}”</blockquote><figcaption>{v.name}, {v.role}</figcaption></figure>)}</div>
    </section>
  );
}
