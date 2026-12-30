import { Bot, Calculator, FilePenLine, Headset, KeyRound, Mail, Megaphone, MessageSquareText, MessagesSquare, PhoneIncoming, Repeat, Users } from "lucide-react";
import { LOGOS, NAMES } from "../content/apps";
import { scrubbed, show, useScene, gsap } from "../lib/motion";
import Logo from "../ui/Logo";
import House, { HOUSE, Tick } from "../ui/House";
import "./flow.css";

// One board, three stages. `at` is the place on the desktop board, which moves
// left to right. `sm` is the place on the phone board, which moves top to bottom.
const STAGES = ["Capture and qualify", "Follow up and convert", "Coordinate and close"];
const NODES = [
  { id: "ads", z: 0, at: [125, 70], sm: [103, 50], Icon: Megaphone, t: "Ads", s: "“Sell my house fast”", c: "o" },
  { id: "call", z: 0, at: [125, 215], sm: [297, 50], Icon: PhoneIncoming, t: "Calls", s: "Seller on line 1", c: "b" },
  { id: "sms", z: 0, at: [125, 360], sm: [103, 140], Icon: MessageSquareText, t: "Texts", s: "“Yes, make an offer”", c: "g" },
  { id: "mail", z: 0, at: [125, 505], sm: [297, 140], Icon: Mail, t: "Email", s: "Website form", c: "a" },
  { id: "crm", z: 0, at: [500, 288], sm: [200, 312], big: 1 },
  { id: "ai", z: 0, at: [925, 150], sm: [103, 500], Icon: Bot, t: "AI replies first", s: "Answers, sorts and tags the lead", c: "b", wide: 1 },
  { id: "team", z: 0, at: [925, 425], sm: [297, 500], Icon: Headset, t: "A person qualifies", s: "Our team calls the seller", c: "o", wide: 1 },
  { id: "talk", z: 1, at: [1400, 288], sm: [200, 710], Icon: MessagesSquare, t: "Seller talks", s: "Calls, texts and email in one thread", c: "b", wide: 1 },
  { id: "follow", z: 1, at: [1850, 128], sm: [200, 888], big: 1 },
  { id: "arv", z: 1, at: [1850, 452], sm: [200, 1066], Icon: Calculator, t: "Underwriting", s: "Comps, repairs, max offer", c: "a", wide: 1 },
  { id: "tc", z: 2, at: [2360, 288], sm: [200, 1300], Icon: FilePenLine, t: "Contracts", s: "Paperwork sent, signed and tracked", c: "g", wide: 1 },
  { id: "buy", z: 2, at: [2775, 130], sm: [103, 1462], Icon: Users, t: "Dispositions", s: "Your deal, sent to the right buyers", c: "b", wide: 1 },
  { id: "close", z: 2, at: [2775, 446], sm: [297, 1462], Icon: KeyRound, t: "Closing", s: "Title, dates and documents", c: "a", wide: 1 },
  { id: "won", z: 2, at: [3180, 288], sm: [200, 1640], big: 1 },
];
const LINKS = [["ads", "crm"], ["call", "crm"], ["sms", "crm"], ["mail", "crm"], ["crm", "ai"], ["crm", "team"], ["ai", "talk"], ["team", "talk"], ["talk", "follow"], ["talk", "arv"], ["follow", "arv"], ["arv", "tc"], ["tc", "buy"], ["tc", "close"], ["buy", "won"], ["close", "won"]];
const ROUTE = [["call", "crm"], ["crm", "team"], ["team", "talk"], ["talk", "arv"], ["arv", "tc"], ["tc", "buy"], ["buy", "won"]];
const node = Object.fromEntries(NODES.map((n) => [n.id, n]));
const TONE = { o: "#FF7A45", b: "#4B97FB", g: "#9ED337", a: "#FFB53D" };
const curve = (a, b, k) => {
  const [x1, y1] = node[a][k], [x2, y2] = node[b][k];
  if (k === "sm" || x1 === x2) { const m = (y1 + y2) / 2; return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`; }
  const m = (x1 + x2) / 2; return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
};

const BIG = {
  crm: <><h3>Your CRM</h3><p>Every lead, in one place.</p><ul>{["128 Maple St", "44 Oak Ave", "9 Pine Ct"].map((a, i) => <li key={a}><House tone={["amber", "blue", "orange"][i]} />{a}<b>New</b></li>)}</ul></>,
  follow: <><h3><Repeat />Nurturing</h3><p>Not ready yet? We stay in touch.</p><ol>{["Day 1", "Day 3", "Day 7", "Day 30"].map((d) => <li key={d}><Tick tone="green" />{d}</li>)}</ol></>,
  won: <><House tone="green" /><h3>Deal closed</h3><p>And you never chased it.</p></>,
};

function Lines({ k, box }) {
  return (
    <svg className={`lines ${k}`} viewBox={`0 0 ${box[0]} ${box[1]}`} width={box[0]} height={box[1]} aria-hidden="true">
      {LINKS.map(([a, b]) => { const d = curve(a, b, k), c = TONE[node[a].c || node[b].c] || "#4B97FB"; return (
        <g key={a + b} data-l={`${a}-${b}`}><path className="rail" d={d} pathLength="1" /><path className="draw" d={d} pathLength="1" stroke={c} /><path className="spark" d={d} pathLength="1" stroke="#fff" /></g>
      ); })}
      <g className="lead-dot"><circle r="34" fill="url(#lead-g)" /><path d={HOUSE} transform="scale(1.45) translate(-12 -12)" /></g>
      <defs><radialGradient id="lead-g"><stop stopColor="#FFD892" stopOpacity=".95" /><stop offset=".45" stopColor="#FFB53D" stopOpacity=".45" /><stop offset="1" stopColor="#FFB53D" stopOpacity="0" /></radialGradient></defs>
    </svg>
  );
}

const RINGS = [Object.keys(LOGOS).slice(0, 5), Object.keys(LOGOS).slice(5)];

export default function Flow() {
  const root = useScene(({ el, q, wide }) => {
    const stage = q(".flow-stage")[0], world = q(".world")[0], k = wide ? "at" : "sm";
    const W = () => stage.offsetWidth, H = () => stage.offsetHeight;
    const s = () => (wide ? Math.min(W() / 1150, (H() - 196) / 590, 1.3) : Math.min(W() / 408, (H() - 176) / 580));
    const mid = () => (H() + (wide ? 156 : 138)) / 2;
    // Where the camera looks at each stage.
    const look = wide ? [[535, 288], [1650, 288], [2775, 288]] : [[200, 288], [200, 888], [200, 1470]];
    const cam = (i) => ({ x: () => W() / 2 - look[i][0] * s(), y: () => mid() - look[i][1] * s(), scale: s });
    const tl = scrubbed(el), svg = q(`.lines.${k}`)[0];
    const link = (id, at) => {
      const g = svg.querySelector(`[data-l="${id}"]`).children;
      show(tl, g[1], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.42, ease: "none" }, at);
      show(tl, g[2], { opacity: 0 }, { opacity: 0.95, duration: 0.15 }, at + 0.38);
    };
    const pop = (id, at) => show(tl, q(`.n-${id} .nd-in`), { opacity: 0.12, scale: 0.72 }, { opacity: 1, scale: 1, duration: 0.36, ease: "back.out(1.8)" }, at);
    gsap.set(world, { transformOrigin: "0 0", ...cam(0) });

    // The lead itself travels along the route, a segment at a time.
    const segs = ROUTE.map(([a, b]) => svg.querySelector(`[data-l="${a}-${b}"]`).children[0]), lens = segs.map((p) => p.getTotalLength());
    const dot = svg.querySelector(".lead-dot"), at = { k: 0 };
    const place = () => { const i = Math.min(segs.length - 1, Math.floor(at.k)), p = segs[i].getPointAtLength((at.k - i) * lens[i]); dot.setAttribute("transform", `translate(${p.x} ${p.y})`); };
    place();
    const ride = (i, t) => tl.to(at, { k: i, duration: 0.45, ease: "power1.inOut", onUpdate: place }, t);

    ["ads", "call", "sms", "mail"].forEach((n, i) => { pop(n, i * 0.07); link(`${n}-crm`, 0.3 + i * 0.05); });
    ride(1, 0.45); pop("crm", 0.7);
    show(tl, q(".n-crm li"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.2, stagger: 0.08 }, 0.85);
    link("crm-ai", 1.0); link("crm-team", 1.1); pop("ai", 1.25); ride(2, 1.15); pop("team", 1.4);
    link("ai-talk", 2.25); link("team-talk", 2.25); ride(3, 2.30); pop("talk", 2.60);
    link("talk-follow", 2.85); link("talk-arv", 3.05); pop("follow", 3.10);
    show(tl, q(".n-follow li"), { opacity: 0.2 }, { opacity: 1, duration: 0.15, stagger: 0.1 }, 3.25);
    link("follow-arv", 3.50); ride(4, 3.20); pop("arv", 3.50);
    link("arv-tc", 4.40); ride(5, 4.45); pop("tc", 4.75);
    link("tc-buy", 5.00); link("tc-close", 5.05); ride(6, 5.10); pop("buy", 5.35); pop("close", 5.45);
    link("buy-won", 5.65); link("close-won", 5.70); ride(7, 5.75); pop("won", 6.05);

    // The camera moves on, and the stage it leaves falls out of focus.
    const Z = q(".zone"), far = { filter: "blur(7px)", opacity: 0.45 }, near = { filter: "blur(0px)", opacity: 1 };
    gsap.set([Z[1], Z[2]], far);
    [1, 2].forEach((i) => { const t = 0.25 + i * 2; tl.to(world, { ...cam(i), duration: 0.75 }, t).to(Z[i], { ...near, duration: 0.5 }, t + 0.15).to(Z[i - 1], { ...far, duration: 0.5 }, t + 0.1); });

    const step = q(".steps li"), bars = q(".steps i");
    bars.forEach((b, i) => { show(tl, b, { scaleX: 0 }, { scaleX: 1, duration: 2.05, ease: "none" }, i * 2.12); });
    gsap.set([step[1], step[2]], { opacity: wide ? 0.42 : 0 });
    [1, 2].forEach((i) => { const t = 0.35 + i * 2; tl.to(step[i], { opacity: 1, duration: 0.25 }, t + 0.1); if (!wide) tl.to(step[i - 1], { opacity: 0, duration: 0.2 }, t); });

    // Pull back to see the whole line, then let it fall into the logo.
    const box = wide ? [3370, 580] : [400, 1720], fit = () => Math.min((W() * 0.94) / box[0], (H() * 0.84) / box[1]);
    tl.to(q(".steps"), { opacity: 0, y: -10, duration: 0.25 }, 6.65);
    tl.to(Z, { ...near, duration: 0.3 }, 6.65);
    tl.to(world, { x: () => W() / 2 - (box[0] / 2) * fit(), y: () => H() * 0.53 - (box[1] / 2) * fit(), scale: fit, duration: 0.7 }, 6.65);
    tl.to(world, { x: () => W() / 2, y: () => q(".hub")[0].offsetTop, scale: 0.01, duration: 0.45, ease: "power2.in" }, 7.55).to(world, { opacity: 0, duration: 0.08 }, 7.93);
    show(tl, q(".disc"), { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(1.8)" }, 7.90);
    show(tl, q(".ring"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out" }, 8.00);
    show(tl, q(".hub-l"), { opacity: 0, x: wide ? 90 : 0, y: wide ? 0 : 30 }, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power2.out" }, 8.20);
    show(tl, q(".hub-r"), { opacity: 0, x: wide ? -90 : 0, y: wide ? 0 : 30 }, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power2.out" }, 8.30);
    tl.to({}, { duration: 0.8 }, 8.70);
  });
  return (
    <section ref={root} className="flow" id="flow">
      <div className="wrap flow-head"><h2>Every lead rides one line.</h2></div>
      <div className="flow-stage">
        <ol className="steps">{STAGES.map((t) => <li key={t}>{t}<span><i /></span></li>)}</ol>
        <div className="world">
          <Lines k="at" box={[3400, 580]} /><Lines k="sm" box={[400, 1740]} />
          {STAGES.map((t, z) => (
            <div key={t} className="zone">{NODES.filter((n) => n.z === z).map((n) => (
              <div key={n.id} className={`nd n-${n.id} ${n.big ? "big" : ""} ${n.wide ? "wid" : ""}`} style={{ "--x": `${n.at[0]}px`, "--y": `${n.at[1]}px`, "--sx": `${n.sm[0]}px`, "--sy": `${n.sm[1]}px`, "--c": TONE[n.c] }}>
                <div className="nd-in">{n.big ? BIG[n.id] : <><n.Icon /><span><b>{n.t}</b>{n.s}</span></>}</div>
              </div>
            ))}</div>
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
