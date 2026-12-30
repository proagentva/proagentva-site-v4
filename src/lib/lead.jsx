import { createContext, useCallback, useContext, useMemo, useState } from "react";

// What the visitor has told us so far. Any section can add to it, and the audit
// form sends it along, so nobody types the same thing twice.
const Lead = createContext(null);

export function LeadProvider({ children }) {
  const [picks, setPicks] = useState([]);
  const [calc, setCalc] = useState("");
  const toggle = useCallback((p) => setPicks((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p])), []);
  const add = useCallback((p) => setPicks((s) => (s.includes(p) ? s : [...s, p])), []);
  const value = useMemo(() => ({ picks, toggle, add, calc, setCalc }), [picks, toggle, add, calc]);
  return <Lead.Provider value={value}>{children}</Lead.Provider>;
}

export const useLead = () => useContext(Lead);
