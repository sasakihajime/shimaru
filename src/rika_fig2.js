/* ========== 理科の図（v5で追加：問題の画面に出す） ========== */
const SV=(w,h,inner,o={})=>`<svg viewBox="0 0 ${w} ${h}" width="${o.width||w}" role="img" aria-label="${o.label||'図'}">${inner}</svg>`;
const T2=(x,y,s,z,c,a)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" font-size="${z||14}" font-weight="900" fill="${c||'var(--ink)'}">${s}</text>`;
const CLIP=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0})"><path d="M-5 -12 L-5 10 Q-5 15 0 15 Q5 15 5 10 L5 -8 Q5 -11 2 -11 Q-1 -11 -1 -8 L-1 8" fill="none" stroke="#7A8794" stroke-width="2.5"/></g>`;
const NAIL=(x,y,r,l)=>`<g transform="translate(${x} ${y}) rotate(${r||0})"><rect x="-3" y="0" width="6" height="${l||52}" fill="#9AA6B2" stroke="var(--ink)" stroke-width="1.8"/><rect x="-9" y="-4" width="18" height="6" rx="2" fill="#9AA6B2" stroke="var(--ink)" stroke-width="1.8"/><path d="M-3 ${l||52} L0 ${(l||52)+8} L3 ${l||52}z" fill="#9AA6B2" stroke="var(--ink)" stroke-width="1.5"/></g>`;
/* ぼうじしゃく（よこ） */
const BAR=(x,y,w,left)=>{left=left||'N';const r=left==='N'?'S':'N',c=p=>p==='N'?'#E5484D':'#3E7BD6';return `<rect x="${x}" y="${y}" width="${w/2}" height="26" fill="${c(left)}" stroke="var(--ink)" stroke-width="2.5"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="26" fill="${c(r)}" stroke="var(--ink)" stroke-width="2.5"/>${T2(x+w/4,y+19,left,15,'#fff')}${T2(x+3*w/4,y+19,r,15,'#fff')}`};
/* 子葉の出た なえ */
function seedlingSVG(){return SV(220,150,`<rect x="0" y="110" width="220" height="40" fill="#B7895A" opacity=".45"/><line x1="0" y1="110" x2="220" y2="110" stroke="var(--ink)" stroke-width="3"/>
  <path d="M110 110 Q108 80 110 60" stroke="var(--leaf)" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="88" cy="56" rx="22" ry="11" transform="rotate(-15 88 56)" fill="#9BE09B" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="132" cy="56" rx="22" ry="11" transform="rotate(15 132 56)" fill="#9BE09B" stroke="var(--ink)" stroke-width="2.5"/>
  <path d="M110 110 L110 132 M110 118 L98 130 M110 122 L122 136" stroke="var(--ink)" stroke-width="2.5" fill="none"/>`,{label:'なえ'})}
/* ポットのなえ（葉が5まい） */
function potSVG(){return SV(220,170,`<path d="M60 100 L160 100 L148 160 L72 160z" fill="#C97B4A" stroke="var(--ink)" stroke-width="3"/><path d="M110 100 L110 40" stroke="var(--leaf)" stroke-width="6"/>
  ${[[86,52,-25],[134,46,25],[88,74,-20],[132,70,20],[110,32,0]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="8" transform="rotate(${a} ${x} ${y})" fill="var(--leaf)" stroke="var(--ink)" stroke-width="2.2"/>`).join('')}${T2(185,60,'葉が',13)}${T2(185,78,'5まい',13)}`,{label:'ポット'})}
/* トンボとクモ */
const DRAGON=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="-12" cy="-6" rx="12" ry="5" transform="rotate(-20 -12 -6)" fill="#D6F0FF" stroke="var(--ink)" stroke-width="1.5"/><ellipse cx="12" cy="-6" rx="12" ry="5" transform="rotate(20 12 -6)" fill="#D6F0FF" stroke="var(--ink)" stroke-width="1.5"/><ellipse cx="-11" cy="2" rx="10" ry="4" transform="rotate(15 -11 2)" fill="#D6F0FF" stroke="var(--ink)" stroke-width="1.5"/><ellipse cx="11" cy="2" rx="10" ry="4" transform="rotate(-15 11 2)" fill="#D6F0FF" stroke="var(--ink)" stroke-width="1.5"/><rect x="-2.5" y="-10" width="5" height="30" rx="2.5" fill="#3E7BD6" stroke="var(--ink)" stroke-width="1.5"/><circle cy="-12" r="4.5" fill="#3E7BD6" stroke="var(--ink)" stroke-width="1.5"/></g>`;
function legsSVG(a,b){let s='';for(let i=0;i<a;i++)s+=DRAGON(30+i*44,40)+T2(30+i*44,72,'トンボ',10);for(let i=0;i<b;i++)s+=T2(30+i*44,116,'🕷️',30)+T2(30+i*44,132,'クモ',10);return SV(220,140,s+T2(196,46,`×${a}`,18)+T2(196,112,`×${b}`,18),{label:'トンボとクモ'})}
/* 虫めがね */
function loupeSVG(){return SV(300,150,`${T2(40,90,'👁️',40)}<circle cx="110" cy="80" r="30" fill="#BFE6F5" fill-opacity=".6" stroke="var(--ink)" stroke-width="4"/><rect x="104" y="108" width="12" height="38" rx="5" fill="#8B5A2B" stroke="var(--ink)" stroke-width="2.5"/>
  ${T2(230,92,'🌼',44)}<path d="M200 125 L262 125" stroke="var(--coral)" stroke-width="3" marker-end="url(#ah2)" marker-start="url(#ah2)"/><defs><marker id="ah2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--coral)"/></marker></defs>${T2(232,146,'うごかす',12,'var(--coral)')}`,{label:'虫めがね'})}
