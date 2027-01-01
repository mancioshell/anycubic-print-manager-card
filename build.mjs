import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const read = (name) =>
  readFileSync(new URL("./src/" + name, import.meta.url), "utf8").replaceAll(
    "\r\n",
    "\n",
  );
const code = ["shared.js", "camera.js", "views.js", "card.js"]
  .map(read)
  .join("\n");
const text =
  '/* Anycubic Print Manager Card | GPL-3.0-only */\n(()=>{\n"use strict";\nconst styles = ' +
  JSON.stringify(read("card.css")) +
  ";\n" +
  code +
  "\n})();\n";
mkdirSync("dist", { recursive: true });
writeFileSync("dist/anycubic-print-manager-card.js", text);
