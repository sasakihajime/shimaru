/* ========== 理科3年 ========== */
/* --- 図 --- */
const RK={ink:'var(--ink)',paper:'var(--paper)',sea:'var(--sea)',sand:'var(--sand)',leaf:'var(--leaf)',coral:'var(--coral)',soil:'#B7895A'};
function arrowTo(px,py,lx,ly,lab){return `<line x1="${lx}" y1="${ly}" x2="${px}" y2="${py}" stroke="${RK.coral}" stroke-width="4" stroke-linecap="round" marker-end="url(#ah)"/>
  <circle cx="${lx}" cy="${ly}" r="15" fill="${RK.coral}" stroke="${RK.ink}" stroke-width="2"/><text x="${lx}" y="${ly+6}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">${lab}</text>`}
const AHDEF=`<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${RK.coral}"/></marker></defs>`;
const PLANT_PT={根:[118,188],くき:[121,122],葉:[148,93],花:[121,48]};
function plantArt(){return `<rect x="0" y="150" width="240" height="70" fill="${RK.soil}" opacity=".45"/><line x1="0" y1="150" x2="240" y2="150" stroke="${RK.ink}" stroke-width="3"/>
  <g stroke="${RK.ink}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M120 150 L120 200 M120 165 L100 185 M120 172 L142 195 M120 185 L108 210 M100 185 L90 196 M142 195 L150 208"/></g>
  <rect x="116" y="60" width="9" height="90" rx="4" fill="${RK.leaf}" stroke="${RK.ink}" stroke-width="2.5"/>
  <ellipse cx="98" cy="112" rx="22" ry="9" transform="rotate(25 98 112)" fill="${RK.leaf}" stroke="${RK.ink}" stroke-width="2.5"/>
  <ellipse cx="146" cy="96" rx="22" ry="9" transform="rotate(-25 146 96)" fill="${RK.leaf}" stroke="${RK.ink}" stroke-width="2.5"/>
  <ellipse cx="99" cy="82" rx="18" ry="8" transform="rotate(20 99 82)" fill="${RK.leaf}" stroke="${RK.ink}" stroke-width="2.5"/>
  ${[0,72,144,216,288].map(a=>`<circle cx="${120+Math.cos(a*Math.PI/180)*11}" cy="${48+Math.sin(a*Math.PI/180)*11}" r="9" fill="#FFB3C6" stroke="${RK.ink}" stroke-width="2"/>`).join('')}<circle cx="120" cy="48" r="7" fill="${RK.sand}" stroke="${RK.ink}" stroke-width="2"/>`}
function plantSVG(part){const p=PLANT_PT[part];return `<svg viewBox="0 0 240 220" width="240" role="img" aria-label="しょくぶつ">${AHDEF}${plantArt()}${p?arrowTo(p[0]+(p[0]<120?-6:6),p[1],212,p[1]<100?40:p[1],'ア'):''}</svg>`}
const INS_PT={頭:[120,40],むね:[120,76],はら:[120,132],あし:[86,92],しょっかく:[104,12]};
function insectArt(){const L=(y,dx,dy)=>`<path d="M${120-12} ${y} l${-dx} ${dy} l-8 ${dy>0?14:-12}" fill="none" stroke="${RK.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="M${120+12} ${y} l${dx} ${dy} l8 ${dy>0?14:-12}" fill="none" stroke="${RK.ink}" stroke-width="3.5" stroke-linecap="round"/>`;
  return `${L(66,20,-12)}${L(76,24,4)}${L(86,20,16)}
  <path d="M114 30 Q104 14 96 8 M126 30 Q136 14 144 8" fill="none" stroke="${RK.ink}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="120" cy="132" rx="19" ry="36" fill="#F4C27A" stroke="${RK.ink}" stroke-width="3"/>
  ${[112,124,136,148].map(y=>`<line x1="103" y1="${y}" x2="137" y2="${y}" stroke="${RK.ink}" stroke-width="1.5" opacity=".5"/>`).join('')}
  <ellipse cx="120" cy="76" rx="15" ry="19" fill="#E9A54B" stroke="${RK.ink}" stroke-width="3"/>
  <circle cx="120" cy="40" r="14" fill="#C9822F" stroke="${RK.ink}" stroke-width="3"/><circle cx="113" cy="37" r="3.5" fill="${RK.ink}"/><circle cx="127" cy="37" r="3.5" fill="${RK.ink}"/>`}
