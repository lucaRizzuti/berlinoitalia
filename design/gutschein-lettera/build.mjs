// Genera la lettera di accompagnamento del Gutschein in PDF (A4).
// Uso (dalla root del progetto):  node design/gutschein-lettera/build.mjs [output.pdf]
// Default: public/gutschein/lettera-gutschein.pdf

import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? path.join(dir, "../../public/gutschein/lettera-gutschein.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(dir, "lettera.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log("→", out);
