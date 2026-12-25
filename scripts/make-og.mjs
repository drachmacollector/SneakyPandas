// Draws the link-preview image (public/og.jpg, 1200x630) from the live logo and type.
// Run: node scripts/make-og.mjs
import { chromium } from "playwright";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { marks, svg } from "../brand/logos/marks.mjs";

const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(new URL(`../node_modules/${pkg}/files/${file}`, import.meta.url)).toString("base64")}`;
const [red, paper] = ["#d8322a", "#f7efe2"];
const html = `<style>
@font-face{font-family:Anton;src:url(${font("@fontsource/anton", "anton-latin-400-normal.woff2")})}
@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url(${font("@fontsource-variable/archivo", "archivo-latin-wdth-normal.woff2")})}
body{margin:0;width:1200px;height:630px;background:${red};color:${paper};display:grid;grid-template-columns:52px 1fr 52px}
i{border-right:1px solid ${paper}80}i:last-child{border:0;border-left:1px solid ${paper}80}
main{display:flex;align-items:center;justify-content:center;gap:58px}
h1{margin:0;font:400 218px/.88 Anton;letter-spacing:-.02em;text-transform:uppercase}
p{margin:26px 0 0;font:800 25px/1 Archivo;font-stretch:125%;text-transform:uppercase;white-space:nowrap}
</style><i></i><main>${svg(marks.twins(paper, red), 410)}<div><h1>Sneaky<br>Pandas</h1><p>Built quietly. Shipped loudly.</p></div></main><i></i>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await sharp(await page.screenshot()).resize(1200).jpeg({ quality: 88, mozjpeg: true }).toFile("public/og.jpg");
await browser.close();
