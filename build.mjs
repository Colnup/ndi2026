// index.html + the bundled modules and style.css -> out/index.html
import { readFileSync, writeFileSync } from "node:fs";
import { minify as minifyJs } from "terser";
import { minify as minifyHtml } from "html-minifier-terser";
import { Packer } from "roadroller";

const read = (path) => readFileSync(path, "utf8").trim();

const js = (await minifyJs(read("out/bundle.js"), { module: true, compress: { passes: 3 } })).code;
const css = read("out/style.css");

// Fails the build if index.html no longer has the expected tag
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html: ${pattern} not found`);
  return html.replace(pattern, () => replacement);
}

// The style travels inside the script so that Roadroller compresses both together
const style = JSON.stringify(`<style>${css}</style>`);
const app = `(()=>{"use strict";document.head.insertAdjacentHTML("beforeend",${style});${js}})()`;

let html = read("index.html");
html = swap(html, /<link rel="stylesheet" href="style\.css" \/>/, "");
html = swap(html, /<script type="module" src="pages\/app\.js"><\/script>/, "<script>APP_SCRIPT</script>");

const shell = await minifyHtml(html, {
  collapseWhitespace: true,
  removeComments: true,
  removeAttributeQuotes: true,
  minifyCSS: true,
  minifyJS: true,
});

// The server runs offline: no script or stylesheet may come from elsewhere.
// Checked before packing, while the code is still readable
const clear = shell + app;
if (/<script[^>]*\ssrc=|<link[^>]*stylesheet|@import\s/i.test(clear)) {
  throw new Error("External script or stylesheet left in the page");
}
const remote = (clear.match(/https?:\/\/[^\s"'`)<\\]+/g) ?? [])
  .filter((url) => !/^https?:\/\/www\.w3\.org/.test(url));
for (const url of remote) console.warn(`warning: remote URL, unavailable offline: ${url}`);

const packer = new Packer([{ data: app, type: "js", action: "eval" }], {});
await packer.optimize(2);
const { firstLine, secondLine } = packer.makeDecoder();
const packed = firstLine + secondLine;
// Either sequence would end or confuse the inline <script>
if (/<\/script|<!--/i.test(packed)) throw new Error("Packed script cannot be inlined");

// Spliced in last: the minifier must not touch the packed bytes
writeFileSync("out/index.html", swap(shell, /APP_SCRIPT/, packed));
