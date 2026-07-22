import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generated = resolve(root, "src/generated");
const dist = resolve(root, "dist");
const cssSources = [
  ["css/style.css", [/\[data-theme="style"\]/g, ":root"]],
  ["css/value.css", null],
  ["css/vena-ui.css", [/\[data-theme="vena-ui"\]/g, '[data-vena-brand="vena"]']],
  ["css/untitled-ui.css", [/\[data-theme="untitled-ui"\]/g, '[data-vena-brand="untitled"]']],
  ["css/humain-ui.css", [/\[data-theme="humain-ui"\]/g, '[data-vena-brand="humain"]']],
  ["css/mim.css", [/\[data-theme="mim"\]/g, '[data-vena-brand="mim"]']],
  ["css/light-mode.css", [/\[data-theme="light-mode"\]/g, '[data-vena-mode="light"]']],
  ["css/dark-mode.css", [/\[data-theme="dark-mode"\]/g, '[data-vena-mode="dark"]']]
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
const sections = [];
for (const [relativePath, replacement] of cssSources) {
  let css = await readFile(resolve(generated, relativePath), "utf8");
  if (replacement) css = css.replace(...replacement);
  sections.push(css.trim());
}
await writeFile(resolve(dist, "vena.css"), sections.join("\n\n") + "\n");
await cp(resolve(root, "src/index.js"), resolve(dist, "index.js"));
await cp(resolve(root, "src/index.d.ts"), resolve(dist, "index.d.ts"));
await cp(resolve(generated, "tokens.json/tokens.tokens.json"), resolve(dist, "tokens.json"));
