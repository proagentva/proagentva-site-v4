import { HOUSE } from "../ui/House";

// A simplified, animated version of Get ARV. Sizes are in em, so the whole
// window scales with its font size. Everything in it is sample data.
export const ADDRESS = "128 Maple St, Baltimore";
const COMPS = [
  { a: "14 Birch Ln", p: "$282K", x: 92, y: 58 },
  { a: "9 Cedar Ct", p: "$291K", x: 352, y: 74 },
  { a: "51 Elm Ave", p: "$277K", x: 300, y: 176 },
];

const Pin = ({ x, y, s = 1, className }) => (
  <g transform={`translate(${x} ${y})`}><g className={className}><path d={HOUSE} transform={`scale(${s}) translate(-12 -21.5)`} /></g></g>
);

export default function GetArv() {
  return (
    <div className="win arv" data-win="arv">
      <div className="win-bar"><img src="/apps/get-arv.webp" alt="" width="111" height="128" /><b>Get ARV</b><span className="sample">Sample data</span></div>
      <div className="arv-search"><span className="arv-in"><i className="ghost">Property address</i><i className="typed" /><i className="caret" /></span><span className="arv-go">Analyze</span></div>
      <div className="arv-map">
        <svg viewBox="0 0 440 220" preserveAspectRatio="xMidYMid slice">
          <g className="streets">
            <path d="M-10 122H450M-10 34 180 40 260 20 450 28M-10 196l150 6 120-8 190 10" className="wide" />
            <path d="M58-10l8 240M138-10l-6 240M214-10l4 240M282-10l-4 240M356-10l8 240M410-10l-4 240M66 78h66M132 82h84M282 74h78M278 160h84M66 160h68" />
            <path d="M144 138h62v52h-62z" className="park" />
          </g>
          <g className="lots">{Array.from({ length: 46 }, (_, i) => <rect key={i} x={18 + (i % 12) * 36 + ((i * 7) % 9)} y={[52, 96, 138, 176][Math.floor(i / 12)] + ((i * 5) % 7)} width={9 + (i % 3) * 2} height={8 + (i % 2) * 3} rx="1.5" />)}</g>
          <circle cx="218" cy="112" r="150" className="radius" />
          <circle cx="218" cy="112" r="40" className="pulse" />
          {COMPS.map((c) => <path key={c.a} d={`M218 112 ${c.x} ${c.y - 8}`} pathLength="1" className="link" />)}
          {COMPS.map((c) => <Pin key={c.a} x={c.x} y={c.y} s={1.15} className="comp" />)}
          <Pin x={218} y={118} s={2.1} className="subject" />
        </svg>
      </div>
      <ul className="arv-comps">{COMPS.map((c) => <li key={c.a}><small>{c.a}</small><b>{c.p}</b></li>)}</ul>
      <div className="arv-card">
        <p>After repair value</p>
        <strong data-n="arv">$285,000</strong>
        <div className="arv-math">
          <span><small>70% of value</small><b>$199,500</b></span>
          <span><small>Repairs</small><b>−$38,000</b></span>
        </div>
        <div className="arv-offer"><span>Your max offer</span><b data-n="offer">$161,500</b></div>
      </div>
    </div>
  );
}
