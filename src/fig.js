/* ========== 図 ========== */
function clockSVG(h,m){
  const cx=90,cy=90;let s=`<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="とけい">`;
  s+=`<circle cx="90" cy="90" r="84" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/>`;
  for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?76:70;s+=`<line x1="${cx+Math.sin(a)*r1}" y1="${cy-Math.cos(a)*r1}" x2="${cx+Math.sin(a)*80}" y2="${cy-Math.cos(a)*80}" stroke="var(--ink)" stroke-width="${i%5?1.5:3.5}"/>`}
  for(let n=1;n<=12;n++){const a=n*Math.PI/6;s+=`<text x="${cx+Math.sin(a)*57}" y="${cy-Math.cos(a)*57+7}" text-anchor="middle" font-size="20" font-weight="900" fill="var(--ink)">${n}</text>`}
  const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;
  s+=`<line x1="90" y1="90" x2="${cx+Math.sin(ha)*40}" y2="${cy-Math.cos(ha)*40}" stroke="var(--coral)" stroke-width="9" stroke-linecap="round"/>`;
  s+=`<line x1="90" y1="90" x2="${cx+Math.sin(ma)*66}" y2="${cy-Math.cos(ma)*66}" stroke="var(--sea)" stroke-width="6" stroke-linecap="round"/>`;
  return s+`<circle cx="90" cy="90" r="6" fill="var(--ink)"/></svg>`;
}
function barSVG(k,shade){
  const w=300,cw=w/k;let s=`<svg viewBox="-4 -4 308 58" width="308" height="58">`;
  for(let i=0;i<k;i++)s+=`<rect x="${i*cw}" y="0" width="${cw}" height="50" fill="${i<shade?'var(--sand)':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>`;
  return s+`</svg>`;
}
function tapeSVG(d,k){
  const w=300,cw=w/d;let s=`<svg viewBox="-4 -4 308 76" width="308" height="76">`;
  for(let i=0;i<d;i++)s+=`<rect x="${i*cw}" y="0" width="${cw}" height="40" fill="${i<k?'var(--sea2)':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>`;
  s+=`<text x="0" y="64" font-size="16" font-weight="700" fill="var(--ink)">0</text><text x="300" y="64" text-anchor="end" font-size="16" font-weight="700" fill="var(--ink)">1m</text>`;
  return s+`</svg>`;
}
function circleSVG(r){
  return `<svg viewBox="0 0 200 180" width="200" height="180"><circle cx="100" cy="90" r="78" fill="var(--sea2)" fill-opacity=".35" stroke="var(--ink)" stroke-width="4"/>
  <line x1="100" y1="90" x2="178" y2="90" stroke="var(--coral)" stroke-width="5"/><circle cx="100" cy="90" r="5" fill="var(--ink)"/>
  <text x="139" y="80" text-anchor="middle" font-size="20" font-weight="900" fill="var(--ink)">${r}cm</text></svg>`;
}
function ballsSVG(n){
  const r=26,w=n*2*r;let s=`<svg viewBox="-6 -6 ${w+12} ${2*r+12}" width="${Math.min(w+12,320)}">`;
  s+=`<rect x="-3" y="-3" width="${w+6}" height="${2*r+6}" fill="none" stroke="var(--ink)" stroke-width="4" rx="4"/>`;
  for(let i=0;i<n;i++)s+=`<circle cx="${r+i*2*r}" cy="${r}" r="${r}" fill="var(--sand)" stroke="var(--ink)" stroke-width="3"/>`;
  return s+`</svg>`;
}
function triSVG(base,left,right){
  const x=(base*base+left*left-right*right)/(2*base),y=Math.sqrt(Math.max(left*left-x*x,1));
  const sc=Math.min(220/Math.max(base,Math.abs(x)+base),130/y),ox=40-Math.min(0,x*sc);
  const A=[ox,160],B=[ox+base*sc,160],C=[ox+x*sc,160-y*sc];
  const mid=(p,q,dx,dy)=>[(p[0]+q[0])/2+dx,(p[1]+q[1])/2+dy];
  const m1=mid(A,B,0,24),m2=mid(A,C,-28,0),m3=mid(B,C,30,0);
  return `<svg viewBox="0 0 320 190" width="300"><polygon points="${A} ${B} ${C}" fill="var(--sea2)" fill-opacity=".35" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
  <text x="${m1[0]}" y="${m1[1]}" text-anchor="middle" font-size="18" font-weight="900" fill="var(--ink)">${base}cm</text>
  <text x="${m2[0]}" y="${m2[1]}" text-anchor="middle" font-size="18" font-weight="900" fill="var(--ink)">${left}cm</text>
  <text x="${m3[0]}" y="${m3[1]}" text-anchor="middle" font-size="18" font-weight="900" fill="var(--ink)">${right}cm</text></svg>`;
}
function graphSVG(items,vals,s,hi,u){
  const X0=46,X1=312,Y0=182,Y1=34,H=Y0-Y1,step=H/10;let g=`<svg viewBox="0 0 320 214" width="320" role="img" aria-label="ぼうグラフ">`;
  for(let i=0;i<=10;i++){const y=Y0-i*step;g+=`<line x1="${X0}" y1="${y}" x2="${X1}" y2="${y}" stroke="var(--ink)" stroke-opacity="${i%5?0.18:0.5}" stroke-width="${i%5?1:2}"/>`;
    if(i%5===0)g+=`<text x="${X0-8}" y="${y+6}" text-anchor="end" font-size="16" font-weight="900" fill="var(--ink)">${i*s}</text>`}
  g+=`<text x="4" y="14" font-size="13" font-weight="700" fill="var(--ink)">（${u||'人'}）</text>`;
  const bw=(X1-X0)/items.length;
  items.forEach((it,i)=>{const h=vals[i]/s*step,x=X0+i*bw+bw*.22;
    g+=`<rect x="${x}" y="${Y0-h}" width="${bw*.56}" height="${h}" fill="${hi&&hi.includes(i)?'var(--coral)':'var(--sea)'}" stroke="var(--ink)" stroke-width="2.5"${hi&&hi.includes(i)?' class="pp"':''}/>`;
    g+=`<text x="${X0+i*bw+bw/2}" y="204" text-anchor="middle" font-size="15" font-weight="900" fill="var(--ink)">${it}</text>`});
  g+=`<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--ink)" stroke-width="3"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1-6}" stroke="var(--ink)" stroke-width="3"/>`;
  return g+`</svg>`;
}


