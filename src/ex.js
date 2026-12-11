/* ========== せつめい（モーショングラフィック） ========== */
const CA='var(--coral)',CB='var(--sea)',CY='var(--sand)',CG='var(--leaf)',CP='var(--paper)',CI='var(--ink)';
const PN=['一','十','百','千','一万','十万','百万','千万'];
const range=n=>Array.from({length:Math.max(0,n)},(_,i)=>i);
const digs=n=>[...String(n)].reverse().map(Number);
const UR={km:'キロメートル',mm:'ミリメートル',cm:'センチメートル',mL:'ミリリットル',dL:'デシリットル',kg:'キログラム',m:'メートル',L:'リットル',g:'グラム',t:'トン'};
function sayify(s){return String(s).replace(/<[^>]+>/g,'')
  .replace(/(\d+)\/(\d+)/g,(_,a,b)=>`${b}ぶんの${a}`)
  .replace(/(\d)\s*(km|mm|cm|mL|dL|kg|m|L|g|t)(?![a-zA-Z])/g,(_,d,u)=>d+UR[u])
  .replace(/(^|[^a-zA-Z])(km|mm|cm|mL|dL|kg|L)(?![a-zA-Z])/g,(_,p,u)=>p+UR[u])
  .replace(/(^|[、。\s「])(m|g|t)(?=[、。\s」]|$)/g,(_,p,u)=>p+UR[u])
  .replace(/×/g,'かける').replace(/÷/g,'わる').replace(/\+/g,'たす').replace(/−/g,'ひく').replace(/=/g,'は').replace(/□/g,'しかく').replace(/●/g,'まる').replace(/『|』/g,'')}
/* 形（すべて自分の原点まわりに描く） */
const D=(r,f,o={})=>`<circle class="sh" r="${r}" fill="${f}" stroke="${o.s||CI}" stroke-width="${o.sw==null?2:o.sw}"/>`;
const B=(w,h,f,o={})=>`<rect class="sh" x="${o.c?-w/2:0}" y="${o.c||o.cy?-h/2:0}" width="${Math.max(w,0)}" height="${h}" rx="${o.rx||0}" fill="${f}" stroke="${o.s||CI}" stroke-width="${o.sw==null?2.5:o.sw}"${o.op!=null?` opacity="${o.op}"`:''}/>`;
const Tx=(s,z,c,o={})=>`<text class="tx" x="${o.x||0}" y="${o.y||0}" text-anchor="${o.a||'middle'}" dominant-baseline="central" font-size="${z||22}" font-weight="900" fill="${c||CI}">${s}</text>`;
const Ln=(x1,y1,x2,y2,c,w,o={})=>`<line class="ln" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||CI}" stroke-width="${w||3}" stroke-linecap="round"${o.dash?` stroke-dasharray="${o.dash}"`:''}/>`;
/* シーン */
function SC(w,h){const s={w,h,o:[],st:[]};
  s.add=(id,svg,init)=>{s.o.push({id,svg,init:Object.assign({x:0,y:0,r:0,s:1,sx:1,sy:1,o:1},init||{})});return s};
  s.step=(c,set,memo)=>{s.st.push({c,set:set||{},memo});return s};return s}
const M=(ids,fn)=>{const o={};ids.forEach((id,i)=>{const v=fn(i,id);if(v)o[id]=v});return o};
const J=(...a)=>{const o={};a.forEach(x=>{for(const k in x)o[k]=Object.assign({},o[k]||{},x[k])});return o};

/* ---------- 1年 ---------- */
const EX={};
function tenCells(s,x0,y0,z){const p=i=>[x0+(i%5)*z+z/2,y0+Math.floor(i/5)*z+z/2];for(let i=0;i<10;i++){const [x,y]=p(i);s.add('c'+i,B(z,z,CP,{c:1}),{x,y})}return p}
EX.make10=({n})=>{const s=SC(340,150),p=tenCells(s,45,20,50),e=10-n;
  range(n).forEach(i=>s.add('d'+i,D(17,CA),{x:p(i)[0],y:p(i)[1]-80,o:0}));
  range(e).forEach(j=>s.add('e'+j,D(17,CY)+Tx(j+1,18),{x:p(n+j)[0],y:p(n+j)[1],o:0,s:.3}));
  s.step('これは 10のまとまりの 箱。マスが 10こ あるよ。');
  s.step(`赤い●を 入れていくよ。ぜんぶで ${n}こ。`,M(range(n).map(i=>'d'+i),i=>({y:p(i)[1],o:1,d:i*.15})),`赤い●：${n}こ`);
  s.step('あいている マスを、1つずつ 数えてみよう。',M(range(e).map(j=>'e'+j),j=>({o:1,s:1,d:j*.5})));
  s.step(`あいている マスは ${e}こ。${n}こに あと ${e}こで、箱が いっぱいに なるね。`,{},`あいているマス：${e}こ`);
  s.step(`${n} と ${e} で ちょうど 10。だから □ は ${e}。`,{},`${n} と ${e} で 10`);return s};
EX.add10=({a,b})=>{const c=10-a,r=b-c,s=SC(340,240),p=tenCells(s,45,16,50),bx=j=>48+j*30;
  range(c).forEach(j=>s.add('h'+j,B(42,42,CY,{c:1,sw:0,rx:8}),{x:p(a+j)[0],y:p(a+j)[1],o:0}));
  range(a).forEach(i=>s.add('a'+i,D(17,CA),{x:p(i)[0],y:p(i)[1]-80,o:0}));
  range(b).forEach(j=>s.add('b'+j,D(12,CB),{x:bx(j),y:170}));
  s.add('lc',Tx(`${c}こ`,17,CI),{x:(bx(0)+bx(c-1))/2-8,y:200,o:0});s.add('lr',Tx(`${r}こ`,17,CI),{x:(bx(c)+bx(b-1))/2+20,y:200,o:0});
  s.add('ten',Tx('10',34,CA),{x:318,y:66,o:0,s:.3});s.add('rl',Tx(`${r}`,30,CB),{x:310,y:170,o:0,s:.3});
  s.step(`${a} + ${b} を、10のまとまりの 箱を つかって 考えるよ。`,M(range(a).map(i=>'a'+i),i=>({y:p(i)[1],o:1,d:i*.1})),`赤い●：${a}こ　青い●：${b}こ`);
  s.step(`赤い●が 箱に ${a}こ。あいている マスは ${c}こ だね。`,M(range(c).map(j=>'h'+j),j=>({o:.7,d:j*.2})));
  s.step(`青い●の ${b}こを、箱に 入る ${c}こ と、のこりの ${r}こ に わけよう。`,J(M(range(b).map(j=>'b'+j),j=>({x:j<c?bx(j)-8:bx(j)+20})),{lc:{o:1},lr:{o:1}}),`${b} を ${c} と ${r} に わける`);
  s.step(`${c}こを 箱に 入れるよ。`,J(M(range(c).map(j=>'b'+j),j=>({x:p(a+j)[0],y:p(a+j)[1],s:1.3,d:j*.25})),M(range(c).map(j=>'h'+j),()=>({o:0})),{lc:{o:0}}));
  s.step('箱が いっぱいに なった！ これで 10。',{ten:{o:1,s:1}},`${a} + ${c} = 10`);
  s.step(`のこりの 青い●は ${r}こ。`,J(M(range(r).map(j=>'b'+(c+j)),()=>({s:1.12})),{lr:{o:0},rl:{o:1,s:1}}));
  s.step(`10 と ${r} で ${10+r}。だから ${a} + ${b} = ${a+b}。`,{},`${a} + ${b} = ${a+b}`);return s};
EX.sub10=({a,b})=>{const o=a-10,s=SC(340,230),p=tenCells(s,45,16,50);
  range(10).forEach(i=>s.add('a'+i,D(17,CA),{x:p(i)[0],y:p(i)[1]}));range(o).forEach(j=>s.add('o'+j,D(13,CB),{x:60+j*30,y:170}));
  s.add('lt',Tx('10',30,CA),{x:310,y:66,o:0});s.add('lr',Tx('',30,CA),{x:310,y:66,o:0,s:.3});
  s.step(`${a} − ${b} を 考えるよ。${a} は、10のまとまりが 1つ と、ばらが ${o}こ。`,{lt:{o:1}},`${a} は 10 と ${o}`);
  s.step(`ばらの ${o}こ から ${b}こ は ひけないね。${o} のほうが 小さい。`,M(range(o).map(j=>'o'+j),()=>({s:1.25})));
  s.step(`だから、10のまとまり から ${b}こ とるよ。`,J(M(range(b).map(k=>'a'+(9-k)),k=>({y:-40,o:0,d:k*.15})),M(range(o).map(j=>'o'+j),()=>({s:1})),{lt:{o:0}}));
  s.step(`10 − ${b} = ${10-b}。箱には ${10-b}こ のこったよ。`,{lr:{o:1,s:1,t:String(10-b)}},`10 − ${b} = ${10-b}`);
  s.step(`のこった ${10-b}こ と、ばらの ${o}こ を あわせよう。`,J(M(range(o).map(j=>'o'+j),j=>({y:150,s:1.2,d:j*.1}))));
  s.step(`${10-b} + ${o} = ${a-b}。だから ${a} − ${b} = ${a-b}。`,{},`${a} − ${b} = ${a-b}`);return s};

/* ---------- 九九 ---------- */
EX.kuku=({a,b})=>{const sp=26,s=SC(340,Math.max(90,30+b*sp)),X=c=>40+c*sp,Y=r=>24+r*sp;
  for(let r=0;r<b;r++){for(let c=0;c<a;c++)s.add(`d${r}_${c}`,D(10,CA),{x:X(c)+40,y:Y(r),o:0});s.add('t'+r,Tx((r+1)*a,18,'var(--soft)',{a:'start'}),{x:X(a)+6,y:Y(r),o:0})}
  const row=(r,dl)=>J(M(range(a).map(c=>`d${r}_${c}`),c=>({x:X(c),o:1,d:dl+c*.04})),{['t'+r]:{o:1,d:dl+.3}});
  s.step(`${a} × ${b} は、「${a}こ ずつ が ${b}つ分」 という いみ だよ。`);
  s.step(`まず 1つ分。${a}こ ならべたよ。`,row(0,0),`1つ分 = ${a}こ`);
  if(b>1){let set={};for(let r=1;r<b;r++)Object.assign(set,row(r,(r-1)*.55));
    s.step(`2つ分、3つ分… と ふやしていくと、${a}こずつ ふえていくね。${range(Math.min(b,4)).map(i=>(i+1)*a).join('、')}${b>4?'…':''}`,set)}
  s.step(`${b}つ分で ${a*b}こ。`,{['t'+(b-1)]:{s:1.4}},`${b}つ分 = ${a*b}こ`);
  s.step(`${a} × ${b} = ${a*b}。${a}のだんは、答えが ${a}ずつ ふえるんだよ。`,{},`${a} × ${b} = ${a*b}`);return s};
EX.commute=({a,b})=>{const sp=24,s=SC(340,250),g=[];for(let r=0;r<b;r++)for(let c=0;c<a;c++)g.push(`<circle cx="${(c-(a-1)/2)*sp}" cy="${(r-(b-1)/2)*sp}" r="9" class="sh" fill="${CA}" stroke="${CI}" stroke-width="2"/>`);
  s.add('g',g.join(''),{x:170,y:125,o:0,s:.6});
  s.step(`${a} × ${b} は、${a}こずつ が ${b}れつ。`,{g:{o:1,s:1}},`${a} × ${b}：${a}こが ${b}れつ`);
  s.step('この●を、まとめて くるっと 回してみるよ。',{g:{r:90}});
  s.step(`こんどは、${b}こずつ が ${a}れつ に なった。${b} × ${a} だね。`,{},`${b} × ${a}：${b}こが ${a}れつ`);
  s.step(`回しただけ だから、●の数は かわらない。だから ${a} × ${b} = ${b} × ${a}。□ は ${a}。`,{},`${a} × ${b} = ${b} × ${a}`);return s};
