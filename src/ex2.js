/* ========== せつめい（v5で追加：算数） ========== */
/* <svg>…</svg> を シーンの中に うめこむ（幅 w） */
function emb(svg,w){const m=svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/);const vw=m?+m[3]:300,vh=m?+m[4]:150;w=w||vw;const h=w*vh/vw;
  const inner=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="${m?m[1]+' '+m[2]+' '+vw+' '+vh:'0 0 300 150'}" overflow="visible">${inner}</svg>`}
const pill=(t,f,w)=>{w=w||120;return `<rect class="sh" x="${-w/2}" y="-17" width="${w}" height="34" rx="17" fill="${f||CY}" stroke="${CI}" stroke-width="2.5"/>`+Tx(t,16)};
/* ---- 数直線 ---- */
EX.numline=({from,step,n,mark,lab,fmt,den})=>{const X0=24,X1=316,dx=(X1-X0)/n,X=i=>X0+i*dx,Y=90,s=SC(340,170);
  const val=i=>fmt==='dec'?dec(Math.round(from*10)+i):fmt==='fd'?dec(i):fmt==='frac'?`${i}/${den}`:String(from+i*step);
  const stT=fmt==='dec'||fmt==='fd'?'0.1':fmt==='frac'?`1/${den}`:String(step);
  let tk=Ln(X0-8,0,X1+12,0,CI,3);for(let i=0;i<=n;i++)tk+=Ln(X(i),-8,X(i),8,CI,i===0||i===n?3:1.8);s.add('ln',tk,{y:Y});
  lab.forEach(([i,t],k)=>s.add('lb'+k,Tx(t,15),{x:X(i),y:Y+30}));
  s.add('br',`<path d="M0 0 Q${(X(n)-X(0))/2} -40 ${X(n)-X(0)} 0" fill="none" stroke="${CB}" stroke-width="3"/>`+Tx(`${n}こに 分ける`,14,CB,{x:(X(n)-X(0))/2,y:-34}),{x:X(0),y:Y-12,o:0,sx:.2});
  s.add('one',`<path d="M0 0 Q${dx/2} -24 ${dx} 0" fill="none" stroke="${CA}" stroke-width="3"/>`+Tx(stT,14,CA,{x:dx/2,y:-26}),{x:X(0),y:Y-12,o:0});
  s.add('pt',D(8,CA),{x:X(0),y:Y});
  range(mark).forEach(k=>s.add('c'+k,Tx(k+1,12,CA),{x:X(k+1),y:Y-20,o:0,s:.3}));
  s.add('ans',pill(val(mark),CY,110),{x:X(mark),y:Y+60,o:0,s:.4});
  s.step('数直線を 読むよ。まず、数字が 書いてある 目もりを 見よう。',M(lab.map((_,k)=>'lb'+k),k=>({s:1.25,d:k*.3})));
  s.step(`${lab[0][1]} から ${lab[lab.length-1][1]} までが、${n}この 目もりに 分かれているね。`,J(M(lab.map((_,k)=>'lb'+k),()=>({s:1})),{br:{o:1,sx:1}}));
  s.step(`だから 1目もりは ${stT}。`,{br:{o:.25},one:{o:1}},`1目もり = ${stT}`);
  s.step(`${lab[0][1]} から ↓の ところまで、目もりを 数えよう。`,J({one:{o:0},pt:{x:X(mark),u:Math.max(1,mark*.35)}},M(range(mark).map(k=>'c'+k),k=>({o:1,s:1,d:k*.35}))));
  s.step(`${mark}目もり だから、${fmt==='frac'?`1/${den} が ${mark}こで`:fmt==='int'||!fmt?`${lab[0][1]} から ${stT}ずつ ${mark}こ すすんで`:`0.1 が ${mark}こ 分 すすんで`} ${val(mark)}！`+(fmt==='fd'?` 分数の ${mark}/10 と 小数の ${val(mark)} は 同じ 大きさ だよ。`:''),{ans:{o:1,s:1}},`こたえ：${val(mark)}`);return s};
/* ---- 大小（>・<） ---- */
EX.cmp=({a,b,kind})=>{const sa=kind==='dec'?(dec(a).includes('.')?dec(a):dec(a)+'.0'):String(a),sb=kind==='dec'?(dec(b).includes('.')?dec(b):dec(b)+'.0'):String(b);
  const L=Math.max(sa.length,sb.length),pa=sa.padStart(L,' '),pb=sb.padStart(L,' '),cw=40,x0=170-L*cw/2+cw/2,s=SC(340,200);
  let k=0;while(k<L&&pa[k]===pb[k])k++;
  [pa,pb].forEach((str,r)=>[...str].forEach((ch,i)=>s.add(`d${r}_${i}`,Tx(ch===' '?'':ch,34),{x:x0+i*cw,y:60+r*56,o:0})));
  s.add('hl',B(cw,112,CY,{rx:8,sw:0,op:.7}),{x:x0-cw/2,y:30,o:0});s.o.unshift(s.o.pop());
  s.add('sym',Tx(a>b?'>':'<',40,CA),{x:170,y:176,o:0,s:.3});s.add('ex',Tx(`${kind==='dec'?dec(a):a}  ${a>b?'>':'<'}  ${kind==='dec'?dec(b):b}`,22,CI),{x:170,y:176,o:0});
  s.step(`2つの 数を、くらいを そろえて ならべるよ。${kind==='dec'?'小数点の 位置を そろえるのが ポイント。':''}`,M([...range(L).map(i=>'d0_'+i),...range(L).map(i=>'d1_'+i)],i=>({o:1,d:(i%L)*.12})));
  s.step('いちばん 大きい くらいから、じゅんに くらべよう。',{hl:{o:.7,x:x0-cw/2}});
  if(k>0)s.step(`ここまでは 同じ 数字。つぎの くらいへ。`,{hl:{x:x0+(k-1)*cw-cw/2,u:1}});
  s.step(`ここで ちがう！ ${pa[k]} と ${pb[k]}。${Math.max(+pa[k]||0,+pb[k]||0)}の ほうが 大きいね。`,{hl:{x:x0+k*cw-cw/2,u:.8},['d0_'+k]:{s:1.3},['d1_'+k]:{s:1.3}},`${pa[k]} と ${pb[k]} を くらべる`);
  s.step(`だから ${kind==='dec'?dec(a):a} ${a>b?'>':'<'} ${kind==='dec'?dec(b):b}。記号の ひらいている ほうが 大きい 数。`,{sym:{o:0},ex:{o:1}},`${kind==='dec'?dec(a):a} ${a>b?'>':'<'} ${kind==='dec'?dec(b):b}`);return s};
/* ---- 暗算 ---- */
EX.mental=({a,b,op})=>{const T=Math.floor(b/10)*10,O=b%10,sg=op==='-'?-1:1,m1=a+sg*T,r=m1+sg*O,lo=Math.min(a,r)-4,hi=Math.max(a,r)+4,X=v=>20+(v-lo)*300/(hi-lo),s=SC(340,190),Y=130;
  s.add('ln',Ln(10,0,330,0,CI,3),{y:Y});[[a,'a'],[m1,'m'],[r,'r']].forEach(([v,id])=>s.add('t'+id,Ln(0,-10,0,10,CI,3)+Tx(v,16,id==='r'?CA:CI,{y:28}),{x:X(v),y:Y,o:id==='a'?1:0}));
  s.add('h1',arcO(X(m1)-X(a),`${op==='-'?'−':'+'}${T}`,CB),{x:X(a),y:Y-6,sx:0});s.add('h2',arcO(X(r)-X(m1),`${op==='-'?'−':'+'}${O}`,CA),{x:X(m1),y:Y-6,sx:0});s.add('pt',D(9,CA),{x:X(a),y:Y});
  s.add('sp',Tx(`${b} = ${T} + ${O}`,22,CI),{x:170,y:30,o:0});
  s.step(`${a} ${op==='-'?'−':'+'} ${b} を、ひっ算を 書かずに 考えるよ。`);
  s.step(`${b}を「${T}」と「${O}」に 分けよう。`,{sp:{o:1}},`${b} = ${T} + ${O}`);
  s.step(`まず ${a} ${op==='-'?'から':'に'} ${T} ${op==='-'?'ひく':'たす'}と ${m1}。`,{h1:{sx:1},pt:{x:X(m1)},tm:{o:1}},`${a} ${op==='-'?'−':'+'} ${T} = ${m1}`);
  s.step(`つぎに ${O} ${op==='-'?'ひく':'たす'}と ${r}！`,{h2:{sx:1},pt:{x:X(r)},tr:{o:1}},`${m1} ${op==='-'?'−':'+'} ${O} = ${r}`);
  s.step(`${a} ${op==='-'?'−':'+'} ${b} = ${r}。十の くらいから じゅんに 考えると、頭の 中で 計算できるね。`);return s};
/* ---- 見つもり ---- */
EX.est=({a,b,A,B})=>{const s=SC(340,200);
  s.add('a',pill(a,CP,90),{x:80,y:40});s.add('b',pill(b,CP,90),{x:80,y:100});s.add('A',pill('およそ '+A,CY,130),{x:250,y:40,o:0,s:.4});s.add('B',pill('およそ '+B,CY,130),{x:250,y:100,o:0,s:.4});
  s.add('ar1',Tx('→',24,CA),{x:150,y:40,o:0});s.add('ar2',Tx('→',24,CA),{x:150,y:100,o:0});s.add('sum',Tx(`${A} + ${B} = ${A+B}`,24,CA),{x:170,y:166,o:0});
  s.step('見つもりは、だいたいの 大きさを すばやく 知る ための 方法だよ。');
  s.step(`${a}は、百の くらいまでの がい数に すると ${A}。十の くらいの 数字を 見て、4までは 切りすて、5からは 切り上げるよ。`,{ar1:{o:1},A:{o:1,s:1}},`${a} → およそ ${A}`);
  s.step(`${b}は およそ ${B}。`,{ar2:{o:1},B:{o:1,s:1}},`${b} → およそ ${B}`);
  s.step(`${A} + ${B} = ${A+B}。だから 答えは だいたい ${A+B}！`,{sum:{o:1}},`およそ ${A+B}`);return s};
/* ---- 分配法則 ---- */
EX.distrib=({a,b,x,y})=>{const c=Math.min(30,280/(b+1),130/a),x0=(340-c*b-14)/2,s=SC(340,a*c+80);
  for(let r=0;r<a;r++)for(let k=0;k<b;k++)s.add(`d${r}_${k}`,D(c*.36,CP),{x:x0+k*c+c/2+(k>=x?14:0),y:20+r*c+c/2});
  s.add('cut',Ln(0,0,0,a*c+8,CA,3,{dash:'6 5'}),{x:x0+x*c+7,y:14,o:0});
  s.add('t1',Tx(`${a}×${x}=${a*x}`,17,CA),{x:x0+x*c/2,y:a*c+44,o:0});s.add('t2',Tx(`${a}×${y}=${a*y}`,17,CB),{x:x0+x*c+14+y*c/2,y:a*c+44,o:0});
  s.step(`●が たてに ${a}こ、よこに ${b}こ。ぜんぶで ${a} × ${b} こ だね。`,{},`ぜんぶ = ${a} × ${b}`);
  s.step(`よこの ${b}こを、${x}こ と ${y}こ に 分けてみよう。`,{cut:{o:1}});
  s.step(`左は ${a} × ${x} = ${a*x}こ。`,J(M(range(a*x).map(i=>`d${Math.floor(i/x)}_${i%x}`),i=>({f:CA,d:i*.02})),{t1:{o:1}}),`${a} × ${x} = ${a*x}`);
  s.step(`右は ${a} × ${y} = ${a*y}こ。`,J(M(range(a*y).map(i=>`d${Math.floor(i/y)}_${x+i%y}`),i=>({f:CB,d:i*.02})),{t2:{o:1}}),`${a} × ${y} = ${a*y}`);
  s.step(`あわせて ${a*x} + ${a*y} = ${a*b}。${a} × ${b} は、${a} × ${x} と ${a} × ${y} を たした 数 なんだ。`,{},`${a}×${b} = ${a}×${x} + ${a}×${y}`);return s};
/* ---- 結合法則 ---- */
EX.assoc=({x,y,z})=>{const s=SC(340,200);
  s.add('l1',Tx(`(${x} × ${y}) × ${z}`,24),{x:170,y:40});s.add('r1',Tx(`= ${x*y} × ${z} = ${x*y*z}`,22,CB),{x:170,y:80,o:0});
  s.add('l2',Tx(`${x} × (${y} × ${z})`,24),{x:170,y:124,o:0});s.add('r2',Tx(`= ${x} × ${y*z} = ${x*y*z}`,22,CA),{x:170,y:164,o:0});
  s.step(`${x} × ${y} × ${z} を、前から 計算すると…`);
  s.step(`${x} × ${y} = ${x*y}。それに ${z} を かけて ${x*y*z}。`,{r1:{o:1}},`前から：${x*y*z}`);
  s.step(`こんどは、後ろの ${y} × ${z} を 先に 計算してみよう。`,{l2:{o:1}});
  s.step(`${y} × ${z} = ${y*z}。${x} × ${y*z} = ${x*y*z}。`,{r2:{o:1}},`後ろから：${x*y*z}`);
  s.step(`どちらも ${x*y*z}！ かけ算は、どこから 先に 計算しても 答えは 同じ。${y*z===10||y*z===20?`${y*z}の ような きりの いい 数を 先に 作ると らくだよ。`:''}`,{},`${x} × ${y} × ${z} = ${x} × ${y*z}`);return s};
/* ---- わり算（いくつずつ → 何人） ---- */
EX.divgroup=({a,b,w,u})=>{const q=a/b,s=SC(340,240),pile=i=>[30+(i%12)*24,20+Math.floor(i/12)*22],gp=g=>[40+(g%5)*64,150+Math.floor(g/5)*52];
  range(a).forEach(i=>s.add('d'+i,D(7,CA),{x:pile(i)[0],y:pile(i)[1]}));
  range(q).forEach(g=>s.add('g'+g,`<rect x="-28" y="-18" width="56" height="36" rx="12" fill="${CP}" stroke="${CI}" stroke-width="2"/>`,{x:gp(g)[0],y:gp(g)[1],o:0}));
  range(q).forEach(g=>s.add('n'+g,Tx(g+1,13,CB),{x:gp(g)[0],y:gp(g)[1]-26,o:0}));
  const slot=(g,j)=>[gp(g)[0]-18+(j%4)*12,gp(g)[1]-6+Math.floor(j/4)*12];
  s.step(`${w}が ${a}${u}。1人に ${b}${u}ずつ くばると、何人に くばれるかな？`);
  const go=(g)=>J({['g'+g]:{o:1},['n'+g]:{o:1,d:.3}},M(range(b).map(j=>'d'+(g*b+j)),j=>({x:slot(g,j)[0],y:slot(g,j)[1],d:j*.06})));
  s.step(`${b}${u}ずつ とって、1人目に わたすよ。`,go(0));
  if(q>1){const all={};for(let g=1;g<q;g++){const o=go(g);for(const id in o)all[id]={...o[id],d:(o[id].d||0)+(g-1)*.35}}s.step('2人目、3人目… と、なくなるまで くばろう。',all)}
  s.step(`${q}人に くばれた！ ${b}${u}ずつ ${q}人分。`,{},`${b} × ${q} = ${a}`);
  s.step(`式は ${a} ÷ ${b} = ${q}。「いくつずつ」で 分ける ときも、わり算を つかうよ。`,{},`${a} ÷ ${b} = ${q}人`);return s};
/* ---- 何倍 ---- */
EX.times=({a,n:k,unk,u,n1,n2})=>{const w=Math.min(54,250/k),x0=70,s=SC(340,190),A=unk==='base'?'□':a+u;
  s.add('n1',Tx(n1.length>6?n1.slice(0,6):n1,13,CI,{a:'start'}),{x:4,y:46});s.add('n2',Tx(n2.length>6?n2.slice(0,6):n2,13,CI,{a:'start'}),{x:4,y:116});
  s.add('base',B(w,28,CB,{rx:4})+Tx(A,13,'#fff',{x:w/2,y:14}),{x:x0,y:32,sx:0});
  s.add('big',B(w*k,28,CY,{rx:4})+Tx(unk==='big'?'？':a*k+u,15,CI,{x:w*k/2,y:14}),{x:x0,y:102,sx:0});
  range(k).forEach(i=>{s.add('c'+i,B(w,28,CB,{rx:4,op:.85}),{x:x0,y:32,o:0});s.add('k'+i,`<circle r="10" fill="${CA}"/>`+Tx(i+1,12,'#fff'),{x:x0+i*w+w/2,y:150,o:0})});
  s.add('res',Tx('',22,CA),{x:170,y:178,o:0});
  s.step(unk==='k'?`${n2}は、${n1}の 何こ分 かな？ テープの 図で 考えよう。`:unk==='base'?`${n2}は ${n1}の ${k}倍。${n1}を □ として 図に しよう。`:`${n2}は ${n1}の ${k}倍。図に しよう。`);
  s.step(`${n1}は ${A}。`,{base:{sx:1}},`${n1} = ${A}`);
  if(unk!=='big')s.step(`${n2}は ${a*k}${u}。`,{big:{sx:1}},`${n2} = ${a*k}${u}`);
  s.step(`${n1}の テープを、${n2}の 上に ならべてみよう。`,J(M(range(k).map(i=>'c'+i),i=>({x:x0+i*w,y:102,o:1,d:i*.4})),M(range(k).map(i=>'k'+i),i=>({o:1,d:.4+i*.4}))));
  if(unk==='k')s.step(`ちょうど ${k}こ分！ ${a*k} ÷ ${a} = ${k}。${k}倍 だね。`,{res:{o:1,t:`${a*k} ÷ ${a} = ${k}倍`}},`${a*k} ÷ ${a} = ${k}倍`);
  else if(unk==='base')s.step(`□が ${k}こで ${a*k}${u}。だから □ = ${a*k} ÷ ${k} = ${a}${u}。`,{res:{o:1,t:`□ = ${a*k} ÷ ${k} = ${a}${u}`}},`□ = ${a*k} ÷ ${k} = ${a}`);
  else s.step(`${a}${u}が ${k}こ分。${a} × ${k} = ${a*k}${u}。`,{big:{sx:1},res:{o:1,t:`${a} × ${k} = ${a*k}${u}`}},`${a} × ${k} = ${a*k}${u}`);return s};
/* ---- あまりを 切りすて ---- */
EX.floor=({n,b,w,u,bx})=>{const f=Math.floor(n/b),r=n%b,s=SC(340,230),pile=i=>[30+(i%12)*24,20+Math.floor(i/12)*22],bp=g=>[44+(g%5)*62,140+Math.floor(g/5)*50];
  range(n).forEach(i=>s.add('d'+i,D(7,CA),{x:pile(i)[0],y:pile(i)[1]}));
  range(f+1).forEach(g=>s.add('b'+g,`<rect x="-28" y="-18" width="56" height="36" rx="6" fill="${g<f?CY:'#E6ECF2'}" stroke="${CI}" stroke-width="2" ${g<f?'':'stroke-dasharray="5 4"'}/>`,{x:bp(g)[0],y:bp(g)[1],o:0}));
  const slot=(g,j)=>[bp(g)[0]-18+(j%4)*12,bp(g)[1]-6+Math.floor(j/4)*12];
  s.step(`${w} ${n}${u}を、${b}${u}ずつ ${bx}に 入れていくよ。`);
  s.step(`${b}${u}ずつ 入れると…`,J(M(range(f).map(g=>'b'+g),g=>({o:1,d:g*.3})),M(range(f*b).map(i=>'d'+i),i=>({x:slot(Math.floor(i/b),i%b)[0],y:slot(Math.floor(i/b),i%b)[1],d:Math.floor(i/b)*.3+(i%b)*.04}))));
  s.step(`${f}こ いっぱいに なった。のこりは ${r}${u}。${n} ÷ ${b} = ${f} あまり ${r}。`,J({['b'+f]:{o:1}},M(range(r).map(j=>'d'+(f*b+j)),j=>({x:slot(f,j)[0],y:slot(f,j)[1],d:j*.1}))),`${n} ÷ ${b} = ${f} あまり ${r}`);
  s.step(`のこりの ${r}${u}では、${b}${u}入りの ${bx}は できないね。`,{['b'+f]:{s:1.08}});
  s.step(`だから 答えは ${f}。あまりを 1 たす ときと、たさない ときが ある。お話を よく 読もう。`,{['b'+f]:{o:.3,s:1}},`こたえ：${f}`);return s};
/* ---- 曜日 ---- */
EX.week=({d0,n})=>{const q=Math.floor(n/7),r=n%7,s=SC(340,170),X=i=>32+i*46;
  WEEK.forEach((w,i)=>s.add('w'+i,`<circle class="sh" r="20" fill="${i===0?'#FFD9D9':i===6?'#D9E8FF':CP}" stroke="${CI}" stroke-width="2.5"/>`+Tx(w,17),{x:X(i),y:70}));
  s.add('tok',Tx('🐾',22),{x:X(d0),y:30});s.add('cnt',Tx('',18,CA),{x:170,y:140,o:0});
  s.step(`きょうは ${WEEK[d0]}曜日。${n}日後を 考えるよ。`,{['w'+d0]:{f:CY}});
  s.step('7日 たつと、1しゅう して また 同じ 曜日に もどるね。',{tok:{r:360,u:1.2},cnt:{o:1,t:'7日 → 同じ曜日'}},'7日で もとの 曜日');
  s.step(`${n} ÷ 7 = ${q} あまり ${r}。${q}週間 たっても まだ ${WEEK[d0]}曜日。`,{cnt:{t:`${n} ÷ 7 = ${q} あまり ${r}`}},`${n} ÷ 7 = ${q} あまり ${r}`);
  const d1=(d0+r)%7;
  s.step(`そこから のこりの ${r}日 すすむと…`,{tok:{x:X(d1),r:0,u:Math.max(1,r*.4)}});
  s.step(`${WEEK[d1]}曜日！ あまりの 日数だけ すすめれば いいんだ。`,{['w'+d1]:{f:CA,s:1.2}},`こたえ：${WEEK[d1]}曜日`);return s};
/* ---- ○分前 ---- */
EX.before=({h,m,sub})=>{const e=sub-m,ans=tlabel(h-1,60-e),xm=300-260*m/sub,s=SC(340,170);
  tlBase(s,[{x:40,l:ans,c:CB,o:0},{x:xm,l:`${h}時`},{x:300,l:tlabel(h,m)}]);
  s.add('a1',arcO(-(300-xm),`${m}分`,CA),{x:300,y:104,sx:0});s.add('a2',arcO(-(xm-40),`${e}分`,CB),{x:xm,y:104,sx:0});s.add('mk',D(10,CA),{x:300,y:110});
  s.step(`${tlabel(h,m)}から、${sub}分 もどった 時こくを 考えるよ。`);
  s.step(`まず、ちょうど ${h}時まで もどろう。${m}分 もどると ${h}時。`,{a1:{sx:1},mk:{x:xm}},`${h}時 まで ${m}分`);
  s.step(`${sub}分のうち、のこりは ${sub} − ${m} = ${e}分。`,{},`のこり ${e}分`);
  s.step(`${h}時から さらに ${e}分 もどると、${h-1}時${60-e}分。`,{a2:{sx:1},mk:{x:40},tk0:{o:1}},`こたえ：${ans}`);
  s.step(`ちょうどの 時こくを こえて もどると、「時」も 1つ もどるよ。`);return s};
/* ---- まきじゃく ---- */
EX.measure=({m,lo,hi,v})=>{const s=SC(340,200),X0=20,dx=300/(hi-lo),X=c=>X0+(c-lo)*dx;s.add('img',emb(measureSVG(m,lo,hi,v),340),{x:0,y:40});
  const tens=Math.floor(v/10)*10;s.add('hl',B(Math.max(4,(v-tens)*dx),8,CA,{rx:3,sw:0}),{x:X(tens),y:116,sx:0});
  s.add('t1',pill(`${m}m`,CY,70),{x:60,y:20,o:0});s.add('t2',pill(`${tens}cm`,CY,80),{x:170,y:20,o:0});s.add('t3',pill(`${v-tens}cm`,CY,70),{x:280,y:20,o:0});
  s.step(`まきじゃくを 読むよ。赤い しるしは「${m}m」の ところ。`,{t1:{o:1}},`${m}m`);
  s.step('黒い 数字は、10cmごとの 目もり。↑は どの 数字の あと かな？',{t2:{o:1}},`10cmごと → ${tens}cm`);
  s.step(`${tens}cmから、小さい 目もりを 1cmずつ 数えると ${v-tens}cm。`,{hl:{sx:1,u:1.2},t3:{o:1}},`あと ${v-tens}cm`);
  s.step(`${tens} + ${v-tens} = ${v}cm。だから ${m}m${v}cm！`,{},`こたえ：${m}m${v}cm`);return s};
/* ---- 道のり と きょり ---- */
EX.route=({a,b,c,ask})=>{const s=SC(340,230);s.add('img',emb(routeSVG(a,b,c),340),{x:0,y:30});
  s.add('road',`<path d="M40 140 L170 40 L300 140" fill="none" stroke="${CY}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`,{x:0,y:30,o:0});s.o.splice(0,0,s.o.pop());
  s.add('st',Ln(40,140,300,140,CA,8),{x:0,y:30,o:0});
  s.add('r',pill(`道のり ${a} + ${b} = ${a+b}m`,CY,230),{x:170,y:14,o:0});s.add('k',pill(`きょり ${c}m`,'#FFD9D9',150),{x:170,y:212,o:0});
  s.step('家から 学校まで、2つの 長さが あるよ。');
  s.step(`道に そって はかった 長さが「道のり」。${a}m と ${b}m を たして ${a+b}m。`,{road:{o:.8},r:{o:1}},`道のり = ${a+b}m`);
  s.step(`まっすぐに はかった 長さが「きょり」。${c}m。`,{st:{o:1},k:{o:1}},`きょり = ${c}m`);
  s.step(ask==='diff'?`ちがいは ${a+b} − ${c} = ${a+b-c}m。まがる ぶん、道のりの ほうが 長いね。`:ask==='road'?`聞かれているのは 道のり。だから ${a+b}m！`:`聞かれているのは きょり。だから ${c}m！`,{},ask==='diff'?`${a+b} − ${c} = ${a+b-c}m`:ask==='road'?`こたえ：${a+b}m`:`こたえ：${c}m`);return s};
