/* ---------- 理科のせつめい ---------- */
const EMO={モンシロチョウ:'🦋',アゲハ:'🦋',カブトムシ:'🪲',テントウムシ:'🐞',バッタ:'🦗',コオロギ:'🦗',アリ:'🐜'};
const bugIcon=n=>EMO[n]?Tx(EMO[n],34):`<g transform="translate(-21 -28) scale(.35)"><g transform="translate(-120 0) translate(120 0)">${insectArt()}</g></g>`;
const chip=(t,f)=>`<rect class="sh" x="-56" y="-17" width="112" height="34" rx="17" fill="${f||CP}" stroke="${CI}" stroke-width="2.5"/>`+Tx(t,15);

EX.plant=({part})=>{const s=SC(340,240),cx=170;
  s.add('soil',`<rect x="0" y="0" width="340" height="90" fill="#B7895A" opacity=".35"/><line x1="0" y1="0" x2="340" y2="0" stroke="${CI}" stroke-width="3"/>`,{y:150});
  s.add('root',`<g stroke="${CI}" stroke-width="3.5" fill="none" stroke-linecap="round"><path class="ln" d="M0 0 L0 55 M0 15 L-24 38 M0 24 L26 50 M0 38 L-14 66 M-24 38 L-36 52 M26 50 L36 66"/></g>`,{x:cx,y:150,s:0,o:0});
  s.add('stem',`<rect class="sh" x="-5" y="-92" width="10" height="92" rx="4" fill="${CG}" stroke="${CI}" stroke-width="2.5"/>`,{x:cx,y:150,sy:0});
  [[-22,-38,25],[24,-56,-25],[-20,-70,20]].forEach(([dx,dy,a],i)=>s.add('lf'+i,`<ellipse class="sh" cx="${dx>0?20:-20}" cy="0" rx="22" ry="9" transform="rotate(${a})" fill="${CG}" stroke="${CI}" stroke-width="2.5"/>`,{x:cx+(dx>0?3:-3),y:150+dy,s:0}));
  s.add('fl',[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*11}" cy="${Math.sin(a*Math.PI/180)*11}" r="9" fill="#FFB3C6" stroke="${CI}" stroke-width="2"/>`).join('')+`<circle r="7" fill="${CY}" stroke="${CI}" stroke-width="2"/>`,{x:cx,y:50,s:0});
  const lab=(id,t,x,y)=>s.add(id,`<rect x="-34" y="-15" width="68" height="30" rx="15" fill="${CA}" stroke="${CI}" stroke-width="2"/>`+Tx(t,16,'#fff'),{x,y,o:0,s:.4});
  lab('Ls','くき',cx+70,112);lab('Ll','葉',cx-82,96);lab('Lr','根',cx+70,190);lab('Lf','花',cx+64,48);
  s.step('植物の 体を、下から じゅんばんに 見ていこう。');
  s.step('土の上に、まっすぐ のびているのが「くき」。',{stem:{sy:1,u:1.4},Ls:{o:1,s:1,d:1}},'まっすぐのびる → くき');
  s.step('くきに ついているのが「葉」。',J(M([0,1,2].map(i=>'lf'+i),i=>({s:1,d:i*.3})),{Ll:{o:1,s:1,d:.8}}),'くきについている → 葉');
  s.step('土の中を 見てみよう。土の中に のびているのが「根」。根は 体をささえて、水を すうよ。',{root:{o:1,s:1,u:1.2},Lr:{o:1,s:1,d:1}},'土の中 → 根');
  if(part==='花')s.step('いちばん上に さいているのが「花」。',{fl:{s:1},Lf:{o:1,s:1,d:.5}},'いちばん上 → 花');
  const L={根:'Lr',くき:'Ls',葉:'Ll',花:'Lf'}[part];
  if(L)s.step(`だから、こたえは「${part}」！`,{[L]:{s:1.3}},`こたえ：${part}`);
  else s.step('ホウセンカも ヒマワリも、植物の体は「根・くき・葉」で できているよ。',{},'植物の体 = 根・くき・葉');
  return s};

function stageIcon(i){if(i===0)return `<ellipse rx="9" ry="6" fill="#8B5A2B" stroke="${CI}" stroke-width="2"/>`;
  let g=`<rect x="-3" y="${-14-i*8}" width="6" height="${14+i*8}" fill="${CG}" stroke="${CI}" stroke-width="2"/>`;
  g+=`<ellipse cx="-9" cy="${-14-i*8}" rx="9" ry="6" fill="#9BE09B" stroke="${CI}" stroke-width="2"/><ellipse cx="9" cy="${-14-i*8}" rx="9" ry="6" fill="#9BE09B" stroke="${CI}" stroke-width="2"/>`;
  if(i>=2)for(let k=0;k<Math.min(i,3);k++)g+=`<ellipse cx="${k%2?10:-10}" cy="${-10-k*8}" rx="9" ry="4" fill="${CG}" stroke="${CI}" stroke-width="1.8"/>`;
  if(i===3)g+=`<circle cy="${-42}" r="9" fill="#FFB3C6" stroke="${CI}" stroke-width="2"/>`;
  if(i===4)g+=`<ellipse cy="${-42}" rx="7" ry="10" fill="#7CBF5A" stroke="${CI}" stroke-width="2"/>`;
  return `<line x1="-26" y1="0" x2="26" y2="0" stroke="#B7895A" stroke-width="4"/>`+g}
EX.pgrow=({at})=>{const s=SC(340,190),X=i=>36+i*67;
  PGROW.forEach((n,i)=>{s.add('i'+i,stageIcon(i),{x:X(i),y:120,o:0,s:.5});s.add('t'+i,Tx(n.replace('が',''),12),{x:X(i),y:146,o:0});if(i)s.add('a'+i,Tx('→',18,'var(--soft)'),{x:X(i)-34,y:100,o:0})});
  s.add('pt',`<path d="M-9 0 L9 0 L0 12z" fill="${CA}" stroke="${CI}" stroke-width="2"/>`,{x:X(0),y:50,o:0});
  s.add('hl',B(64,140,CY,{rx:12,sw:0,op:.6}),{x:X(at)-32,y:20,o:0});s.o.unshift(s.o.pop());
  s.step('ホウセンカが 育つ ようすを、じゅんばんに 見ていこう。');
  const say=['まず「たね」を まくよ。','しばらくすると、「子葉」が 出てくる。さいしょの 葉だよ。','そのあと、子葉とは 形のちがう「葉」が どんどん ふえていく。くきも のびるよ。','大きく育つと、「花」が さく。','花のあとに「実」が できる。実の中には たねが あるよ。そのあと 植物は かれていく。'];
  PGROW.forEach((n,i)=>s.step(say[i],J({['i'+i]:{o:1,s:1},['t'+i]:{o:1},pt:{x:X(i),o:1}},i?{['a'+i]:{o:1}}:{}),`${i+1}. ${n}`));
  s.step(`□に 入るのは「${PGROW[at]}」！`,{hl:{o:.6},pt:{x:X(at)}},`こたえ：${PGROW[at]}`);return s};

EX.insect=({part})=>{const s=SC(340,230),cx=105;
  s.add('ab',`<ellipse class="sh" rx="19" ry="36" fill="#F4C27A" stroke="${CI}" stroke-width="3"/>`,{x:cx,y:150+40,o:0});
  s.add('th',`<ellipse class="sh" rx="15" ry="19" fill="#E9A54B" stroke="${CI}" stroke-width="3"/>`,{x:cx,y:96,o:0});
  s.add('hd',`<circle class="sh" r="14" fill="#C9822F" stroke="${CI}" stroke-width="3"/><circle cx="-7" cy="-3" r="3.5" fill="${CI}"/><circle cx="7" cy="-3" r="3.5" fill="${CI}"/>`,{x:cx,y:60-40,o:0});
  s.add('an',`<path class="ln" d="M-6 -10 Q-16 -26 -24 -32 M6 -10 Q16 -26 24 -32" fill="none" stroke="${CI}" stroke-width="3" stroke-linecap="round"/>`,{x:cx,y:60,o:0});
  const legs=[[-1,86,-20,-12],[-1,96,-24,4],[-1,106,-20,16],[1,86,20,-12],[1,96,24,4],[1,106,20,16]];
  legs.forEach(([sd,y,dx,dy],i)=>{s.add('lg'+i,`<path class="ln" d="M0 0 l${dx} ${dy} l${sd*8} ${dy>0?14:-12}" fill="none" stroke="${CI}" stroke-width="3.5" stroke-linecap="round"/>`,{x:cx+sd*12,y,o:0,s:.3});
    s.add('n'+i,`<circle r="11" fill="${CA}"/>`+Tx(i+1,13,'#fff'),{x:cx+sd*12+dx+sd*(sd<0?20:-2)-(sd>0?0:0),y:y+dy+(dy>0?24:-18),o:0})});
  const lab=(id,t,y)=>s.add(id,Ln(-60,0,-24,0,CA,2.5)+`<rect x="-24" y="-14" width="56" height="28" rx="14" fill="${CA}"/>`+Tx(t,15,'#fff',{x:4}),{x:cx+100,y,o:0});
  lab('Lh','頭',60);lab('Lt','むね',96);lab('La','はら',150);
  s.add('sp',spiderArt(0,0),{x:296,y:84,o:0,s:.8});s.add('spl',Tx('クモ：あし8本・体2つ',13,CA),{x:262,y:200,o:0});
  s.step('こん虫の 体を 見てみよう。',{hd:{y:60,o:1,u:1.1},ab:{y:150,o:1,u:1.1},th:{o:1}});
  s.step('こん虫の体は、3つの 部分に 分かれている。上から「頭」「むね」「はら」。',J({Lh:{o:1}},{Lt:{o:1,d:.6}},{La:{o:1,d:1.2}}),'体は3つ：頭・むね・はら');
  s.step('頭には、目や 口、それに「しょっかく」が あるよ。',{an:{o:1},hd:{s:1.12}},'頭：目・口・しょっかく');
  s.step('あしは「むね」から 出ている。左右に 3本ずつ。いっしょに 数えてみよう。',J({hd:{s:1},th:{s:1.12}},M(range(6).map(i=>'lg'+i),i=>({o:1,s:1,d:i*.35}))));
  s.step('1、2、3、4、5、6。あしは ぜんぶで 6本！',J({th:{s:1}},M(range(6).map(i=>'n'+i),i=>({o:1,d:i*.4}))),'あしは むね に 6本');
  if(part==='cmp')s.step('クモは どうかな？ あしは 8本、体は 2つ。だから クモは こん虫 では ないんだ。',J({sp:{o:1,s:1}},{spl:{o:1,d:.6}}),'クモ：あし8本・体2つ → こん虫ではない');
  const fin={頭:'こたえは「頭」！',むね:'こたえは「むね」！',はら:'こたえは「はら」！',あし:'こん虫は、むね に あしが 6本。',しょっかく:'こたえは「しょっかく」！',cmp:'体が 3つに分かれて、あしが 6本。これが こん虫の しるしだよ。'}[part];
  s.step(fin,part in{頭:1,むね:1,はら:1}?{[{頭:'Lh',むね:'Lt',はら:'La'}[part]]:{s:1.2}}:{},part==='cmp'?'こん虫 = 体3つ・あし6本':`こたえ：${part}`);return s};

EX.cycle=({bug,full})=>{const s=SC(340,210),X=[45,128,211,294],names=['たまご','よう虫','さなぎ','せい虫'];
  const icons=[`<ellipse rx="10" ry="13" fill="#FFF3B0" stroke="${CI}" stroke-width="2.5"/>`,
    [-18,-6,6,18].map(x=>`<circle cx="${x}" r="8" fill="#8BD17C" stroke="${CI}" stroke-width="2"/>`).join(''),
    `<path d="M0 -20 C14 -12 14 12 0 22 C-14 12 -14 -12 0 -20z" fill="#B8975A" stroke="${CI}" stroke-width="2.5"/>`,
    bugIcon(bug)];
  names.forEach((n,i)=>{s.add('c'+i,`<circle r="30" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`+icons[i],{x:X[i],y:90,o:0,s:.5});s.add('t'+i,Tx(n,15),{x:X[i],y:140,o:0});if(i)s.add('a'+i,Tx('→',20,'var(--soft)'),{x:(X[i]+X[i-1])/2,y:90,o:0})});
  s.add('x2',Ln(-26,-26,26,26,CA,5)+Ln(-26,26,26,-26,CA,5),{x:X[2],y:90,o:0});
  s.add('skip',`<path d="M0 0 Q83 -70 166 0" fill="none" stroke="${CA}" stroke-width="4" stroke-dasharray="7 6"/>`,{x:X[1],y:58,o:0});
  s.add('tok',`<circle r="9" fill="${CA}" stroke="${CI}" stroke-width="2"/>`,{x:X[0],y:44,o:0});
  s.step(`${bug}が どのように 育つか、見てみよう。`);
  s.step('はじめは「たまご」。',{c0:{o:1,s:1},t0:{o:1},tok:{o:1}},'たまご');
  s.step('たまごから かえると「よう虫」。えさを 食べて、皮をぬいで 大きくなるよ。',{c1:{o:1,s:1},t1:{o:1},a1:{o:1},tok:{x:X[1]}},'→ よう虫');
  if(full){s.step('よう虫は やがて 動かなくなり、「さなぎ」になる。',{c2:{o:1,s:1},t2:{o:1},a2:{o:1},tok:{x:X[2]}},'→ さなぎ');
    s.step('さなぎから 出てくると「せい虫」！',{c3:{o:1,s:1},t3:{o:1},a3:{o:1},tok:{x:X[3]}},'→ せい虫');
    s.step(`${bug}は、たまご → よう虫 → さなぎ → せい虫 と 育つんだね。`,{},'さなぎに なる こん虫')}
  else{s.step(`${bug}は、さなぎに ならないんだ。`,{c2:{o:.35,s:1},t2:{o:.35},x2:{o:1}});
    s.step('よう虫から、そのまま「せい虫」に なるよ。',{skip:{o:1},c3:{o:1,s:1},t3:{o:1},tok:{x:X[3]}},'さなぎに ならない');
    s.step(`${bug}は、たまご → よう虫 → せい虫 と 育つ。さなぎに ならない こん虫も いるんだね。`,{},`${bug}：たまご→よう虫→せい虫`)}
  return s};

EX.habitat=({who})=>{const h=HABITAT.find(x=>x[0]===who),s=SC(340,220),pl=shuffle(HABITAT).slice(0,3).filter(x=>x[0]!==who).slice(0,2).concat([h]);const order=shuffle(pl);
  order.forEach((x,i)=>s.add('p'+i,`<rect x="-70" y="-28" width="140" height="56" rx="14" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`+Tx(x[3],24,CI,{x:-46})+Tx(x[1],13,CI,{x:14}),{x:250,y:44+i*68}));
  const k=order.indexOf(h);s.add('w',HAB_EMO[who]?Tx(HAB_EMO[who],40):`<circle r="26" fill="${CY}" stroke="${CI}" stroke-width="2.5"/>`+Tx(who.slice(0,3),12),{x:60,y:110});s.add('wl',Tx(who,15),{x:60,y:150});
  s.step(`${who}は、どんな所に いるかな？`);
  s.step(`${who}が 何を 食べて、どんな所が すきか 考えよう。${h[2]}`,{},`${who}：${h[2].split('。')[0]}`);
  s.step(`だから、${h[1]}に よくいるんだ。`,{w:{x:200,y:44+k*68,s:.8,u:1.3},wl:{o:0},['p'+k]:{f:CY,s:1.04}},`${who} → ${h[1]}`);
  s.step('生き物は、食べ物や かくれる所と かかわって 生きているよ。');return s};

EX.shadow=({tm})=>{const s=SC(340,250),ox=50,P={朝:[206,150],昼:[120,222],夕方:[34,150]},R0={朝:-90,昼:0,夕方:90};
  s.add('base',compassBase(),{x:ox});s.add('sh',Ln(0,0,0,-70,'#666',10),{x:ox+120,y:120,r:-90,o:0});
  s.add('st',`<circle r="7" fill="#B7895A" stroke="${CI}" stroke-width="2.5"/>`,{x:ox+120,y:120});
  s.add('sun',sunIcon(0,0),{x:ox+P['朝'][0],y:P['朝'][1],o:0,s:.5});
  s.step('上から見た図だよ。上が 北、下が 南、右が 東、左が 西。まん中に ぼうを 立てたよ。');
  const go=(t,lab)=>{const [x,y]=P[t];const sd=SUNPOS[t][2],shd=SUNPOS[t][3];
    s.step(`${lab}、太陽は ${sd}に あるよ。`,{sun:{x:ox+x,y,o:1,s:1,u:1.4}},`${t}：太陽は ${sd}`);
    s.step(`かげは、太陽の 反対がわに できる。だから かげは ${shd}。`,{sh:{r:R0[t],o:1,u:1.2}},`${t}：かげは ${shd}`)};
  go('朝','朝');go('昼','昼に なると');go('夕方','夕方に なると');
  const fin=tm==='all'?'太陽は 東 → 南 → 西 と 動く。かげは その反対で、西 → 北 → 東 と 動くよ。':`${tm}は、太陽が ${SUNPOS[tm][2]}、かげは ${SUNPOS[tm][3]}。`;
  s.step(fin,tm==='all'?{}:{sun:{x:ox+P[tm][0],y:P[tm][1]},sh:{r:R0[tm]}},'太陽 東→南→西／かげ 西→北→東');return s};

EX.thermo=({v,cmp})=>{const s=SC(340,250);
  if(cmp){const tube=`<rect x="-8" y="-120" width="16" height="130" rx="8" fill="${CP}" stroke="${CI}" stroke-width="2.5"/><circle cy="16" r="11" fill="#E53950" stroke="${CI}" stroke-width="2.5"/>`;
    s.add('sun',sunIcon(0,0,18),{x:90,y:36});s.add('gA',`<rect x="-70" y="0" width="140" height="22" fill="#E8C07A" stroke="${CI}" stroke-width="2"/>`,{x:90,y:212});s.add('gB',`<rect x="-70" y="0" width="140" height="22" fill="#9C8F7A" stroke="${CI}" stroke-width="2"/>`,{x:250,y:212});
    s.add('roof',`<rect x="-80" y="0" width="160" height="14" fill="#666"/>`,{x:250,y:48});
    s.add('tA',tube,{x:90,y:190});s.add('tB',tube,{x:250,y:190});
    s.add('lA',`<rect x="-4" y="-104" width="8" height="104" fill="#E53950"/>`,{x:90,y:204,sy:.3});s.add('lB',`<rect x="-4" y="-104" width="8" height="104" fill="#E53950"/>`,{x:250,y:204,sy:.3});
    s.add('nA',Tx('日なた',16),{x:130,y:200});s.add('nB',Tx('日かげ',16),{x:290,y:200});
    s.step('日なたと 日かげの 地面に、温度計を さして くらべよう。');
    s.step('日なたは 日光が あたって、地面が あたためられる。温度が 上がっていくよ。',{lA:{sy:.9,u:2}},'日なた：日光で あたたまる');
    s.step('日かげは 日光が あたらないので、あまり 上がらない。',{lB:{sy:.4,u:1.5}},'日かげ：あまり 上がらない');
    s.step('日なたの 地面は、日かげより あたたかく、かわいていて、明るい。昼に なるほど、日なたは もっと あたたかくなるよ。',{},'日なた ＞ 日かげ');return s}
  const Y=t=>210-t*4.5,x0=120;let tk='';for(let t=0;t<=40;t++){const w=t%10?(t%5?6:10):16;tk+=`<line x1="12" y1="${Y(t)-210}" x2="${12+w}" y2="${Y(t)-210}" stroke="${CI}" stroke-width="${t%10?1.2:2.5}"/>`}
  s.add('tube',`<rect x="-10" y="${Y(42)-210}" width="20" height="${Y(0)-Y(42)+10}" rx="10" fill="${CP}" stroke="${CI}" stroke-width="3"/>`+tk+`<circle cy="14" r="14" fill="#E53950" stroke="${CI}" stroke-width="3"/>`,{x:x0,y:210});
  for(let t=0;t<=40;t+=10)s.add('L'+t,Tx(t,17),{x:x0+44,y:Y(t)});
  s.add('liq',`<rect x="-4" y="${-(v*4.5)}" width="8" height="${v*4.5}" fill="#E53950"/>`,{x:x0,y:210,sy:0});
  const tens=Math.floor(v/10)*10;s.add('ptr',`<path d="M0 0 L-12 -7 L-12 7z" fill="${CB}"/>`,{x:x0-16,y:Y(0),o:0});
  s.add('eye',Tx('👁',26),{x:x0-90,y:Y(v),o:0});s.add('el',Ln(0,0,74,0,CB,2.5,{dash:'5 5'}),{x:x0-76,y:Y(v),o:0});s.add('ans',Tx(`${v}℃`,28,CA),{x:x0+130,y:Y(v),o:0,s:.4});
  s.step('温度計の 読み方を やってみよう。下の 赤い ところに、えきが 入っているよ。');
  s.step('あたたまると、えきが 上へ のびていく。',{liq:{sy:1,u:2}});
  s.step(`まず 大きい 目もりで、10、20… と数える。えきの先は ${tens}より 上だね。`,J({ptr:{o:1,y:Y(tens),u:1.4}},tens?{['L'+tens]:{s:1.3}}:{}),`大きい目もり：${tens}`);
  if(v%10)s.step(`そこから 小さい 目もりを 1つずつ 数える。1目もりは 1度。${range(v%10).map(i=>tens+i+1).slice(-3).join('、')}。`,{ptr:{y:Y(v),u:1.4},['L'+tens]:{s:1}},`小さい目もり：あと${v%10}`);
  s.step('目は、えきの先と 同じ高さに して、まっすぐ よこから 見るよ。',{eye:{o:1},el:{o:1}});
  s.step(`だから ${v}度！`,{ans:{o:1,s:1}},`こたえ：${v}℃`);return s};

EX.mirror=({n})=>{const s=SC(340,240),sun=[40,34],wall=300,spot=[wall,120],MX=[[90,214],[150,224],[210,214]];
  s.add('sun',sunIcon(0,0,18),{x:sun[0],y:sun[1]});s.add('wall',`<rect x="0" y="0" width="16" height="220" fill="#ddd" stroke="${CI}" stroke-width="2"/>`,{x:wall,y:10});
  MX.slice(0,n).forEach(([x,y],i)=>{
    s.add('m'+i,`<rect x="-20" y="-5" width="40" height="10" fill="#BFE6F5" stroke="${CI}" stroke-width="2.5"/>`,{x,y,o:0});
    s.add('ri'+i,Ln(0,0,x-sun[0],y-5-sun[1],'#F2B807',4),{x:sun[0],y:sun[1],s:0,o:0});
    s.add('ro'+i,Ln(0,0,spot[0]-x,spot[1]-(y-5),'#F2B807',4),{x,y:y-5,s:0,o:0});
    s.add('sp'+i,`<ellipse rx="10" ry="26" fill="#FFE066" opacity=".55"/>`,{x:wall+2,y:spot[1],o:0})});
  const mm=n,more=range(n-1).map(i=>i+1);
  s.step('日光を かがみで はね返して、かべに あててみよう。');
  s.step('日光が かがみに あたると…',{m0:{o:1},ri0:{o:1,s:1,u:1}});
  s.step('はね返って、まっすぐ 進むよ。かべに 明るい所が できた。',{ro0:{o:1,s:1,u:1},sp0:{o:1,d:.8}},'はね返った光は まっすぐ進む');
  if(mm>1){s.step('かがみを ふやして、同じ所に 光を 重ねてみよう。',J(M(more.map(i=>'m'+i),i=>({o:1,d:i*.3})),M(more.map(i=>'ri'+i),i=>({o:1,s:1,d:.3+i*.3})),M(more.map(i=>'ro'+i),i=>({o:1,s:1,d:1+i*.3})),M(more.map(i=>'sp'+i),i=>({o:1,d:1.6+i*.3}))));
    s.step('重ねるほど、もっと 明るく なった！ 温度も 上がって、あたたかく なるよ。',{},'重ねるほど 明るく・あたたかい')}
  else s.step('かべに うつった光と かがみを 線で むすぶと、まっすぐ だね。',{},'光は まっすぐ 進む');
  return s};

EX.lens=({paper})=>{const s=SC(340,230);
  if(paper){s.add('sun',sunIcon(0,0,18),{x:170,y:30});s.add('pk',`<rect x="-50" y="-12" width="100" height="24" fill="#222" stroke="${CI}" stroke-width="2"/>`,{x:95,y:190});s.add('pw',`<rect x="-50" y="-12" width="100" height="24" fill="#fff" stroke="${CI}" stroke-width="2"/>`,{x:245,y:190});
    s.add('hk',Tx('あったか！',18,CA),{x:95,y:150,o:0,s:.4});s.add('hw',Tx('すこし',16,'var(--soft)'),{x:245,y:150,o:0});
    s.step('黒い紙と 白い紙に、同じように 日光を あてるよ。');s.step('しばらくすると、黒い紙のほうが あたたかく なる。',{hk:{o:1,s:1},hw:{o:1,d:.5}},'黒い紙が あたたまりやすい');s.step('黒い色は、日光を すいこんで あたたまりやすいんだ。');return s}
  s.add('sun',sunIcon(0,0,18),{x:170,y:26});s.add('rays',[-60,-30,0,30,60].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="50" stroke="#F2B807" stroke-width="3"/>`).join(''),{x:170,y:50});
  s.add('lens',`<ellipse rx="70" ry="10" fill="#BFE6F5" stroke="${CI}" stroke-width="3"/>`,{x:170,y:108});
  s.add('cone',`<path d="M-60 0 L-28 80 M60 0 L28 80" stroke="#F2B807" stroke-width="3" fill="none"/>`,{x:170,y:118,o:1});
  s.add('cone2',`<path d="M-60 0 L-6 80 M60 0 L6 80" stroke="#F2B807" stroke-width="3" fill="none"/>`,{x:170,y:118,o:0});
  s.add('paper',`<rect x="-110" y="0" width="220" height="10" fill="#fff" stroke="${CI}" stroke-width="2"/>`,{x:170,y:198});
  s.add('spot',`<ellipse rx="30" ry="6" fill="#FFE066"/>`,{x:170,y:198,o:1});s.add('spot2',`<ellipse rx="6" ry="3" fill="#FFFBE0"/><ellipse rx="9" ry="4" fill="none" stroke="#FF8A00" stroke-width="3"/>`,{x:170,y:198,o:0});
  s.add('hot',Tx('あつい！',18,CA),{x:250,y:180,o:0,s:.4});
  s.step('虫めがねで 日光を 集めて、紙に あててみよう。（太陽を 直せつ 見ては だめだよ）');
  s.step('いまは 光の当たっている所が 大きいね。少し 明るいくらい。',{spot:{s:1.05}},'大きい：少し明るい');
  s.step('虫めがねを 動かして、光を 小さく 集めると…',{cone:{o:0},cone2:{o:1},spot:{o:0},spot2:{o:1,s:1}});
  s.step('とても 明るく、あつく なった！ 小さく 集めるほど、明るく あつく なるんだ。',{hot:{o:1,s:1}},'小さく集める：明るく あつい');return s};

EX.sound=({m})=>{const s=SC(340,230);
  if(m==='tel'){s.add('c1',`<path d="M-18 -22 L18 -22 L12 22 L-12 22z" fill="${CY}" stroke="${CI}" stroke-width="2.5"/>`,{x:50,y:110,r:-90});s.add('c2',`<path d="M-18 -22 L18 -22 L12 22 L-12 22z" fill="${CY}" stroke="${CI}" stroke-width="2.5"/>`,{x:290,y:110,r:90});
    s.add('str',Ln(0,0,196,0,CI,2.5),{x:72,y:110});s.add('flow',`<line x1="0" y1="0" x2="196" y2="0" class="flow" stroke="${CA}" stroke-width="5" stroke-dasharray="6 14"/>`,{x:72,y:110,o:0});
    s.add('fz',`<line x1="0" y1="0" x2="80" y2="0" class="flow" stroke="${CA}" stroke-width="5" stroke-dasharray="6 14"/>`,{x:72,y:110,o:0});
    s.add('fin',Tx('✋',30),{x:170,y:94,o:0,s:.4});s.add('ear',Tx('👂',28),{x:300,y:160,o:0});s.add('q',Tx('…きこえない',15,CA),{x:280,y:190,o:0});
    s.step('糸電話で 話してみよう。');s.step('声で コップが ふるえ、そのふるえが 糸を つたわって、むこうの コップを ふるわせる。',{flow:{o:1},ear:{o:1}},'ふるえが 糸を つたわる');
    s.step('糸を 指で つまむと…',{fin:{o:1,s:1},flow:{o:0},fz:{o:1}});s.step('ふるえが そこで 止まって、聞こえなくなる！',{q:{o:1}},'つまむと ふるえが止まる');
    s.step('音は ふるえで つたわる。糸を ぴんと はると、よく つたわるよ。');return s}
  const drum=`<ellipse rx="70" ry="16" fill="#F7E3C0" stroke="${CI}" stroke-width="3"/><path d="M-70 0 L-70 60 Q0 80 70 60 L70 0" fill="#E5484D" stroke="${CI}" stroke-width="3"/>`;
  s.add('dr',drum,{x:170,y:130});s.add('v1',`<g class="vibA"><ellipse rx="66" ry="13" fill="none" stroke="${CA}" stroke-width="2.5"/></g>`,{x:170,y:130,o:0});
  s.add('v2',`<g class="vibB"><ellipse rx="66" ry="13" fill="none" stroke="${CA}" stroke-width="3"/></g>`,{x:170,y:130,o:0});
  s.add('bead',`<g class="vibA"><circle r="5" fill="${CB}"/><circle cx="20" r="5" fill="${CB}"/><circle cx="-24" r="5" fill="${CB}"/></g>`,{x:170,y:120,o:0});
  s.add('bead2',`<g class="vibB"><circle r="5" fill="${CB}"/><circle cx="20" r="5" fill="${CB}"/><circle cx="-24" r="5" fill="${CB}"/></g>`,{x:170,y:120,o:0});
  s.add('w1',`<g class="pulse">${[0,1,2].map(i=>`<path d="M${20+i*16} -14 Q${30+i*16} 0 ${20+i*16} 14" fill="none" stroke="${CB}" stroke-width="3"/>`).join('')}</g>`,{x:250,y:90,o:0});
  s.add('w2',`<g class="pulse">${[0,1,2].map(i=>`<path d="M${20+i*22} -26 Q${36+i*22} 0 ${20+i*22} 26" fill="none" stroke="${CB}" stroke-width="5"/>`).join('')}</g>`,{x:250,y:90,o:0});
  s.add('lab',Tx('',18,CI),{x:170,y:30,o:0});
  s.step('たいこの かわの上に、小さな ビーズを のせて たたいてみよう。',{bead:{o:1}});
  s.step('トンと 小さく たたくと… ビーズが 小さく ゆれた。かわが ふるえているんだ。小さな音が 出るよ。',{v1:{o:1},w1:{o:1},lab:{o:1,t:'小さな音'}},'小さな音：ふるえが小さい');
  if(m!=='vib')s.step('ドン！と 強く たたくと… ビーズが 大きく はねた。大きな音が 出るよ。',{v1:{o:0},v2:{o:1},bead:{o:0},bead2:{o:1},w1:{o:0},w2:{o:1},lab:{t:'大きな音'}},'大きな音：ふるえが大きい');
  s.step(m==='vib'?'音が 出ている物は、ふるえているんだ。':'大きな音ほど ふるえが大きく、小さな音ほど ふるえが小さいよ。',{},'音が出る物は ふるえている');return s};

EX.magnet=({m,yes,no,p1,p2})=>{const s=SC(340,220);
  if(m==='pole'){const same=p1===p2;const L=p1==='N'?'S':'N';
    s.add('A',magnetArt(0,0,L),{x:30,y:90});s.add('B',magnetArt(0,0,p2),{x:230,y:90});
    s.add('ar',Tx(same?'← →':'→ ←',26,CA),{x:170,y:70,o:0});
    s.add('note',Tx('ちがう極は 引き合う／同じ極は しりぞけ合う',14,CI),{x:170,y:180,o:0});
    s.step(`左の じしゃくの ${p1}極と、右の じしゃくの ${p2}極を 近づけるよ。`,{A:{x:60},B:{x:200}});
    s.step(same?`どちらも ${p1}極。同じ極どうしだね。`:`${p1}極と ${p2}極。ちがう極どうしだね。`,{ar:{o:1}});
    s.step(same?'同じ極どうしは… おしかえして はなれていく！ これが「しりぞけ合う」。':'ちがう極どうしは… ぴたっと くっついた！ これが「引き合う」。',same?{A:{x:10,u:.7},B:{x:250,u:.7}}:{A:{x:90,u:.6},B:{x:170,u:.6}},same?'同じ極 → しりぞけ合う':'ちがう極 → 引き合う');
    s.step('N極と S極は 引き合い、N極どうし、S極どうしは しりぞけ合うよ。',{note:{o:1}});return s}
  const items=shuffle([...new Set([yes,...no])]).slice(0,4),pos=i=>[50+i*80,190];
  s.add('mg',`<g transform="rotate(90)">${magnetArt(-40,-14,'N')}</g>`,{x:30,y:60});
  items.forEach((t,i)=>s.add('it'+i,`<rect class="sh" x="-38" y="-16" width="76" height="32" rx="10" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`+Tx(t.length>6?t.slice(0,6)+'…':t,12),{x:pos(i)[0],y:pos(i)[1]}));
  s.step('じしゃくを 近づけて、引きつけられるか しらべよう。');
  items.forEach((t,i)=>{const ok=MAG_YES.includes(t);
    s.step(`${t}に 近づけると…`,{mg:{x:pos(i)[0],y:110,u:.9}});
    s.step(ok?`くっついた！ ${t}は 鉄で できているよ。`:`つかない。${MAG_TRAP[t]||t+'は 鉄ではないよ。'}`,ok?{['it'+i]:{y:146,f:CY,u:.4}}:{['it'+i]:{f:'#E6ECF2'}},ok?`${t} → つく（鉄）`:`${t} → つかない`)});
  s.step('じしゃくに 引きつけられるのは、鉄で できた物 だけ。アルミや どうは つかないよ。',{},'じしゃくに つくのは 鉄');return s};

const CIRC_SAY={ok:'＋きょくから 出て、豆電球を通り、−きょくに もどる。1つの「わ」に なっているね。',same:'2本とも ＋きょくに つながっている。−きょくに もどる道が ないね。',gap:'どう線が とちゅうで 切れている。「わ」に なっていないね。',side:'どう線が 電池の よこに ついている。きょくに つながって いないね。'};
const CIRC_X={gap:[14,79],same:[30,97],side:[40,90]};
EX.circuit=({kinds})=>{const n=kinds.length,big=n===1,sc=big?2:1,W=112*sc,x0=(340-W*n)/2,s=SC(340,big?250:170);
  kinds.forEach((k,i)=>{const ox=x0+i*W;s.add('c'+i,`<g transform="scale(${sc})">${circuitArt(k,0,0,0)}</g>`,{x:ox,y:10});
    s.add('L'+i,`<g transform="scale(${sc})">${circuitArt(k,0,0,1)}${k==='ok'?`<path class="flow" d="M86 97 L98 97 L98 64 L62 50 L48 50 L14 64 L14 97 L30 97" fill="none" stroke="#F2B807" stroke-width="3" stroke-dasharray="4 8"/>`:''}</g>`,{x:ox,y:10,o:0});
    if(n>1)s.add('lb'+i,Tx('アイウエ'[i],18),{x:ox+55*sc,y:big?240:156});
    if(CIRC_X[k])s.add('x'+i,`<g transform="scale(${sc})"><circle r="10" fill="none" stroke="${CA}" stroke-width="3"/><path d="M-6 -6 L6 6 M-6 6 L6 -6" stroke="${CA}" stroke-width="3"/></g>`,{x:ox+CIRC_X[k][0]*sc,y:10+CIRC_X[k][1]*sc,o:0,s:.4});
    s.add('h'+i,B(W-6,(big?230:150),CY,{rx:12,sw:0,op:.45}),{x:ox+3,y:2,o:0})});
  s.o.sort((a,b)=>(a.id[0]==='h'?0:1)-(b.id[0]==='h'?0:1));
  s.step('かん電池、豆電球、どう線で 明かりを つけるよ。電気の通り道を 指で たどってみよう。');
  kinds.forEach((k,i)=>{const nm=n>1?`${'アイウエ'[i]}は… `:'';
    s.step(nm+CIRC_SAY[k],J(M(range(n).map(j=>'h'+j),j=>({o:j===i?.45:0})),k==='ok'?{['L'+i]:{o:1},['c'+i]:{o:0}}:{['x'+i]:{o:1,s:1}}),`${n>1?'アイウエ'[i]+'：':''}${k==='ok'?'わになっている → つく':'わになっていない → つかない'}`)});
  s.step('電気の通り道が 1つの「わ」に なっているとき（回路）だけ、明かりが つくんだ。',M(range(n).map(j=>'h'+j),()=>({o:0})),'回路 = 1つのわ');return s};

EX.conduct=({items})=>{const s=SC(340,240),sc=1.6,cx=170-56*sc;
  s.add('cr',`<g transform="scale(${sc})">${circuitArt('gap',0,0,0)}</g>`,{x:cx,y:4});s.add('lit',`<g transform="scale(${sc})">${circuitArt('gap',0,0,1)}</g>`,{x:cx,y:4,o:0});
  const gx=cx+14*sc,gy=4+79*sc,P=i=>[60+i*75,222];
  items.slice(0,3).forEach((t,i)=>s.add('it'+i,`<rect class="sh" x="-34" y="-14" width="68" height="28" rx="10" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`+Tx(t.length>6?t.slice(0,6)+'…':t,11),{x:P(i)[0],y:P(i)[1]}));
  s.add('mk',`<circle r="12" fill="none" stroke="${CA}" stroke-width="3"/>`,{x:gx,y:gy,o:0});
  s.step('どう線の とちゅうを あけて、そこに 物を はさんでみよう。明かりが つけば、電気を 通す物だよ。',{mk:{o:1}});
  items.slice(0,3).forEach((t,i)=>{const ok=CON_YES.includes(t);
    s.step(`${t}を はさむと…`,{['it'+i]:{x:gx+30,y:gy,s:.8},mk:{o:0}});
    s.step(ok?`明かりが ついた！ ${t}は 金ぞく だから 電気を通す。`:`つかない。${t}は 電気を 通さない。`,ok?{lit:{o:1},['it'+i]:{f:CY}}:{['it'+i]:{f:'#E6ECF2'}},ok?`${t} → 通す`:`${t} → 通さない`);
    s.step('もとに もどして、つぎを しらべよう。',{lit:{o:0},['it'+i]:{x:P(i)[0],y:P(i)[1],s:1}})});
  s.st.pop();s.step('鉄・どう・アルミニウムなどの 金ぞくは 電気を通す。木や プラスチック、ガラス、紙は 通さないよ。',{},'金ぞく → 電気を通す');return s};

EX.scale=({w,how,kind})=>{const s=SC(340,230),unit=how==='しゃがむ'?'kg':'g';
  s.add('sc',`<rect x="-80" y="0" width="160" height="40" rx="8" fill="#DDE3EA" stroke="${CI}" stroke-width="3"/><rect x="-90" y="-8" width="180" height="10" rx="4" fill="#B9C2CC" stroke="${CI}" stroke-width="2.5"/><rect x="-36" y="10" width="72" height="24" rx="4" fill="#1B2A4A"/>`,{x:170,y:170});
  s.add('disp',Tx('0',17,'#7CFC9A'),{x:170,y:192});s.add('u',Tx(unit,13,'#7CFC9A'),{x:198,y:192});
  if(kind){const M3=[['鉄','#8E99A4','約210g'],['木','#C9A36B','約15g'],['発ぽうスチロール','#F4F6F8','約1g']];
    M3.forEach(([n,f],i)=>s.add('b'+i,`<rect class="sh" x="-22" y="-44" width="44" height="44" fill="${f}" stroke="${CI}" stroke-width="2.5"/>`+Tx(n.slice(0,4),11,CI,{y:-56}),{x:70+i*100,y:110}));
    s.step('同じ大きさの 鉄・木・発ぽうスチロールを、1つずつ はかってみよう。',{disp:{t:'0'},u:{t:''}});
    M3.forEach(([n,,g],i)=>s.step(`${n}は… ${g}。`,J(M(range(3).map(j=>'b'+j),j=>j===i?{x:170,y:160}:{x:70+j*100,y:110}),{disp:{t:g.replace('約','').replace('g','')},u:{t:'g'}}),`${n}：${g}`));
    s.step('同じ大きさでも、物によって 重さは ちがう。鉄が いちばん 重いね。',M(range(3).map(j=>'b'+j),j=>({x:70+j*100,y:110})));return s}
  const body=how==='しゃがむ'?Tx('🧍',56):`<ellipse class="sh" rx="34" ry="26" fill="#E9A54B" stroke="${CI}" stroke-width="3"/>`;
  s.add('c',body,{x:170,y:90});
  const pieces=[[-44,0],[-15,0],[15,0],[44,0]];pieces.forEach(([dx],i)=>s.add('p'+i,`<ellipse rx="13" ry="10" fill="#E9A54B" stroke="${CI}" stroke-width="2.5"/>`,{x:170+dx,y:155,o:0}));
  const what=how==='しゃがむ'?'体':'ねん土';
  s.step(`${what}を はかりに のせよう。`,{c:{y:how==='しゃがむ'?130:142,u:1},disp:{t:String(w)}},`はじめ：${w}${unit}`);
  if(how==='しゃがむ')s.step('こんどは しゃがんでみるよ。',{c:{sy:.7,y:146}});
  else if(how.includes('分け'))s.step('小さく 4つに 分けて、ぜんぶ はかりに のせるよ。',J({c:{o:0,s:.5}},M(range(4).map(i=>'p'+i),i=>({o:1,d:i*.15}))));
  else s.step(`ねん土の 形を かえて、${how}。`,{c:{sx:2,sy:.45,y:156,u:1.2}});
  s.step(`はかりの 数字は… ${w}${unit}！ かわらない。`,{disp:{s:1.2}},`形をかえても：${w}${unit}`);
  s.step('形を かえても、分けても、ふやしたり へらしたり しなければ、重さは かわらないよ。',{disp:{s:1}});return s};

EX.rubber=({a,b,m})=>{const s=SC(340,220),car=`<rect x="-26" y="-16" width="52" height="20" rx="5" fill="${CB}" stroke="${CI}" stroke-width="2.5"/><circle cx="-14" cy="6" r="7" fill="${CI}"/><circle cx="14" cy="6" r="7" fill="${CI}"/>`+(m==='wind'?`<path d="M0 -16 L0 -46 L22 -20z" fill="#fff" stroke="${CI}" stroke-width="2"/>`:'');
  const wind=m==='wind',L1=wind?'弱':`${a}cm`,L2=wind?'強':`${b}cm`,d1=110,d2=250;
  ['A','B'].forEach((k,i)=>{const y=i?170:90;s.add('ln'+k,Ln(0,0,300,0,'var(--soft)',2,{dash:'4 6'}),{x:30,y:y+12});s.add('car'+k,car,{x:40,y});s.add('tag'+k,Tx(i?L2:L1,15,CI,{a:'start'}),{x:4,y:y-30});s.add('fl'+k,Tx('🚩',22),{x:40+(i?d2:d1),y:y-26,o:0})});
  if(wind){s.add('fanA',Tx('🌬️',22),{x:12,y:84,o:0});s.add('fanB',Tx('🌬️',34),{x:8,y:164,o:0})}
  else{s.add('rA',Ln(0,0,a*2,0,CA,4),{x:16,y:90,o:0});s.add('rB',Ln(0,0,b*2,0,CA,4),{x:16,y:170,o:0})}
  s.step(wind?'車に 風を あてて、走るきょりを くらべよう。上は 弱い風、下は 強い風。':`わゴムを のばして 車を 走らせよう。上は ${a}cm、下は ${b}cm のばすよ。`,wind?{fanA:{o:1},fanB:{o:1}}:{rA:{o:1},rB:{o:1}});
  s.step(`${L1}だと… ここまで 走った。`,{carA:{x:40+d1,u:1.2},flA:{o:1,d:1.1}},`${L1}：ちかい`);
  s.step(`${L2}だと… もっと 遠くまで 走った！`,{carB:{x:40+d2,u:1.6},flB:{o:1,d:1.5}},`${L2}：遠い`);
  s.step(wind?'風が 強いほど、物を 動かす はたらきが 大きく なるよ。':'わゴムを 長く のばすほど、物を 動かす はたらきが 大きく なるよ。');return s};