EX.plusone=({a,b})=>{const sp=24,s=SC(340,30+b*sp),X=c=>40+c*sp,Y=r=>22+r*sp;
  for(let r=0;r<b;r++)for(let c=0;c<a;c++)s.add(`d${r}_${c}`,D(9,r===b-1?CB:CA),{x:X(c),y:Y(r),o:r<b-1?1:0,...(r===b-1?{x:X(c)+260}:{})});
  s.add('lb',Tx(`+${a}`,24,CB,{a:'start'}),{x:X(a)+10,y:Y(b-1),o:0});
  s.step(`${a} × ${b-1} は、${a}こずつ が ${b-1}れつ。`,{},`${a} × ${b-1} = ${a*(b-1)}`);
  s.step(`${a} × ${b} は、そこに もう 1れつ ふえるよ。`,M(range(a).map(c=>`d${b-1}_${c}`),c=>({x:X(c),o:1,d:c*.08})));
  s.step(`ふえたのは ${a}こ。`,{lb:{o:1}});
  s.step(`だから ${a} × ${b} は、${a} × ${b-1} より ${a} 大きい。□ は ${a}。`,{},`${a} × ${b} = ${a} × ${b-1} + ${a}`);return s};
EX.zero=({a,z})=>{const left=z.startsWith('0'),n=Math.min(a,5),s=SC(340,150);
  range(n).forEach(i=>s.add('p'+i,`<ellipse class="sh" rx="26" ry="10" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`,{x:50+i*60,y:90,o:0}));
  if(!left){range(a).forEach(i=>s.add('d'+i,D(7,CA),{x:170+(i%5-2)*16,y:62-Math.floor(i/5)*14,o:0}));s.add('pp',`<ellipse class="sh" rx="50" ry="14" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`,{x:170,y:90,o:0})}
  s.add('zz',Tx('0',64,CA),{x:170,y:70,o:0,s:.3});
  if(left){s.step(`0 × ${a} は、「0こずつ が ${a}さら分」 という いみ。`,M(range(n).map(i=>'p'+i),i=>({o:1,d:i*.15})));
    s.step('どの おさらにも、なにも のっていないね。');s.step(`ぜんぶで 0こ。だから 0 × ${a} = 0。`,{zz:{o:1,s:1,y:40}},`0 × ${a} = 0`)}
  else{s.step(`${a} × 0 は、「${a}こずつ が 0さら分」 という いみ。`,J({pp:{o:1}},M(range(a).map(i=>'d'+i),i=>({o:1,d:i*.05}))));
    s.step('0さら分… つまり、おさらが 1つも ないんだ。',J({pp:{o:0,s:.5}},M(range(a).map(i=>'d'+i),()=>({o:0,s:.5}))));
    s.step(`なにも ないから ぜんぶで 0こ。${a} × 0 = 0。`,{zz:{o:1,s:1}},`${a} × 0 = 0`)}
  s.step('0を かけても、0に 何を かけても、答えは 0 だよ。');return s};

/* ---------- ひっ算 ---------- */
function colSetup(W,h){const cw=48,xr=24+W*cw,cx=i=>xr-cw*(i+.5),s=SC(xr+16,h);s.add('hl',B(cw-6,h-16,CY,{rx:10,sw:0}),{x:cx(0)-(cw-6)/2,y:8,o:0});return {s,cw,xr,cx}}
EX.hadd=({a,b})=>{const A=digs(a),Bd=digs(b),L=Math.max(A.length,Bd.length),W=L+1,{s,cw,xr,cx}=colSetup(W,250);
  A.forEach((d,i)=>s.add('a'+i,Tx(d,40),{x:cx(i),y:95}));Bd.forEach((d,i)=>s.add('b'+i,Tx(d,40),{x:cx(i),y:150}));s.add('op',Tx('+',34),{x:cx(W-1),y:150});
  s.add('ln',Ln(0,0,W*cw,0,CI,4),{x:xr-W*cw,y:178});range(L+1).forEach(i=>{s.add('r'+i,Tx('',40,CB),{x:cx(i),y:215,o:0,s:.3});s.add('c'+i,Tx('1',22,CA),{x:cx(i),y:215,o:0})});
  const hl=i=>({x:cx(i)-(cw-6)/2,o:.55});
  s.step(`${a} + ${b} を、ひっ算で 計算するよ。くらいを たてに そろえて 書いてあるね。`);
  s.step('ひっ算は、いちばん 右の 一のくらい から 計算するよ。',{hl:hl(0)});
  let c=0;for(let i=0;i<L;i++){const da=A[i]||0,db=Bd[i]||0,sm=da+db+c,nm=PN[i]+'のくらい',ex=`${da} + ${db}${c?' + 1':''}`;
    s.step(`${i?'つぎは ':''}${nm}。${da} と ${db}${c?' と、くり上がってきた 1':''} を たすよ。`,J({hl:hl(i)},c?{['c'+i]:{s:1.4}}:{}));
    if(sm<10){s.step(`${ex} = ${sm}。${sm} を ${nm}に 書くよ。`,{['r'+i]:{o:1,s:1,t:String(sm)}},`${nm}：${ex} = ${sm}`)}
    else if(i<L-1){s.step(`${ex} = ${sm}。10を こえたね。${sm} は 10 と ${sm%10}。${sm%10} を ${nm}に 書くよ。`,{['r'+i]:{o:1,s:1,t:String(sm%10)},['c'+(i+1)]:{x:cx(i)-22,y:206,o:1}});
      s.step(`のこりの 10 は、となりの ${PN[i+1]}のくらい では 1 に なる。上に 小さく 1 と 書いておこう。これが くり上がり。`,{['c'+(i+1)]:{x:cx(i+1),y:44}},`${nm}：${ex} = ${sm} → 1くり上がり`)}
    else s.step(`${ex} = ${sm}。いちばん 左なので、${sm} を そのまま 書くよ。`,{['r'+i]:{o:1,s:1,t:String(sm%10)},['r'+(i+1)]:{o:1,s:1,t:'1',d:.3}},`${nm}：${ex} = ${sm}`);
    c=sm>=10?1:0}
  s.step(`できた！ ${a} + ${b} = ${a+b}。くり上がりの 小さい 1 を 書いておくと、わすれないよ。`,{hl:{o:0}},`${a} + ${b} = ${a+b}`);return s};
EX.hsub=({a,b})=>{const A=digs(a),Bd=digs(b),L=A.length,W=L+1,{s,cw,xr,cx}=colSetup(W,250),cur=A.slice(),RL=String(a-b).length;
  A.forEach((d,i)=>{s.add('a'+i,Tx(d,40),{x:cx(i),y:95});s.add('x'+i,Ln(-13,13,13,-13,CA,4),{x:cx(i),y:95,o:0});s.add('m'+i,Tx('',24,CA),{x:cx(i),y:48,o:0,s:.3})});
  Bd.forEach((d,i)=>s.add('b'+i,Tx(d,40),{x:cx(i),y:150}));s.add('op',Tx('−',34),{x:cx(W-1),y:150});s.add('ln',Ln(0,0,W*cw,0,CI,4),{x:xr-W*cw,y:178});
  range(L).forEach(i=>s.add('r'+i,Tx('',40,CB),{x:cx(i),y:215,o:0,s:.3}));s.add('f',`<circle r="14" fill="${CA}" stroke="${CI}" stroke-width="2"/>`+Tx('1',17,'#fff'),{x:cx(0),y:16,o:0,s:.3});
  const hl=i=>({x:cx(i)-(cw-6)/2,o:.55}),changed={};
  s.step(`${a} − ${b} を、ひっ算で 計算するよ。くらいを たてに そろえて 書いてあるね。`);
  s.step('ひっ算は、いちばん 右の 一のくらい から 計算するよ。',{hl:hl(0)});
  for(let i=0;i<L;i++){const db=Bd[i]||0,nm=PN[i]+'のくらい',v=cur[i];
    s.step(`${i?'つぎは ':''}${nm}。`+(changed[i]?`${nm}は、さっき 1 かしたので ${v} に なっているよ。`:'')+`${v} − ${db} を 計算しよう。`,{hl:hl(i)});
    if(v<db){let j=i+1;while(cur[j]===0)j++;
      s.step(`${v} から ${db} は ひけないね。${v} のほうが 小さい。こまった！`);
      const vj=cur[j];cur[j]--;changed[j]=1;
      if(j===i+1)s.step(`となりの ${PN[j]}のくらい から、1 かりてこよう。${PN[j]}のくらいの ${vj} は、1へって ${vj-1} に なるよ。`,{['x'+j]:{o:1},['m'+j]:{o:1,s:1,t:String(vj-1)},f:{x:cx(j),y:16,o:1,s:1,d:.6}});
      else{s.step(`となりの ${PN[i+1]}のくらい は 0 なので、かせないね。もっと 左の ${PN[j]}のくらい から かりてくるよ。${vj} は ${vj-1} に なる。`,{['x'+j]:{o:1},['m'+j]:{o:1,s:1,t:String(vj-1)},f:{x:cx(j),y:16,o:1,s:1,d:.6}});
        const set={};for(let k=j-1;k>i;k--){cur[k]=9;changed[k]=1;set['x'+k]={o:1,d:(j-1-k)*.3};set['m'+k]={o:1,s:1,t:'9',d:(j-1-k)*.3}}
        s.step('とちゅうの 0 は、10 に なってから 1 かすので、9 に なるよ。',set)}
      s.step(`かりてきた 1 を、${nm} へ はこぶよ。`,{f:{x:cx(i),u:1.2}});
      cur[i]=v+10;changed[i]=1;
      s.step(`かりてきた 1 は、${nm}では 10 の こと。${v} と 10 で ${v+10}。`,{f:{o:0,s:.4},['x'+i]:{o:1,d:.3},['m'+i]:{o:1,s:1,t:String(v+10),d:.3}},`${PN[j]}のくらいから 1 かりた`)}
    const res=cur[i]-db;
    if(i>=RL&&res===0)s.step(`${cur[i]} − ${db} = 0。いちばん 左が 0 に なるときは、書かないよ。`);
    else s.step(`${cur[i]} − ${db} = ${res}。${res} を ${nm}に 書くよ。`,{['r'+i]:{o:1,s:1,t:String(res)}},`${nm}：${cur[i]} − ${db} = ${res}`)}
  s.step(`できた！ ${a} − ${b} = ${a-b}。かりたら、となりの 数が 1 へる ことを わすれないでね。`,{hl:{o:0}},`${a} − ${b} = ${a-b}`);return s};
