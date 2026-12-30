import { useState } from "react";
import { Play } from "lucide-react";
import { NOTES, VIDEOS } from "../content/site";
import { gsap, useScene } from "../lib/motion";
import { trackEvent } from "../lib/analytics";
import House from "../ui/House";
import "./reviews.css";

const Quote = ({ q }) => <blockquote>“{q[0]}<mark>{q[1]}</mark>{q[2]}”</blockquote>;

function Video({ v }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="rev">
      <div className="rev-f">
        {on ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={`${v.name} talks about working with Pro Agent VA`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          : <button type="button" onClick={() => { setOn(true); trackEvent("testimonial_play", { name: v.name }); }} aria-label={`Play ${v.name}'s video`}><img src={`https://i.ytimg.com/vi/${v.id}/oar2.jpg`} alt="" loading="lazy" width="1080" height="1920" style={{ objectPosition: `50% ${Math.min(100, Math.round(v.top * 3.37))}%` }} /><span><Play fill="currentColor" /></span></button>}
      </div>
      <Quote q={v.quote} /><figcaption><b>{v.name}</b>{v.role}</figcaption>
    </figure>
  );
}

export default function Reviews() {
  const root = useScene(({ q, wide }) => {
    q(".rev").forEach((r, i) => gsap.from(r, { y: wide ? 60 + i * 60 : 0, rotate: wide ? [-4, 0, 4][i] : 0, ease: "none", scrollTrigger: { trigger: q(".revs")[0], start: "top 96%", end: "top 30%", scrub: 0.6 } }));
  });
  return (
    <section ref={root} className="sec" id="reviews">
      <div className="wrap">
        <div className="head"><h2>Hear it from them.</h2></div>
        <div className="revs">{VIDEOS.map((v) => <Video key={v.id} v={v} />)}</div>
        <div className="notes">{NOTES.map((n, i) => <figure key={n.name}><House tone={["orange", "blue"][i]} /><Quote q={n.quote} /><figcaption><b>{n.name}</b>{n.role}</figcaption></figure>)}</div>
      </div>
    </section>
  );
}