/* ---- はかり ---- */
EX.meter=({max,minor,v})=>{const s=SC(340,250),per=100/minor;s.add('img',emb(meterSVG(max,minor,v),180),{x:0,y:20});
  const lo=Math.floor(v/100)*100,rest=(v-lo)/minor,kg=g=>g>=1000?`${Math.floor(g/1000)}kg${g%1000?g%1000+'g':''}`:g+'g',P=(t,f)=>pill(t,f,150);
  s.add('c1',P(`${max/1000}kgまで`,CP),{x:262,y:30,o:0});s.add('c2',P('100gごとに 長い目もり',CY),{x:262,y:74,o:0});s.add('c3',P(`1目もり ${minor}g`,'#FFD9D9'),{x:262,y:118,o:0});
  s.add('c4',P(`${kg(lo)} と ${rest}目もり`,CY),{x:262,y:162,o:0});s.add('c5',P(kg(v),CA),{x:262,y:206,o:0});
  s.step(`はかりの 目もりを 読むよ。まず、いちばん 大きい 重さを 見よう。${max/1000}kgまで はかれる はかりだね。`,{c1:{o:1}},`${max/1000}kgまで`);
  s.step('100gごとに、少し 長い 目もりが あるよ。',{c2:{o:1}},'100gごと');
  s.step(`100gの あいだに、小さい 目もりが ${per}こ。だから 1目もりは 100 ÷ ${per} = ${minor}g。`,{c3:{o:1}},`1目もり ${minor}g`);
  s.step(rest?`はりは ${kg(lo)}を すぎて、あと ${rest}目もり。${minor} × ${rest} = ${minor*rest}g。`:`はりは ちょうど ${kg(lo)}の 目もり。`,{c4:{o:1}},`${lo} + ${minor*rest}`);
  s.step(`${lo} + ${minor*rest} = ${v}g${v>=1000?` = ${kg(v)}`:''}！ はかりに よって 1目もりが ちがうので、さいしょに たしかめよう。`,{c5:{o:1}},`こたえ：${kg(v)}`);return s};