EX.hmul=({a,b})=>{const A=digs(a),L=A.length,W=L+2,{s,cw,xr,cx}=colSetup(W,250);
  A.forEach((d,i)=>s.add('a'+i,Tx(d,40),{x:cx(i),y:95}));s.add('b0',Tx(b,40),{x:cx(0),y:150});s.add('op',Tx('×',34),{x:cx(1),y:150});s.add('ln',Ln(0,0,W*cw,0,CI,4),{x:xr-W*cw,y:178});
  range(L+1).forEach(i=>{s.add('r'+i,Tx('',40,CB),{x:cx(i),y:215,o:0,s:.3});s.add('c'+i,Tx('',22,CA),{x:cx(i),y:215,o:0})});
  const hl=i=>({x:cx(i)-(cw-6)/2,o:.55});
  s.step(`${a} × ${b} を、ひっ算で 計算するよ。${b} を、上の 数の 一つ一つの くらいに かけていくんだ。`);
  s.step('いちばん 右の 一のくらい から はじめるよ。',{hl:hl(0)});
  let c=0;for(let i=0;i<L;i++){const da=A[i],p=da*b+c,nm=PN[i]+'のくらい';
    s.step(`${i?'つぎは ':''}${nm}の ${da} に、${b} を かけるよ。`,{hl:hl(i)});
    s.step(`${da} × ${b} = ${da*b}。`+(c?`さっき くり上がった ${c} を たして ${p}。`:''),c?{['c'+i]:{s:1.4}}:{});
    const cs=c?{['c'+i]:{o:.3,s:1}}:{};
    if(i<L-1){if(p>=10){s.step(`${p} の 一のくらいの ${p%10} を、${nm}に 書くよ。`,J(cs,{['r'+i]:{o:1,s:1,t:String(p%10)},['c'+(i+1)]:{x:cx(i)-22,y:206,o:1,t:String(Math.floor(p/10))}}));
        s.step(`${Math.floor(p/10)} は、となりの ${PN[i+1]}のくらい へ くり上げて、上に 小さく 書いておこう。`,{['c'+(i+1)]:{x:cx(i+1),y:44}},`${nm}：${da}×${b}${c?'+'+c:''} = ${p}`);c=Math.floor(p/10)}
      else{s.step(`${p} を ${nm}に 書くよ。`,J(cs,{['r'+i]:{o:1,s:1,t:String(p)}}),`${nm}：${da}×${b}${c?'+'+c:''} = ${p}`);c=0}}
    else s.step(`いちばん 左 なので、${p} を そのまま 書くよ。`,J(cs,{['r'+i]:{o:1,s:1,t:String(p%10)}},p>=10?{['r'+(i+1)]:{o:1,s:1,t:String(Math.floor(p/10)),d:.3}}:{}),`${nm}：${da}×${b}${c?'+'+c:''} = ${p}`)}
  s.step(`できた！ ${a} × ${b} = ${a*b}。くり上がった 数は、かけ算の あとで たすんだよ。`,{hl:{o:0}},`${a} × ${b} = ${a*b}`);return s};
EX.mul2=({a,b})=>{const o=b%10,t=Math.floor(b/10),W=String(a*b).length+1,{s,cw,xr,cx}=colSetup(W,280);
  const put=(pre,n,y,col,init)=>digs(n).forEach((d,i)=>s.add(pre+i,Tx(d,34,col),Object.assign({x:cx(i),y},init||{})));
  put('a',a,50);put('b',b,95);s.add('op',Tx('×',30),{x:cx(W-1),y:95});s.add('l1',Ln(0,0,W*cw,0,CI,4),{x:xr-W*cw,y:115});
  put('p',a*o,150,CB,{o:0,s:.3});put('q',a*t,195,CA,{o:0,s:.3});s.add('l2',Ln(0,0,W*cw,0,CI,4),{x:xr-W*cw,y:215,o:0});put('t',a*b,252,CI,{o:0,s:.3});
  s.add('hb',B(cw-6,40,CY,{rx:8,sw:0,op:.8}),{x:cx(0)-(cw-6)/2,y:75,o:0});s.o.unshift(s.o.pop());
  const nq=digs(a*t).length,np=digs(a*o).length,nt=digs(a*b).length;
  s.step(`${a} × ${b} を ひっ算で するよ。${b} を ${t}0 と ${o} に わけて、2回 かけ算するんだ。`,{},`${b} = ${t}0 + ${o}`);
  s.step(`まず、一のくらいの ${o} を かけるよ。`,{hb:{o:1}});
  s.step(`${a} × ${o} = ${a*o}。1だん目に 書くよ。`,M(range(np).map(i=>'p'+i),i=>({o:1,s:1,d:i*.1})),`${a} × ${o} = ${a*o}`);
  s.step(`つぎは、十のくらいの ${t}。これは ほんとうは ${t}0 の ことだね。`,{hb:{x:cx(1)-(cw-6)/2}});
  s.step(`まず ${a} × ${t} = ${a*t}。`,M(range(nq).map(i=>'q'+i),i=>({o:1,s:1,d:i*.1})));
  s.step(`でも ほんとうは ${t}0 を かけたから、答えは 10倍の ${a*t*10}。だから 1つ 左へ ずらして 書くよ。`,M(range(nq).map(i=>'q'+i),i=>({x:cx(i+1),d:i*.05})),`${a} × ${t}0 = ${a*t*10}`);
  s.step(`さいごに、2つを たし算するよ。`,{l2:{o:1},hb:{o:0}});
  s.step(`${a*o} + ${a*t*10} = ${a*b}。だから ${a} × ${b} = ${a*b}！`,M(range(nt).map(i=>'t'+i),i=>({o:1,s:1,d:i*.12})),`${a} × ${b} = ${a*b}`);return s};
EX.x10mul=({a,b})=>{const P=a*b/10,pd=digs(P),s=SC(340,230),X=i=>230-i*34;
  s.add('e0',Tx(`${b} = ${b/10} × 10`,26),{x:170,y:30});s.add('e1',Tx(`${a} × ${b/10} = ${P}`,26,CB),{x:170,y:80,o:0});
  pd.forEach((d,i)=>s.add('k'+i,Tx(d,40),{x:X(i),y:150,o:0,s:.3}));s.add('z',Tx('0',40,CA),{x:X(0),y:100,o:0});s.add('e2',Tx(`${a} × ${b} = ${a*b}`,28,CA),{x:170,y:210,o:0});
  s.step(`${a} × ${b} を 考えるよ。${b} は ${b/10} の 10倍 だね。`,{},`${b} は ${b/10} の 10倍`);
  s.step(`まず ${a} × ${b/10} を 計算すると ${P}。`,{e1:{o:1}},`${a} × ${b/10} = ${P}`);
  s.step(`${P} を 大きく 書いたよ。`,M(range(pd.length).map(i=>'k'+i),i=>({o:1,s:1,d:i*.1})));
  s.step(`${b} は ${b/10} の 10倍 だから、答えも 10倍。10倍 すると、数字が 1つ 左へ ずれるよ。`,M(range(pd.length).map(i=>'k'+i),i=>({x:X(i+1),d:i*.08})));
  s.step('あいた ところに 0 が つく。',{z:{y:150,o:1}});
  s.step(`だから ${a} × ${b} = ${a*b}。`,{e2:{o:1}},`${a} × ${b} = ${a*b}`);return s};

/* ---------- くらい ---------- */
function chartSetup(n,h){const cw=56,x0=(340-n*cw)/2,cx=i=>x0+(n-1-i)*cw+cw/2,s=SC(340,h);for(let i=0;i<n;i++){s.add('hd'+i,Tx(PN[i],i>=4?14:18,'var(--soft)'),{x:cx(i),y:22});s.add('bx'+i,B(cw,64,CP,{c:1}),{x:cx(i),y:76})}return {s,cx,cw}}
EX.place=({v,parts})=>{const n=Math.max(String(v).length,3),{s,cx}=chartSetup(n,220),un=u=>u===10000?'1万':String(u);
  range(n).forEach(i=>s.add('d'+i,Tx('',36),{x:cx(i),y:78,o:0,s:.3}));
  parts.forEach(([u,c],k)=>s.add('k'+k,B(170,40,CY,{c:1,rx:20})+Tx(`${un(u)} が ${c}こ`,19),{x:170,y:170,o:0,s:.5}));
  s.step('くらいの 表を つかって 考えるよ。右から、一、十、百… の くらい だよ。');let sum=0;
  parts.forEach(([u,c],k)=>{const pi=String(u).length-1;sum+=u*c;const dd=digs(sum);
    s.step(`「${un(u)} が ${c}こ」を 表に 入れよう。`,{['k'+k]:{o:1,s:1}});
    const set={['k'+k]:{x:cx(Math.min(pi,n-1)),y:78,o:0,s:.4}};
    if(sum===0)set['d'+pi]={o:1,s:1,t:'0',d:.7};else dd.forEach((d,i)=>set['d'+i]={o:1,s:1,t:String(d),d:.7});
    let cap=c===0?`${un(u)} が 0こ なので、${PN[pi]}のくらい には 0 を 書くよ。`:`${un(u)} が ${c}こ で ${u*c}。`;
    if(c>=10)cap+=`${un(u)} が 10こ で ${u*10} に なるから、1つ 上の くらい に くり上がるよ。`;
    s.step(cap,set,`${un(u)} が ${c}こ → ${u*c}`)});
  s.step(`表を 読むと ${v}！`+(/0/.test(String(v))?'なにも ない くらい には、0 を 書くのを わすれずに。':''),{},`こたえ：${v}`);return s};
EX.shift=({x,f,up})=>{const y=up?x*f:x/f,sh=Math.round(Math.log10(f)),n=Math.max(String(Math.max(x,y)).length,3),{s,cx}=chartSetup(n,170),xd=digs(x);
  xd.forEach((d,i)=>s.add('k'+i,Tx(d,36),{x:cx(i),y:78}));if(up)range(sh).forEach(i=>s.add('z'+i,Tx('0',36,CA),{x:cx(i),y:20,o:0}));
  s.step(`${x} を、くらいの 表に 書いたよ。`,{},`はじめ：${x}`);
  if(up){s.step(`${f}倍 すると、どの 数字も ${sh}つ 上の くらい へ おひっこし するよ。`,M(range(xd.length).map(i=>'k'+i),i=>({x:cx(i+sh),d:(xd.length-1-i)*.12})));
    s.step(`あいた ${sh===1?'一のくらい':sh===2?'一のくらい と 十のくらい':'一・十・百の くらい'} には、0 を 書くよ。`,M(range(sh).map(i=>'z'+i),i=>({y:78,o:1,d:i*.2})));
    s.step(`だから ${x} の ${f}倍 は ${y}。`,{},`${f}倍：${y}`)}
  else{s.step('10で わると、どの 数字も 1つ 下の くらい へ おひっこし するよ。',J(M(range(xd.length).map(i=>'k'+i).slice(1),i=>({x:cx(i),d:i*.12})),{k0:{y:140,o:0}}));
    s.step(`一のくらい に あった 0 は、いなくなる。だから ${y}。`,{},`10でわる：${y}`)}
  return s};
EX.back=({d})=>{const span=d<=1?10:d<=10?20:d<=50?100:d<=100?200:400,X=v=>30+(v-(1000-span))/span*280,s=SC(340,150),v=1000-d;
  s.add('ln',Ln(20,0,320,0,CI,3),{y:80});s.add('t1',Ln(0,-12,0,12,CI,4)+Tx('1000',18,CI,{y:32}),{x:X(1000),y:80});
  s.add('tr',Ln(-(X(1000)-X(v)),0,0,0,CA,6),{x:X(1000),y:80,sx:0});s.add('pt',D(10,CA),{x:X(1000),y:80});
  s.add('ta',Ln(0,-12,0,12,CB,4)+Tx(v,18,CB,{y:32}),{x:X(v),y:80,o:0});s.add('lb',Tx(`${d} もどる`,17,CA),{x:(X(v)+X(1000))/2,y:52,o:0});
  s.step(`1000 より ${d} 小さい 数を 考えるよ。数の 線で、1000 は ここ。`);
  s.step(`1000 から、${d} だけ 左へ もどるよ。`,{pt:{x:X(v)},tr:{sx:1},lb:{o:1}});
  s.step(`もどった ところは ${v}。1000 − ${d} = ${v}。`,{ta:{o:1}},`1000 − ${d} = ${v}`);return s};

