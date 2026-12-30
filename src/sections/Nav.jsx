import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { US_PHONE } from "../lib/contact";

const LINKS = [["Services", "#services"], ["Results", "#results"], ["Our apps", "#apps"], ["How it works", "#how"], ["Team", "#team"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className="nav">
      <div className="nav-bar">
        <a href="#top" className="logo"><img src="/img/logo.webp" alt="" width="40" height="40" />Pro Agent VA</a>
        <nav className="nav-links" aria-label="Main">{LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="nav-phone" href={`tel:${US_PHONE.tel}`}>{US_PHONE.display}</a>
        <a className="btn amber small" href="#audit">Free audit</a>
        <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav id="menu" className="nav-sheet" aria-label="Menu" hidden={!open}>
        {[...LINKS, ["Questions", "#faq"]].map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href={`tel:${US_PHONE.tel}`}>Call {US_PHONE.display}</a>
      </nav>
    </header>
  );
}
