/* ========== 図（v5で追加） ========== */
const INK='var(--ink)',PAPER='var(--paper)',SEA='var(--sea)',SEA2='var(--sea2)',CORAL='var(--coral)',SAND='var(--sand)',LEAF='var(--leaf)';
const tx=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.z||16}" font-weight="${o.w||900}" fill="${o.c||INK}">${s}</text>`;
/* 数直線：from から、1目もり step、n目もり。lab=[[目もり番号,文字]]、mark=目もり番号（↓をつける） */
function numlineSVG(n,lab,mark,o={}){const X0=24,X1=316,dx=(X1-X0)/n;let s=`<svg viewBox="0 0 340 96" width="330" role="img" aria-label="数直線">`;
  s+=`<line x1="${X0-8}" y1="50" x2="${X1+12}" y2="50" stroke="${INK}" stroke-width="3"/>`;
  for(let i=0;i<=n;i++){const big=o.big&&i%o.big===0;s+=`<line x1="${X0+i*dx}" y1="${big?36:42}" x2="${X0+i*dx}" y2="${big?64:58}" stroke="${INK}" stroke-width="${big?3:1.8}"/>`}
  lab.forEach(([i,t])=>s+=tx(X0+i*dx,84,t,{z:15}));
  if(mark!=null)s+=`<path d="M${X0+mark*dx} 32 l-8 -14 h16z" fill="${CORAL}" stroke="${INK}" stroke-width="2"/>`+tx(X0+mark*dx,14,'？',{z:15,c:CORAL});
  return s+`</svg>`}
/* はかり：max（g）、1目もり minor、針 v */
function meterSVG(max,minor,v){const cx=110,cy=112,R=92,a=t=>(-90+360*t/max)*Math.PI/180;let s=`<svg viewBox="0 0 220 230" width="210" role="img" aria-label="はかり"><rect x="18" y="200" width="184" height="22" rx="6" fill="#C9D3DD" stroke="${INK}" stroke-width="3"/><rect x="40" y="6" width="140" height="12" rx="4" fill="#C9D3DD" stroke="${INK}" stroke-width="3"/>
  <circle cx="${cx}" cy="${cy}" r="${R+6}" fill="#E6ECF2" stroke="${INK}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>`;
  const n=max/minor,mid=max/(max>=4000?4:max>=2000?4:10),big=max>=2000?(max>=4000?1000:500):100;
  for(let i=0;i<n;i++){const t=i*minor,A=a(t),L=t%big===0?14:t%100===0?10:t%(big/2)===0?9:6;s+=`<line x1="${cx+Math.cos(A)*R}" y1="${cy+Math.sin(A)*R}" x2="${cx+Math.cos(A)*(R-L)}" y2="${cy+Math.sin(A)*(R-L)}" stroke="${INK}" stroke-width="${t%big===0?2.6:1.3}"/>`;
    if(t%big===0&&(max<2000||t%1000===0)){const lb=t===0?'0':t%1000===0?`${t/1000}kg`:String(t);s+=tx(cx+Math.cos(A)*(R-30),cy+Math.sin(A)*(R-30)+5,lb,{z:max>=2000?10:11})}}
  const A=a(v);s+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(A)*(R-8)}" y2="${cy+Math.sin(A)*(R-8)}" stroke="${CORAL}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="${INK}"/>`;
  return s+tx(cx,cy+36,`${max>=1000?max/1000+'kg':max+'g'}まで`,{z:11,w:700})+`</svg>`}
/* まきじゃく：start(m) の 目もり。cm 目もり 0〜100、v=読む位置(cm) */
function measureSVG(m,lo,hi,v){const X0=20,X1=320,dx=(X1-X0)/(hi-lo);let s=`<svg viewBox="0 0 340 110" width="330" role="img" aria-label="まきじゃく"><rect x="10" y="30" width="320" height="42" fill="#FFE9A8" stroke="${INK}" stroke-width="3"/>`;
  for(let c=lo;c<=hi;c++){const x=X0+(c-lo)*dx,big=c%10===0,mid=c%5===0;s+=`<line x1="${x}" y1="30" x2="${x}" y2="${30+(big?22:mid?15:9)}" stroke="${INK}" stroke-width="${big?2.6:1.2}"/>`;
    if(big)s+=c%100===0?`<rect x="${x-14}" y="52" width="28" height="18" rx="3" fill="${CORAL}"/>`+tx(x,66,`${m+c/100}m`,{z:12,c:'#fff'}):tx(x,68,String(c%100),{z:13})}
  const x=X0+(v-lo)*dx;return s+`<path d="M${x} 28 l-8 -16 h16z" fill="${SEA}" stroke="${INK}" stroke-width="2"/>`+tx(x,100,'↑ ここ',{z:13,c:SEA})+`</svg>`}
/* そろばん：digits（左から）、dot＝定位点の位置（右からの番号）、小数点の けた */
function sorobanSVG(ds,o={}){const n=ds.length,W=Math.max(200,n*44+40),x0=(W-n*44)/2+22;let s=`<svg viewBox="0 0 ${W} 170" width="${Math.min(330,W)}" role="img" aria-label="そろばん"><rect x="4" y="4" width="${W-8}" height="162" rx="10" fill="#8B5A2B" stroke="${INK}" stroke-width="3"/><rect x="14" y="14" width="${W-28}" height="142" fill="#F7E7C6"/><rect x="14" y="56" width="${W-28}" height="8" fill="#8B5A2B"/>`;
  ds.forEach((d,i)=>{const x=x0+i*44;s+=`<line x1="${x}" y1="14" x2="${x}" y2="156" stroke="#6B4423" stroke-width="3"/>`;
    const five=d>=5,one=d%5;const bead=(y,on)=>`<path d="M${x-18} ${y} L${x} ${y-9} L${x+18} ${y} L${x} ${y+9}z" fill="${on?'#3A2A1A':'#B07A45'}" stroke="${INK}" stroke-width="1.5"/>`;
    s+=bead(five?46:24,five);for(let k=0;k<4;k++){const on=k<one;s+=bead(on?74+k*18:146-(3-k)*18,on)}
    if(o.dots&&o.dots.includes(n-1-i))s+=`<circle cx="${x}" cy="60" r="3.5" fill="#fff"/>`;
    if(o.labels)s+=tx(x,168,o.labels[i],{z:10,c:'#fff'})});
  return s+`</svg>`}
/* 角：2つの角を ならべる */
function angleArt(x,y,deg,len,lab,col){const r=deg*Math.PI/180;return `<g><line x1="${x}" y1="${y}" x2="${x+len}" y2="${y}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x+Math.cos(r)*len}" y2="${y-Math.sin(r)*len}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M${x+26} ${y} A26 26 0 0 0 ${x+Math.cos(r)*26} ${y-Math.sin(r)*26}" fill="none" stroke="${col||CORAL}" stroke-width="3"/>${lab?tx(x+len/2,y+28,lab,{z:20}):''}</g>`}
function anglePairSVG(d1,l1,d2,l2){return `<svg viewBox="0 0 340 160" width="330" role="img" aria-label="角">${angleArt(30,124,d1,l1,'ア')}${angleArt(200,124,d2,l2,'イ')}</svg>`}
/* 2年の形 */
function polySVG(pts,o={}){const p=pts.map(q=>q.join(',')).join(' ');return `<svg viewBox="0 0 ${o.w||220} ${o.h||160}" width="${o.w||220}" role="img" aria-label="かたち">${o.open?`<polyline points="${p}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`:`<polygon points="${p}" fill="${SEA2}" fill-opacity=".35" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}${o.extra||''}</svg>`}
const SHAPES={tri:[[30,140],[190,140],[90,24]],tri2:[[40,130],[200,110],[60,20]],quad:[[30,130],[180,140],[200,40],[50,24]],quad2:[[40,140],[200,140],[170,30],[70,30]],pent:[[110,16],[200,70],[170,145],[50,145],[20,70]],open:[[30,140],[190,140],[100,24],[70,60]],round:null};
function shapeSVG(kind){if(kind==='round')return `<svg viewBox="0 0 220 160" width="220"><path d="M30 140 L190 140 Q170 20 100 24 Q40 40 30 140z" fill="${SEA2}" fill-opacity=".35" stroke="${INK}" stroke-width="4"/></svg>`;
  if(kind==='open')return polySVG(SHAPES.open,{open:1});return polySVG(SHAPES[kind])}