/* ---- 球 ---- */
EX.sphere=({r})=>{const s=SC(340,220),R0=80;
  s.add('top',`<path d="M${-R0} 0 A${R0} ${R0} 0 0 1 ${R0} 0 A${R0} 22 0 0 0 ${-R0} 0z" fill="#9BD3F0" stroke="${CI}" stroke-width="3"/>`,{x:170,y:110});
  s.add('bot',`<path d="M${-R0} 0 A${R0} ${R0} 0 0 0 ${R0} 0 A${R0} 22 0 0 0 ${-R0} 0z" fill="#7BC0E3" stroke="${CI}" stroke-width="3"/>`,{x:170,y:110});
  s.add('cut',`<ellipse rx="${R0}" ry="22" fill="#E8F6FD" stroke="${CA}" stroke-width="3"/>`,{x:170,y:110,o:0});
  s.add('rd',Ln(0,0,R0,0,CA,4)+Tx(`${r}cm`,15,CA,{x:R0/2,y:-12}),{x:170,y:110,o:0});s.add('dm',Ln(-R0,0,R0,0,CB,5)+Tx(`${r*2}cm`,17,CB,{y:18}),{x:170,y:110,o:0,sx:0});
  s.step('ボールの ように、どこから 見ても 円に 見える 形を「球」と いうよ。');
  s.step('球を まん中で 半分に 切ってみよう。',{top:{y:60,u:1.2},cut:{o:1,y:110}});
  s.step('切り口は 円！ この 円の 中心が 球の 中心。',{},'切り口は 円');
  s.step(`中心から はしまでが 半径。${r}cm。`,{rd:{o:1}},`半径 ${r}cm`);
  s.step(`中心を 通る はしから はしまでが 直径。${r} × 2 = ${r*2}cm。`,{dm:{o:1,sx:1},rd:{o:0}},`直径 = ${r*2}cm`);return s};
