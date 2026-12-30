import { gsap, scrubbed, show, useScene } from "../lib/motion";
import "./human-ai.css";

// Rendered frames in public/hands (d- desktop, m- phone): r and h are each arm
// alone, g00 to g21 the grip closing, s00 to s12 the shake from low to high.
const GRIP = 22, SHAKE = 13, pad = (n) => String(n).padStart(2, "0");
const NAMES = ["r", "h", ...Array.from({ length: GRIP }, (_, i) => `g${pad(i)}`), ...Array.from({ length: SHAKE }, (_, i) => `s${pad(i)}`)];
const LOOP = (() => { let d = ""; for (let i = 0; i <= 120; i++) { const t = (i / 120) * Math.PI * 2, k = 1 + Math.sin(t) ** 2; d += `${i ? "L" : "M"}${(300 + (268 * Math.cos(t)) / k).toFixed(1)} ${(130 + (300 * Math.sin(t) * Math.cos(t)) / k).toFixed(1)}`; } return `${d}Z`; })();

export default function HumanAI() {
  const root = useScene(({ el, q, wide }) => {
    const set = wide ? "d" : "m", [w, h] = wide ? [1760, 528] : [800, 480];
    const cv = q("canvas")[0], ctx = cv.getContext("2d"), img = {}, pose = { p: 0 };
    const slide = w * (wide ? 0.38 : 0.42), close = (wide ? 0.082 : 0.16) * w;
    let ready = false, dead = false;
    cv.width = w; cv.height = h;
    // p: 0 to 1 the arms come in and grip, 1 to 2 they shake.
    const draw = () => {
      if (!ready) return;
      const put = (n, dx = 0) => ctx.drawImage(img[n], dx, 0, w, h);
      ctx.clearRect(0, 0, w, h);
      if (pose.p <= 1) {
        const go = pose.p * (slide + close);
        if (go < slide) { put("h", slide - go); put("r", go - slide); } else put(`g${pad(Math.min(GRIP - 1, Math.round(((go - slide) / close) * (GRIP - 1))))}`);
      } else {
        const s = pose.p - 1, mid = (SHAKE - 1) / 2;
        put(`s${pad(Math.round(mid + mid * Math.sin(s * Math.PI * 4) * (1 - s * 0.4)))}`);
      }
    };
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      // One at a time, so decoding never holds up the scroll.
      try {
        const files = NAMES.map((n) => fetch(`/hands/${set}-${n}.webp`).then((r) => r.blob()));
        for (let i = 0; i < NAMES.length && !dead; i++) img[NAMES[i]] = await createImageBitmap(await files[i]);
      } catch { return; }
      if (dead) return;
      ready = true; q(".hands img")[0].style.visibility = "hidden"; draw();
    }, { rootMargin: "500% 0px" });
    io.observe(el);

    const tl = scrubbed(el);
    tl.fromTo(pose, { p: 0 }, { p: 1, duration: 1.7, ease: "power1.inOut", onUpdate: draw }, 0).to(pose, { p: 2, duration: 1.6, ease: "none", onUpdate: draw }, 1.8);
    show(tl, q(".loop"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, 1.4);
    tl.fromTo(q(".loop-spin"), { rotateY: -180, rotateX: 24 }, { rotateY: 360, rotateX: -10, duration: 3.4, ease: "none" }, 1.4);
    show(tl, q(".ai-disc"), { scale: 0, y: 70 }, { scale: 1, y: 0, duration: 0.6, ease: "back.out(2)" }, 2.0);
    show(tl, q(".duo-l li"), { opacity: 0, x: wide ? -50 : -20 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.16, ease: "power2.out" }, 2.5);
    show(tl, q(".duo-r li"), { opacity: 0, x: wide ? 50 : 20 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.16, ease: "power2.out" }, 2.6);
    tl.to({}, { duration: 0.8 }, 4.4);
    return () => { dead = true; io.disconnect(); Object.values(img).forEach((b) => b.close()); };
  });
  return (
    <section ref={root} className="hai" id="ai">
      <div className="hai-stage">
        <h2>AI does the fast part. People do the real part.</h2>
        <div className="hai-mid" aria-hidden="true">
          <div className="hands"><picture><source media="(max-width: 899px)" srcSet="/hands/m-g21.webp" /><img src="/hands/d-g21.webp" alt="" width="1760" height="528" loading="lazy" /></picture><canvas /></div>
          <div className="loop"><div className="loop-spin"><svg viewBox="0 0 600 260">
            <defs><linearGradient id="inf" x1="0" x2="1"><stop offset="0" stopColor="#3E8FFF" /><stop offset=".48" stopColor="#CFE3FF" /><stop offset="1" stopColor="#FF8A3D" /></linearGradient></defs>
            <path className="inf-g" d={LOOP} /><path className="inf" d={LOOP} /><path className="inf-r" d={LOOP} pathLength="1" />
          </svg></div></div>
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
