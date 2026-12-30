import { ADDRESS, EMAIL, PHONES, SOCIALS } from "../lib/contact";

const V2 = "https://proagentva-site-design6-pro-agent-va.vercel.app";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div><p className="logo"><img src="/img/logo.webp" alt="" width="40" height="40" />Pro Agent VA</p><p>The managed team behind U.S. real estate businesses.</p></div>
        <div><h2>Company</h2><a href="#services">Services</a><a href="#results">Results</a><a href="#how">How it works</a><a href="#faq">Questions</a></div>
        <div><h2>Follow</h2>{SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div>
        <div><h2>Contact</h2>{PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label} {p.display}</a>)}<a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>{ADDRESS}</p></div>
      </div>
      <div className="wrap foot-end"><span>© 2026 Pro Agent VA Services</span><span><a href={`${V2}/privacy-policy`}>Privacy</a><a href={`${V2}/terms`}>Terms</a></span></div>
    </footer>
  );
}