/* ---------- 時計・時間 ---------- */
EX.clock=({h,m})=>{const s=SC(340,270),cx=170,cy=135,n2=h%12+1;let face=`<circle r="96" fill="${CP}" stroke="${CI}" stroke-width="5"/>`;
  for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?88:81;face+=Ln(Math.sin(a)*r1,-Math.cos(a)*r1,Math.sin(a)*92,-Math.cos(a)*92,CI,i%5?1.5:3.5)}
  for(let k=1;k<=12;k++){const a=k*Math.PI/6;face+=Tx(k,21,CI,{x:Math.sin(a)*66,y:-Math.cos(a)*66})}
  s.add('face',face,{x:cx,y:cy});
  for(let k=1;k<=m/5;k++){const a=k*Math.PI/6;s.add('ml'+k,Tx(k*5,15,CB),{x:cx+Math.sin(a)*114,y:cy-Math.cos(a)*114,o:0,s:.3})}
  s.add('hh',Ln(0,0,0,-48,CA,10),{x:cx,y:cy,r:(h%12)*30});s.add('mh',Ln(0,0,0,-78,CB,6),{x:cx,y:cy,r:0});s.add('cc',D(7,CI),{x:cx,y:cy});
  s.add('hr',`<circle r="16" fill="none" stroke="${CA}" stroke-width="4"/>`,{x:cx,y:cy-48,o:0});
  s.step('時計 には、長い はり と 短い はり が あるよ。短い はり は「時」、長い はり は「分」を 教えてくれる。');
  if(m){s.step('長い はり を、12 から ぐるっと 回すよ。数字 1つ分 すすむと 5分。',{mh:{r:30,u:1},ml1:{o:1,s:1}});
    const k=m/5,set={mh:{r:m*6,u:Math.max(1,k*.45)}};for(let j=2;j<=k;j++)set['ml'+j]={o:1,s:1,d:(j-1)*.45};
    if(k>1)s.step(`5、10、15… と、5ずつ 数えていこう。`,set);
    s.step(`長い はり は ${k} の ところ。だから ${m}分。`,{},`長いはり → ${m}分`);
    s.step('長い はり が 回ると、短い はり も すこしずつ すすむんだ。',{hh:{r:(h%12+m/60)*30,u:1.6}});
    s.step(`短い はり は、${h} と ${n2} の あいだ。まだ ${n2} に なっていない から、${h}時。`,{},`短いはり → ${h}時`)}
  else{s.step('長い はり が 12 を さしている ときは「ちょうど」。',{mh:{s:1.08}},'長いはり → ちょうど');s.step(`短い はり は ${h} を さしている から、${h}時。`,{},`短いはり → ${h}時`)}
  s.step(`あわせて、${tlabel(h,m)}！`,{},`こたえ：${tlabel(h,m)}`);return s};
function tlBase(s,pts){s.add('ln',Ln(15,0,325,0,CI,3),{y:110});pts.forEach((p,i)=>s.add('tk'+i,Ln(0,-12,0,12,p.c||CI,4)+Tx(p.l,16,p.c||CI,{y:32}),{x:p.x,y:110,o:p.o==null?1:p.o}));}
const arcO=(w,lab,c)=>`<path d="M0 0 Q${w/2} -52 ${w} 0" fill="none" stroke="${c}" stroke-width="4"/>`+Tx(lab,16,c,{x:w/2,y:-40});
EX.after=({h,m,add})=>{const e=m+add,s=SC(340,170);
  if(e<60){tlBase(s,[{x:40,l:tlabel(h,m)},{x:300,l:tlabel(h,e),c:CB,o:0}]);s.add('a1',arcO(260,`${add}分`,CA),{x:40,y:104,sx:0});s.add('mk',D(10,CA),{x:40,y:110});
    s.step(`${tlabel(h,m)} から、${add}分 たつと 何時何分 か 考えるよ。`);s.step(`${add}分 すすめよう。`,{a1:{sx:1},mk:{x:300}});
    s.step(`${m}分 に ${add}分 を たすと ${e}分。だから ${tlabel(h,e)}。`,{tk1:{o:1}},`${m} + ${add} = ${e}分`);return s}
  const xm=40+260*(60-m)/add;tlBase(s,[{x:40,l:tlabel(h,m)},{x:xm,l:`${h+1}時`},{x:300,l:tlabel(h+1,e-60),c:CB,o:0}]);
  s.add('a1',arcO(xm-40,`${60-m}分`,CA),{x:40,y:104,sx:0});s.add('a2',arcO(300-xm,`${e-60}分`,CB),{x:xm,y:104,sx:0});s.add('mk',D(10,CA),{x:40,y:110});
  s.step(`${tlabel(h,m)} から、${add}分 たつと 何時何分 か 考えるよ。`);
  s.step(`まず、ちょうど ${h+1}時 まで すすめよう。あと ${60-m}分 だね。`,{a1:{sx:1},mk:{x:xm}},`${h+1}時 まで ${60-m}分`);
  s.step(`${add}分 のうち、${60-m}分 つかった。のこりは ${add} − ${60-m} = ${e-60}分。`,{},`のこり ${e-60}分`);
  s.step(`${h+1}時 から、さらに ${e-60}分 すすむよ。`,{a2:{sx:1},mk:{x:300}});
  s.step(`${tlabel(h+1,e-60)}！ 60分 たつと、「時」が 1つ すすむ んだよ。`,{tk2:{o:1}},`こたえ：${tlabel(h+1,e-60)}`);return s};
EX.dur=({h,m1,m2})=>{const d=60-m1+m2,xm=40+260*(60-m1)/d,s=SC(340,170);tlBase(s,[{x:40,l:tlabel(h,m1)},{x:xm,l:`${h+1}時`},{x:300,l:tlabel(h+1,m2)}]);
  s.add('a1',arcO(xm-40,`${60-m1}分`,CA),{x:40,y:104,sx:0});s.add('a2',arcO(300-xm,`${m2}分`,CB),{x:xm,y:104,sx:0});s.add('mk',D(10,CA),{x:40,y:110});
  s.step(`${tlabel(h,m1)} から ${tlabel(h+1,m2)} まで、何分 あるか 考えるよ。とちゅうの ${h+1}時 で 区切ると かんたん。`);
  s.step(`${tlabel(h,m1)} から ${h+1}時 まで は ${60-m1}分。`,{a1:{sx:1},mk:{x:xm}},`${h+1}時 まで ${60-m1}分`);
  s.step(`${h+1}時 から ${tlabel(h+1,m2)} まで は ${m2}分。`,{a2:{sx:1},mk:{x:300}},`そこから ${m2}分`);
  s.step(`あわせて ${60-m1} + ${m2} = ${d}分！`,{},`${60-m1} + ${m2} = ${d}分`);return s};
EX.ampm=({h,h2})=>{const t0=h-1,t1=12+h2+1,X=t=>30+(t-t0)*280/(t1-t0),s=SC(340,170);tlBase(s,[{x:X(h),l:`午前${h}時`},{x:X(12),l:'正午',c:CA},{x:X(12+h2),l:`午後${h2}時`}]);
  s.add('a1',arcO(X(12)-X(h),`${12-h}時間`,CA),{x:X(h),y:104,sx:0});s.add('a2',arcO(X(12+h2)-X(12),`${h2}時間`,CB),{x:X(12),y:104,sx:0});s.add('mk',D(10,CA),{x:X(h),y:110});
  s.step(`午前${h}時 から 午後${h2}時 まで、何時間 か 考えるよ。おひるの 12時「正午」で 区切ろう。`);
  s.step(`午前${h}時 から 正午 まで は ${12-h}時間。`,{a1:{sx:1},mk:{x:X(12)}},`正午 まで ${12-h}時間`);
  s.step(`正午 から 午後${h2}時 まで は ${h2}時間。`,{a2:{sx:1},mk:{x:X(12+h2)}},`そこから ${h2}時間`);
  s.step(`あわせて ${12-h} + ${h2} = ${12-h+h2}時間！`,{},`${12-h} + ${h2} = ${12-h+h2}時間`);return s};
EX.sec=({n})=>{const q=Math.floor(n/60),r=n%60,s=SC(340,40+(q+1)*44);
  range(q).forEach(i=>s.add('m'+i,B(240,32,CB,{rx:6})+Tx('1分 = 60秒',16,'#fff',{x:120,y:16}),{x:30,y:16+i*44,sx:0}));
  if(r){s.add('rr',B(Math.max(24,240*r/60),32,CY,{rx:6}),{x:30,y:16+q*44,sx:0});s.add('rl',Tx(`${r}秒`,17,CI,{a:'start'}),{x:36+Math.max(24,240*r/60),y:32+q*44,o:0})}
  s.step('1分 は 60秒。これを 思い出そう。',{m0:{sx:1}},'1分 = 60秒');
  s.step(`${n}秒 の 中に、60秒 の まとまりが いくつ あるかな？`,M(range(q).map(i=>'m'+i),i=>({sx:1,d:i*.4})));
  s.step(`60秒 の まとまりが ${q}こ で ${q}分。`+(r?`のこりは ${r}秒。`:''),r?{rr:{sx:1},rl:{o:1,d:.6}}:{},`60秒 × ${q} = ${q}分`);
  s.step(`だから ${q}分${r}秒 = ${n}秒。1分 は 100秒 じゃなくて 60秒 だよ。`,{},`${q}分${r}秒 = ${n}秒`);return s};

/* ---------- たんい ---------- */
EX.unit=({big,small,r,x,y,sum})=>{const two=x>5,bw=two?140:220,rows=two?Math.ceil(x/2):x,pos=i=>two?[20+(i%2)*160,16+Math.floor(i/2)*38]:[40,16+i*38],hy=16+(rows+(y?1:0))*38+10,s=SC(340,hy+50);
  range(x).forEach(i=>s.add('u'+i,B(bw,30,CB,{rx:6})+Tx(`1${big}`,16,'#fff',{x:bw/2,y:15}),{x:pos(i)[0],y:pos(i)[1],o:0,sx:.2}));
  const yw=Math.min(bw,Math.max(24,bw*y/r));if(y){s.add('yb',B(yw,30,CY,{rx:6}),{x:two?20:40,y:16+rows*38,sx:0});s.add('yl',Tx(`${y}${small}`,16,CI,{a:'start'}),{x:(two?26:46)+yw,y:31+rows*38,o:0})}
  s.add('eq',Tx(`${x}${big}${y?y+small:''} = ${x*r+y}${small}`,24,CA),{x:170,y:hy+20,o:0});
  s.step(`${big} と ${small} の かんけい を 思い出そう。1${big} は ${r}${small} だよ。`,{},`1${big} = ${r}${small}`);
  if(sum)s.step(`まず たし算。${sum[0]}${small} + ${sum[1]}${small} = ${sum[0]+sum[1]}${small}。`,{},`${sum[0]} + ${sum[1]} = ${sum[0]+sum[1]}${small}`);
  s.step(`${x*r+y}${small} は、1${big} の まとまりが ${x}こ${y?` と、${y}${small}`:''}。`,J(M(range(x).map(i=>'u'+i),i=>({o:1,sx:1,d:i*.2})),y?{yb:{sx:1,d:x*.2},yl:{o:1,d:x*.2+.4}}:{}));
  s.step(`1${big} を ${small} に なおすと ${r}${small}。`,M(range(x).map(i=>'u'+i),i=>({t:`${r}${small}`,s:1.06,d:i*.15})));
  s.step(`${r}${small} が ${x}こ で ${x*r}${small}。`+(y?`それと ${y}${small}。`:''),M(range(x).map(i=>'u'+i),()=>({s:1})),`1${big} × ${x} = ${x*r}${small}`);
  const zero=y&&((r===1000&&y<100)||(r===100&&y<10));
  s.step(`あわせて、${x}${big}${y?y+small:''} = ${x*r+y}${small}。`+(zero?`${x*r+y} のように、0 を 入れて くらい を そろえる のが ポイント。`:''),{eq:{o:1}},`${x}${big}${y?y+small:''} = ${x*r+y}${small}`);return s};
