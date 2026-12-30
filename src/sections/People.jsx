import { ShieldCheck } from "lucide-react";
import { SECURITY, TEAM } from "../content/site";
import { gsap, show, useScene } from "../lib/motion";
import "./people.css";

const HUES = ["#2C7DEB", "#FF7A45", "#FFB53D", "#9ED337"];

export default function People() {
  const root = useScene(({ q }) => {
    gsap.fromTo(q(".saif img"), { scale: 1.18, yPercent: 7 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: q(".saif")[0], start: "top bottom", end: "bottom 60%", scrub: true } });
    const tl = gsap.timeline({ defaults: { duration: 0.4, ease: "back.out(1.6)" }, scrollTrigger: { trigger: q(".crew")[0], start: "top 86%", end: "top 40%", scrub: 0.7 } });
    show(tl, q(".crew li"), { opacity: 0, y: 70, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, stagger: 0.16 }, 0);
  });
  return (
    <section ref={root} className="sec ppl" id="team">
      <div className="wrap">
        <div className="saif">
          <div className="saif-f"><img src="/img/saif.webp" alt="Saif Shah, founder of Pro Agent VA" width="560" height="560" loading="lazy" /></div>
          <div><h2>You'll know who's on it.</h2><p>Saif spent seven years inside U.S. real estate operations. He built this team so your follow-up doesn't depend on you being awake.</p><p className="sig"><b>Saif Shah</b>Founder</p></div>
        </div>
        <ul className="crew">{TEAM.map((t, i) => <li key={t.name}><span style={{ "--h": HUES[i] }} aria-hidden="true">{t.name.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span><b>{t.name}</b>{t.role}</li>)}</ul>
        <div className="safe"><h3>Your leads stay yours.</h3><ul>{SECURITY.map((s) => <li key={s}><ShieldCheck />{s}</li>)}</ul></div>
      </div>
    </section>
  );
}