/* よこから見た ぼうとかげ（太陽の高さ h:0〜1） */
function sideShadowSVG(h,lab){const sx=40+260*(1-h),sy=110-h*86,L=Math.round(30+(1-h)*110),dir=sx>170?-1:1;return SV(340,150,`<line x1="0" y1="120" x2="340" y2="120" stroke="var(--ink)" stroke-width="2"/><rect x="166" y="70" width="8" height="50" fill="#B7895A" stroke="var(--ink)" stroke-width="2"/>
  <rect x="${dir<0?170-L:170}" y="116" width="${L}" height="8" rx="3" fill="#555" opacity=".5"/><circle cx="${sx}" cy="${sy}" r="14" fill="#FFD23F" stroke="var(--ink)" stroke-width="2.5"/>${lab?T2(170,146,lab,14):''}`,{label:'ぼうとかげ'})}
/* 方位じしん */
function compassSVG(rot,needle){return SV(200,200,`<circle cx="100" cy="100" r="84" fill="#F2F4F7" stroke="var(--ink)" stroke-width="4"/><g transform="rotate(${rot||0} 100 100)">${[['北',100,34],['東',166,106],['南',100,178],['西',34,106]].map(([t,x,y])=>T2(x,y,t,18)).join('')}${Array.from({length:36},(_,i)=>`<line x1="100" y1="22" x2="100" y2="${i%9?28:32}" stroke="var(--ink)" stroke-width="${i%9?1:2.5}" transform="rotate(${i*10} 100 100)"/>`).join('')}</g>
  <g transform="rotate(${needle||0} 100 100)"><path d="M100 40 L110 100 L90 100z" fill="#E5484D" stroke="var(--ink)" stroke-width="2"/><path d="M100 160 L110 100 L90 100z" fill="#fff" stroke="var(--ink)" stroke-width="2"/></g><circle cx="100" cy="100" r="6" fill="var(--ink)"/>`,{label:'方位じしん'})}
/* 温度計を読む 目の位置 ア・イ・ウ */
function eyeSVG(){return SV(260,220,`<rect x="150" y="20" width="18" height="170" rx="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><rect x="155" y="100" width="8" height="96" fill="#E53950"/><circle cx="159" cy="196" r="13" fill="#E53950" stroke="var(--ink)" stroke-width="3"/>
  ${Array.from({length:15},(_,i)=>`<line x1="168" y1="${40+i*10}" x2="${i%5?176:182}" y2="${40+i*10}" stroke="var(--ink)" stroke-width="${i%5?1.2:2.4}"/>`).join('')}
  ${[['ア',40],['イ',100],['ウ',160]].map(([l,y])=>T2(50,y+10,'👁️',30)+T2(16,y+8,l,18)+`<line x1="74" y1="${y}" x2="150" y2="100" stroke="var(--coral)" stroke-width="2" stroke-dasharray="5 4"/>`).join('')}`,{label:'目の位置'})}
/* 温度計に おおい */
function coverSVG(){return SV(240,170,`${T2(40,40,'☀️',34)}<rect x="0" y="120" width="240" height="50" fill="#B7895A" opacity=".45"/><line x1="0" y1="120" x2="240" y2="120" stroke="var(--ink)" stroke-width="3"/>
  <rect x="134" y="44" width="12" height="96" rx="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5" transform="rotate(10 140 120)"/><path d="M110 110 L172 70 L180 82 L120 122z" fill="#fff" stroke="var(--ink)" stroke-width="2.5"/>${T2(196,64,'おおい',13)}`,{label:'おおい'})}
