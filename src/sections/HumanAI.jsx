import { useRef } from "react";
import { scrubbed, show, useScene } from "../lib/motion";
import FlowLoop from "../ui/FlowLoop";
import Handshake, { poseHandshake } from "../ui/Handshake";
import "./human-ai.css";

export default function HumanAI() {
  const drive = useRef({ grow: 0, spin: 0 }).current;
  const root = useScene(({ el, q, wide }) => {
    const svg = q(".shake")[0], pose = { p: 0 };
    const tl = scrubbed(el);
    poseHandshake(svg, 0);
    // The whole handshake plays first. Only then do the logo and the stream arrive.
    tl.to(pose, { p: 1, duration: 3.4, ease: "none", onUpdate: () => poseHandshake(svg, pose.p) }, 0);
    tl.fromTo(svg, { opacity: 1 }, { opacity: 0.72, duration: 0.6 }, 3.5);
    show(tl, q(".ai-disc"), { scale: 0, y: 60 }, { scale: 1, y: 0, duration: 0.55, ease: "back.out(2)" }, 3.45);
    drive.grow = 0;
    tl.fromTo(drive, { grow: 0 }, { grow: 1, duration: 1.3, ease: "power1.inOut" }, 3.8);
    tl.fromTo(drive, { spin: -0.9 }, { spin: 0, duration: 2, ease: "power1.out" }, 3.8);
    show(tl, q(".duo-l"), { opacity: 0, x: wide ? -50 : -20 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 4.5);
    show(tl, q(".duo-r"), { opacity: 0, x: wide ? 50 : 20 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 4.8);
    tl.to({}, { duration: 1 }, 5.8);
  });
  return (
    <section ref={root} className="hai" id="ai">
      <div className="hai-stage">
        <h2>AI does the fast part. People do the real part.</h2>
        <div className="hai-mid" aria-hidden="true">
          <Handshake />
          <FlowLoop drive={drive} />
          <div className="ai-disc"><img src="/img/logo.webp" alt="" width="90" height="90" /></div>
        </div>
        <div className="duo">
          <div className="duo-l"><h3>AI</h3><ul>{["Replies in seconds", "Sorts and tags every lead", "Never forgets a follow-up"].map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="duo-r"><h3>Our people</h3><ul>{["Listen to the seller", "Handle the hard questions", "Win the trust that signs deals"].map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