EX.pick=({sys,item})=>{const L=sys==='len'?[['🐜','ありの長さ','8','mm'],['✏️','えんぴつ','17','cm'],['🏫','きょうしつ','9','m'],['🚉','駅までの道','2','km']]:[['🪙','1円玉','1','g'],['🥚','たまご','60','g'],['🧒','3年生の体重','28','kg'],['🚚','トラック','4','t']];
  const s=SC(340,210),W=[20,45,80,120],hi=Math.max(0,L.findIndex(r=>r[3]===item[2]));s.add('hl',B(320,40,CY,{rx:10,sw:0}),{x:10,y:12+hi*48,o:0});
  L.forEach((r,i)=>s.add('p'+i,Tx(r[0],24,CI,{x:24})+`<rect class="sh" x="46" y="-12" width="${W[i]}" height="24" rx="6" fill="${[CA,CY,CB,CG][i]}" stroke="${CI}" stroke-width="2"/>`+Tx(`${r[1]} ${r[2]}${r[3]}`,15,CI,{x:54+W[i],a:'start'}),{x:-340,y:32+i*48,o:0}));
  s.step('たんい は、はかる ものの 大きさ で えらぶよ。');
  s.step(`小さい じゅんに ${sys==='len'?'mm、cm、m、km':'g、kg、t'}。`,M(range(4).map(i=>'p'+i),i=>({x:0,o:1,d:i*.5})),sys==='len'?'mm → cm → m → km':'g → kg → t');
  s.step(`では、${item[0]} は どのくらい かな？ じっさいの 大きさ を 思いうかべて みよう。`,{hl:{o:.7}});
  s.step(`${item[0]} は ${item[1]}${item[2]} くらい。`,{},`${item[0]}：${item[1]}${item[2]}`);return s};

/* ---------- 分数・小数 ---------- */
EX.share=({n,d})=>{const q=n/d,bw=300/d,s=SC(340,230),pile=i=>[40+(i%12)*24,24+Math.floor(i/12)*24],slot=(g,j)=>[20+g*bw+bw/2+((j%3)-1)*17,120+Math.floor(j/3)*18];
  range(d).forEach(g=>s.add('g'+g,B(bw-8,100,CP,{rx:12}),{x:20+g*bw+4,y:102}));range(n).forEach(i=>s.add('d'+i,D(7,CA),{x:pile(i)[0],y:pile(i)[1]}));
  s.add('lb',Tx(`1/${d} → ${q}こ`,18,CA),{x:20+bw/2,y:220,o:0});
  s.step(`${n}こ を、${d}つ に 同じ数ずつ 分けるよ。`);
  s.step('1こずつ じゅんばんに 入れて いこう。',M(range(d).map(i=>'d'+i),i=>({x:slot(i,0)[0],y:slot(i,0)[1],d:i*.25})));
  s.step('同じように つづけると…',M(range(n-d).map(i=>'d'+(i+d)),i=>{const k=i+d;return {x:slot(k%d,Math.floor(k/d))[0],y:slot(k%d,Math.floor(k/d))[1],d:i*.12}}));
  s.step(`1つ分 は ${q}こ に なった。`,{g0:{f:CY}},`1つ分 = ${q}こ`);
  s.step(`だから ${n}こ の 1/${d} は ${q}こ。${n} ÷ ${d} = ${q} と 同じ だね。`,{lb:{o:1}},`${n}こ の 1/${d} = ${q}こ`);return s};
function tapeSlots(s,pre,y,den,w,x0,init){const cw=w/den;range(den).forEach(i=>s.add(pre+i,B(cw,44,CP),Object.assign({x:x0+i*cw,y},init?init(i):{})));return cw}
EX.fbar=({num,den,m})=>{const s=SC(340,150),cw=tapeSlots(s,'p',30,den,300,20,i=>({o:0}));s.add('w',B(300,44,CP),{x:20,y:30});
  if(m)s.add('ax',Tx('0',16,CI,{x:0,y:62})+Tx('1m',16,CI,{x:300,y:62}),{x:20,y:30});s.add('pl',Tx(`1/${den}`,18,CA),{x:20+cw/2,y:118,o:0});
  s.step(`${m?'1m の テープ':'もとの 大きさ'} が あるよ。`);
  s.step(`これを、同じ 大きさ で ${den}こ に 分けるよ。`,J({w:{o:0}},M(range(den).map(i=>'p'+i),i=>({o:1,x:20+i*cw+(i-(den-1)/2)*6,d:i*.08}))));
  s.step(`${den}こ に 分けた 1こ分 を、${den}分の1、1/${den} というよ。`,J(M(range(den).map(i=>'p'+i),i=>({x:20+i*cw})),{p0:{f:CY},pl:{o:1}}),`1こ分 = 1/${den}${m?'m':''}`);
  s.step(`${num}こ分 に 色を ぬろう。`,M(range(num).map(i=>'p'+i),i=>({f:CB,d:i*.3})));
  s.step(`1/${den} が ${num}こ で ${num}/${den}${m?'m':''}。`+(num===den?`${den}/${den} は、もとの 1 と 同じ 大きさ だよ。`:''),{},`1/${den} が ${num}こ → ${num}/${den}`);return s};
EX.fop=({a,b,d,op})=>{const s=SC(340,170),cw=tapeSlots(s,'s',24,d,300,20);const r=op==='+'?a+b:a-b,rs=op==='+'&&r===d?'1':`${r}/${d}`;
  range(a).forEach(i=>s.add('a'+i,B(cw,44,CA),{x:20+i*cw,y:24,o:0}));if(op==='+')range(b).forEach(j=>s.add('b'+j,B(cw,44,CB),{x:20+j*cw,y:110,o:0}));
  s.step(`${a}/${d} ${op==='+'?'+':'−'} ${b}/${d} を 考えるよ。どちらも「1/${d} が いくつ分」かで 考えよう。`);
  s.step(`${a}/${d} は、1/${d} が ${a}こ。`,M(range(a).map(i=>'a'+i),i=>({o:1,d:i*.2})),`${a}/${d} = 1/${d} が ${a}こ`);
  if(op==='+'){s.step(`${b}/${d} は、1/${d} が ${b}こ。`,M(range(b).map(j=>'b'+j),j=>({o:1,d:j*.2})),`${b}/${d} = 1/${d} が ${b}こ`);
    s.step('あわせる と…',M(range(b).map(j=>'b'+j),j=>({x:20+(a+j)*cw,y:24,d:j*.2})));
    s.step(`1/${d} が ${a+b}こ。だから ${rs}。`,{},`${a}/${d} + ${b}/${d} = ${rs}`)}
  else{s.step(`そこから、1/${d} を ${b}こ とるよ。`,M(range(b).map(j=>'a'+(a-1-j)),j=>({y:110,o:.0,d:j*.25})));
    s.step(`のこりは 1/${d} が ${a-b}こ。だから ${a-b}/${d}。`,{},`${a}/${d} − ${b}/${d} = ${a-b}/${d}`)}
  s.step(`分母の ${d} は「いくつ に 分けたか」だから、かわらない。分子 だけ ${op==='+'?'たす':'ひく'} んだよ。`);return s};
EX.fcmp=({a,b,d})=>{const s=SC(340,190),mx=Math.max(a,b),cw=300/d;tapeSlots(s,'s',20,d,300,20);tapeSlots(s,'t',110,d,300,20);
  range(a).forEach(i=>s.add('a'+i,B(cw,44,CB),{x:20,y:20,o:0}));range(b).forEach(i=>s.add('b'+i,B(cw,44,CB),{x:20,y:110,o:0}));
  s.add('la',Tx(`${a}/${d}`,17,CI,{a:'start'}),{x:20,y:80});s.add('lb',Tx(`${b}/${d}`,17,CI,{a:'start'}),{x:20,y:170});s.add('bg',Tx('こっちが 大きい！',17,CA,{a:'start'}),{x:120,y:a===mx?80:170,o:0});
  s.step(`${a}/${d} と ${b}/${d} を くらべるよ。どちらも ${d}こ に 分けた テープ。`);
  s.step(`${a}/${d} は、1/${d} が ${a}こ。`,M(range(a).map(i=>'a'+i),i=>({x:20+i*cw,o:1,d:i*.2})));
  s.step(`${b}/${d} は、1/${d} が ${b}こ。`,M(range(b).map(i=>'b'+i),i=>({x:20+i*cw,o:1,d:i*.2})));
  s.step(`ぬった 長さ を くらべると、${mx}/${d} の ほうが 長い。`,J(M(range(mx).map(i=>(a===mx?'a':'b')+i),()=>({f:CA})),{bg:{o:1}}),`${mx}/${d} の ほうが 大きい`);
  s.step('分母が 同じ なら、分子が 大きい ほうが 大きい んだよ。');return s};
EX.fcmp1=({p,q})=>{const s=SC(340,190),mn=Math.min(p,q);tapeSlots(s,'s',20,p,300,20);tapeSlots(s,'t',110,q,300,20);
  s.add('a',B(300/p,44,CB),{x:20,y:20,sx:0});s.add('b',B(300/q,44,CB),{x:20,y:110,sx:0});s.add('la',Tx(`1/${p}`,17,CI,{a:'start'}),{x:20,y:80});s.add('lb',Tx(`1/${q}`,17,CI,{a:'start'}),{x:20,y:170});
  s.add('bg',Tx('こっちが 大きい！',17,CA,{a:'start'}),{x:120,y:p===mn?80:170,o:0});
  s.step(`1/${p} と 1/${q} を くらべるよ。同じ 長さ の テープ を、${p}こ と ${q}こ に 分けたよ。`);
  s.step(`1/${p} は、${p}こ に 分けた うちの 1こ。`,{a:{sx:1}});s.step(`1/${q} は、${q}こ に 分けた うちの 1こ。`,{b:{sx:1}});
  s.step(`${mn}こ に 分けた ほうが、1こ分 が 大きい ね。`,{[p===mn?'a':'b']:{f:CA},bg:{o:1}},`1/${mn} の ほうが 大きい`);
  s.step('分ける 数が 少ない ほど、1つ分 は 大きく なる。分母が 小さい ほど 大きい んだよ。');return s};
