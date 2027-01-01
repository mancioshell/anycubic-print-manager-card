// Stage only the simulator and its dependencies. Use relative URLs on Pages.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const root = new URL("./", import.meta.url);
const site = new URL("_site/", root);
const read = (name) =>
  readFileSync(new URL(name, root), "utf8").replaceAll("\r\n", "\n");
const bundle = "anycubic-print-manager-card.js";
const assets = new Map([
  ["demo.js", read("demo/demo.js")],
  [bundle, read("dist/" + bundle)],
  ["LICENSE", read("LICENSE")],
]);
let index = read("demo/index.html");
for (const file of ["demo.js", bundle]) {
  const original = 'src="' + (file === bundle ? "../dist/" : "") + file + '"';
  if (!index.includes(original)) throw Error("Check script path for " + file);
  const version = createHash("sha256")
    .update(assets.get(file))
    .digest("hex")
    .slice(0, 12);
  index = index.replace(original, 'src="./' + file + "?v=" + version + '"');
}
if (!index.includes("connect-src 'none'") || index.includes("../dist/"))
  throw Error("Check the demo policy and script paths.");
assets.set("index.html", index);
mkdirSync(site, { recursive: true });
for (const f of readdirSync(site, { withFileTypes: true })) {
  if (!f.isFile() || !assets.has(f.name))
    throw Error(
      "Unexpected entry in _site. Start with an empty output directory.",
    );
}
for (const [file, contents] of assets)
  writeFileSync(new URL(file, site), contents);
console.log("Demo ready in", fileURLToPath(site), Array.from(assets.keys()));
