/* ========== しまる ========== */
const NAME='麦さん',NAMEY='むぎさん';
const LV=[0,15,40,80,140,220,320,450];
const LVNAME=['たまご','ちびしまる','しまる','はっぱしまる','ほししまる','かいがらしまる','おうさましまる','でんせつのしまる'];
function level(st){let l=0;LV.forEach((v,i)=>{if(st>=v)l=i});return l}
const PI='#1B2A4A';
function wearArt(id,r){const t=-2*r,ey=-1.12*r;switch(id){
 case 'ribbon':return `<g transform="translate(${r*.5} ${t+r*.28}) rotate(18)"><path d="M0 0 L-16 -11 L-16 11z M0 0 L16 -11 L16 11z" fill="#FF7FA8" stroke="${PI}" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#FF5C86" stroke="${PI}" stroke-width="2.5"/></g>`;
 case 'straw':return `<ellipse cx="0" cy="${t+r*.3}" rx="${r*1.18}" ry="${r*.24}" fill="#F3D27A" stroke="${PI}" stroke-width="3"/><path d="M${-r*.6} ${t+r*.28} Q${-r*.6} ${t-r*.42} 0 ${t-r*.42} Q${r*.6} ${t-r*.42} ${r*.6} ${t+r*.28}z" fill="#F3D27A" stroke="${PI}" stroke-width="3"/><path d="M${-r*.6} ${t+r*.12} L${r*.6} ${t+r*.12}" stroke="#E5484D" stroke-width="6"/>`;
 case 'helmet':return `<path d="M${-r*.92} ${t+r*.5} Q${-r*.92} ${t-r*.32} 0 ${t-r*.32} Q${r*.92} ${t-r*.32} ${r*.92} ${t+r*.5}z" fill="#C9B07A" stroke="${PI}" stroke-width="3"/><path d="M${-r*1.08} ${t+r*.52} L${r*1.08} ${t+r*.52}" stroke="${PI}" stroke-width="5" stroke-linecap="round"/><path d="M${-r*.9} ${t+r*.46} L${r*.9} ${t+r*.46}" stroke="#8C6B3A" stroke-width="4"/>`;
 case 'flower':return `<g transform="translate(${-r*.56} ${t+r*.36})">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*8}" cy="${Math.sin(a*Math.PI/180)*8}" r="7" fill="#FFF07A" stroke="${PI}" stroke-width="2"/>`).join('')}<circle r="5" fill="#FF8A3D" stroke="${PI}" stroke-width="2"/></g>`;
 case 'sailor':return `<g transform="rotate(-10 0 ${t})"><ellipse cx="0" cy="${t+r*.18}" rx="${r*.7}" ry="${r*.2}" fill="#fff" stroke="${PI}" stroke-width="3"/><path d="M${-r*.55} ${t+r*.14} Q0 ${t-r*.5} ${r*.55} ${t+r*.14}" fill="#fff" stroke="${PI}" stroke-width="3"/><path d="M${-r*.55} ${t+r*.1} L${r*.55} ${t+r*.1}" stroke="#2A8FBD" stroke-width="5"/></g>`;
 case 'doctor':return `<path d="M${-r*.5} ${t+r*.3} L${-r*.5} ${t+r*.02} L${r*.5} ${t+r*.02} L${r*.5} ${t+r*.3}z" fill="#2B3A67" stroke="${PI}" stroke-width="2.5"/><path d="M0 ${t-r*.32} L${r*.95} ${t} L0 ${t+r*.2} L${-r*.95} ${t}z" fill="#2B3A67" stroke="${PI}" stroke-width="2.5"/><path d="M${r*.1} ${t-r*.02} L${r*.72} ${t+r*.18} L${r*.72} ${t+r*.5}" fill="none" stroke="#FFD66B" stroke-width="3"/><circle cx="${r*.72}" cy="${t+r*.54}" r="4" fill="#FFD66B"/>`;
 case 'glasses':return `<g fill="none" stroke="${PI}" stroke-width="3"><circle cx="${-r*.34}" cy="${ey}" r="${r*.24}"/><circle cx="${r*.34}" cy="${ey}" r="${r*.24}"/><path d="M${-r*.1} ${ey} Q0 ${ey-5} ${r*.1} ${ey}"/></g>`;
 case 'goggles':return `<path d="M${-r*.98} ${ey} L${r*.98} ${ey}" stroke="#E5484D" stroke-width="6"/><circle cx="${-r*.34}" cy="${ey}" r="${r*.25}" fill="#9EE1F7" fill-opacity=".7" stroke="${PI}" stroke-width="3"/><circle cx="${r*.34}" cy="${ey}" r="${r*.25}" fill="#9EE1F7" fill-opacity=".7" stroke="${PI}" stroke-width="3"/>`;
 case 'shades':return `<path d="M${-r*.62} ${ey-r*.16} L${-r*.08} ${ey-r*.16} Q${-r*.12} ${ey+r*.2} ${-r*.36} ${ey+r*.2} Q${-r*.62} ${ey+r*.2} ${-r*.62} ${ey-r*.16}z M${r*.62} ${ey-r*.16} L${r*.08} ${ey-r*.16} Q${r*.12} ${ey+r*.2} ${r*.36} ${ey+r*.2} Q${r*.62} ${ey+r*.2} ${r*.62} ${ey-r*.16}z" fill="#1B2A4A" stroke="${PI}" stroke-width="2"/><path d="M${-r*.08} ${ey-r*.12} L${r*.08} ${ey-r*.12}" stroke="${PI}" stroke-width="3"/>`;
 case 'stars':return [-1,1].map(sd=>`<path transform="translate(${sd*r*.6} ${-r*.9}) scale(.7)" d="M0 -10 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#FFD66B" stroke="${PI}" stroke-width="2.5"/>`).join('');
 case 'bowtie':return `<g transform="translate(0 ${-r*.3})"><path d="M0 0 L-16 -9 L-16 9z M0 0 L16 -9 L16 9z" fill="#E5484D" stroke="${PI}" stroke-width="2.5" stroke-linejoin="round"/><circle r="4.5" fill="#B8323A" stroke="${PI}" stroke-width="2"/></g>`;
 case 'scarf':return `<path d="M${-r*.86} ${-r*.52} Q0 ${-r*.18} ${r*.86} ${-r*.52} L${r*.8} ${-r*.3} Q0 ${r*.02} ${-r*.8} ${-r*.3}z" fill="#37B26C" stroke="${PI}" stroke-width="2.5"/><path d="M${r*.3} ${-r*.3} l6 ${r*.42} l12 -2 l-4 ${-r*.42}z" fill="#37B26C" stroke="${PI}" stroke-width="2.5"/>`;
 case 'medal':return `<path d="M${-r*.3} ${-r*.62} L0 ${-r*.3} L${r*.3} ${-r*.62}" fill="none" stroke="#2A8FBD" stroke-width="5"/><circle cx="0" cy="${-r*.22}" r="9" fill="#FFD66B" stroke="${PI}" stroke-width="2.5"/><text x="0" y="${-r*.22+4}" text-anchor="middle" font-size="10" font-weight="900" fill="${PI}">1</text>`;
 case 'cape':return `<path d="M${-r*.7} ${-r*1.45} Q${-r*1.5} ${-r*.4} ${-r*1.3} ${r*.05} L${r*1.3} ${r*.05} Q${r*1.5} ${-r*.4} ${r*.7} ${-r*1.45}z" fill="#C0392B" stroke="${PI}" stroke-width="3"/>`;
 case 'ring':return `<ellipse cx="0" cy="${-r*.22}" rx="${r*1.14}" ry="${r*.3}" fill="none" stroke="#fff" stroke-width="12"/><ellipse cx="0" cy="${-r*.22}" rx="${r*1.14}" ry="${r*.3}" fill="none" stroke="#FF5C86" stroke-width="12" stroke-dasharray="14 14"/><ellipse cx="0" cy="${-r*.22}" rx="${r*1.14+6}" ry="${r*.3+6}" fill="none" stroke="${PI}" stroke-width="2"/><ellipse cx="0" cy="${-r*.22}" rx="${r*1.14-6}" ry="${r*.3-6}" fill="none" stroke="${PI}" stroke-width="2"/>`;
 case 'pack':return `<rect x="${r*.55}" y="${-r*1.45}" width="${r*.7}" height="${r*1.05}" rx="8" fill="#B5763A" stroke="${PI}" stroke-width="3"/><rect x="${r*.72}" y="${-r*1.0}" width="${r*.4}" height="${r*.3}" rx="4" fill="#D79A55" stroke="${PI}" stroke-width="2"/>`;
 }return ''}
function petSVG(l,wear){
  wear=wear||{};let s='';
  if(l===0){s+=`<ellipse cx="0" cy="-34" rx="26" ry="33" fill="#FFF6E0" stroke="${PI}" stroke-width="3.5"/><circle cx="-9" cy="-44" r="5" fill="#FF5C86"/><circle cx="10" cy="-28" r="6" fill="#2A8FBD"/><circle cx="-4" cy="-16" r="3.5" fill="#37B26C"/>`;return s}
  const r=24+l*2.4,top=-2*r,hasHead=!!wear.head;
  if(wear.back==='cape'||wear.back==='pack')s+=wearArt(wear.back,r);
  s+=`<ellipse cx="-${r*.45}" cy="-2" rx="9" ry="5" fill="#2A8FBD" stroke="${PI}" stroke-width="3"/><ellipse cx="${r*.45}" cy="-2" rx="9" ry="5" fill="#2A8FBD" stroke="${PI}" stroke-width="3"/>`;
  s+=`<circle cx="0" cy="${-r}" r="${r}" fill="#7FD1E6" stroke="${PI}" stroke-width="3.5"/>`;
  s+=`<ellipse cx="0" cy="${-r*.62}" rx="${r*.6}" ry="${r*.42}" fill="#FFFFFF" opacity=".85"/>`;
  s+=`<circle cx="${-r*.34}" cy="${-r*1.12}" r="4.5" fill="${PI}"/><circle cx="${r*.34}" cy="${-r*1.12}" r="4.5" fill="${PI}"/>`;
  s+=`<circle cx="${-r*.3}" cy="${-r*1.18}" r="1.6" fill="#fff"/><circle cx="${r*.38}" cy="${-r*1.18}" r="1.6" fill="#fff"/>`;
  if(wear.face!=='stars')s+=`<ellipse cx="${-r*.58}" cy="${-r*.92}" rx="6" ry="3.5" fill="#FF5C86" opacity=".6"/><ellipse cx="${r*.58}" cy="${-r*.92}" rx="6" ry="3.5" fill="#FF5C86" opacity=".6"/>`;
  s+=`<path d="M${-5} ${-r*.95} Q0 ${-r*.8} 5 ${-r*.95}" fill="none" stroke="${PI}" stroke-width="3" stroke-linecap="round"/>`;
  if(l>=3&&!hasHead)s+=`<path d="M0 ${top+2} C -2 ${top-10} 6 ${top-18} 16 ${top-20} C 14 ${top-10} 8 ${top-4} 0 ${top+2}Z" fill="#37B26C" stroke="${PI}" stroke-width="3"/>`;
  if(l>=4&&!hasHead)s+=`<path d="M${r*.95} ${-r*1.5} l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#FFD66B" stroke="${PI}" stroke-width="2.5"/>`;
  if(l>=5&&!hasHead)s+=`<path d="M${-r*.95} ${-r*1.45} q-12 -2 -14 10 q6 -3 10 2 q4 -8 4 -12z" fill="#FFB3C6" stroke="${PI}" stroke-width="2.5"/>`;
  if(l>=6&&!hasHead)s+=`<path d="M-16 ${top+6} l-2 -18 9 9 9 -14 9 14 9 -9 -2 18z" fill="#FFD66B" stroke="${PI}" stroke-width="3" stroke-linejoin="round"/>`;
  if(wear.back==='ring')s+=wearArt('ring',r);
  if(wear.neck)s+=wearArt(wear.neck,r);
  if(wear.face)s+=wearArt(wear.face,r);
  if(wear.head)s+=wearArt(wear.head,r);
  if(l>=7)s+=`<circle cx="0" cy="${-r}" r="${r+9}" fill="none" stroke="#FFD66B" stroke-width="3" stroke-dasharray="4 7"/>`;
  return s;
}
function heroSVG(l,wear){
  return `<svg class="isle" viewBox="0 46 360 154" role="img" aria-label="${LVNAME[l]}">
  <path d="M0 150 Q30 140 60 150 T120 150 T180 150 T240 150 T300 150 T360 150 V200 H0Z" fill="var(--sea)" opacity=".35"/>
  <ellipse cx="180" cy="162" rx="120" ry="24" fill="var(--sand)" stroke="var(--line)" stroke-width="3.5"/>
  <path d="M70 158 q10 -18 22 -2" fill="none" stroke="var(--leaf)" stroke-width="4" stroke-linecap="round"/>
  <path d="M272 160 q-8 -20 -20 -6" fill="none" stroke="var(--leaf)" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(180 160)"><g class="bob">${petSVG(l,wear===undefined?S.wear:wear)}</g></g></svg>`;
}
function wearIcon(id){const w=WEARM[id];return `<svg viewBox="-52 -104 104 108" width="66" height="68">${petSVG(2,{[w.slot]:id})}</svg>`}

