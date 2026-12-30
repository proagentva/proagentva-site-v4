// Puts the finished pages into HTML at build time, so they show before any
// JavaScript loads and search engines can read all of them.
import { readFileSync, writeFileSync } from "node:fs";
import { PAGES, render } from "../dist-ssr/entry-server.js";

const shell = readFileSync("dist/index.html", "utf8");
const html = shell.replace("<!--app-->", () => render());
writeFileSync("dist/index.html", html);
console.log("prerendered / (%d KB)", Math.round(html.length / 1024));

const legalCss = readFileSync("src/legal/legal.css", "utf8");
for (const p of PAGES) {
  const page = shell
    .replace(/<script type="module"[^>]*><\/script>/g, "")
    .replace(/<link rel="modulepreload"[^>]*>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
    .replaceAll(/<title>.*?<\/title>/g, `<title>${p.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${p.description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${p.title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${p.description}`)
    .replace(/https:\/\/www\.proagentva\.com\/"/g, `https://www.proagentva.com/${p.file}"`)
    .replace("</head>", `<style>${legalCss}</style></head>`)
    .replace("<!--app-->", () => p.html());
  writeFileSync(`dist/${p.file}.html`, page);
  console.log("prerendered /%s", p.file);
}