function rightMark(x,y,dx,dy){return `<path d="M${x+dx*16} ${y} L${x+dx*16} ${y+dy*16} L${x} ${y+dy*16}" fill="none" stroke="${CORAL}" stroke-width="2.5"/>`}
function rectSVG(w,h,lw,lh){const W=Math.min(200,w*14),H=Math.min(120,h*14),x=(240-W)/2,y=(170-H)/2;return `<svg viewBox="0 0 240 170" width="230"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${SEA2}" fill-opacity=".35" stroke="${INK}" stroke-width="4"/>
  ${rightMark(x,y,1,1)}${rightMark(x+W,y,-1,1)}${rightMark(x,y+H,1,-1)}${rightMark(x+W,y+H,-1,-1)}${tx(x+W/2,y-8,lw)}${tx(x+W+24,y+H/2+5,lh)}</svg>`}
function boxSVG(){return `<svg viewBox="0 0 220 170" width="210"><path d="M40 60 L140 60 L140 150 L40 150z" fill="${SAND}" stroke="${INK}" stroke-width="3"/><path d="M40 60 L80 24 L180 24 L140 60z" fill="#F7E7C6" stroke="${INK}" stroke-width="3"/><path d="M140 60 L180 24 L180 114 L140 150z" fill="#E2B866" stroke="${INK}" stroke-width="3"/></svg>`}
/* 角を3つ ならべて「直角は どれ？」 */
function cornerSVG(degs){return `<svg viewBox="0 0 340 130" width="330">${degs.map((d,i)=>angleArt(48+i*112,96,d,58,'アイウ'[i])).join('')}</svg>`}
/* 表（二次元表） */
function tableHTML(head,rows,o={}){return `<table class="t2"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td${c==='□'?' class="q"':''}>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`}
/* 正の字 */
function seiSVG(n){const one=k=>{const p=[`M6 4 H34`,`M20 4 V40`,`M20 22 H32`,`M10 22 V40`,`M2 40 H38`];return p.slice(0,k).map(d=>`<path d="${d}" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')};
  let s='';for(let i=0;i<Math.ceil(n/5);i++)s+=`<g transform="translate(${i*46},0)">${one(Math.min(5,n-i*5))}</g>`;return s}
function tallySVG(items,counts){return `<svg viewBox="0 0 330 ${items.length*50+10}" width="320">${items.map((it,i)=>tx(44,i*50+34,it,{z:17})+`<g transform="translate(96,${i*50+6})">${seiSVG(counts[i])}</g>`).join('')}</svg>`}
/* 道のり：家→(a)→ポスト→(b)→学校、まっすぐ c */
function routeSVG(a,b,c,u){u=u||'m';return `<svg viewBox="0 0 340 170" width="330"><path d="M40 140 L170 40 L300 140" fill="none" stroke="${SEA}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line x1="40" y1="140" x2="300" y2="140" stroke="${CORAL}" stroke-width="4" stroke-dasharray="8 7"/>
  ${tx(40,164,'🏠 家',{z:14})}${tx(170,28,'📮 ポスト',{z:14})}${tx(300,164,'🏫 学校',{z:14})}${tx(86,84,a+u,{z:15,c:SEA})}${tx(254,84,b+u,{z:15,c:SEA})}${tx(170,132,c+u,{z:15,c:CORAL})}</svg>`}
/* てんびん：重い ほうへ かたむく */
function balanceSVG(lt,rt,tilt){const r=tilt*9;return `<svg viewBox="0 0 280 170" width="260"><path d="M140 60 L120 150 H160z" fill="#C9D3DD" stroke="${INK}" stroke-width="3"/>
  <g transform="rotate(${r} 140 60)"><line x1="40" y1="60" x2="240" y2="60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="60" x2="50" y2="96" stroke="${INK}" stroke-width="2"/><line x1="230" y1="60" x2="230" y2="96" stroke="${INK}" stroke-width="2"/>
  <path d="M20 96 h60 l-8 10 h-44z" fill="#C9D3DD" stroke="${INK}" stroke-width="2.5"/><path d="M200 96 h60 l-8 10 h-44z" fill="#C9D3DD" stroke="${INK}" stroke-width="2.5"/>${tx(50,90,lt,{z:24})}${tx(230,90,rt,{z:24})}</g>${tx(50,164,'ひだり',{z:13})}${tx(230,164,'みぎ',{z:13})}</svg>`}
/* 円の中の三角形（中心と円周上の2点） */
function radTriSVG(r){return `<svg viewBox="0 0 220 200" width="210"><circle cx="110" cy="100" r="84" fill="${SEA2}" fill-opacity=".25" stroke="${INK}" stroke-width="3"/>
  <polygon points="110,100 ${110+84*Math.cos(-.35)},${100+84*Math.sin(-.35)} ${110+84*Math.cos(1.25)},${100+84*Math.sin(1.25)}" fill="${SAND}" fill-opacity=".6" stroke="${INK}" stroke-width="3.5"/><circle cx="110" cy="100" r="5" fill="${INK}"/>${tx(100,92,'中心',{z:13,a:'end'})}${tx(180,170,`半径${r}cm`,{z:14})}</svg>`}
/* 大きい円の中に 小さい円2つ */
function circ2SVG(d){return `<svg viewBox="0 0 240 200" width="220"><circle cx="120" cy="100" r="88" fill="none" stroke="${INK}" stroke-width="3.5"/><circle cx="76" cy="100" r="44" fill="${SAND}" fill-opacity=".5" stroke="${INK}" stroke-width="3"/><circle cx="164" cy="100" r="44" fill="${SAND}" fill-opacity=".5" stroke="${INK}" stroke-width="3"/>
  <line x1="32" y1="100" x2="208" y2="100" stroke="${CORAL}" stroke-width="3" stroke-dasharray="6 5"/>${tx(76,92,`直径${d}cm`,{z:13})}</svg>`}
/* 何倍：テープ図 */
function timesSVG(a,k,lab1,lab2,u,unk){const w=Math.min(56,280/k),x0=40;return `<svg viewBox="0 0 340 120" width="330">${tx(20,36,lab1,{z:14,a:'start'})}<rect x="${x0+40}" y="20" width="${w}" height="24" fill="${SEA}" stroke="${INK}" stroke-width="2.5"/>${tx(x0+40+w/2,62,unk==='base'?'□'+u:a+u,{z:13})}
  ${tx(20,96,lab2,{z:14,a:'start'})}${Array.from({length:k},(_,i)=>`<rect x="${x0+40+i*w}" y="80" width="${w}" height="24" fill="${unk==='k'?SAND:CORAL}" stroke="${INK}" stroke-width="2.5"/>`).join('')}${tx(x0+40+k*w+6,98,unk==='k'?a*k+u:unk==='base'?a*k+u:'',{z:13,a:'start'})}</svg>`}