/* ---- 円の中の 三角形 ---- */
EX.radtri=({r,ask})=>{const s=SC(340,230),cx=170,cy=110,R0=90,p1=[cx+R0*Math.cos(-.35),cy+R0*Math.sin(-.35)],p2=[cx+R0*Math.cos(1.25),cy+R0*Math.sin(1.25)],ang=(p)=>Math.atan2(p[1]-cy,p[0]-cx)*180/Math.PI;
  s.add('c',`<circle r="${R0}" fill="${CB}" fill-opacity=".15" stroke="${CI}" stroke-width="3"/>`,{x:cx,y:cy});
  s.add('base',Ln(p1[0],p1[1],p2[0],p2[1],CI,4),{o:0});
  s.add('s1',Ln(0,0,R0,0,CA,5),{x:cx,y:cy,r:ang(p1),sx:0});s.add('s2',Ln(0,0,R0,0,CA,5),{x:cx,y:cy,r:ang(p2),sx:0});
  s.add('rr',Ln(0,0,R0,0,CB,3,{dash:'5 4'}),{x:cx,y:cy,r:-90,o:0});
  s.add('l1',Tx(`${r}cm`,15,CA),{x:(cx+p1[0])/2+10,y:(cy+p1[1])/2-10,o:0});s.add('l2',Tx(`${r}cm`,15,CA),{x:(cx+p2[0])/2-22,y:(cy+p2[1])/2,o:0});s.add('ct',D(5,CI),{x:cx,y:cy});
  s.step('円の 中心と、まわりの 2つの 点を むすぶよ。',{s1:{sx:1},s2:{sx:1,d:.4},base:{o:1,d:.8}});
  s.step('中心から まわりまで ひいた 線は… 半径！ どこに ひいても 同じ 長さ だったね。',{rr:{o:1,r:270,u:2.4}},'中心から まわり = 半径');
  s.step(`だから この 2つの 辺は どちらも ${r}cm。`,{rr:{o:0},l1:{o:1},l2:{o:1,d:.3}},`2つの辺 = ${r}cm`);
  s.step(ask==='per'?`こたえ：${r}cm。`:'2つの 辺の 長さが 同じ 三角形は、二等辺三角形！ 円を つかうと 二等辺三角形が かけるんだ。',{},ask==='per'?`こたえ：${r}cm`:'二等辺三角形');return s};
