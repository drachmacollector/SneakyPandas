// Dev-only contact sheet of the loader: /dev/swing.html?w=1280&h=720&cols=4&from=0&to=5&n=16
import { BEATS, drawScene } from "../src/art/swing/scene";

const q = new URLSearchParams(location.search);
const num = (k: string, d: number) => Number(q.get(k) ?? d);
const [w, h, cols, n] = [num("w", 1280), num("h", 720), num("cols", 4), num("n", 16)];
const [from, to] = [num("from", 0), num("to", BEATS.clear)];
const ink = { shu: "#d8322a", shuDark: "#8f1b15", blush: "#f2a493", paper: "#f7efe2", ink: "#1f1714", inkSoft: "#3b2c26" };
const k = innerWidth / cols / w;
document.body.style.cssText += `;display:grid;grid-template-columns:repeat(${cols},1fr)`;
for (let i = 0; i < n; i++) {
  const t = n === 1 ? from : from + ((to - from) * i) / (n - 1);
  const c = document.createElement("canvas");
  c.width = w * k;
  c.height = h * k;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = ink.shu;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.save();
  ctx.scale(k, k);
  drawScene(ctx, w, h, t, ink);
  ctx.restore();
  ctx.fillStyle = "#fff";
  ctx.font = "14px monospace";
  ctx.fillText(t.toFixed(2), 6, 16);
  document.body.append(c);
}
