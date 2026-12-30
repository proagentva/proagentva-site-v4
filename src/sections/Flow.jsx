import { Bot, Calculator, FilePenLine, Headset, Mail, Megaphone, MessageSquareText, PhoneIncoming, Repeat, Users } from "lucide-react";
import { LOGOS, NAMES } from "../content/apps";
import { gsap, scrubbed, show, useScene } from "../lib/motion";
import Logo from "../ui/Logo";
import House, { Tick } from "../ui/House";
import "./flow.css";

// Every stop on the line. [x, y] on a 1200-wide board for desktop, then on a
// 400-wide board for phones. `row` is the order they arrive in.
const NODES = [
  { id: "ads", row: 0, at: [150, 140], sm: [102, 100], Icon: Megaphone, t: "Ads", s: "“Sell my house fast”", c: "o" },
  { id: "call", row: 0, at: [450, 140], sm: [298, 100], Icon: PhoneIncoming, t: "Calls", s: "Seller on line 1", c: "b" },
  { id: "sms", row: 0, at: [750, 140], sm: [102, 225], Icon: MessageSquareText, t: "Texts", s: "“Yes, make an offer”", c: "g" },
  { id: "mail", row: 0, at: [1050, 140], sm: [298, 225], Icon: Mail, t: "Email", s: "Website form", c: "a" },
  { id: "crm", row: 1, at: [600, 440], sm: [200, 420], big: 1 },
  { id: "ai", row: 2, at: [300, 725], sm: [102, 650], Icon: Bot, t: "AI replies first", s: "Answers, sorts and tags every lead", c: "b", wide: 1 },
  { id: "team", row: 2, at: [900, 725], sm: [298, 650], Icon: Headset, t: "Our team calls", s: "A real person talks to the seller", c: "o", wide: 1 },
  { id: "follow", row: 3, at: [600, 1000], sm: [200, 880], big: 1 },
  { id: "arv", row: 4, at: [210, 1280], sm: [102, 1110], Icon: Calculator, t: "Underwriting", s: "Comps, repairs, max offer", c: "a", wide: 1 },
  { id: "tc", row: 4, at: [600, 1280], sm: [298, 1110], Icon: FilePenLine, t: "Contracts", s: "Paperwork to closing day", c: "g", wide: 1 },
  { id: "buy", row: 4, at: [990, 1280], sm: [200, 1255], Icon: Users, t: "Buyers", s: "Your deal, sent to the right list", c: "b", wide: 1 },
  { id: "won", row: 5, at: [600, 1570], sm: [200, 1450], big: 1 },
];
const LINKS = [["ads", "crm"], ["call", "crm"], ["sms", "crm"], ["mail", "crm"], ["crm", "ai"], ["crm", "team"], ["ai", "follow"], ["team", "follow"], ["follow", "arv"], ["follow", "tc"], ["follow", "buy"], ["arv", "won"], ["tc", "won"], ["buy", "won"]];
const node = Object.fromEntries(NODES.map((n) => [n.id, n]));
const TONE = { o: "#FF7A45", b: "#4B97FB", g: "#9ED337", a: "#FFB53D" };
const curve = (a, b, k) => { const [x1, y1] = node[a][k], [x2, y2] = node[b][k], m = (y1 + y2) / 2; return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`; };

const BIG = {
  crm: <><h3>Your CRM</h3><p>One place for every lead.</p><ul>{["128 Maple St", "44 Oak Ave", "9 Pine Ct"].map((a, i) => <li key={a}><House tone={["amber", "blue", "orange"][i]} />{a}<b>New</b></li>)}</ul></>,
  follow: <><h3><Repeat />Follow-up that never stops</h3><p>Until they sign or say no.</p><ol>{["Day 1 call", "Day 3 text", "Day 7 call", "Day 30 check-in"].map((d) => <li key={d}><Tick tone="green" />{d}</li>)}</ol></>,
  won: <><House tone="green" /><h3>Deal closed</h3><p>And you were never chasing it.</p></>,
};

function Lines({ k, box }) {
  return (
    <svg className={`lines ${k}`} viewBox={`0 0 ${box[0]} ${box[1]}`} width={box[0]} height={box[1]} aria-hidden="true">
      {LINKS.map(([a, b]) => { const d = curve(a, b, k), c = TONE[node[a].c || node[b].c] || "#4B97FB", r = node[a].row; return (
        <g key={a + b} data-row={r}><path className="rail" d={d} pathLength="1" /><path className="draw" d={d} pathLength="1" stroke={c} /><path className="spark" d={d} pathLength="1" stroke="#fff" /></g>
      ); })}
    </svg>
  );
}

const RINGS = [Object.keys(LOGOS).slice(0, 5), Object.keys(LOGOS).slice(5)];

export default function Flow() {
  const root = useScene(({ el, q, wide }) => {
    const stage = q(".flow-stage")[0], world = q(".world")[0];
    const W = wide ? 1200 : 400, END = wide ? 1740 : 1600;
    const s = () => (wide ? Math.min(stage.offsetWidth / 1240, stage.offsetHeight / 600, 1.4) : stage.offsetWidth / 408);
    const cam = (y, k = 1) => ({ x: () => stage.offsetWidth / 2 - (W / 2) * s() * k, y: () => stage.offsetHeight * 0.53 - y * s() * k, scale: () => s() * k });
    const lines = (r) => q(`.lines.${wide ? "at" : "sm"} [data-row="${r}"]`);
    const stops = wide ? [70, 330, 600, 880, 1160, 1450] : [70, 330, 560, 790, 1060, 1340];
    const tl = scrubbed(el);
    gsap.set(world, { transformOrigin: "0 0", ...cam(stops[0]) });
    show(tl, q(".n0"), { opacity: 0, y: -120, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.18, ease: "back.out(1.6)" }, 0.1);
    for (let r = 0; r < 5; r++) {
      const at = 1.1 + r * 1.35, g = lines(r);
      show(tl, g.map((x) => x.children[1]), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.65, stagger: 0.05, ease: "none" }, at);
      show(tl, g.map((x) => x.children[2]), { opacity: 0 }, { opacity: 0.95, duration: 0.2 }, at + 0.6);
      tl.to(world, { ...cam(stops[r + 1]), duration: 0.85 }, at);
      show(tl, q(`.n${r + 1}`), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.12, ease: "back.out(1.7)" }, at + 0.5);
    }
    show(tl, q(".n-crm li"), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.25, stagger: 0.12 }, 1.9);
    show(tl, q(".n-follow li"), { opacity: 0.2, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.22, stagger: 0.14 }, 4.65);
    // Pull back until the whole line is visible, then let it fall into the logo.
    const fit = () => (stage.offsetHeight * 0.86) / (END * s());
    tl.to(world, { x: () => stage.offsetWidth / 2 - (W / 2) * s() * fit(), y: () => stage.offsetHeight * 0.5 - (END / 2 - 40) * s() * fit(), scale: () => s() * fit(), duration: 0.9 }, 7.9);
    const hub = () => { const h = q(".hub")[0]; return h.offsetTop; };
    tl.to(world, { x: () => stage.offsetWidth / 2, y: hub, scale: 0.01, duration: 0.7, ease: "power2.in" }, 9.0).to(world, { opacity: 0, duration: 0.1 }, 9.6);
    show(tl, q(".disc"), { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(1.8)" }, 9.55);
    show(tl, q(".ring"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.14, ease: "power3.out" }, 9.7);
    show(tl, q(".hub-l"), { opacity: 0, x: wide ? 90 : 0, y: wide ? 0 : 30 }, { opacity: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" }, 10.1);
    show(tl, q(".hub-r"), { opacity: 0, x: wide ? -90 : 0, y: wide ? 0 : 30 }, { opacity: 1, x: 0, y: 0, duration: 0.6, ease: "power2.out" }, 10.3);
    tl.to({}, { duration: 1.6 }, 10.9);
  });
  return (
    <section ref={root} className="flow" id="flow">
      <div className="flow-stage">
        <div className="world">
          <h2>Every lead rides one line.</h2>
          <Lines k="at" box={[1200, 1700]} /><Lines k="sm" box={[400, 1560]} />
          {NODES.map((n) => (
            <div key={n.id} className={`nd n${n.row} n-${n.id} ${n.big ? "big" : ""} ${n.wide ? "wid" : ""}`} style={{ "--x": `${n.at[0]}px`, "--y": `${n.at[1]}px`, "--sx": `${n.sm[0]}px`, "--sy": `${n.sm[1]}px`, "--c": TONE[n.c] }}>
              <div className="nd-in">{n.big ? BIG[n.id] : <><n.Icon /><span><b>{n.t}</b>{n.s}</span></>}</div>
            </div>
          ))}
        </div>
        <div className="hub">
          <div className="disc"><img src="/img/logo.webp" alt="Pro Agent VA" width="120" height="120" /></div>
          {RINGS.map((r, i) => <div key={i} className={`ring r${i + 1}`}><ul>{r.map((n, j) => <li key={n} style={{ "--a": `${(j / r.length) * 360}deg` }}><span><span className="tile"><Logo name={n} /><span className="sr">{n}</span></span></span></li>)}</ul></div>)}
          <div className="ring r3"><ul>{NAMES.map((n, j) => <li key={n} style={{ "--a": `${(j / NAMES.length) * 360}deg` }}><span><span className="pill">{n}</span></span></li>)}</ul></div>
        </div>
        <h2 className="hub-l">Every tool you use.</h2>
        <h2 className="hub-r">One team running it.</h2>
      </div>
    </section>
  );
}
