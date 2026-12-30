import { useRef, useState } from "react";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { PLATE } from "../content/site";
import { CALENDLY_URL, EMAIL, US_PHONE } from "../lib/contact";
import { useLead } from "../lib/lead";
import { submitForm } from "../lib/submitForm";
import House, { Tick } from "../ui/House";
import "./end.css";

const EMPTY = { name: "", phone: "", email: "", botcheck: "" };
const GET = [
  ["The gaps", "Where your lead response and follow-up break down."],
  ["The fixes", "What to change in your operations, most important first."],
  ["The plan", "Who does what, built around your business."],
  ["The price", "Clear scope and pricing, with no obligation."],
];

export default function Audit() {
  const { picks, toggle, calc } = useLead();
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle");
  const form = useRef(null);
  const set = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); if (err[k]) setErr((s) => ({ ...s, [k]: undefined })); };

  async function send(ev) {
    ev.preventDefault();
    if (state === "sending") return;
    if (f.botcheck) return setState("sent"); // hidden field: only bots fill it in
    const e = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a phone number with its area code.";
    if (!/^\S+@\S+\.\S{2,}$/.test(f.email.trim())) e.email = "Enter an email address like name@company.com.";
    setErr(e);
    const first = ["name", "phone", "email"].find((k) => e[k]);
    if (first) return form.current.elements[first].focus();
    setState("sending");
    try {
      await submitForm(`Free audit request: ${f.name}`, { name: f.name, phone: f.phone, email: f.email, wants_off_their_plate: picks.join(", ") || "Not selected", ...(calc ? { calculator: calc } : {}) }, "audit_requested");
      setState("sent");
    } catch { setState("error"); }
  }

  const field = (k, label, type, auto) => (
    <div className={`field f-${k}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input id={`f-${k}`} name={k} type={type} autoComplete={auto} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `e-${k}` : undefined} />
      {err[k] && <p id={`e-${k}`} className="err">{err[k]}</p>}
    </div>
  );

  return (
    <section className="sec audit" id="audit">
      <div className="wrap audit-g">
        <div className="audit-l">
          <h2>Find out where your deals slip away.</h2>
          <p>A free 30-minute audit with our team. You leave with:</p>
          <ul>{GET.map(([t, s]) => <li key={t}><Tick tone="amber" /><span><b>{t}</b>{s}</span></li>)}</ul>
          <div className="reach">
            <a href={`tel:${US_PHONE.tel}`}><Phone />{US_PHONE.display}</a>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"><CalendarDays />Pick a time</a>
            <a href={`mailto:${EMAIL}`}><Mail />{EMAIL}</a>
          </div>
        </div>
        <div className="audit-r">
          {state === "sent" ? (
            <div className="done" role="status"><House tone="green" /><h3>Thanks, we got it.</h3><p>We'll reply within one business day to set up your audit. Want to pick a time now? <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Open our calendar</a>.</p></div>
          ) : (
            <form ref={form} onSubmit={send} noValidate>
              <h3 id="plate-t">What do you want off your plate?</h3>
              <div className="plate" role="group" aria-labelledby="plate-t">
                {PLATE.map((p) => <button key={p} type="button" aria-pressed={picks.includes(p)} onClick={() => toggle(p)}>{picks.includes(p) ? <Tick tone="amber" /> : <House tone="dim" />}{p}</button>)}
              </div>
              <div className="fields">{field("name", "Your name", "text", "name")}{field("phone", "Phone", "tel", "tel")}{field("email", "Email", "email", "email")}</div>
              <input className="trap" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.botcheck} onChange={set("botcheck")} />
              {state === "error" && <p className="err all" role="alert">That didn't send. Try again, or email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
              <button className="btn amber send" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get my free audit"}</button>
              <p className="fine">No pressure to hire us.{calc ? " We'll include your calculator numbers." : ""} <a href="/privacy-policy">Privacy policy</a></p>
            </form>
          )}
        </div>
      </div>
      <div className="street" aria-hidden="true">{Array.from({ length: 26 }, (_, n) => <House key={n} tone={picks.length > (n * 5) % 11 ? "amber" : "dim"} />)}</div>
    </section>
  );
}
