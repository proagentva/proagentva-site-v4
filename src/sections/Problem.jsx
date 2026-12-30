import { AlarmClock, FileSpreadsheet, Mail, PhoneMissed, StickyNote, Voicemail } from "lucide-react";
import { gsap, scrubbed, show, useScene } from "../lib/motion";
import "./problem.css";

// Everyday signs of a lost lead. x and y: where each one settles, in percent of
// the screen. d: depth. Above 1 floats in front and out of focus, below 1 sits
// behind. px, py: the phone position.
const BITS = [
  { x: 15, y: 24, px: 24, py: 17, d: 1, at: 0.2, el: <div className="bit call"><PhoneMissed /><span><b>Missed call</b>128 Maple St, 2 hours ago</span></div> },
  { x: 84, y: 20, px: 74, py: 24, d: 0.55, at: 0.5, el: <div className="bit mail"><Mail /><span><b>Re: my house</b>Unread for 6 days</span></div> },
  { x: 87, y: 82, px: 72, py: 82, d: 1, at: 0.8, el: <div className="bit bub">Hi, are you still buying houses?<small>Not answered</small></div> },
  { x: 5, y: 84, px: 8, py: 92, d: 1.9, at: 0.6, el: <div className="bit note">Call Dana back!!</div> },
  { x: 24, y: 82, px: 28, py: 72, d: 0.6, at: 1.1, el: <div className="bit task"><AlarmClock /><span><b>Follow up with seller</b>9 days overdue</span></div> },
  { x: 95, y: 44, px: 98, py: 12, d: 2.2, at: 0.9, el: <div className="bit vm"><Voicemail />0:42</div> },
  { x: 66, y: 11, px: 40, py: 7, d: 0.42, at: 0.3, el: <div className="bit sheet"><FileSpreadsheet />leads_final_v7.xlsx</div> },
  { x: 37, y: 91, px: 90, py: 65, d: 0.42, at: 1.3, el: <div className="bit pad"><StickyNote />New leads (3 weeks ago)</div> },
];
const words = (t, c) => t.split(" ").map((w, i) => <span key={i} className={`pw ${c}`}>{w} </span>);

export default function Problem() {
  const root = useScene(({ el, q, wide }) => {
    const tl = scrubbed(el);
    const stage = q(".prob-stage")[0], W = () => stage.offsetWidth, H = () => stage.offsetHeight;
    q(".bit-slot").forEach((s, i) => {
      const b = BITS[i], k = wide ? 1 : 0.8, scale = (b.d > 1 ? 1 + (b.d - 1) * 0.55 : 0.55 + b.d * 0.45) * k;
      const blur = b.d > 1 ? (b.d - 1) * 8 : b.d < 1 ? (1 - b.d) * 5.5 : 0;
      const x = wide ? b.x : b.px, y = wide ? b.y : b.py;
      const dx = () => ((x - 50) / 100) * W(), dy = () => ((y - 50) / 100) * H();
      // They fly in from far beyond the edge, settle, then keep drifting with the scroll.
      gsap.set(s, { x: () => dx() * 2.3, y: () => dy() * 2.3, scale: scale * (b.d > 1 ? 2.4 : 0.3), opacity: 0, filter: `blur(${blur + 14}px)`, rotate: (i % 2 ? 1 : -1) * 16 });
      tl.to(s, { x: dx, y: dy, scale, opacity: b.d < 1 ? 0.35 + b.d * 0.5 : 1, filter: `blur(${blur}px)`, rotate: (i % 2 ? 1 : -1) * 4, duration: 1.3, ease: "power3.out" }, b.at);
      tl.to(s, { y: () => dy() - 34 * b.d, duration: 2.6, ease: "none" }, b.at + 1.3);
      tl.to(s, { x: () => dx() * 1.9, y: () => dy() * 2.1, opacity: 0, scale: scale * 1.5, duration: 0.9, ease: "power2.in" }, 4.0 + (i % 4) * 0.07);
    });
    show(tl, q(".p1"), { opacity: 0.09, y: 18 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.14, ease: "power2.out" }, 0.3);
    show(tl, q(".p2"), { opacity: 0.05, y: 18 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.18, ease: "power2.out" }, 1.7);
    tl.to(q(".prob-a"), { scale: 0.86, opacity: 0, filter: "blur(14px)", duration: 0.7, ease: "power2.in" }, 4.0);
    show(tl, q(".prob-b"), { scale: 1.35, opacity: 0, filter: "blur(18px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }, 4.6);
    show(tl, q(".sold"), { y: () => -H() * 0.7, rotate: -14, opacity: 0 }, { y: 0, rotate: -5, opacity: 1, duration: 0.8, ease: "bounce.out" }, 4.8);
    tl.to({}, { duration: 0.7 }, 5.6);
  });
  return (
    <section ref={root} className="prob" id="problem">
      <div className="prob-stage">
        <div className="bits" aria-hidden="true">{BITS.map((b, i) => <div key={i} className="bit-slot" style={{ zIndex: b.d > 1 ? 4 : 1, "--sx": `${b.x}%`, "--sy": `${b.y}%` }}>{b.el}</div>)}</div>
        <h2 className="prob-a"><span>{words("You didn't lose the deal.", "p1")}</span><span className="hot">{words("You lost the follow-up.", "p2")}</span></h2>
        <div className="prob-b"><div className="sold" aria-hidden="true"><small>128 Maple St</small><b>SOLD</b></div><p className="huge">And someone else closed it.</p></div>
      </div>
    </section>
  );
}
