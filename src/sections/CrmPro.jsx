import { Mail, MessageSquare, MousePointerClick, Phone, Check, LayoutDashboard } from "lucide-react";
import House from "../ui/House";

// A simplified, animated version of CRM Pro, with sample data.
const SOURCES = [[MousePointerClick, "Ads"], [Phone, "Calls"], [MessageSquare, "Texts"], [Mail, "Email"]];
const COLS = ["New", "Follow-up", "Contract"];
const TOUCHES = ["Call", "Text", "Call", "Offer"];

export default function CrmPro() {
  return (
    <div className="win crm" data-win="crm">
      <div className="win-bar"><span className="crm-logo"><LayoutDashboard /></span><b>CRM Pro</b><span className="sample">Sample data</span></div>
      <ul className="crm-src">{SOURCES.map(([I, t]) => <li key={t}><I />{t}<i /></li>)}</ul>
      <div className="crm-board">
        {COLS.map((c) => <div key={c}><small>{c}</small></div>)}
        <div className="lead l-main"><House tone="orange" /><b>128 Maple St</b><small className="tag"><i>New lead</i><i>Offer $161,500</i><i>Signed</i></small></div>
        <div className="lead l-a"><House tone="blue" /><b>9 Cedar Ct</b><small>From a call</small></div>
        <div className="lead l-b"><House tone="amber" /><b>42 Birch Ln</b><small>From an ad</small></div>
        <div className="lead l-c"><House tone="green" /><b>7 Oak Dr</b><small>Signed</small></div>
      </div>
      <div className="crm-touch"><small>128 Maple St</small><ol>{TOUCHES.map((t, i) => <li key={i}><span><Check /></span>{t}</li>)}</ol></div>
      <div className="crm-dash">
        <div><small>Leads this month</small><strong data-n="leads">84</strong></div>
        <div><small>Under contract</small><strong data-n="deals">6</strong></div>
        <div className="crm-bars">{[34, 46, 40, 58, 70, 96].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
    </div>
  );
}