EX.dec=({mode,x,y,mix})=>{const tot=mode==='add'?x+y:x,rows=Math.max(1,Math.ceil(tot/10)),s=SC(340,30+rows*30+10),cw=26,P=k=>[30+(k%10)*cw,14+Math.floor(k/10)*30];
  range(rows*10).forEach(k=>s.add('p'+k,B(cw,24,CP),{x:P(k)[0],y:P(k)[1],o:Math.floor(k/10)===0?1:0}));
  range(rows).forEach(r=>s.add('rl'+r,Tx(r+1,15,'var(--soft)',{a:'start'}),{x:30+10*cw+8,y:P(r*10)[1]+12,o:0}));
  const unitL=mode==='dl'?'L':mode==='cm'?'cm':'',rowShow=n=>M(range(Math.max(1,Math.ceil(n/10))*10).map(k=>'p'+k),()=>({o:1}));
  s.step(mode==='dl'?'1L を 10こ に 分けた 1こ分 が 1dL。つまり 1dL = 0.1L だよ。':mode==='cm'?'1cm を 10こ に 分けた 1こ分 が 1mm。つまり 1mm = 0.1cm だよ。':'1 を 10こ に 分けた 1こ分 が 0.1 だよ。',{p0:{f:CY}},mode==='dl'?'1dL = 0.1L':mode==='cm'?'1mm = 0.1cm':'1 を 10こに分けた1こ分 = 0.1');
  const fill=(from,to,col,dl)=>M(range(to-from).map(i=>'p'+(from+i)),i=>({f:col,o:1,d:(dl||0)+i*.06}));
  const full=n=>M(range(Math.floor(n/10)).map(r=>'rl'+r),()=>({o:1}));
  if(mode==='count'||mode==='dl'||mode==='cm'){s.step(`${mode==='dl'?'0.1L':mode==='cm'?'0.1cm（1mm）':'0.1'} を ${x}こ ならべて みよう。`,J(rowShow(x),fill(0,x,CB)));
    s.step(`0.1 が 10こ で 1。${Math.floor(x/10)?`まとまり が ${Math.floor(x/10)}つ と、あと 0.1 が ${x%10}こ。`:''}`,full(x));
    s.step(`だから ${mode==='dl'?`${x}dL は `:mode==='cm'?`${Math.floor(x/10)}cm${x%10}mm は `:''}0.1${unitL} が ${x}こ で ${dec(x)}${unitL}。`,{},`0.1 が ${x}こ = ${dec(x)}${unitL}`)}
  else if(mode==='add'){s.step(`${dec(x)} は、0.1 が ${x}こ。`,J(rowShow(x),fill(0,x,CA)),`${dec(x)} = 0.1 が ${x}こ`);
    s.step(`${dec(y)} は、0.1 が ${y}こ。つづけて ならべるよ。`,J(rowShow(x+y),fill(x,x+y,CB)),`${dec(y)} = 0.1 が ${y}こ`);
    s.step(`あわせて 0.1 が ${x+y}こ。だから ${dec(x+y)}。`+(mix?'小数点を そろえる のは、0.1 が いくつ分 かを そろえる ため なんだ。':''),full(x+y),`${dec(x)} + ${dec(y)} = ${dec(x+y)}`)}
  else{s.step(`${dec(x)} は、0.1 が ${x}こ。`,J(rowShow(x),fill(0,x,CA)),`${dec(x)} = 0.1 が ${x}こ`);
    s.step(`そこから 0.1 を ${y}こ とるよ。`,M(range(y).map(j=>'p'+(x-1-j)),j=>({f:CP,s:.8,d:j*.08})));
    s.step(`のこりは 0.1 が ${x-y}こ。だから ${dec(x-y)}。`,M(range(y).map(j=>'p'+(x-1-j)),()=>({s:1})),`${dec(x)} − ${dec(y)} = ${dec(x-y)}`)}
  return s};

/* ---------- わり算 ---------- */
EX.div=({a,b})=>{if(a===0){const s=SC(340,120);range(b).forEach(p=>s.add('p'+p,`<ellipse class="sh" rx="${Math.min(26,140/b)}" ry="9" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`,{x:30+p*(280/Math.max(b-1,1)),y:70,o:0}));
    s.step(`0こ を ${b}人 で 分けるよ。`,M(range(b).map(p=>'p'+p),p=>({o:1,d:p*.1})));s.step('分ける ものが ない から、1人分 も 0こ。');s.step(`0 ÷ ${b} = 0。0 を わると、答え は 0 だよ。`,{},`0 ÷ ${b} = 0`);return s}
  if(a>90)return EX.divsplit({a,b});
  const q=Math.floor(a/b),r=a%b,rows=Math.ceil(a/10),pw=Math.min(64,316/b),py=26+rows*18+14,s=SC(340,py+96),pile=i=>[30+(i%10)*20,18+Math.floor(i/10)*18],
    slot=(p,j)=>[12+p*pw+pw/2+((j%3)-1)*11,py+14+Math.floor(j/3)*12];
  range(b).forEach(p=>{s.add('pl'+p,B(pw-6,52,CP,{rx:12}),{x:12+p*pw+3,y:py});s.add('ql'+p,Tx(q,18,CB),{x:12+p*pw+pw/2,y:py+72,o:0})});
  range(a).forEach(i=>s.add('d'+i,D(b>=6?4.5:6,CA),{x:pile(i)[0],y:pile(i)[1]}));
  const go=(from,to,dl)=>M(range(to-from).map(k=>'d'+(from+k)),k=>{const i=from+k;return {x:slot(i%b,Math.floor(i/b))[0],y:slot(i%b,Math.floor(i/b))[1],d:k*dl}});
  s.step(`${a}こ の あめ を、${b}人 で 同じ数ずつ 分けるよ。`,{},`${a}こ を ${b}人で 分ける`);
  s.step(`まず、1人 に 1こずつ くばろう。`,go(0,b,.2));
  if(q>=2)s.step('もう 1こずつ くばるよ。',go(b,2*b,.2));
  if(q>=3)s.step('同じように、くばれる だけ くばって いくと…',go(2*b,q*b,Math.min(.1,3.5/((q-2)*b))));
  s.step(r?`のこりは ${r}こ。${b}人 に 1こずつ くばる には、たりない ね。これが「あまり」。`:'ちょうど ぜんぶ くばれた！',r?M(range(r).map(k=>'d'+(q*b+k)),()=>({s:1.5})):{},r?`あまり ${r}こ`:'あまり なし');
  s.step(`1人分 は ${q}こ。`,M(range(b).map(p=>'ql'+p),p=>({o:1,d:p*.08})),`1人分 = ${q}こ`);
  s.step(r?`九九 で たしかめよう。${b} × ${q} = ${b*q}。${b*q} と あまり ${r} で ${a}。あまり の ${r} は、${b} より 小さい ね。`:`九九 で たしかめよう。${b} × ${q} = ${a}。だから ${a} ÷ ${b} = ${q}。${b}のだん を つかう んだね。`,{},r?`${a} ÷ ${b} = ${q} あまり ${r}`:`${a} ÷ ${b} = ${q}`);return s};
EX.divsplit=({a,b})=>{const T=Math.floor(a/10),O=a%10,pw=316/b,s=SC(340,230),tp=T/b,op=O/b;
  range(b).forEach(p=>{s.add('pl'+p,B(pw-8,110,CP,{rx:12}),{x:12+p*pw+4,y:100});s.add('ql'+p,Tx(a/b,18,CB),{x:12+p*pw+pw/2,y:222,o:0})});
  range(T).forEach(j=>s.add('s'+j,B(8,56,CY,{sw:1.5}),{x:24+j*13,y:16}));range(O).forEach(j=>s.add('o'+j,D(7,CA),{x:30+T*13+16+j*20,y:44}));
  s.step(`${a} を、10 の たば と ばら に 分けて 考えるよ。10 の たば が ${T}こ${O?`、ばら が ${O}こ`:''}。`,{},`${a} = 10 × ${T}${O?` + ${O}`:''}`);
  s.step(`10 の たば ${T}こ を、${b}人 で 分けるよ。`,M(range(T).map(j=>'s'+j),j=>({x:12+(j%b)*pw+14+Math.floor(j/b)*12,y:112,d:j*.12})));
  s.step(`1人 ${tp}たば。つまり ${tp*10}。`,{},`たば：1人 ${tp*10}`);
  if(O){s.step(`ばら の ${O}こ も 分けるよ。1人 ${op}こ。`,M(range(O).map(j=>'o'+j),j=>({x:12+(j%b)*pw+pw/2+(Math.floor(j/b)-(op-1)/2)*16,y:188,d:j*.15})),`ばら：1人 ${op}`)}
  s.step(`1人分 は ${tp*10}${O?` と ${op} で`:' で'} ${a/b}！ ${a} ÷ ${b} = ${a/b}。`,M(range(b).map(p=>'ql'+p),()=>({o:1})),`${a} ÷ ${b} = ${a/b}`);return s};
EX.bench=({n,b})=>{const c=Math.ceil(n/b),bw=b*22+10,per=Math.max(1,Math.floor(330/(bw+8))),br=Math.ceil(c/per),by=20+Math.ceil(n/10)*26+20,s=SC(340,by+br*52),BP=k=>[10+(k%per)*(bw+8),by+Math.floor(k/per)*52];
  range(c).forEach(k=>s.add('b'+k,B(bw,12,k<c-1?CY:CG,{rx:4}),{x:BP(k)[0],y:BP(k)[1]+30,o:k<c-1?0:0}));
  range(n).forEach(i=>s.add('p'+i,D(8,CB),{x:30+(i%10)*28,y:20+Math.floor(i/10)*26}));
  const seat=i=>{const k=Math.floor(i/b),j=i%b;return [BP(k)[0]+16+j*22,BP(k)[1]+16]};const full=(c-1)*b;
  s.step(`${n}人 が、長いす に ${b}人ずつ すわるよ。`,{},`${n}人 を ${b}人ずつ`);
  s.step(`${b}人ずつ すわって いこう。`,J(M(range(c-1).map(k=>'b'+k),k=>({o:1,d:k*.1})),M(range(full).map(i=>'p'+i),i=>({x:seat(i)[0],y:seat(i)[1],d:.3+i*.04}))));
  s.step(`${c-1}きゃく で ${full}人 すわれた。でも、${n-full}人 が まだ 立って いるね。${n} ÷ ${b} = ${c-1} あまり ${n-full}。`,M(range(n-full).map(k=>'p'+(full+k)),()=>({s:1.4,f:CA})),`${n} ÷ ${b} = ${c-1} あまり ${n-full}`);
  s.step(`この ${n-full}人 の ために、長いす が もう 1きゃく いるよ。`,J({['b'+(c-1)]:{o:1}},M(range(n-full).map(k=>'p'+(full+k)),k=>({x:seat(full+k)[0],y:seat(full+k)[1],s:1,d:.3+k*.1}))));
  s.step(`だから ${c}きゃく。あまり の 人 も すわれる ように、1 たす のが ポイント！`,{},`こたえ：${c}きゃく`);return s};

/* ---------- 図形 ---------- */
EX.circle=({r})=>{const R=92,s=SC(340,230),cx=170,cy=115;s.add('c',`<circle r="${R}" fill="${CB}" fill-opacity=".2" stroke="${CI}" stroke-width="4"/>`,{x:cx,y:cy});
  s.add('rd',Ln(0,0,R,0,CA,5),{x:cx,y:cy,o:0});s.add('rl',Tx(`${r}cm`,18,CA),{x:cx+R/2,y:cy-16,o:0});s.add('dm',Ln(-R,0,R,0,CB,6),{x:cx,y:cy,o:0,sx:0});s.add('dl',Tx(`${r*2}cm`,19,CB),{x:cx,y:cy+22,o:0});s.add('ct',D(6,CI),{x:cx,y:cy,s:0});
  s.step('円 の まん中 の 点 を、中心 と いうよ。',{ct:{s:1.4}},'まん中の点 = 中心');
  s.step('中心 から、円 の まわり まで ひいた 直線 が 半径。',{ct:{s:1},rd:{o:1},rl:{o:1}},`半径 = ${r}cm`);
  s.step('半径 は、どこ に ひいても 同じ 長さ だよ。見ててね。',{rd:{r:360,u:2.6},rl:{o:0}});
  s.step('中心 を 通って、はし から はし まで ひいた 直線 が 直径。',{dm:{sx:1,o:1},rd:{o:0}});
  s.step(`直径 は 半径 2つ分。${r} × 2 = ${r*2}cm。反対に、半径 は 直径 の 半分 だよ。`,{dl:{o:1}},`直径 = 半径 × 2 = ${r*2}cm`);return s};
