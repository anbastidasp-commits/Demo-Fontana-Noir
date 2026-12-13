// Captura del sitio local para revisión visual (uso interno).
// Uso: node scripts/shot.mjs <outDir> [width] [height]
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const puppeteer = require("E:/CLAUDE/khunan/node_modules/puppeteer-core");

const OUT = process.argv[2] || "shots";
const W = Number(process.argv[3] || 1440);
const H = Number(process.argv[4] || 900);
const CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required"] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
const logs = [];
page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && logs.push(m.type() + ": " + m.text()));
page.on("pageerror", (e) => logs.push("pageerror: " + e.message));
await page.goto("http://localhost:3009/", { waitUntil: "networkidle2", timeout: 120000 });
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: path.join(OUT, "a00-loader.png") });
await new Promise((r) => setTimeout(r, 4200));
await page.screenshot({ path: path.join(OUT, "a01-hero.png") });

const total = await page.evaluate(() => document.documentElement.scrollHeight);
console.log("scrollHeight", total);
let i = 2;
for (let y = H * 0.9; y < total; y += H * 0.9) {
  await page.evaluate((yy) => (window.__lenis ? window.__lenis.scrollTo(yy, { immediate: true }) : window.scrollTo(0, yy)), y);
  await new Promise((r) => setTimeout(r, 1600));
  await page.screenshot({ path: path.join(OUT, `a${String(i).padStart(2, "0")}.png`) });
  i++;
  if (i > 40) break;
}
console.log(logs.slice(0, 20).join("\n"));
await browser.close();
