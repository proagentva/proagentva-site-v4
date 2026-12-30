import { LOGOS } from "../content/apps";

export default function Logo({ name }) {
  const l = LOGOS[name];
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill={l.c}><path d={l.d} /></svg>;
}