EX.balls=({r,n})=>{const R0=Math.min(34,140/n),w=n*2*R0,x0=(340-w)/2,s=SC(340,150);s.add('bx',B(w+6,2*R0+6,'none',{sw:4,rx:4}),{x:x0-3,y:17});
  range(n).forEach(i=>{s.add('b'+i,`<circle r="${R0}" fill="${CY}" stroke="${CI}" stroke-width="3"/>`+Ln(-R0*.6,-R0*.6,R0*.6,R0*.6,CI,2),{x:420+i*70,y:20+R0,r:720});s.add('l'+i,Ln(-R0+2,0,R0-2,0,CA,4)+Tx(`${r*2}cm`,13,CI,{y:-12}),{x:x0+R0+i*2*R0,y:20+R0,o:0})});
  s.add('tt',Ln(0,0,w,0,CB,4)+Tx(`${r*2*n}cm`,18,CB,{x:w/2,y:20}),{x:x0,y:36+2*R0,o:0});
  s.step(`半径 ${r}cm の ボール を、箱 に 入れて いくよ。`,M(range(n).map(i=>'b'+i),i=>({x:x0+R0+i*2*R0,r:0,d:i*.35,u:1.4})));
  s.step('ボール を 上 から 見ると 円。ボール 1こ の はば は、直径 と 同じ だよ。',{l0:{o:1}});
  s.step(`直径 は 半径 の 2つ分 だから、${r} × 2 = ${r*2}cm。`,{},`直径 = ${r*2}cm`);
  s.step(`ボール は ${n}こ ならんで いるね。`,M(range(n).map(i=>'l'+i),i=>({o:1,d:i*.2})));
  s.step(`箱 の 長さ は ${r*2} × ${n} = ${r*2*n}cm！`,{tt:{o:1}},`${r*2} × ${n} = ${r*2*n}cm`);return s};
function triScene(b,l,r,h,col){const sum=b+l+r,x=(b*b+l*l-r*r)/(2*b),y=Math.sqrt(Math.max(l*l-x*x,1));let sc=Math.min(220/Math.max(b,Math.abs(x)+b),120/y,300/sum);
  const ox=60-Math.min(0,x*sc),A=[ox,150],Bv=[ox+b*sc,150],Cv=[ox+x*sc,150-y*sc],s=SC(340,h),ang=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
  s.add('poly',`<polygon points="${A} ${Bv} ${Cv}" fill="${CB}" fill-opacity=".2"/>`);
  const sd=[[A,Bv,b,0,22],[A,Cv,l,-30,0],[Bv,Cv,r,30,0]];
  sd.forEach(([p,q,len,dx,dy],i)=>{s.add('s'+i,Ln(0,0,len*sc,0,col?[CA,CB,CG][i]:CI,col?7:5),{x:p[0],y:p[1],r:ang(p,q)});s.add('l'+i,Tx(`${len}cm`,17),{x:(p[0]+q[0])/2+dx,y:(p[1]+q[1])/2+dy,o:0})});
  return {s,sc}}
EX.tri=({b,l,r,angle})=>{const {s}=triScene(b,l,r,200),eq=b===l&&l===r,hi=eq?[0,1,2]:l===r?[1,2]:b===l?[0,1]:b===r?[0,2]:[];
  s.step('三角形 の 3つ の 辺 の 長さ を くらべよう。');
  s.step(`辺 の 長さ は、${b}cm、${l}cm、${r}cm。`,M(['l0','l1','l2'],i=>({o:1,d:i*.4})),`辺：${b}cm、${l}cm、${r}cm`);
  s.step(eq?`3つ の 辺 が ぜんぶ ${b}cm。`:hi.length?`${[b,l,r][hi[0]]}cm の 辺 が 2つ ある ね。`:'同じ 長さ の 辺 は ない ね。',M(hi.map(i=>'s'+i),i=>({k:CA,d:i*.3})));
  s.step(eq?'3つ の 辺 が みんな 同じ 長さ の 三角形 を、正三角形 と いうよ。':hi.length?'2つ の 辺 が 同じ 長さ の 三角形 を、二等辺三角形 と いうよ。':'だから、二等辺三角形 でも 正三角形 でも ないよ。',{},eq?'正三角形':hi.length?'二等辺三角形':'どちらでもない');
  if(angle==='iso')s.step('二等辺三角形 は、同じ 長さ の 辺 に はさまれた 2つ の 角 の 大きさ が 同じ。紙で 作って 半分に おると ぴったり 重なるよ。',{},'同じ大きさの角 = 2つ');
  else if(angle)s.step('正三角形 は、3つ の 角 の 大きさ も みんな 同じ だよ。');return s};
EX.triper=({s:S3})=>{const b=S3[2],l=S3[0],r=S3[1],{s,sc}=triScene(b,l,r,260,1),sum=b+l+r,x0=(340-sum*sc)/2,Y=225;
  s.add('tl',Tx(`${sum}cm`,22,CA),{x:170,y:Y+26,o:0});
  s.step('まわり の 長さ は、三角形 の まわり を ぐるっと 1しゅう した 長さ だよ。',M(['l0','l1','l2'],i=>({o:1,d:i*.3})));
  const xs=[x0+l*sc+r*sc,x0,x0+l*sc];
  s.step('3つ の 辺 を、まっすぐ 1本 に ならべて みよう。',J({poly:{o:0}},M(['s1','s2','s0'],(k,id)=>{const i=+id[1];return {x:xs[i],y:Y,r:0,d:k*.6,u:1.2}}),M(['l1','l2','l0'],(k,id)=>{const i=+id[1],L=[b,l,r][i];return {x:xs[i]+L*sc/2,y:Y-18,d:k*.6+.4}})));
  s.step(`${l}cm と ${r}cm と ${b}cm を つなげると…`,M(['s0','s1','s2'],()=>({s:1.04})));
  s.step(`${l} + ${r} + ${b} = ${sum}cm。`+(l===b?`3つ とも 同じ なので ${l} × 3 でも いいね。`:`${l}cm の 辺 が 2本 ある のを わすれずに。`),{tl:{o:1}},`${l} + ${r} + ${b} = ${sum}cm`);return s};

/* ---------- □の式・グラフ ---------- */
EX.tape=({unk,whole,known,other})=>{const s=SC(340,170);
  if(unk==='part'){const x=whole-known,wx=Math.max(60,Math.min(240,300*x/whole));
    s.add('w',B(300,36,CY,{rx:4})+Tx(`ぜんぶ ${whole}`,18,CI,{x:150,y:18}),{x:20,y:20,sx:0});s.add('k',B(300-wx,36,CB,{rx:4})+Tx(known,20,'#fff',{x:(300-wx)/2,y:18}),{x:20+wx,y:84,sx:0});
    s.add('u',B(wx,36,CP,{rx:4})+Tx('□',22,CI,{x:wx/2,y:18}),{x:20,y:84,o:0});s.add('ua',Tx(x,24,CA),{x:20+wx/2,y:140,o:0});
    s.step('図 に かいて 考えよう。');s.step(`ぜんぶ で ${whole}。`,{w:{sx:1}},`ぜんぶ = ${whole}`);
    s.step(`そのうち ${known} は、わかって いる。`,{k:{sx:1}},`わかっている = ${known}`);s.step('のこり の ぶぶん が □ だね。',{u:{o:1}});
    s.step(`□ は、ぜんぶ から ${known} を ひいた 数。${whole} − ${known} = ${x}。`,{ua:{o:1}},`□ = ${whole} − ${known} = ${x}`);return s}
  const tot=known+other,wk=Math.max(60,Math.min(240,300*known/tot));
  s.add('k',B(wk,36,CB,{rx:4})+Tx(known,20,'#fff',{x:wk/2,y:18}),{x:20,y:84,sx:0});s.add('o2',B(300-wk,36,CP,{rx:4})+Tx(other,20,CI,{x:(300-wk)/2,y:18}),{x:20+wk,y:84,sx:0});
  s.add('w',B(300,36,CY,{rx:4})+Tx('ぜんぶ □',18,CI,{x:150,y:18}),{x:20,y:20,sx:0});s.add('wa',Tx(tot,24,CA),{x:170,y:148,o:0});
  s.step(`□ から ${known} を ひくと ${other} に なる。図 に かいて 考えよう。`);
  s.step(`ひいた ${known} と、のこった ${other} を ならべるよ。`,{k:{sx:1},o2:{sx:1,d:.4}});
  s.step('この 2つ を あわせた ぜんぶ が □ だね。',{w:{sx:1}});
  s.step(`□ は ${known} + ${other} = ${tot}。`,{wa:{o:1}},`□ = ${known} + ${other} = ${tot}`);return s};
EX.graph=({items,vals,s:sc,ask,i,j,u='人'})=>{const s=SC(320,214),X0=46,X1=312,Y0=182,Y1=34,stp=(Y0-Y1)/10,bw=(X1-X0)/items.length,bx=k=>X0+k*bw+bw*.22,top=k=>Y0-vals[k]/sc*stp;
  s.add('g',graphSVG(items,vals,sc,null,u).replace('<svg viewBox="0 0 320 214" width="320"','<svg x="0" y="0" width="320" height="214" viewBox="0 0 320 214"'));
  range(5).forEach(k=>s.add('tk'+k,D(8,CY,{sw:1.5})+Tx(k+1,11,CI),{x:X0,y:Y0-(k+1)*stp,o:0,s:.3}));
  range(items.length).forEach(k=>s.add('h'+k,B(bw*.56,vals[k]/sc*stp,CA),{x:bx(k),y:top(k),o:0}));
  const vl=k=>s.add('v'+k,Ln(-(bx(k)-X0),0,0,0,CA,2.5,{dash:'5 4'}),{x:bx(k),y:top(k),sx:0});
  s.step('ぼうグラフ を 読むよ。まず、1目もり が いくつ か しらべよう。');
  s.step(`0 から ${5*sc} まで に、目もり は 5つ。`,M(range(5).map(k=>'tk'+k),k=>({o:1,s:1,d:k*.3})));
  s.step(`${5*sc} を 5つ に 分けて いる から、1目もり は ${sc}${u}。`,{},`1目もり = ${sc}${u}`);
  if(ask==='val'){vl(i);s.step(`${items[i]} の ぼう を 見てね。`,{['h'+i]:{o:1}});s.step('ぼう の 上 から、よこ に 線 を ひくと…',{['v'+i]:{sx:1}});
    s.step(`${vals[i]/sc}目もり。${sc===1?'':`${sc}${u} が ${vals[i]/sc}こ で `}${vals[i]}${u}。`,{},`${items[i]} = ${vals[i]}${u}`)}
  if(ask==='max'){const k=vals.indexOf(Math.max(...vals));s.step('いちばん 長い ぼう を さがそう。',M(range(items.length).map(m=>'h'+m),m=>({o:.35,d:m*.2})));
    s.step(`いちばん 長い のは ${items[k]}。${vals[k]}${u} だよ。`,J(M(range(items.length).map(m=>'h'+m),()=>({o:0})),{['h'+k]:{o:1}}),`いちばん多い：${items[k]}`)}
  if(ask==='diff'){vl(i);vl(j);s.step(`${items[i]} と ${items[j]} の ぼう を 見るよ。`,{['h'+i]:{o:1},['h'+j]:{o:1}});
    s.step(`${items[i]} は ${vals[i]}${u}、${items[j]} は ${vals[j]}${u}。`,{['v'+i]:{sx:1},['v'+j]:{sx:1,d:.4}},`${items[i]} ${vals[i]}${u}・${items[j]} ${vals[j]}${u}`);
    s.step(`ちがい は ${vals[i]} − ${vals[j]} = ${vals[i]-vals[j]}${u}。`,{},`ちがい = ${vals[i]-vals[j]}${u}`)}
  return s};

