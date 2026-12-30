import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "@fontsource-variable/red-hat-text/wght-italic.css";
import "./styles.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { initAnalytics } from "./lib/analytics";

const root = document.getElementById("root");
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
initAnalytics();