/* ---- 大きい円の中に 小さい円2つ ---- */
EX.circ2=({d})=>{const s=SC(340,230),cx=170,cy=110,R0=90;
  s.add('big',`<circle r="${R0}" fill="none" stroke="${CI}" stroke-width="3.5"/>`,{x:cx,y:cy});
  s.add('s1',`<circle r="${R0/2}" fill="${CY}" fill-opacity=".5" stroke="${CI}" stroke-width="3"/>`,{x:cx-R0/2,y:cy});s.add('s2',`<circle r="${R0/2}" fill="${CY}" fill-opacity=".5" stroke="${CI}" stroke-width="3"/>`,{x:cx+R0/2,y:cy});
  s.add('d1',Ln(-R0/2,0,R0/2,0,CA,4)+Tx(`${d}cm`,14,CA,{y:-12}),{x:cx-R0/2,y:cy,o:0});s.add('d2',Ln(-R0/2,0,R0/2,0,CA,4)+Tx(`${d}cm`,14,CA,{y:-12}),{x:cx+R0/2,y:cy,o:0});
  s.add('D',Ln(-R0,0,R0,0,CB,5)+Tx(`${d*2}cm`,17,CB,{y:22}),{x:cx,y:cy,o:0,sx:0});s.add('rR',Ln(0,0,R0,0,CA,6)+Tx(`${d}cm`,17,CA,{x:R0/2,y:24}),{x:cx,y:cy+0,o:0});
  s.step(`小さい 円の 直径は ${d}cm。`,{d1:{o:1},d2:{o:1,d:.3}},`小さい円の直径 ${d}cm`);
  s.step(`小さい円 2つの 直径を つなげると、大きい 円の 直径に なる。${d} × 2 = ${d*2}cm。`,{D:{o:1,sx:1},d1:{o:0},d2:{o:0}},`大きい円の直径 ${d*2}cm`);
  s.step(`半径は 直径の 半分。${d*2} ÷ 2 = ${d}cm！`,{D:{o:0},rR:{o:1}},`半径 = ${d}cm`);return s};
/* ---- 角の大きさ ---- */
EX.angle=({d1,d2,l1,l2})=>{const s=SC(340,200),A=(x,y,d,l,c)=>Ln(0,0,l,0,CI,4)+`<line class="ln" x1="0" y1="0" x2="${Math.cos(d*Math.PI/180)*l}" y2="${-Math.sin(d*Math.PI/180)*l}" stroke="${c||CI}" stroke-width="4" stroke-linecap="round"/>`;
  s.add('a',A(0,0,d1,l1)+Tx('ア',18,CI,{x:l1/2,y:24}),{x:40,y:150});s.add('b',A(0,0,d2,l2)+Tx('イ',18,CI,{x:l2/2,y:24}),{x:200,y:150});
  const small=d1<d2?'a':'b',bigk=small==='a'?'b':'a',sd=Math.min(d1,d2),bd=Math.max(d1,d2);
  s.add('copy',Ln(0,0,70,0,CA,5)+`<line x1="0" y1="0" x2="${Math.cos(sd*Math.PI/180)*70}" y2="${-Math.sin(sd*Math.PI/180)*70}" stroke="${CA}" stroke-width="5" stroke-linecap="round"/>`,{x:small==='a'?40:200,y:150,o:0});
  s.add('arc',`<path d="M40 0 A40 40 0 0 0 ${Math.cos(bd*Math.PI/180)*40} ${-Math.sin(bd*Math.PI/180)*40}" fill="none" stroke="${CB}" stroke-width="4"/>`,{x:bigk==='a'?40:200,y:150,o:0});
  s.step('角の 大きさは、2本の 辺の「ひらきぐあい」の こと。辺の 長さは かんけい ないよ。');
  s.step(`${small==='a'?'ア':'イ'}の 角を うつしとって、${bigk==='a'?'ア':'イ'}に 重ねてみよう。`,{copy:{o:1}});
  s.step('ぴったり 重ねると…',{copy:{x:bigk==='a'?40:200,u:1.4}});
  s.step(`${bigk==='a'?'ア':'イ'}の ほうが はみ出した！ ${bigk==='a'?'ア':'イ'}の 角の ほうが 大きい。`,{arc:{o:1}},`大きいのは ${bigk==='a'?'ア':'イ'}`);
  s.step('辺が 長くても、ひらきぐあいが 小さければ 角は 小さい。角は ひらきぐあいで くらべよう。',{},'角 = 辺の ひらきぐあい');return s};
