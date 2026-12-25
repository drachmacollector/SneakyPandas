// Rebuilds the concept board (index.html) and one animated SVG per concept.
// Run: node brand/logos/build.mjs
import {writeFileSync} from "node:fs";import {marks,groveBars,svg} from "./marks.mjs";
const big=await groveBars(),small=await groveBars(9);let k=0;
const R="#d8322a",P="#f7efe2",I="#1f1714",D="#b8261e";
const m=(n,F,B,s,c="")=>svg(marks[n](F,B,n=="grove"?(s<64?small:big):"c"+k++),s,c);
const L=[
["twins","The Twins",P,R,"Two pandas chasing each other round one circle. Each is the other's negative: where one is red, the other is paper. It comes from an old Japanese family crest of two commas in a ring, and it says the thing that matters most about you: there are two of you, and neither half works alone.","Turn it upside down and it is the same mark. The page curtain already spins your crest, and this one was made to spin.","The live logo"],
["cut","The Cut",I,P,"The panda's face, sliced corner to corner by a blade you never saw. The two halves have only just begun to slide apart, and he is still staring at you.","The most aggressive of the five. The slash can cut through anything else on the site too: photos, section edges, the menu."],
["grove","The Grove",R,P,"There is no drawing here, only bamboo. The stalks swell and thin until your eye finds a panda standing in them, watching. Step back or squint and he gets clearer.","The sneakiest idea and the most striking when large. Small sizes need a simpler cut with fewer stalks, as shown."],
["star","The Throwing Star",P,I,"Four hooked blades at full spin with a perfectly calm face in the middle. The blades move and the panda never does.","Loud, sporty and instantly ninja. It would look good on a sticker or a hoodie."],
["peek","The Peek",P,D,"A panda caught climbing over the top of a browser window, which has the same notched corners as the cards on your site.","The friendliest, and the only one that says \u201cwebsites\u201d outright. It is more mascot than crest, so it is the least mysterious."]];
const band=([n,name,F,B,idea,why,tag])=>`<section id="${n}" style="--f:${F};--b:${B}"><div class="in"><div class="mark" role="img" aria-label="${name} logo">${m(n,F,B,200,"play "+n)}</div><div class="txt"><h2>${name}${tag?` <span>${tag}</span>`:""}</h2><p>${idea}</p><p>${why}</p>
<div class="lock">${m(n,F,B,72)}<b>Sneaky<br>Pandas</b></div><div class="sizes" role="img" aria-label="${name} at 64, 40, 24 and 16 pixels">${[64,40,24,16].map(s=>m(n,F,B,s)).join("")}<div class="tab">${m(n,R,P,16)}SneakyPandas</div></div></div></div></section>`;
const MOTION=`@media(prefers-reduced-motion:no-preference){
.play g,.play path{transform-box:view-box}
.twins .spin{transform-origin:100px 100px;animation:tw 7s cubic-bezier(.7,0,.2,1) infinite}@keyframes tw{0%,12%{transform:rotate(0)}44%,50%{transform:rotate(180deg)}88%,100%{transform:rotate(360deg)}}
.star .spin{transform-origin:100px 100px;animation:st 5s cubic-bezier(.5,0,.1,1) infinite}@keyframes st{0%,20%{transform:rotate(0)}80%,100%{transform:rotate(720deg)}}
.cut .up{animation:up 4.5s infinite}.cut .dn{animation:dn 4.5s infinite}
@keyframes up{0%,22%{transform:translate(0,0);animation-timing-function:cubic-bezier(.1,.9,.2,1)}42%,88%{transform:translate(9px,-8px)}100%{transform:translate(0,0)}}
@keyframes dn{0%,22%{transform:translate(0,0);animation-timing-function:cubic-bezier(.1,.9,.2,1)}42%,88%{transform:translate(-9px,5px)}100%{transform:translate(0,0)}}
.grove .bar{animation:gr 7s cubic-bezier(.65,0,.2,1) infinite;animation-delay:calc(var(--i)*45ms)}
@keyframes gr{0%,100%{transform:translateY(0) scaleY(1)}8%{transform:translateY(0)}30%{transform:translateY(calc((mod(var(--i),2)*2 - 1)*46px))}56%,92%{transform:translateY(0)}}
.peek .pop{animation:pk 5.5s infinite}@keyframes pk{0%,10%{transform:translateY(112px);animation-timing-function:cubic-bezier(.2,1.3,.4,1)}24%{transform:translateY(62px)}40%{transform:translateY(62px);animation-timing-function:cubic-bezier(.2,1.4,.4,1)}54%,90%{transform:translateY(0)}100%{transform:translateY(112px)}}
}`;
writeFileSync(new URL("./index.html",import.meta.url),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>SneakyPandas logo ideas</title>
<meta name="claude:search" content="A board of five animated logo concepts for SneakyPandas, a two-person web studio: twin pandas in a circle, a sliced panda face, a panda hidden in bamboo stripes, a throwing star and a panda peeking over a browser window. Each is shown large, beside the name and at small sizes, in red, paper and ink.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wdth,wght@100..125,400..900&display=swap">
<style>
*{box-sizing:border-box;min-width:0}
body{margin:0;background:${P};color:${D};font:500 17px/1.55 Archivo,system-ui,sans-serif;overflow-x:clip}
header{padding:clamp(28px,5vw,56px) 20px;text-align:center}
h1{margin:0;font:400 clamp(34px,6vw,52px)/1.05 Anton,Impact,sans-serif;text-transform:uppercase;color:${R}}
header p{margin:12px auto 0;max-width:56ch}
section{background:var(--b);color:var(--f)}
.in{max-width:1240px;margin:auto;padding:clamp(40px,7vw,88px) clamp(20px,4vw,48px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(28px,6vw,88px);align-items:center}
section:nth-of-type(even) .mark{order:2}
.mark svg{display:block;width:100%;height:auto;max-width:520px;margin:auto;overflow:visible}
h2{margin:0 0 14px;font:400 clamp(38px,5vw,64px)/1 Anton,Impact,sans-serif;text-transform:uppercase}
h2 span{display:inline-block;vertical-align:middle;margin-left:8px;padding:7px 11px;background:var(--f);color:var(--b);font:800 14px/1 Archivo,sans-serif;font-stretch:115%;text-transform:none}
.txt p{margin:0 0 12px;max-width:52ch}#grove p{color:${D}}
.lock{display:flex;align-items:center;gap:14px;margin:26px 0 22px}
.lock b{font:400 34px/.98 Anton,Impact,sans-serif;text-transform:uppercase}
.sizes{display:flex;flex-wrap:wrap;align-items:center;gap:18px}
.tab{display:flex;align-items:center;gap:8px;background:${P};color:${I};padding:9px 16px 9px 12px;border:1px solid ${R};font-size:14px;line-height:1}
@media(max-width:760px){.in{grid-template-columns:minmax(0,1fr)}section:nth-of-type(even) .mark{order:0}.mark svg{max-width:340px}}
${MOTION}
</style></head><body>
<header><h1>Five logos for SneakyPandas</h1><p>Five different ideas in your own red, paper and ink. Each one moves here the way it could on the site.</p></header>
<main>${L.map(band).join("\n")}</main>
</body></html>`);

// the files stand alone on any background, so the figure is never the pale colour
for(const [n,,f,b] of L){const [F,B]=f===P?[b,P]:[f,b];writeFileSync(new URL(`./${n}.svg`,import.meta.url),svg(`<style>${MOTION}</style>`+marks[n](F,B,n=="grove"?big:n),200,"play "+n)+"\n");}