function insectSVG(part){const p=INS_PT[part];return `<svg viewBox="0 0 240 180" width="240" role="img" aria-label="こん虫">${AHDEF}${insectArt()}${p?arrowTo(p[0]+(part==='あし'?-4:18),p[1],206,Math.max(24,Math.min(160,p[1])),'ア'):''}</svg>`}
function spiderArt(cx,cy){let s='';for(let i=0;i<4;i++){const y=cy-10+i*7;s+=`<path d="M${cx-10} ${y} q-18 -8 -26 ${i*6-4}" fill="none" stroke="${RK.ink}" stroke-width="3"/><path d="M${cx+10} ${y} q18 -8 26 ${i*6-4}" fill="none" stroke="${RK.ink}" stroke-width="3"/>`}
  return s+`<ellipse cx="${cx}" cy="${cy+30}" rx="17" ry="20" fill="#8B8BA0" stroke="${RK.ink}" stroke-width="3"/><ellipse cx="${cx}" cy="${cy}" rx="13" ry="15" fill="#6E6E86" stroke="${RK.ink}" stroke-width="3"/>`}
const SUNPOS={朝:[206,150,'東','西'],昼:[120,222,'南','北'],夕方:[34,150,'西','東']};
const DIRV={北:[0,-1],南:[0,1],東:[1,0],西:[-1,0]};
function compassBase(){return `<circle cx="120" cy="120" r="96" fill="${RK.paper}" stroke="${RK.ink}" stroke-width="2" stroke-dasharray="4 6"/>
  ${Object.entries({北:[120,16],南:[120,236],東:[228,126],西:[12,126]}).map(([k,[x,y]])=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="18" font-weight="900" fill="${RK.ink}">${k}</text>`).join('')}`}
function sunIcon(x,y,r){r=r||16;return `<g>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${x+Math.cos(a*Math.PI/180)*(r+3)}" y1="${y+Math.sin(a*Math.PI/180)*(r+3)}" x2="${x+Math.cos(a*Math.PI/180)*(r+9)}" y2="${y+Math.sin(a*Math.PI/180)*(r+9)}" stroke="#E8A21B" stroke-width="3" stroke-linecap="round"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD23F" stroke="${RK.ink}" stroke-width="2.5"/></g>`}
function shadowSVG(t,showShadow){const [x,y]=SUNPOS[t],d=DIRV[SUNPOS[t][3]];
  return `<svg viewBox="0 0 240 250" width="240" role="img" aria-label="かげ">${compassBase()}${sunIcon(x,y)}
  ${showShadow?`<line x1="120" y1="120" x2="${120+d[0]*70}" y2="${120+d[1]*70}" stroke="#555" stroke-width="10" stroke-linecap="round" opacity=".6"/>`:''}
  <circle cx="120" cy="120" r="7" fill="${RK.soil}" stroke="${RK.ink}" stroke-width="2.5"/><text x="120" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="${RK.ink}">ぼう</text></svg>`}
function thermoSVG(v){const Y=t=>200-t*4;let s=`<svg viewBox="0 0 170 240" width="170" role="img" aria-label="温度計"><rect x="62" y="30" width="20" height="182" rx="10" fill="${RK.paper}" stroke="${RK.ink}" stroke-width="3"/>`;
  for(let t=0;t<=40;t++){const w=t%10?(t%5?6:10):16;s+=`<line x1="82" y1="${Y(t)}" x2="${82+w}" y2="${Y(t)}" stroke="${RK.ink}" stroke-width="${t%10?1.2:2.5}"/>`;if(t%10===0)s+=`<text x="122" y="${Y(t)+6}" font-size="16" font-weight="900" fill="${RK.ink}">${t}</text>`}
  return s+`<rect x="68" y="${Y(v)}" width="8" height="${Y(0)-Y(v)+14}" fill="#E53950"/><circle cx="72" cy="216" r="14" fill="#E53950" stroke="${RK.ink}" stroke-width="3"/><text x="152" y="${Y(40)-12}" font-size="13" font-weight="700" fill="${RK.ink}">（℃）</text></svg>`}
