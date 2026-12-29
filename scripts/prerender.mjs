// Puts the finished page into index.html at build time, so it shows before any
// JavaScript loads and search engines can read all of it.
import { readFileSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const html = readFileSync("dist/index.html", "utf8").replace("<!--app-->", () => render());
writeFileSync("dist/index.html", html);
console.log("prerendered / (%d KB)", Math.round(html.length / 1024));
