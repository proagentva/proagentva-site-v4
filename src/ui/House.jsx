// The one shape this site is built from, taken from the logo.
export const HOUSE = "M10.5 2.6a2.2 2.2 0 0 1 3 0l7.3 6.7c.45.42.7 1 .7 1.62V19a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19v-8.08c0-.62.25-1.2.7-1.62z";

export default function House({ tone = "blue", className = "", children, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" className={`house t-${tone} ${className}`} aria-hidden="true" {...rest}>
      <path d={HOUSE} />
      {children}
    </svg>
  );
}

export function Check({ tone = "blue" }) {
  return <House tone={tone} className="check"><path className="tick" d="m8 13.6 2.8 2.8 5.3-5.6" /></House>;
}
