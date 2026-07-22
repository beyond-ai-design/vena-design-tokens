import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { brands, colorModes, setVenaTheme } from "../dist/index.js";
const css = await readFile(new URL("../dist/vena.css", import.meta.url), "utf8");
const tokens = JSON.parse(await readFile(new URL("../dist/tokens.json", import.meta.url), "utf8"));
const mimExample = await readFile(
  new URL("../examples/mim-react/MimApplicationCard.jsx", import.meta.url),
  "utf8"
);
const mimExampleCss = await readFile(
  new URL("../examples/mim-react/mim-application-card.css", import.meta.url),
  "utf8"
);
const siteHtml = await readFile(new URL("../site/index.html", import.meta.url), "utf8");
const siteJs = await readFile(new URL("../site/app.js", import.meta.url), "utf8");
assert.deepEqual(brands, ["vena", "untitled", "humain", "mim"]);
assert.deepEqual(colorModes, ["light", "dark"]);
assert.match(css, /\[data-vena-brand="mim"\]/);
assert.match(css, /\[data-vena-mode="dark"\]/);
assert.match(css, /--vena-colors-background-bg-primary:/);
assert.ok(Object.keys(tokens).length > 0);
const target = { dataset: {} };
setVenaTheme({ brand: "mim", mode: "dark", target });
assert.deepEqual(target.dataset, { venaBrand: "mim", venaMode: "dark" });
assert.throws(() => setVenaTheme({ brand: "invalid", target }), /Unknown VENA brand/);
assert.match(mimExample, /data-vena-brand="mim"/);
assert.match(mimExample, /dir="rtl"/);
assert.doesNotMatch(mimExampleCss, /#[0-9a-f]{3,8}\b/i);
assert.doesNotMatch(mimExampleCss, /\b(rgb|hsl)a?\(/i);
assert.match(mimExampleCss, /var\(--vena-colors-background-bg-brand-solid\)/);
assert.match(siteHtml, /data-vena-mode="light"/);
assert.match(siteHtml, /data-vena-mode="dark"/);
assert.match(siteJs, /--vena-colors-text-text-primary-900/);
console.log("VENA package checks passed.");