/* ---- 2年の形 ---- */
EX.shape=(p)=>{const s=SC(340,220),m=p.m;
  if(m==='name'){const sides={tri:3,tri2:3,quad:4,quad2:4,pent:5}[p.kind];s.add('img',emb(shapeSVG(p.kind),220),{x:60,y:10});
    const pts=SHAPES[p.kind];if(pts)pts.forEach((q,i)=>{const r=pts[(i+1)%pts.length];s.add('n'+i,`<circle r="12" fill="${CA}"/>`+Tx(i+1,13,'#fff'),{x:60+(q[0]+r[0])/2,y:10+(q[1]+r[1])/2,o:0,s:.3})});
    s.add('res',pill(sides===3?'三角形':sides===4?'四角形':'どちらでもない',CY,150),{x:170,y:200,o:0});
    s.step('三角形や 四角形は、まっすぐな 線（直線）で かこまれた 形 だよ。');
    if(p.kind==='open')s.step('この 形は、線が とちゅうで あいている。かこまれて いないね。',{img:{s:1.04}});
    else if(p.kind==='round')s.step('この 形は、まがった 線が ある。直線だけで かこまれて いないね。',{img:{s:1.04}});
    else s.step('直線の 数を 数えてみよう。',M(range(sides).map(i=>'n'+i),i=>({o:1,s:1,d:i*.4})),`直線が ${sides}本`);
    s.step(sides===3?'3本の 直線で かこまれた 形は 三角形！':sides===4?'4本の 直線で かこまれた 形は 四角形！':'だから 三角形でも 四角形でも ないよ。',{res:{o:1}},sides===3?'三角形':sides===4?'四角形':'どちらでもない');return s}
  if(m==='right'){s.add('img',emb(cornerSVG(p.degs),340),{x:0,y:30});const i=p.degs.indexOf(90);
    s.add('sq',`<path d="M0 0 L0 -46 L12 -46 L12 -12 L46 -12 L46 0z" fill="${CY}" fill-opacity=".85" stroke="${CI}" stroke-width="2"/>`,{x:20,y:200});
    s.step('紙を 2回 おって、かどを 作ったよ。この かどの 形が「直角」。',{sq:{s:1.1}},'直角 = 紙を2回おったかど');
    p.degs.forEach((d,j)=>s.step(`${'アイウ'[j]}に 当ててみると… ${d===90?'ぴったり！':d<90?'すきまが なくて はみ出す。':'すきまが あく。'}`,{sq:{x:48+j*112,y:126,s:1,u:1}},`${'アイウ'[j]}：${d===90?'ぴったり':'ちがう'}`));
    s.step(`直角は ${'アイウ'[i]}！`,{sq:{x:48+i*112,y:126}},`こたえ：${'アイウ'[i]}`);return s}
  if(m==='rect'||m==='per'){const sq=p.w===p.h,W=Math.min(200,p.w*16),H=Math.min(120,p.h*16),x0=(340-W)/2,y0=30;
    s.add('r',B(W,H,CB,{op:.25}),{x:x0,y:y0});s.add('t',Ln(0,0,W,0,CA,6),{x:x0,y:y0,o:0});s.add('b2',Ln(0,0,W,0,CA,6),{x:x0,y:y0+H,o:0});s.add('l',Ln(0,0,0,H,CB,6),{x:x0,y:y0,o:0});s.add('rr',Ln(0,0,0,H,CB,6),{x:x0+W,y:y0,o:0});
    s.add('lw',Tx(`${p.w}cm`,15,CA),{x:170,y:y0-12,o:0});s.add('lh',Tx(`${p.h}cm`,15,CB),{x:x0+W+26,y:y0+H/2,o:0});s.add('res',Tx('',20,CA),{x:170,y:y0+H+44,o:0});
    if(m==='rect'){s.step('4つの かどが みんな 直角の 四角形だよ。');
      s.step(`むかいあう 辺の 長さを くらべよう。よこは ${p.w}cm…`,{t:{o:1},b2:{o:1,d:.3},lw:{o:1}});
      s.step(`たては ${p.h}cm。`,{l:{o:1},rr:{o:1,d:.3},lh:{o:1}});
      s.step(sq?'4つの 辺が みんな 同じ 長さ！ これは 正方形。':'むかいあう 辺どうしが 同じ 長さ。これは 長方形。',{res:{o:1,t:sq?'正方形':'長方形'}},sq?'正方形':'長方形');return s}
    s.step('まわりの 長さは、4つの 辺を ぜんぶ たした 長さ。',{t:{o:1},b2:{o:1},l:{o:1},rr:{o:1},lw:{o:1},lh:{o:1}});
    s.step(`よこ ${p.w}cmの 辺が 2本、たて ${p.h}cmの 辺が 2本。`,{t:{s:1.04},b2:{s:1.04}});
    s.step(`${p.w} + ${p.h} + ${p.w} + ${p.h} = ${2*(p.w+p.h)}cm！`,{res:{o:1,t:`${2*(p.w+p.h)}cm`}},`${p.w}+${p.h}+${p.w}+${p.h} = ${2*(p.w+p.h)}cm`);return s}
  if(m==='box'){s.add('img',emb(boxSVG(),200),{x:20,y:20});const ask=p.ask;
    const info={面:['上と 下で 2こ、前と 後ろで 2こ、右と 左で 2こ。','2 + 2 + 2 = 6','6'],辺:['同じ 長さの 辺が 4本ずつ、3しゅるい ある。','4 × 3 = 12','12'],ちょう点:['上に 4こ、下に 4こ。','4 + 4 = 8','8']}[ask];
    s.add('c1',pill(info[1],CY,150),{x:260,y:90,o:0});s.add('c2',pill(`${ask} ${info[2]}こ`,CA,120),{x:260,y:150,o:0});
    s.step('はこの 形を よく 見よう。たいらな ところが「面」、面と 面の さかいの 線が「辺」、かどの 点が「ちょう点」。');
    s.step(`${ask}を 数えるよ。${info[0]}`,{img:{s:1.04}});
    s.step(`${info[1]}。`,{c1:{o:1}},info[1]);s.step(`${ask}は ${info[2]}こ！`,{c2:{o:1}},`${ask} = ${info[2]}こ`);return s}
  /* rtri */
  const i=p.ks.indexOf('rt');s.add('sq',`<path d="M0 0 L0 -30 L8 -30 L8 -8 L30 -8 L30 0z" fill="${CY}" stroke="${CI}" stroke-width="2"/>`,{x:20,y:210});
  p.ks.forEach((k,j)=>{const x=j*114+10;const P=k==='rt'?[[x,110],[x+90,110],[x,30]]:k==='tri'?[[x,110],[x+96,110],[x+40,24]]:[[x,110],[x+90,110],[x+80,30],[x+10,40]];
    s.add('p'+j,`<polygon points="${P.map(q=>q.join(',')).join(' ')}" fill="${CB}" fill-opacity=".25" stroke="${CI}" stroke-width="3"/>`+Tx('アイウ'[j],16,CI,{x:x+45,y:130}),{y:20})});
  s.step('直角三角形は、直角の かどが ある 三角形 だよ。');
  s.step('三角じょうぎの 直角を 当てて しらべよう。',{sq:{x:10+i*114,y:130,u:1.4}});
  s.step(`${'アイウ'[i]}に ぴったり！ ${'アイウ'[i]}が 直角三角形。`,{['p'+i]:{f:CY}},`こたえ：${'アイウ'[i]}`);return s};
/* ---- 正の字 ---- */
EX.tally=({items,counts,i})=>{const n=counts[i],g=Math.floor(n/5),r=n%5,s=SC(340,190);
  s.add('img',`<g transform="translate(0 0)">${seiSVG(n)}</g>`,{x:40,y:50,o:0});
  range(g).forEach(k=>s.add('f'+k,Tx('5',16,CA),{x:60+k*46,y:30,o:0}));if(r)s.add('rr',Tx(String(r),16,CB),{x:60+g*46,y:30,o:0});
  s.add('res',pill(`${items[i]}：${n}人`,CY,160),{x:170,y:160,o:0});
  s.step(`「正」の 字は、1人 で 1画ずつ 書くよ。5画で「正」が 1つ できる。`,{img:{o:1}},'正 1つ = 5人');
  if(g)s.step(`${items[i]}は、正が ${g}こ。5、${range(g).map(k=>5*(k+1)).slice(1).join('、')}${g>1?'':''}…`,M(range(g).map(k=>'f'+k),k=>({o:1,d:k*.4})),`正 ${g}こ = ${g*5}人`);
  if(r)s.step(`のこりは ${r}画。`,{rr:{o:1}},`あと ${r}人`);
  s.step(`${g*5} + ${r} = ${n}人！`,{res:{o:1}},`こたえ：${n}人`);return s};
