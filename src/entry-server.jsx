import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import Privacy from "./legal/Privacy";
import Terms from "./legal/Terms";

export const render = () => renderToString(<App />);
// Plain pages: no scripts needed.
export const PAGES = [
  { file: "privacy-policy", title: "Privacy Policy | Pro Agent VA", description: "How Pro Agent VA collects, uses and protects information, including client CRM and lead data.", html: () => renderToStaticMarkup(<Privacy />) },
  { file: "terms", title: "Terms of Service | Pro Agent VA", description: "The terms for using the Pro Agent VA website and services.", html: () => renderToStaticMarkup(<Terms />) },
];
