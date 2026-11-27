// Resizes the approved founder photos (docs/PLAN.md §8) into web-weight WebPs.
// Usage: node scripts/prepare-photos.mjs
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = "public/developers";
const out = "public/people";
fs.mkdirSync(out, { recursive: true });

const jobs = [
  ["DSC05339.JPG", "nakul-suit.webp"],
  ["DSC05158.JPG", "nakul-profile.webp"],
  ["_DSC6706.JPG", "nakul-presenting.webp"],
  ["IMG_4651.JPG", "nakul-desk.webp"],
  ["IMG_20260321_211823.jpg", "siddhi-portrait.webp"],
  ["20260201_154833.jpg", "siddhi-candid.webp"],
  ["IMG_20260321_221918~2.jpg", "duo.webp"],
];

for (const [from, to] of jobs) {
  await sharp(path.join(src, from))
    .rotate()
    .resize({ width: 1100, height: 1100, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(path.join(out, to));
  const { width, height } = await sharp(path.join(out, to)).metadata();
  console.log(to, width, height);
}