/* ---- 二次元表 ---- */
EX.table=({kinds,cls,v,ask,j,c})=>{const s=SC(340,230),cw=70,rh=38,x0=30,y0=20,H=['','1組','2組','合計'],rows=kinds.map((k,r)=>[k,v[0][r],v[1][r],v[0][r]+v[1][r]]);
  const tot=[v[0].reduce((a,b)=>a+b,0),v[1].reduce((a,b)=>a+b,0)];rows.push(['合計',tot[0],tot[1],tot[0]+tot[1]]);
  H.forEach((h,k)=>s.add('h'+k,B(cw,rh,'#E6ECF2')+Tx(h,15,CI,{x:cw/2,y:rh/2}),{x:x0+k*cw,y:y0}));
  rows.forEach((r,ri)=>r.forEach((val,k)=>s.add(`c${ri}_${k}`,B(cw,rh,k===0?'#E6ECF2':CP)+Tx(String(val),15,CI,{x:cw/2,y:rh/2}),{x:x0+k*cw,y:y0+(ri+1)*rh,o:(ri===3||k===3)?0:1})));
  s.add('res',Tx('',20,CA),{x:170,y:216,o:0});
  s.step('2つの 表を 1つに まとめた 表 だよ。たてに 組、よこに どうぶつ。');
  if(ask==='row'){s.step(`${kinds[j]}の 行を よこに 見よう。1組 ${v[0][j]}人、2組 ${v[1][j]}人。`,{[`c${j}_1`]:{f:CY},[`c${j}_2`]:{f:CY}},`${kinds[j]}：${v[0][j]} と ${v[1][j]}`);
    s.step(`あわせて ${v[0][j]} + ${v[1][j]} = ${v[0][j]+v[1][j]}人。`,{[`c${j}_3`]:{o:1,f:CA},res:{o:1,t:`${v[0][j]+v[1][j]}人`}},`${v[0][j]} + ${v[1][j]} = ${v[0][j]+v[1][j]}`);return s}
  if(ask==='col'){s.step(`${cls[c]}の 列を たてに 見よう。`,M(range(3).map(r=>`c${r}_${c+1}`),()=>({f:CY})),`${cls[c]}：${v[c].join('、')}`);
    s.step(`${v[c].join(' + ')} = ${tot[c]}人。`,{[`c3_${c+1}`]:{o:1,f:CA},res:{o:1,t:`${tot[c]}人`}},`${v[c].join('+')} = ${tot[c]}`);return s}
  s.step('まず よこの 合計を 出そう。',M(range(3).map(r=>`c${r}_3`),r=>({o:1,d:r*.3})));
  s.step('たての 合計も 出そう。',M([1,2].map(k=>`c3_${k}`),k=>({o:1,d:k*.3})));
  s.step(`右下は ぜんぶの 合計。${tot[0]} + ${tot[1]} = ${tot[0]+tot[1]}。よこの 合計を たしても 同じに なるよ。`,{c3_3:{o:1,f:CA},res:{o:1,t:`${tot[0]+tot[1]}人`}},`ぜんぶ = ${tot[0]+tot[1]}人`);return s};
/* ---- グラフの 目もり ---- */
EX.gscale=({mx,ans})=>{const s=SC(340,220),opts=[1,2,5,10];
  opts.forEach((o,i)=>s.add('o'+i,pill(`1目もり ${o}人 → ${o*10}人まで`,o*10>=mx?CY:'#E6ECF2',220),{x:170,y:30+i*44,o:0}));
  s.add('mx',Tx(`いちばん 多い：${mx}人`,18,CA),{x:170,y:206,o:0});
  s.step(`目もりは 10こ。1目もりの 人数 × 10 まで かけるよ。いちばん 多いのは ${mx}人。`,{mx:{o:1}});
  opts.forEach((o,i)=>s.step(`1目もり ${o}人 なら、${o} × 10 = ${o*10}人 まで。${o*10>=mx?'入る！':`${mx}人は 入らない。`}`,{['o'+i]:{o:1}},`${o}人 → ${o*10>=mx?'入る':'入らない'}`));
  s.step(`入る 中で いちばん 小さいのは ${ans}人。ぼうが 長く なって 読みやすいよ。`,{['o'+opts.indexOf(ans)]:{s:1.08,f:CA}},`こたえ：${ans}人`);return s};
/* ---- そろばん ---- */
EX.soroban=(p)=>{const s=SC(340,240);
  if(p.m==='read'){const ds=p.ds,n=ds.length,W=Math.max(200,n*44+40),sc=Math.min(1,320/W),x0=(340-W*sc)/2,colX=i=>x0+((W-n*44)/2+22+i*44)*sc;s.add('img',emb(sorobanSVG(ds,p.dec?{dots:[1]}:{}),W*sc),{x:x0,y:40});
    ds.forEach((d,i)=>s.add('v'+i,`<circle r="13" fill="${CA}"/>`+Tx(d,15,'#fff'),{x:colX(i),y:22,o:0,s:.3}));
    const v=p.dec?`${ds[n-2]}.${ds[n-1]}`:String(+ds.join(''));s.add('res',pill(v,CY,120),{x:170,y:222,o:0});
    s.step('そろばんの 読み方。はりに よせた たまだけ 数えるよ。上の たま 1こは 5、下の たま 1こは 1。','','上 = 5、下 = 1');
    s.step('1本ずつ はしらの 数を 読もう。',M(range(n).map(i=>'v'+i),i=>({o:1,s:1,d:i*.4})));
    s.step(p.dec?`一のくらいは ${ds[n-2]}、その 右が 1/10の くらいで ${ds[n-1]}。`:'左から ならべて 読むと…',{},p.dec?`${ds[n-2]} と 0.${ds[n-1]}`:'');
    s.step(`${v}！`,{res:{o:1}},`こたえ：${v}`);s.st[0].set={};return s}
  const {a,b}=p,sub=p.m==='sub',r=sub?a-b:a+b,A=String(a).padStart(3,'0').split('').map(Number),Rr=String(r).padStart(3,'0').split('').map(Number),M2=[A[0],Rr[1],A[2]];
  s.add('s0',emb(sorobanSVG(A),220),{x:60,y:40});s.add('s1',emb(sorobanSVG(M2),220),{x:60,y:40,o:0});s.add('s2',emb(sorobanSVG(Rr),220),{x:60,y:40,o:0});
  s.add('m',Tx('',18,CA),{x:170,y:22});s.add('res',pill(String(r),CY,110),{x:170,y:222,o:0});
  s.step(`まず ${a}を 入れるよ。`,{m:{t:`${a}`}},`${a}`);
  s.step(`十の くらいに ${Math.floor(b/10)}を ${sub?'はらう（ひく）':'入れる（たす）'}。`,{s0:{o:0},s1:{o:1},m:{t:`十のくらい ${Math.floor(a/10)%10} ${sub?'−':'+'} ${Math.floor(b/10)}`}},`十のくらい ${sub?'−':'+'}${Math.floor(b/10)}`);
  s.step(`一の くらいに ${b%10}を ${sub?'はらう':'入れる'}。`,{s1:{o:0},s2:{o:1},m:{t:`一のくらい ${a%10} ${sub?'−':'+'} ${b%10}`}},`一のくらい ${sub?'−':'+'}${b%10}`);
  s.step(`そろばんを 読むと ${r}！`,{res:{o:1},m:{t:''}},`こたえ：${r}`);return s};
/* ---- □×m + a = c ---- */
EX.box2=({m,x,a,c})=>{const s=SC(340,200),wb=Math.max(40,220*(c-a)/c),wa=300-wb;
  s.add('w',B(300,32,CY,{rx:4})+Tx(`ぜんぶ ${c}`,16,CI,{x:150,y:16}),{x:20,y:20,sx:0});
  range(m).forEach(i=>s.add('q'+i,B(wb/m,32,CB,{rx:4})+Tx('□',16,'#fff',{x:wb/m/2,y:16}),{x:20+i*wb/m,y:80,sx:0}));
  s.add('a',B(wa,32,CP,{rx:4})+Tx(a,16,CI,{x:wa/2,y:16}),{x:20+wb,y:80,sx:0});s.add('r1',Tx(`□ × ${m} = ${c} − ${a} = ${c-a}`,18,CB),{x:170,y:146,o:0});s.add('r2',Tx(`□ = ${c-a} ÷ ${m} = ${x}`,20,CA),{x:170,y:180,o:0});
  s.step('図に して 考えよう。',{w:{sx:1}});
  s.step(`□が ${m}こ と、${a}を あわせると ${c}。`,J(M(range(m).map(i=>'q'+i),i=>({sx:1,d:i*.2})),{a:{sx:1,d:m*.2}}));
  s.step(`まず、${c}から ${a}を ひくと、□ ${m}こ分が わかる。`,{a:{o:.3},r1:{o:1}},`□ × ${m} = ${c-a}`);
  s.step(`□ 1こ分は ${c-a} ÷ ${m} = ${x}！`,{r2:{o:1}},`□ = ${x}`);return s};