/* かがみ と かべ（光の点） tilt: 0 or 1 */
function mirrorTiltSVG(){return SV(320,180,`${T2(30,40,'☀️',32)}<line x1="50" y1="50" x2="150" y2="150" stroke="#F2B807" stroke-width="4"/><rect x="128" y="146" width="44" height="10" fill="#BFE6F5" stroke="var(--ink)" stroke-width="2.5"/>
  <line x1="150" y1="150" x2="290" y2="90" stroke="#F2B807" stroke-width="4"/><rect x="290" y="10" width="14" height="160" fill="#ddd" stroke="var(--ink)" stroke-width="2"/><ellipse cx="292" cy="90" rx="8" ry="16" fill="#FFE066"/>${T2(150,176,'かがみ',13)}`,{label:'かがみ'})}
/* 鉄ぼう */
function barSoundSVG(){return SV(320,150,`<line x1="40" y1="60" x2="280" y2="60" stroke="#8E99A4" stroke-width="10" stroke-linecap="round"/><line x1="40" y1="60" x2="40" y2="140" stroke="#8E99A4" stroke-width="8"/><line x1="280" y1="60" x2="280" y2="140" stroke="#8E99A4" stroke-width="8"/>
  ${T2(30,36,'🔨',28)}${T2(296,40,'👂',28)}${T2(160,100,'？',28,'var(--coral)')}`,{label:'鉄ぼう'})}
/* トライアングルを にぎる */
function triangleSVG(grip){return SV(220,170,`<path d="M110 20 L180 140 L40 140 Z" fill="none" stroke="#8E99A4" stroke-width="7" stroke-linejoin="round"/>${grip?T2(150,96,'✊',38):T2(170,70,'🎵',26)}<line x1="110" y1="20" x2="110" y2="4" stroke="var(--ink)" stroke-width="2"/>`,{label:'トライアングル'})}
/* じしゃく と クリップ（きょり） */
function magDistSVG(){return SV(320,150,`${BAR(10,30,110,'N')}${CLIP(150,43,-90)}${T2(150,80,'ア',16)}${BAR(10,100,110,'N')}${CLIP(250,113,-90)}${T2(250,150,'イ',16)}`,{label:'じしゃくとクリップ'})}
/* じしゃく と 下じき */
function magThroughSVG(){return SV(320,140,`${BAR(20,50,110,'S')}<rect x="150" y="20" width="10" height="90" fill="#9BD3F0" fill-opacity=".7" stroke="var(--ink)" stroke-width="2"/>${T2(155,130,'下じき',13)}${CLIP(190,63,-90)}`,{label:'じしゃくと下じき'})}
/* じしゃくに ついた くぎ */
function nailMagSVG(){return SV(260,170,`${BAR(60,10,140,'N')}${NAIL(70,40,0,60)}${T2(176,92,'しばらく つけて…',13)}${T2(176,120,'はなすと？',15,'var(--coral)')}`,{label:'くぎ'})}
/* ぼうじしゃく（クリップ前） */
function barOnlySVG(){return SV(300,90,`${BAR(40,30,220,'N')}${T2(150,82,'どこに たくさん つく？',13)}`,{label:'ぼうじしゃく'})}
/* 豆電球（口金） */
function bulbSVG(){return SV(240,190,`<circle cx="110" cy="56" r="40" fill="#FFF8D6" stroke="var(--ink)" stroke-width="3"/><path d="M98 70 L104 46 L110 62 L116 46 L122 70" fill="none" stroke="#C47F00" stroke-width="2.5"/>
  <rect x="90" y="96" width="40" height="44" fill="#B9C2CC" stroke="var(--ink)" stroke-width="3"/>${[104,114,124,134].map(y=>`<line x1="90" y1="${y}" x2="130" y2="${y}" stroke="var(--ink)" stroke-width="1.5"/>`).join('')}<path d="M100 140 L120 140 L114 154 L106 154z" fill="#6B6B6B" stroke="var(--ink)" stroke-width="2.5"/>
  ${T2(170,30,'ガラス',13)}${T2(176,122,'口金の 横',13)}<line x1="132" y1="118" x2="146" y2="118" stroke="var(--coral)" stroke-width="2"/>${T2(110,180,'口金の 下の でっぱり',13)}<line x1="110" y1="156" x2="110" y2="166" stroke="var(--coral)" stroke-width="2"/>`,{label:'豆電球'})}
