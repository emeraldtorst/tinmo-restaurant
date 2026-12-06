#!/usr/bin/env node
/**
 * Swap the weekly lunch menu on the website with one command.
 *
 *   node scripts/update-lunch-menu.mjs "C:/path/to/TINMO_Lunch_Deal_A4.pdf"
 *   node scripts/update-lunch-menu.mjs "C:/path/to/lunch-menu.jpg"      (a picture of the menu works too)
 *
 * What it does:
 *   1. puts the PDF at public/menu/lunch.pdf (same address as before, so old links keep working). If you give a picture,
 *      the PDF is made from it (an A4 page holding the picture; the text in it is then not selectable),
 *   2. renders every page to public/menu/pages/lunch-<date>-NN.webp (a NEW name each time, because optimised images are
 *      cached for 31 days),
 *   3. points the "lunch" entry in src/content/menus.ts at the new pages and deletes the previous lunch page images.
 * Then check the site (npm run dev) and commit/push.
 *
 * Needs Microsoft Edge (or set EDGE_PATH to a Chromium-based browser). A PDF also needs internet access for pdf.js.
 */
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const sharp = require("sharp");
const { chromium } = require("playwright-core");

const input = process.argv[2];
if (!input || !fs.existsSync(input)) {
  console.error('Usage: node scripts/update-lunch-menu.mjs "<path to the new lunch PDF or picture>"');
  process.exit(1);
}
const isImage = /\.(jpe?g|png|webp)$/i.test(input);
const edge =
  process.env.EDGE_PATH ??
  ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
if (!edge) {
  console.error("Microsoft Edge was not found. Set EDGE_PATH to the browser's .exe file.");
  process.exit(1);
}

const PAGE_WIDTH = 1300;
const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
const pagesDir = path.join(root, "public/menu/pages");
const menusFile = path.join(root, "src/content/menus.ts");
const pdfOut = path.join(root, "public/menu/lunch.pdf");

/* ---- 1. get the page images (and the PDF) ---- */
const pdfjsHtml = `<!doctype html><meta charset="utf-8"><body><script type="module">
import * as pdfjs from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.min.mjs";
pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs";
window.renderAll = async (width) => {
  const doc = await pdfjs.getDocument("/file.pdf").promise;
  const out = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const base = page.getViewport({ scale: 1 });
    const vp = page.getViewport({ scale: width / base.width });
    const c = document.createElement("canvas");
    c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    out.push(c.toDataURL("image/png"));
  }
  return out;
};
window.ready = true;
</script>`;

let pageBuffers; // PNG/JPEG buffers, one per page
const browser = await chromium.launch({ executablePath: edge, headless: true });
try {
  const page = await browser.newPage();
  if (isImage) {
    // A picture: it is the page. Make an A4 PDF that holds it.
    pageBuffers = [fs.readFileSync(input)];
    const corner = await sharp(pageBuffers[0]).extract({ left: 2, top: 2, width: 1, height: 1 }).raw().toBuffer();
    const bg = `rgb(${corner[0]},${corner[1]},${corner[2]})`;
    const mime = /\.png$/i.test(input) ? "image/png" : /\.webp$/i.test(input) ? "image/webp" : "image/jpeg";
    const dataUrl = `data:${mime};base64,${pageBuffers[0].toString("base64")}`;
    await page.setContent(
      `<!doctype html><style>@page{size:210mm 297mm;margin:0}html,body{margin:0;background:${bg}}img{display:block;width:210mm;height:297mm;object-fit:contain}</style><img src="${dataUrl}">`,
    );
    await page.pdf({ path: pdfOut, width: "210mm", height: "297mm", printBackground: true });
  } else {
    const server = http
      .createServer((req, res) => {
        if (req.url === "/file.pdf") { res.writeHead(200, { "content-type": "application/pdf" }); res.end(fs.readFileSync(input)); }
        else { res.writeHead(200, { "content-type": "text/html" }); res.end(pdfjsHtml); }
      })
      .listen(0);
    try {
      await page.goto(`http://localhost:${server.address().port}/`);
      await page.waitForFunction("window.ready === true", null, { timeout: 60000 });
      const shots = await page.evaluate((w) => window.renderAll(w), PAGE_WIDTH);
      pageBuffers = shots.map((s) => Buffer.from(s.split(",")[1], "base64"));
    } finally {
      server.close();
    }
    fs.copyFileSync(input, pdfOut);
  }
} finally {
  await browser.close();
}

/* ---- 2. write the new page images ---- */
const pages = [];
for (let i = 0; i < pageBuffers.length; i++) {
  const name = `lunch-${stamp}-${String(i + 1).padStart(2, "0")}.webp`;
  const info = await sharp(pageBuffers[i]).resize({ width: PAGE_WIDTH, withoutEnlargement: false }).webp({ quality: 88 }).toFile(path.join(pagesDir, name));
  pages.push({ src: `/menu/pages/${name}`, width: info.width, height: info.height });
}

/* ---- 3. point menus.ts at the new pages, remove the old images ---- */
const raw = fs.readFileSync(menusFile, "utf8");
const eol = raw.includes("\r\n") ? "\r\n" : "\n";
const text = raw.replaceAll("\r\n", "\n");
const start = text.indexOf('    id: "lunch"');
if (start < 0) throw new Error('The "lunch" entry was not found in src/content/menus.ts');
const blockStart = text.lastIndexOf("  {\n", start);
const blockEnd = text.indexOf("\n  },\n", start) + "\n  },\n".length;
const oldBlock = text.slice(blockStart, blockEnd);
const oldImages = [...oldBlock.matchAll(/\/menu\/pages\/[^"]+\.webp/g)].map((m) => m[0]);

const cell = (p) => `{ src: "${p.src}", width: ${p.width}, height: ${p.height} }`;
const spreads = [];
for (let i = 0; i < pages.length; i += 2) spreads.push(`      [${pages.slice(i, i + 2).map(cell).join(", ")}],`);
const newBlock = `  {\n    id: "lunch",\n    file: "/menu/lunch.pdf",\n    spreads: [\n${spreads.join("\n")}\n    ],\n  },\n`;
fs.writeFileSync(menusFile, (text.slice(0, blockStart) + newBlock + text.slice(blockEnd)).replaceAll("\n", eol));

const removed = [];
for (const old of oldImages) {
  if (pages.some((p) => p.src === old)) continue;
  const file = path.join(root, "public", old);
  if (fs.existsSync(file)) { fs.rmSync(file); removed.push(old); }
}
console.log(`Lunch menu updated: ${pages.length} page(s) -> ${pages.map((p) => p.src).join(", ")}`);
console.log(`PDF: public/menu/lunch.pdf${isImage ? " (made from the picture)" : ""}`);
console.log(`Removed old images: ${removed.join(", ") || "none"}`);