/* ---- 植木算 ---- */
EX.ueki=({n,g,ends})=>{const s=SC(340,220);
  if(ends){const dx=280/(n-1);s.add('ln',Ln(30,0,310,0,CI,3),{y:120});range(n).forEach(i=>s.add('t'+i,Tx('🌳',26),{x:30+i*dx,y:104,o:0,s:.3}));
    range(n-1).forEach(i=>s.add('k'+i,`<path d="M0 0 Q${dx/2} 22 ${dx} 0" fill="none" stroke="${CA}" stroke-width="3"/>`+Tx(`${g}m`,11,CA,{x:dx/2,y:26}),{x:30+i*dx,y:126,o:0}));
    s.step(`まっすぐな 道に、木が ${n}本。`,M(range(n).map(i=>'t'+i),i=>({o:1,s:1,d:i*.15})));
    s.step('木と 木の「あいだ」を 数えよう。',M(range(n-1).map(i=>'k'+i),i=>({o:1,d:i*.3})),`あいだ = ${n-1}こ`);
    s.step(`あいだは ${n-1}こ。木の 数より 1つ 少ないね。`);s.step(`${g} × ${n-1} = ${g*(n-1)}m！`,{},`${g} × ${n-1} = ${g*(n-1)}m`);return s}
  const R0=80;range(n).forEach(i=>{const a=i/n*2*Math.PI-Math.PI/2;s.add('t'+i,Tx('🌳',24),{x:170+Math.cos(a)*R0,y:110+Math.sin(a)*R0,o:0})});
  s.add('c',`<circle r="${R0}" fill="none" stroke="${CB}" stroke-width="3" stroke-dasharray="6 5"/>`,{x:170,y:110});
  range(n).forEach(i=>{const a=(i+.5)/n*2*Math.PI-Math.PI/2;s.add('k'+i,`<circle r="11" fill="${CA}"/>`+Tx(i+1,12,'#fff'),{x:170+Math.cos(a)*(R0+22),y:110+Math.sin(a)*(R0+22),o:0})});
  s.step(`池の まわりに、木が ${n}本。`,M(range(n).map(i=>'t'+i),i=>({o:1,d:i*.15})));
  s.step('木と 木の あいだを 数えよう。',M(range(n).map(i=>'k'+i),i=>({o:1,d:i*.3})),`あいだ = ${n}こ`);
  s.step(`まるく 1しゅう すると、あいだの 数は 木の 数と 同じ ${n}こ。`);s.step(`${g} × ${n} = ${g*n}m！`,{},`${g} × ${n} = ${g*n}m`);return s};
/* ---- テープの のりしろ ---- */
EX.overlap=({L,n,o})=>{const tot=L*n-o*(n-1),sc=300/(L*n),s=SC(340,200),cols=[CA,CB,CG];
  range(n).forEach(i=>s.add('t'+i,B(L*sc,30,cols[i],{rx:3,op:.8})+Tx(`${L}cm`,13,'#fff',{x:L*sc/2,y:15}),{x:20+i*L*sc,y:30+i*36}));
  s.add('tt',Ln(0,0,tot*sc,0,CI,3)+Tx(`${tot}cm`,18,CA,{x:tot*sc/2,y:22}),{x:20,y:170,o:0});
  range(n-1).forEach(i=>s.add('ov'+i,B(o*sc,30,CY,{rx:2,sw:2}),{x:20+(i+1)*(L-o)*sc,y:30+(i+1)*36,o:0}));
  s.step(`${L}cmの テープが ${n}本。ならべると ${L} × ${n} = ${L*n}cm。`,{},`${L} × ${n} = ${L*n}cm`);
  s.step(`のりしろの ${o}cm ずつ 重ねて つなぐよ。`,M(range(n).map(i=>'t'+i),i=>({x:20+i*(L-o)*sc,d:i*.3})));
  s.step(`重なっている ところは ${n-1}か所。${o} × ${n-1} = ${o*(n-1)}cm 短くなる。`,M(range(n-1).map(i=>'ov'+i),i=>({o:1,d:i*.3})),`重なり ${o} × ${n-1} = ${o*(n-1)}cm`);
  s.step(`${L*n} − ${o*(n-1)} = ${tot}cm！`,{tt:{o:1}},`${L*n} − ${o*(n-1)} = ${tot}cm`);return s};
/* ---- 買えるかな（多めに 見つもる） ---- */
EX.budget=({ps,cap})=>{const s=SC(340,240),up=ps.map(x=>Math.ceil(x/100)*100),U=up.reduce((a,b)=>a+b,0),tot=ps.reduce((a,b)=>a+b,0);
  ps.forEach((x,i)=>{s.add('p'+i,pill(x+'円',CP,90),{x:70,y:30+i*46});s.add('u'+i,pill('多めに '+up[i]+'円',CY,130),{x:250,y:30+i*46,o:0,s:.4});s.add('a'+i,Tx('→',22,CA),{x:150,y:30+i*46,o:0})});
  s.add('sum',Tx('',20,CB),{x:170,y:176,o:0});s.add('res',Tx('',22,CA),{x:170,y:214,o:0});
  s.step(`${cap}円で 足りるか、見つもって しらべよう。足りるか しらべる ときは、ねだんを 多めに 考えると あんしん。`);
  s.step('百の くらいに 切り上げて、多めに しよう。',J(M(range(3).map(i=>'u'+i),i=>({o:1,s:1,d:i*.3})),M(range(3).map(i=>'a'+i),i=>({o:1,d:i*.3}))),'百のくらいに 切り上げ');
  s.step(`多めに しても ${up.join(' + ')} = ${U}円。`,{sum:{o:1,t:`多めの 合計 ${U}円`}},`多めの合計 ${U}円`);
  if(U<=cap)s.step(`${U}円でも ${cap}円 いか。多めでも 足りるなら、ほんとうの ねだんでも ぜったい 足りる！ 買える！`,{res:{o:1,t:'買える！'}},'買える');
  else s.step(`多めだと ${cap}円を こえるね。ほんとうの 合計を 計算しよう。${ps.join(' + ')} = ${tot}円。`,{res:{o:1,t:`${tot}円 → ${tot<=cap?'買える':'買えない'}`}},`${tot}円 → ${tot<=cap?'買える':'買えない'}`);
  return s};
/* ---- 目もりの ちがう グラフ ---- */
EX.gcompare=({A,B,h})=>{const s=SC(340,240);
  [[1,A,'1組',0],[5,B,'2組',170]].forEach(([sc,v,n,x],i)=>{s.add('g'+i,emb(graphSVG([n],[v],sc),165),{x,y:20});s.add('t'+i,pill(`1目もり ${sc}人`,i?'#FFD9D9':CY,120),{x:x+84,y:150,o:0});s.add('v'+i,Tx(`${n}：${v}人`,19,i?CA:CB),{x:x+84,y:196,o:0})});
  s.step('ぼうの 長さは 同じに 見えるね。でも ちょっと 待って。');
  s.step('目もりの 数字を 見ると… 1組は 1目もり 1人。',{t0:{o:1}},'1組：1目もり 1人');
  s.step('2組は 1目もり 5人！',{t1:{o:1}},'2組：1目もり 5人');
  s.step(`だから 1組は ${A}人、2組は ${A} × 5 = ${B}人。`,{v0:{o:1},v1:{o:1}},`1組 ${A}人・2組 ${B}人`);
  s.step('グラフは、ぼうの 長さだけで くらべないで、目もりを たしかめよう。ニュースの グラフを 見る ときも 同じだよ。',{},'目もりを たしかめる');return s};

