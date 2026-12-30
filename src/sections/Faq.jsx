import { Plus } from "lucide-react";
import { FAQ } from "../content/faq";
import "./end.css";

export default function Faq() {
  return (
    <section className="sec faq" id="faq">
      <div className="wrap faq-g"><h2>Questions we get a lot.</h2>
        <div>{FAQ.map((f, i) => <details key={f.q} name="faq" open={i === 0}><summary>{f.q}<Plus aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  );
}