/* 回路（ミニ）：kind = ok / same / gap / side */
function circuitArt(kind,x0,y0,lit){const X=x=>x0+x,Y=y=>y0+y;let s='';
  const wire=(d)=>`<path d="${d}" fill="none" stroke="${RK.ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  s+=`<rect x="${X(30)}" y="${Y(86)}" width="50" height="22" rx="4" fill="#6FA8DC" stroke="${RK.ink}" stroke-width="2.5"/><rect x="${X(80)}" y="${Y(91)}" width="6" height="12" fill="#aaa" stroke="${RK.ink}" stroke-width="2"/>
    <text x="${X(72)}" y="${Y(102)}" font-size="12" font-weight="900" fill="${RK.ink}">+</text><text x="${X(34)}" y="${Y(102)}" font-size="12" font-weight="900" fill="${RK.ink}">−</text>`;
  if(lit)s+=[0,40,80,120,160,200,240,280,320].map(a=>`<line x1="${X(55)+Math.cos(a*Math.PI/180)*16}" y1="${Y(24)+Math.sin(a*Math.PI/180)*16}" x2="${X(55)+Math.cos(a*Math.PI/180)*24}" y2="${Y(24)+Math.sin(a*Math.PI/180)*24}" stroke="#F2B807" stroke-width="3" stroke-linecap="round"/>`).join('');
  s+=`<circle cx="${X(55)}" cy="${Y(24)}" r="13" fill="${lit?'#FFE066':RK.paper}" stroke="${RK.ink}" stroke-width="2.5"/><rect x="${X(46)}" y="${Y(36)}" width="18" height="14" rx="2" fill="#999" stroke="${RK.ink}" stroke-width="2"/>`;
  const L=`M${X(48)} ${Y(50)} L${X(14)} ${Y(64)} L${X(14)} ${Y(97)} L${X(30)} ${Y(97)}`,Rp=`M${X(62)} ${Y(50)} L${X(98)} ${Y(64)} L${X(98)} ${Y(97)} L${X(86)} ${Y(97)}`;
  if(kind==='ok')s+=wire(L)+wire(Rp);
  if(kind==='gap')s+=wire(`M${X(48)} ${Y(50)} L${X(14)} ${Y(64)} L${X(14)} ${Y(74)}`)+wire(`M${X(14)} ${Y(84)} L${X(14)} ${Y(97)} L${X(30)} ${Y(97)}`)+wire(Rp);
  if(kind==='same')s+=wire(`M${X(48)} ${Y(50)} L${X(14)} ${Y(64)} L${X(14)} ${Y(118)} L${X(92)} ${Y(118)} L${X(92)} ${Y(97)} L${X(86)} ${Y(97)}`)+wire(Rp);
  if(kind==='side')s+=wire(`M${X(48)} ${Y(50)} L${X(40)} ${Y(66)} L${X(40)} ${Y(86)}`)+wire(Rp);
  return s}
function circuitChoiceSVG(kinds,litOk){return `<svg viewBox="0 0 ${kinds.length*112} 150" width="${Math.min(340,kinds.length*112)}" role="img" aria-label="回路">${kinds.map((k,i)=>circuitArt(k,i*112,8,litOk&&k==='ok')+`<text x="${i*112+55}" y="146" text-anchor="middle" font-size="18" font-weight="900" fill="${RK.ink}">${'アイウエ'[i]}</text>`).join('')}</svg>`}
function magnetArt(x,y,left,w){w=w||80;const [a,b]=left==='N'?['N','S']:['S','N'],col=p=>p==='N'?'#E5484D':'#3E7BD6';
  return `<rect x="${x}" y="${y}" width="${w/2}" height="28" fill="${col(a)}" stroke="${RK.ink}" stroke-width="2.5"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="28" fill="${col(b)}" stroke="${RK.ink}" stroke-width="2.5"/>
  <text x="${x+w/4}" y="${y+20}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${a}</text><text x="${x+3*w/4}" y="${y+20}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${b}</text>`}
function magnetPairSVG(p1,p2){return `<svg viewBox="0 0 260 60" width="260" role="img" aria-label="じしゃく">${magnetArt(10,16,p1==='N'?'S':'N')}${magnetArt(170,16,p2)}<text x="130" y="36" text-anchor="middle" font-size="22" font-weight="900" fill="${RK.ink}">↔</text></svg>`}

function thermoPairSVG(a,b){const one=(v,lab)=>`<div style="text-align:center"><div style="font-weight:900">${lab}</div>${thermoSVG(v).replace('width="170"','width="130"')}</div>`;return `<div style="display:flex;gap:6px;justify-content:center">${one(a,'☀️ 日なた')}${one(b,'🌳 日かげ')}</div>`}
function baiSVG(a,k){const X=240,L=k*48;return `<svg viewBox="0 0 320 150" width="300" role="img" aria-label="ぼうとかげ">${sunIcon(296,30,14)}<line x1="0" y1="118" x2="320" y2="118" stroke="${RK.ink}" stroke-width="2"/>
  <rect x="${X-L}" y="113" width="${L}" height="10" fill="#555" opacity=".55" rx="3"/><rect x="${X-4}" y="70" width="8" height="48" fill="${RK.soil}" stroke="${RK.ink}" stroke-width="2"/>
  <text x="${X+10}" y="100" font-size="15" font-weight="900" fill="${RK.ink}">ぼう ${a}m</text><text x="${X-L/2}" y="144" text-anchor="middle" font-size="15" font-weight="900" fill="${RK.ink}">かげ ${a*k}m</text></svg>`}
/* --- ことがら --- */
const MAG_YES=['鉄のくぎ','ゼムクリップ','スチールかん','鉄のはさみの刃'];
const MAG_NO=['アルミかん','1円玉','10円玉','わりばし','ガラスのコップ','プラスチックのじょうぎ','消しゴム','画用紙','わゴム'];
const MAG_TRAP={アルミかん:'アルミかんは 金ぞくだけど、鉄ではないので じしゃくに つかないよ。','1円玉':'1円玉は アルミ。アルミは じしゃくに つかないよ。','10円玉':'10円玉は どう。どうは じしゃくに つかないよ。'};
const CON_YES=['鉄のくぎ','ゼムクリップ','アルミニウムはく','10円玉','1円玉'];
const CON_NO=['わりばし','ガラスのコップ','プラスチックのじょうぎ','消しゴム','画用紙','わゴム','ぬの'];
const INSECTS=['アリ','モンシロチョウ','トンボ','バッタ','カブトムシ','セミ','テントウムシ'];
const NOT_INS=[['クモ','あしが8本で、体が2つに分かれているので こん虫ではないよ。'],['ダンゴムシ','あしが14本もあるので こん虫ではないよ。'],['ムカデ','あしが とてもたくさんあるので こん虫ではないよ。'],['ミミズ','あしがないので こん虫ではないよ。']];
const COMPLETE=['モンシロチョウ','アゲハ','カブトムシ','テントウムシ'];
const INCOMPLETE=['バッタ','トンボ','セミ','コオロギ'];
const HABITAT=[['ダンゴムシ','石や落ち葉の下','しめった くらい所がすき。落ち葉を食べるよ。','🪨'],['モンシロチョウ','花のまわり','花のみつを すいに来るよ。','🌼'],['バッタ','草むら','草を食べて、草にまぎれて かくれるよ。','🌿'],['カブトムシ','クヌギの木','木から出る しるを すうよ。','🌳'],['テントウムシ','アブラムシのいる草','アブラムシを 食べるよ。','🌱'],['アメンボ','池の水の上','水の上を すいすい すべるよ。','💧']];
const HAB_EMO={モンシロチョウ:'🦋',バッタ:'🦗',カブトムシ:'🪲',テントウムシ:'🐞'};
const PGROW=['たね','子葉が出る','葉がふえる','花がさく','実ができる'];


