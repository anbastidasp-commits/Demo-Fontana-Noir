// QA de interacciones: menú pantalla completa, pestañas de carta, ticket. Uso interno.
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const puppeteer = require("E:/CLAUDE/khunan/node_modules/puppeteer-core");
const OUT = process.argv[2] || "shots";
const CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const logs = [];
page.on("pageerror", (e) => logs.push("pageerror: " + e.message));
page.on("console", (m) => m.type() === "error" && logs.push("console: " + m.text()));
await page.goto("http://localhost:3009/", { waitUntil: "networkidle2", timeout: 120000 });
await wait(5000);
await page.screenshot({ path: path.join(OUT, "u0-hero.png") });

const scrollTo = (sel) => page.evaluate((s) => window.__lenis.scrollTo(document.querySelector(s), { immediate: true }), sel);

// About: plato
await page.evaluate(() => window.__lenis.scrollTo(document.querySelector("#nosotros").offsetTop + document.querySelector("#nosotros").offsetHeight - 200, { immediate: true }));
await wait(1500);
await page.screenshot({ path: path.join(OUT, "u1-plate.png") });

// Menú
await page.evaluate(() => window.__lenis.scrollTo(1400, { immediate: true }));
await wait(1200);
await page.click('header button[aria-label="Abrir menú"]');
await wait(1800);
await page.hover("[data-link]:nth-child(1)").catch(() => {});
const links = await page.$$("[data-link]");
if (links[2]) await links[2].hover();
await wait(1400);
await page.screenshot({ path: path.join(OUT, "u2-menu.png") });
await page.click('button[aria-label="Cerrar menú"]');
await wait(1200);

// Carta: pestaña cócteles
await scrollTo("#carta");
await page.evaluate(() => window.__lenis.scrollTo(document.querySelector("#carta").offsetTop + 120, { immediate: true }));
await wait(1800);
const tabs = await page.$$("[data-tab]");
await tabs[2].click();
await wait(2200);
await page.screenshot({ path: path.join(OUT, "u3-carta-cocteles.png") });

// Ticket
await page.evaluate(() => [...document.querySelectorAll("button")].find((b) => b.textContent.includes("Ver carta completa")).click());
await wait(1800);
await page.screenshot({ path: path.join(OUT, "u4-ticket.png") });
await page.keyboard.press("Escape");
await wait(1200);

// Mobile
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.goto("http://localhost:3009/", { waitUntil: "networkidle2" });
await wait(5200);
await page.screenshot({ path: path.join(OUT, "m0-hero.png") });
const H = await page.evaluate(() => document.documentElement.scrollHeight);
let i = 1;
for (let y = 900; y < H && i < 22; y += 1300) {
  await page.evaluate((yy) => window.__lenis.scrollTo(yy, { immediate: true }), y);
  await wait(1300);
  await page.screenshot({ path: path.join(OUT, `m${String(i).padStart(2, "0")}.png`) });
  i++;
}
console.log("H", H, "\n" + logs.join("\n"));
await browser.close();