/* ショート回路 */
function shortSVG(){return SV(260,150,`<rect x="80" y="80" width="100" height="40" rx="5" fill="#6FA8DC" stroke="var(--ink)" stroke-width="3"/><rect x="180" y="90" width="10" height="20" fill="#aaa" stroke="var(--ink)" stroke-width="2"/>${T2(168,106,'+',16)}${T2(92,106,'−',16)}
  <path d="M80 100 L40 100 L40 40 L220 40 L220 100 L190 100" fill="none" stroke="var(--ink)" stroke-width="4"/>${T2(130,30,'どう線だけ',13)}`,{label:'ショート回路'})}
/* スイッチつき回路 on:0/1 */
function switchSVG(on){return SV(260,170,`<rect x="80" y="120" width="100" height="36" rx="5" fill="#6FA8DC" stroke="var(--ink)" stroke-width="3"/><rect x="180" y="128" width="10" height="20" fill="#aaa" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="130" cy="36" r="18" fill="${on?'#FFE066':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/><path d="M80 138 L40 138 L40 36 L112 36 M148 36 L220 36 L220 80 M220 104 L220 138 L190 138" fill="none" stroke="var(--ink)" stroke-width="4"/>
  <circle cx="220" cy="80" r="4" fill="var(--ink)"/><circle cx="220" cy="104" r="4" fill="var(--ink)"/><line x1="220" y1="104" x2="${on?220:238}" y2="${on?80:84}" stroke="var(--coral)" stroke-width="5" stroke-linecap="round"/>${T2(212,92,'スイッチ',12,'var(--ink)','end')}`,{label:'スイッチ'})}
/* 色をぬった アルミかん */
function canSVG(){return SV(240,170,`<rect x="80" y="30" width="80" height="120" rx="10" fill="#E5484D" stroke="var(--ink)" stroke-width="3"/><ellipse cx="120" cy="30" rx="40" ry="8" fill="#C9D3DD" stroke="var(--ink)" stroke-width="3"/>${T2(120,96,'ジュース',14,'#fff')}
  <path d="M20 60 L84 70" stroke="var(--ink)" stroke-width="3"/><path d="M220 60 L156 70" stroke="var(--ink)" stroke-width="3"/>${T2(30,52,'どう線',12)}${T2(120,166,'明かりが つかない…',13,'var(--coral)')}`,{label:'アルミかん'})}
/* 台はかり（表じ） */
function tareSVG(v){return SV(220,120,`<rect x="20" y="40" width="180" height="60" rx="10" fill="#DDE3EA" stroke="var(--ink)" stroke-width="3"/><rect x="10" y="30" width="200" height="12" rx="4" fill="#B9C2CC" stroke="var(--ink)" stroke-width="2.5"/><rect x="66" y="56" width="88" height="30" rx="4" fill="#1B2A4A"/>${T2(110,78,`${v} g`,18,'#7CFC9A')}${T2(110,116,'まだ 何も のせていない',12)}`,{label:'はかり'})}
/* ゴムで走る車（のばす長さ） */
function rubberCarSVG(lab){return SV(320,120,`<line x1="10" y1="96" x2="310" y2="96" stroke="var(--ink)" stroke-width="2"/><line x1="230" y1="60" x2="230" y2="100" stroke="var(--coral)" stroke-width="4" stroke-dasharray="6 4"/>${T2(232,52,'目ひょう',12,'var(--coral)')}
  <rect x="50" y="64" width="52" height="20" rx="5" fill="var(--sea)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="62" cy="88" r="7" fill="var(--ink)"/><circle cx="90" cy="88" r="7" fill="var(--ink)"/><path d="M20 60 L20 90 M20 74 L50 74" stroke="var(--coral)" stroke-width="3"/>${lab?T2(160,30,lab,13):''}`,{label:'ゴムの車'})}
/* 太陽を かくした かげの図 */
function shadowNoSunSVG(tm){const d=DIRV[SUNPOS[tm][3]];return SV(240,250,`${compassBase()}<line x1="120" y1="120" x2="${120+d[0]*70}" y2="${120+d[1]*70}" stroke="#555" stroke-width="10" stroke-linecap="round" opacity=".6"/><circle cx="120" cy="120" r="7" fill="#B7895A" stroke="var(--ink)" stroke-width="2.5"/>${T2(120,104,'ぼう',12)}`,{label:'かげ'})}

