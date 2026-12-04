// index.html + the modules and Tailwind classes it uses -> out/index.html
import { readFileSync, writeFileSync } from "node:fs";
import { minify as minifyJs } from "terser";
import { minify as minifyHtml } from "html-minifier-terser";

const read = (path) => readFileSync(path, "utf8").trim();

const js = (await minifyJs(read("out/bundle.js"), { module: true, compress: { passes: 3 } })).code
  .replace(/<\/script/gi, "<\\/script");
const css = read("out/tailwind.css");

// Fails the build if index.html no longer has the expected tag
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html: ${pattern} not found`);
  return html.replace(pattern, () => replacement);
}

let html = read("index.html");
// Tailwind goes first so that the page's own <style> still overrides it
html = swap(html, /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, `<style>${css}</style>`);
html = swap(html, /<script type="module" src="pages\/app\.js"><\/script>/, `<script type=module>${js}</script>`);

const page = await minifyHtml(html, {
  collapseWhitespace: true,
  removeComments: true,
  removeAttributeQuotes: true,
  minifyCSS: true,
  // Leave attribute handlers and the already minified bundle untouched
  minifyJS: (code, inline) => (inline || code === js ? code : minifyJs(code).then((r) => r.code)),
});

// The server runs offline: no script or stylesheet may come from elsewhere
if (/<script[^>]*\ssrc=|<link[^>]*stylesheet|@import\s/i.test(page)) {
  throw new Error("External script or stylesheet left in the page");
}
const remote = (page.match(/https?:\/\/[^\s"'`)<]+/g) ?? [])
  .filter((url) => !/^https?:\/\/(www\.w3\.org|tailwindcss\.com)/.test(url));
for (const url of remote) console.warn(`warning: remote URL, unavailable offline: ${url}`);

writeFileSync("out/index.html", page);