/* ---------- 組み立て ---------- */
function probCard(q){const form=q.form?`<div class="pv-form">${q.form.map(x=>typeof x==='number'?'<span class="pv-q">？</span>':`<span>${x}</span>`).join('')}</div>`:'';
  return `${q.text?`<div class="pv-qt">${q.text}</div>`:''}${form}`}
function buildScene(q){const p=q.p;if(!p||!EX[p.k])return null;const sc=EX[p.k](p);if(!sc||!sc.st.length)return null;
  const pre=[];if(p.lead)pre.push({c:p.lead,set:{},memo:p.leadMemo});if(p.pre==='box')pre.push({c:`□ × ${p.b} = ${p.a} は、「□こずつ が ${p.b}人分 で ${p.a}こ」 という こと。${p.a}こ を ${p.b}人 で 分けた 1人分 を もとめよう。`,set:{},memo:`□ = ${p.a} ÷ ${p.b}`});
  if(p.pre==='boxdiv')pre.push({c:`1人 ${p.a}こずつ で ${p.b}人分。それを ぜんぶ あわせた のが はじめ の 数 だね。かけ算 で もとめよう。`,set:{},memo:`□ = ${p.a} × ${p.b}`});
  sc.st=[...pre,...sc.st];sc.st[0]={...sc.st[0],c:'この 問題 を、いっしょに 考えよう。'+sc.st[0].c};return sc}
function sceneSVG(sc){return `<svg viewBox="0 0 ${sc.w} ${sc.h}" width="${sc.w}" style="max-width:100%;height:auto;display:block;margin:0 auto;overflow:visible" role="img">${sc.o.map(o=>`<g class="ob" data-id="${o.id}">${o.svg}</g>`).join('')}</svg>`}
function stateAt(sc,i){const s={};sc.o.forEach(o=>s[o.id]={...o.init});for(let k=0;k<=i;k++)for(const id in sc.st[k].set){if(!s[id])continue;const v={...sc.st[k].set[id]};delete v.d;delete v.u;Object.assign(s[id],v)}return s}
function applyScene(root,sc,i,instant){const s=stateAt(sc,i),set=i>=0?sc.st[i].set:{};let end=0;
  root.querySelectorAll('.ob').forEach(el=>{const id=el.dataset.id,v=s[id],st=set[id]||{};const d=instant?0:(st.d||0),u=instant?0:(st.u||.9);if(st&&Object.keys(st).length)end=Math.max(end,d+u);
    el.style.transition=instant?'none':`transform ${u}s cubic-bezier(.45,.05,.25,1) ${d}s, opacity .6s ease ${d}s`;
    el.style.transform=`translate(${v.x}px,${v.y}px) rotate(${v.r}deg) scale(${v.sx*v.s},${v.sy*v.s})`;el.style.opacity=v.o;
    el.querySelectorAll('.sh').forEach(e=>{e.style.transition=instant?'none':`fill .6s ease ${d}s`;if(v.f)e.style.fill=v.f;else e.style.fill=''});
    el.querySelectorAll('.ln').forEach(e=>{e.style.transition=instant?'none':`stroke .6s ease ${d}s`;e.style.stroke=v.k||''});
    const t=el.querySelector('.tx');if(t&&v.t!=null&&t.textContent!==String(v.t))t.textContent=v.t});return end}

/* ========== プレイヤー ========== */
let PL=null;
function stopSpeech(){if(!PL)return;PL.id++;clearTimeout(PL.timer);clearTimeout(PL.safety);stopVoice()}
function speakThen(text,minMs,done){const id=++PL.id,t0=Date.now(),fallback=2200+sayify(text).length*170;let fin=false;
  const end=()=>{if(fin||!PL||PL.id!==id)return;fin=true;clearTimeout(PL.safety);const wait=Math.max(1100,minMs-(Date.now()-t0)+500);PL.timer=setTimeout(()=>{if(PL&&PL.id===id)done()},wait)};
  if(S.sound===false){PL.timer=setTimeout(end,fallback);return}
  PL.safety=setTimeout(end,fallback*2.5+4000);
  speak(text,ok=>{if(!PL||PL.id!==id)return;if(ok)end();else PL.timer=setTimeout(end,fallback)});
  PL.id=id}
function openVideo(q,onClose){let sc=null;try{sc=buildScene(q)}catch(e){console.error(e)}if(!sc)return;
  const k=SKM[q.skill];st(q.skill).vid=(st(q.skill).vid||0)+1;save();
  openPlayer({sc,chip:k.subj==='rika'?'りか':k.g+'年',chipCls:'g'+k.g,title:'🎬 '+k.name,prob:`<span class="pv-tag">もんだい</span>${probCard(q)}`,onClose})}
/* opts: sc, chip, chipCls, title, prob(html), onClose, memoTitle, endLine */
function openPlayer(o){const sc=o.sc;
  PL={sc,i:-1,playing:true,id:0,onClose:o.onClose,ended:false,ans:{},o};
  const el=document.createElement('div');el.id='pv';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',o.title);
  el.innerHTML=`<div class="pv-in${o.glimpse?' glimpse':''}"><div class="pv-top"><span class="gchip ${o.chipCls||'g3'}">${o.chip}</span><b>${o.title}</b><button class="ghost" id="pvx">とじる</button></div>
    ${o.prob?`<div class="pv-prob">${o.prob}</div>`:''}
    <div class="pv-stage" id="pvs">${sceneSVG(sc)}</div>
    <div class="pv-capw"><svg class="pv-pet" viewBox="-40 -62 80 66" width="54" height="46">${petSVG(Math.max(1,level(S.stars)),S.wear)}</svg><div class="pv-cap" id="pvc" aria-live="polite"></div></div>
    <div id="pvq"></div>
    <div class="pv-memo" id="pvm2"></div>
    <div class="prog" id="pvd"></div>
    <div class="pv-ctl"><button class="key sub" id="pvb">◀ もどる</button><button class="key go" id="pvp"></button><button class="key sub" id="pvn">すすむ ▶</button></div>
    <button class="ghost" id="pvm" style="margin-top:6px">${S.sound===false?'🔇 声なし（字幕だけ）':'🔊 声あり'}</button></div>`;
  document.body.appendChild(el);
  applyScene($('#pvs'),sc,-1,true);
  $('#pvx').onclick=closeVideo;$('#pvb').onclick=()=>{stopSpeech();if(PL.i>0)showF(PL.i-1)};$('#pvn').onclick=()=>{stopSpeech();if(PL.i<sc.st.length-1){const f=PL.sc.st[PL.i];if(f.quiz&&!PL.ans[PL.i])PL.ans[PL.i]='skip';showF(PL.i+1)}};
  $('#pvp').onclick=()=>{if(PL.playing){PL.playing=false;stopSpeech();ctl()}else{PL.playing=true;if(PL.ended){applyScene($('#pvs'),sc,-1,true);requestAnimationFrame(()=>requestAnimationFrame(()=>showF(0)))}else{const f=PL.sc.st[PL.i];if(f&&f.quiz&&!PL.ans[PL.i]){PL.ans[PL.i]='skip';showF(PL.i+1)}else showF(PL.i)}}};
  $('#pvm').onclick=()=>{S.sound=S.sound===false;save();$('#pvm').textContent=S.sound===false?'🔇 声なし（字幕だけ）':'🔊 声あり';stopSpeech();if(PL.playing)showF(PL.i)};
  el.onclick=e=>{if(e.target===el)closeVideo()};
  requestAnimationFrame(()=>requestAnimationFrame(()=>showF(0)));$('#pvp').focus();
}
function ctl(){if(!PL)return;const n=PL.sc.st.length,f=PL.sc.st[PL.i],wait=f&&f.quiz&&!PL.ans[PL.i];
  $('#pvp').textContent=PL.ended&&!PL.playing?'🔁 もう1回':wait&&!PL.playing?'こたえを 見る':PL.playing?'⏸ とめる':'▶ 見る';$('#pvb').disabled=PL.i<=0;$('#pvn').disabled=PL.i>=n-1;
  $('#pvd').innerHTML=PL.sc.st.map((_,i)=>`<i class="${i<PL.i?'ok':i===PL.i?'now':''}"></i>`).join('')}
function memoHTML(i){const ms=PL.sc.st.slice(0,i+1).map(x=>x.memo).filter(Boolean);if(!ms.length)return '';const last=PL.sc.st[i].memo;
  return `<div class="pv-mt">${PL.o.memoTitle||'わかったこと'}</div>`+ms.slice(-4).map((m,k,arr)=>`<div class="pv-mi${k===arr.length-1&&last===m?' new':''}">${m}</div>`).join('')}
function quizHTML(f,i){const a=PL.ans[i];if(!f.quiz)return '';const z=f.quiz;
  if(a&&a!=='skip'){const ok=a===z.ans;return `<div class="pvq-res ${ok?'ok':'ng'} pop">${ok?'🎉 せいかい！ すごい！':'おしい！ こたえは「'+esc(z.ans)+'」。いっしょに 見ていこう。'}</div>`}
  if(a==='skip')return '';
  return `<div class="pvq pop"><div class="pvq-t">🤔 ${z.ask}</div><div class="pvq-c">${z.choices.map((c,k)=>`<button class="choice" data-z="${k}">${esc(c)}</button>`).join('')}</div><button class="ghost" id="pvskip">見るだけに する</button></div>`}
function showF(i){if(!PL)return;PL.i=i;PL.ended=false;const f=PL.sc.st[i];const endS=applyScene($('#pvs'),PL.sc,i,false);$('#pvc').textContent=f.c;$('#pvm2').innerHTML=memoHTML(i);
  const qa=$('#pvq');qa.innerHTML=quizHTML(f,i);ctl();
  if(f.quiz&&!PL.ans[i]){qa.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const v=f.quiz.choices[+b.dataset.z];PL.ans[i]=v;const ok=v===f.quiz.ans;tone(ok?[660,990,1320]:[440,392],.12);
      if(PL.o.onQuiz)PL.o.onQuiz(ok);qa.innerHTML=quizHTML(f,i);stopSpeech();PL.playing=true;ctl();
      speak(ok?'すごい！ せいかい！':'おしい！ いっしょに 見てみよう。',()=>{if(PL&&PL.i===i&&PL.playing)showF(i+1)})});
    $('#pvskip').onclick=()=>{PL.ans[i]='skip';stopSpeech();PL.playing=true;showF(i+1)};
    if(PL.playing)speakThen(f.c,endS*1000,()=>{if(PL){PL.playing=false;ctl()}});return}
  if(PL.playing)speakThen(f.c,endS*1000,()=>{if(PL.i<PL.sc.st.length-1)showF(PL.i+1);else{PL.playing=false;PL.ended=true;ctl();tone([523,784],.12);if(PL.o.onEnd)PL.o.onEnd();setTimeout(()=>{if(PL&&PL.ended)speak(PL.o.endLine||'exe')},500)}})}
function closeVideo(){if(!PL)return;stopSpeech();const cb=PL.onClose;PL=null;const el=$('#pv');if(el)el.remove();if(cb)cb()}

