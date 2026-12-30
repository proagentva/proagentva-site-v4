import "./legal.css";

export default function LegalLayout({ title, updated, children }) {
  return (
    <>
      <header className="nav"><div className="nav-bar"><a href="/" className="logo"><img src="/img/logo.webp" alt="" width="40" height="40" />Pro Agent VA</a><a className="btn amber small" href="/#audit">Free audit</a></div></header>
      <main className="legal"><h1>{title}</h1><p>Last updated {updated}</p>{children}</main>
      <footer className="legal-end"><a href="/">Back to the site</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a></footer>
    </>
  );
}
export const LegalSection = ({ heading, children }) => <section><h2>{heading}</h2>{children}</section>;
export const LegalList = ({ items }) => <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
