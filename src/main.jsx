import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-text";
import "./styles.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
