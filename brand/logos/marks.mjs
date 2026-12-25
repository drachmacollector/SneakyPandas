// The five logo concepts, each a function of figure colour F and ground colour B.
// "twins" is the live logo; src/art/Mon.tsx draws the same geometry for the site.
import sharp from "sharp";
const f=n=>n.toFixed(1);
// F = figure colour, B = ground colour
const PATCH="M50 102 C58 84 84 90 94 106 C100 120 88 138 72 136 C56 134 44 118 50 102 Z";
const face=(F,B,look=0)=>`<path d="${PATCH}" fill="${F}"/><path d="${PATCH}" transform="translate(200 0) scale(-1 1)" fill="${F}"/>
<path d="M62 113 Q76 100 90 119 Q74 126 62 113Z" fill="${B}"/><path d="M138 113 Q124 100 110 119 Q126 126 138 113Z" fill="${B}"/>
<circle cx="${78+look}" cy="114" r="4.6" fill="${F}"/><circle cx="${122+look}" cy="114" r="4.6" fill="${F}"/>
<path d="M88 138 C96 132 104 132 112 138 C110 148 104 152 100 152 C96 152 90 148 88 138 Z" fill="${F}"/>`;

/* 1. THE GROVE: bamboo bars that swell and thin until a panda is standing in them */
export async function groveBars(n=17){
  const g=(v)=>`rgb(${v},${v},${v})`;
  const src=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400"><rect width="200" height="200" fill="${g(176)}"/>
  <circle cx="46" cy="50" r="27" fill="#000"/><circle cx="154" cy="50" r="27" fill="#000"/>
  <ellipse cx="100" cy="106" rx="70" ry="66" fill="#fff"/>
  <path d="M42 100 C52 76 84 84 92 104 C98 122 86 142 68 140 C48 138 36 120 42 100Z" fill="#000"/><path d="M158 100 C148 76 116 84 108 104 C102 122 114 142 132 140 C152 138 164 120 158 100Z" fill="#000"/>
  <ellipse cx="100" cy="146" rx="15" ry="10" fill="#000"/></svg>`;
  const {data}=await sharp(Buffer.from(src)).flatten({background:"#fff"}).greyscale().blur(5).raw().toBuffer({resolveWithObject:true});
  const pitch=188/n, out=[];
  for(let i=0;i<n;i++){const x=6+pitch*(i+.5);const half=Math.sqrt(Math.max(0,96**2-(x-100)**2));const L=[],R=[];
    for(let y=100-half;y<=100+half+.01;y+=half/26){const px=Math.min(399,Math.round(x*2)),py=Math.min(399,Math.max(0,Math.round(y*2)));const d=1-data[py*400+px]/255;
      const end=Math.min(1,(half-Math.abs(y-100))/5+.25);const w=pitch*(.07+.4*Math.min(1,d*1.12))*end;L.push([x-w,y]);R.push([x+w,y]);}
    const ring=[...L,...R.reverse()],m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],q0=m(ring.at(-1),ring[0]);
    out.push(`M${f(q0[0])} ${f(q0[1])}`+ring.map((p,k)=>{const e=m(p,ring[(k+1)%ring.length]);return `Q${f(p[0])} ${f(p[1])} ${f(e[0])} ${f(e[1])}`}).join("")+"Z");
  }
  return out;
}
export const marks={
 grove:(F,B,bars)=>bars.map((d,i)=>`<path class="bar" style="--i:${i}" d="${d}" fill="${F}"/>`).join(""),
 twins:(F,B)=>{
  const half="M100 8 A92 92 0 0 1 100 192 A46 46 0 0 1 100 100 A46 46 0 0 0 100 8 Z";
  const mini=(a,b)=>`<g transform="translate(100 54) scale(.72) translate(-100 -112)">${face(a,b)}</g>`;
  return `<g class="spin"><g fill="${F}"><circle cx="60" cy="19" r="19"/><circle cx="140" cy="19" r="19"/><circle cx="60" cy="181" r="19"/><circle cx="140" cy="181" r="19"/></g>
  <circle cx="100" cy="100" r="92" fill="${B}" stroke="${F}" stroke-width="8"/><path d="${half}" fill="${F}"/>
  ${mini(F,B)}<g transform="rotate(180 100 100)">${mini(B,F)}</g></g>`},
 cut:(F,B,id)=>{
  const head=`<circle cx="42" cy="48" r="27" fill="${F}"/><circle cx="158" cy="48" r="27" fill="${F}"/><circle cx="100" cy="106" r="75" fill="${B}" stroke="${F}" stroke-width="11"/><g transform="translate(100 112) scale(1.22) translate(-100 -114)">${face(F,B)}</g>`;
  return `<clipPath id="${id}a"><path d="M-60 -60H260V46L-60 172Z"/></clipPath><clipPath id="${id}b"><path d="M260 46V260H-60V172Z"/></clipPath>
  <g class="up" transform="translate(9 -8)"><g clip-path="url(#${id}a)">${head}</g></g><g class="dn" transform="translate(-9 5)"><g clip-path="url(#${id}b)">${head}</g></g>`},
 peek:(F,B,id)=>`<clipPath id="${id}w"><rect x="-20" y="-40" width="240" height="160"/></clipPath><g clip-path="url(#${id}w)"><g class="pop"><g transform="translate(110 88) rotate(9) scale(.82) translate(-100 -106)"><circle cx="42" cy="48" r="27" fill="${F}"/><circle cx="158" cy="48" r="27" fill="${F}"/><circle cx="100" cy="106" r="75" fill="${B}" stroke="${F}" stroke-width="12"/><g transform="translate(100 104) scale(1.2) translate(-100 -114)">${face(F,B,0)}</g></g></g></g>
  <path d="M8 120 A14 14 0 0 0 22 106 H178 A14 14 0 0 0 192 120 V180 A14 14 0 0 0 178 194 H22 A14 14 0 0 0 8 180Z" fill="${F}" stroke="${B}" stroke-width="8" paint-order="stroke"/>
  <g fill="${B}"><circle cx="72" cy="126" r="6"/><circle cx="91" cy="126" r="6"/><circle cx="110" cy="126" r="6"/><rect x="22" y="148" width="156" height="6"/></g>
  <g class="paws" fill="${F}" stroke="${B}" stroke-width="6" stroke-linejoin="round">${[36,164].map(x=>`<path d="M${x-19} 122 V106 a6.5 8 0 0 1 12.7 -3 a6.5 8 0 0 1 12.6 0 a6.5 8 0 0 1 12.7 3 V122 a19 12 0 0 1 -38 0z"/>`).join("")}</g>`,
 star:(F,B)=>{const blade="M100 100 L52 74 C46 44 66 14 112 2 C100 24 112 48 146 62 Z";
  return `<g class="spin">${[0,90,180,270].map(r=>`<path d="${blade}" transform="rotate(${r+0} 100 100)" fill="${F}"/>`).join("")}</g><g class="still"><circle cx="60" cy="56" r="20" fill="${F}" stroke="${B}" stroke-width="5"/><circle cx="140" cy="56" r="20" fill="${F}" stroke="${B}" stroke-width="5"/><circle cx="100" cy="102" r="57" fill="${B}"/><circle cx="100" cy="102" r="50" fill="none" stroke="${F}" stroke-width="7"/><g transform="translate(100 104) scale(.82) translate(-100 -116)">${face(F,B)}</g></g>`}
};
export const svg=(inner,s=200,c="")=>`<svg class="${c}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${s}" height="${s}">${inner}</svg>`;
