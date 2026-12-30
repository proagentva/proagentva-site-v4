import { AppWindow, BookOpenCheck, Bot, CalendarCheck, Calculator, ContactRound, Database, FilePenLine, Globe, Handshake, LayoutDashboard, Mail, MessageSquareText, MousePointerClick, PhoneIncoming, PhoneOutgoing, Plug, Repeat, Search, Share2, Sparkles, Target, Workflow, Wrench } from "lucide-react";
import { gsap, useScene } from "../lib/motion";
import "./services.css";

const TIERS = [
  { name: "Operations", line: "Every lead worked. Every deal tracked.", c: "b", ask: "Ask about operations", items: [[PhoneOutgoing, "Cold calling"], [PhoneIncoming, "Lead response"], [Repeat, "Seller follow-up"], [CalendarCheck, "Appointment setting"], [Calculator, "Underwriting and comps"], [Handshake, "Dispositions and buyers"], [FilePenLine, "Transaction coordination"], [BookOpenCheck, "Bookkeeping and admin"]] },
  { name: "Growth", line: "More sellers calling you first.", c: "o", ask: "Ask about growth", items: [[Target, "Google Ads"], [MousePointerClick, "Facebook and Instagram ads"], [Search, "SEO"], [Sparkles, "AI search"], [Globe, "Websites and landing pages"], [MessageSquareText, "Text campaigns"], [Mail, "Email campaigns"], [Share2, "Social media and content"]] },
  { name: "Technology", line: "Software that fits how you work.", c: "a", ask: "Ask about technology", items: [[AppWindow, "Custom internal apps"], [ContactRound, "CRM setup and cleanup"], [Bot, "AI assistants"], [Workflow, "Automations"], [Plug, "Integrations"], [LayoutDashboard, "Dashboards and reports"], [Database, "Data migration"], [Wrench, "Ongoing maintenance"]] },
];

export default function Services() {
  const root = useScene(({ q, wide }) => {
    const c = q(".tier");
    if (wide) {
      // Dealt from one deck into three equal cards.
      const mid = () => c[1].offsetLeft, tl = gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: q(".tiers")[0], start: "top 92%", end: "top 26%", scrub: 0.7, invalidateOnRefresh: true } });
      tl.fromTo(c[0], { x: () => mid() - c[0].offsetLeft, rotate: -7, y: 60 }, { x: 0, rotate: 0, y: 0, duration: 1 }, 0);
      tl.fromTo(c[2], { x: () => mid() - c[2].offsetLeft, rotate: 7, y: 60 }, { x: 0, rotate: 0, y: 0, duration: 1 }, 0);
      tl.fromTo(c[1], { scale: 0.92, y: 60 }, { scale: 1, y: 0, duration: 1 }, 0);
      tl.fromTo(q(".tier li"), { opacity: 0.15 }, { opacity: 1, duration: 0.3, stagger: 0.02 }, 0.5);
    } else c.forEach((x) => gsap.from(x, { y: 90, rotate: 3, opacity: 0, ease: "power2.out", scrollTrigger: { trigger: x, start: "top 96%", end: "top 60%", scrub: 0.6 } }));
  });
  return (
    <section ref={root} className="sec svc" id="services">
      <div className="wrap">
        <div className="head mid"><h2>Pick one job. Or hand us all of it.</h2></div>
        <div className="tiers">
          {TIERS.map((t) => (
            <article key={t.name} className={`tier c-${t.c}`}>
              <h3>{t.name}</h3><p>{t.line}</p>
              <ul>{t.items.map(([Icon, n]) => <li key={n}><span><Icon /></span>{n}</li>)}</ul>
              <a href="#audit">{t.ask}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
