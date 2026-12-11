/* ========== わざ・橋・のぞき問題 ========== */
const WAZA={hakaru:{n:'はかる',ic:'📏',d:'目もりや たんいで、数に する'},kuraberu:{n:'くらべる',ic:'🔍',d:'そろえてから くらべる。ちがいや 何倍かを 出す'},
  nakama:{n:'なかま分け',ic:'🧺',d:'きまりを 決めて、分ける'},kimari:{n:'きまりを見つける',ic:'🔁',d:'「こうすると こうなる」を 見つける'},zu:{n:'表や図にする',ic:'📊',d:'しらべた ことを、見える 形に する'}};
const WCOL={hakaru:'#2A8FBD',kuraberu:'#FF8A3D',nakama:'#37B26C',kimari:'#9B5DE5',zu:'#E5484D'};
const BR=[
 {id:'b1',w:'hakaru',s:'s_toudai',r:'r_oka',trig:['r_temp','read'],nz:'n_body',ask:'温度計の 1目もりが 何度かを しらべてから 読んだね。',why:'グラフの灯台でも、ぼうグラフの 1目もりが いくつかを 先に しらべたね。どちらも「はかる」わざ！'},
 {id:'b2',w:'hakaru',s:'s_ichiba',r:'r_tenbin',trig:['r_weight','clay'],nz:'n_water',ask:'ねん土の 重さを、g（グラム）で 考えたね。',why:'はかりの市場でも、g や kg で 重さを はかったね。同じ「はかる」わざ！'},
 {id:'b3',w:'hakaru',s:'s_ichiba',r:'r_hansen',trig:['r_wind',null],nz:'n_speed',ask:'車が 走った きょりを、cm で くらべたね。',why:'はかりの市場でも、cm や m で 長さを はかったね。「はかる」わざ！'},
 {id:'b4',w:'kuraberu',s:'s_hana',r:'r_tenbin',trig:['r_weight','same'],nz:'n_crowd',ask:'同じ 大きさに「そろえて」から、重さを くらべたね。',why:'分数の花畑でも、分母を そろえてから 分子で くらべたね。「そろえて くらべる」わざ！'},
 {id:'b5',w:'kuraberu',s:'s_hama',r:'r_oka',trig:['r_temp','diff'],nz:'n_line',ask:'日なたと 日かげの 温度の「ちがい」を、ひき算で 出したね。',why:'たしざんの浜でも、ちがいを ひき算で 出したね。「くらべる」わざ！'},
 {id:'b6',w:'nakama',s:'s_iseki',r:'r_kusamura',trig:['r_insect','isins'],nz:'n_crab',ask:'「体が 3つ・あしが 6本」という きまりで、こん虫か どうか 決めたね。',why:'円と三角の遺跡でも、「3つの 辺が 同じ」という きまりで 正三角形か 決めたね。「なかま分け」の わざ！'},
 {id:'b7',w:'nakama',s:'s_iseki',r:'r_kozan',trig:['r_magnet','iron'],nz:'n_earth',ask:'じしゃくに「つく・つかない」で、物を 分けたね。',why:'円と三角の遺跡でも、辺の 長さの きまりで 三角形を 分けたね。「なかま分け」の わざ！'},
 {id:'b8',w:'nakama',s:'s_iseki',r:'r_hatsuden',trig:['r_conduct',null],nz:'n_switch',ask:'電気を「通す・通さない」で、物を 分けたね。',why:'円と三角の遺跡でも、きまりを 決めて 三角形を 分けたね。「なかま分け」の わざ！'},
 {id:'b9',w:'kimari',s:'s_mori',r:'r_hansen',trig:['r_wind','rub'],nz:'n_spring',ask:'ゴムを 長く のばすほど、遠くまで 走る。「こうすると こうなる」を 見つけたね。',why:'かけ算の森でも、かける数が 1 ふえると 答えが きまった 数だけ ふえる、と 見つけたね。「きまりを 見つける」わざ！'},
 {id:'b10',w:'zu',s:'s_toudai',r:'r_nohara',trig:['r_pgrow','graph'],nz:'n_grow',ask:'植物の 高さを、ぼうグラフで 読んだね。',why:'グラフの灯台でも、しらべた ことを ぼうグラフで 読んだね。「表や図にする」わざ！'},
 {id:'b11',w:'zu',s:'s_toudai',r:'r_sumika',trig:['r_habitat','count'],nz:'n_quadrat',ask:'見つけた 生き物の 数を、ぼうグラフで 読んだね。',why:'グラフの灯台でも、ぼうグラフで 数を 読んだね。「表や図にする」わざ！'},
 {id:'b12',w:'kuraberu',s:'s_tani',r:'r_oka',trig:['r_shadow','bai'],nz:'n_thales',ask:'かげが ぼうの「何倍」かを、わり算で 出したね。',why:'わり算の谷でも、いくつ分（何倍）かを わり算で 出したね。「くらべる」わざ！'},
];
const BRM=Object.fromEntries(BR.map(b=>[b.id,b]));
const FAR={
 n_body:{name:'からだの島',ic:'🏥',lab:'ほけん・くらし',title:'体温計を 読んでみよう',teaser:'温度計の わざで、体温計も 読める？'},
 n_water:{name:'みずと重さの島',ic:'💧',lab:'中学の 理科',title:'1kg は だれが きめた？',teaser:'重さの たんいの、ひみつの はじまり'},
 n_speed:{name:'はやさの島',ic:'🚄',lab:'5年生の 算数',title:'どっちが はやい？',teaser:'きょりと 時間で「はやさ」が わかる'},
 n_crowd:{name:'こみぐあいの島',ic:'🗾',lab:'5年生の 算数・社会',title:'どっちが こんでる？',teaser:'そろえて くらべる わざの つづき'},
 n_line:{name:'おれ線グラフの島',ic:'📈',lab:'4年生の 算数・理科',title:'1日の 気温の 山',teaser:'点を 線で つなぐと 見えるもの'},
 n_crab:{name:'いきもの地図の島',ic:'🦀',lab:'中学の 理科',title:'カニは なにの なかま？',teaser:'なかまの 中に、なかまが ある'},
 n_earth:{name:'地球じしゃくの島',ic:'🌏',lab:'中学の 理科',title:'方位じしんの なぞ',teaser:'N極は なぜ 北を さす？'},
 n_switch:{name:'スイッチの町',ic:'🏙️',lab:'4年生の 理科・くらし',title:'スイッチの しくみ',teaser:'2つの なかまで、あんぜんな しかけ'},
 n_spring:{name:'ばねの島',ic:'🌀',lab:'6年生の 算数・中学の 理科',title:'ばねの きまり',teaser:'おもりと のびの ふしぎな きまり'},
 n_grow:{name:'よそうの島',ic:'🔮',lab:'4年生の 算数',title:'4週間後の 高さ',teaser:'きまりで「この先」を よそうする'},
 n_quadrat:{name:'研究者の島',ic:'🧑‍🔬',lab:'研究者の 方法',title:'ぜんぶ 数えずに 数える',teaser:'広い 野原の 虫は 何びき？'},
 n_thales:{name:'学者の島',ic:'🏛️',lab:'むかしの 学者・6年生の 算数',title:'ピラミッドの 高さ',teaser:'のぼらずに 高さを はかった 人'},
};
function bridgeFor(q){if(SKM[q.skill].subj!=='rika')return null;
  const c=BR.filter(b=>b.trig[0]===q.skill&&(!b.trig[1]||b.trig[1]===q.tag)&&!S.br[b.id]&&unlocked(b.s));return c.length?pick(c):null}

/* ---------- 説明（理科の追加分） ---------- */
function tube(h){return `<rect x="-9" y="${-h-8}" width="18" height="${h+12}" rx="9" fill="${CP}" stroke="${CI}" stroke-width="3"/><circle cy="12" r="13" fill="#E53950" stroke="${CI}" stroke-width="3"/>`}
EX.tdiff=({a,b})=>{const s=SC(340,240),Y=t=>200-t*4.4,XA=110,XB=230;
  [[XA,'☀️ 日なた'],[XB,'🌳 日かげ']].forEach(([x,l],i)=>{s.add('t'+i,tube(180),{x,y:200});s.add('n'+i,Tx(l,15),{x,y:236})});
  for(let t=0;t<=40;t+=10)s.add('L'+t,Tx(t,13,'var(--soft)'),{x:170,y:Y(t)});
  s.add('la',`<rect x="-4" y="${-a*4.4}" width="8" height="${a*4.4}" fill="#E53950"/>`,{x:XA,y:200,sy:0});s.add('lb',`<rect x="-4" y="${-b*4.4}" width="8" height="${b*4.4}" fill="#E53950"/>`,{x:XB,y:200,sy:0});
  s.add('va',Tx(`${a}度`,20,CA),{x:XA-46,y:Y(a),o:0});s.add('vb',Tx(`${b}度`,20,CA),{x:XB+46,y:Y(b),o:0});
  s.add('ga',Ln(0,0,XB-XA+26,0,CB,2.5,{dash:'5 4'}),{x:XA,y:Y(a),o:0});s.add('br',`<path d="M0 0 L8 0 L8 ${(a-b)*4.4} L0 ${(a-b)*4.4}" fill="none" stroke="${CB}" stroke-width="3"/>`,{x:XB+16,y:Y(a),o:0});
  s.add('d',Tx(`${a-b}度`,20,CB,{a:'start'}),{x:XB+30,y:(Y(a)+Y(b))/2,o:0});
  s.step('日なたと 日かげ、2つの 温度計を 読んでいこう。',{la:{sy:1,u:1.6},lb:{sy:1,u:1.6,d:.2}});
  s.step(`日なたは ${a}度。`,{va:{o:1}},`日なた ${a}度`);
  s.step(`日かげは ${b}度。`,{vb:{o:1}},`日かげ ${b}度`);
  s.step('どれだけ ちがうかな？ 日なたの 高さを、日かげの ほうまで のばしてみよう。',{ga:{o:1},br:{o:1}});
  s.step(`ちがいは、大きいほうから 小さいほうを ひく。${a} − ${b} = ${a-b}。ちがいは ${a-b}度！`,{d:{o:1}},`${a} − ${b} = ${a-b}度`);return s};
EX.bai=({a,m:k})=>{const s=SC(340,200),U=56,X=300,gy=150;
  s.add('sun',sunIcon(0,0,14),{x:318,y:24});s.add('g',Ln(0,0,340,0,CI,2),{y:gy});
  s.add('sh',`<rect x="${-k*U}" y="-5" width="${k*U}" height="10" rx="3" fill="#555" opacity=".5"/>`,{x:X,y:gy});
  s.add('st',`<rect x="-4" y="${-U}" width="8" height="${U}" fill="#B7895A" stroke="${CI}" stroke-width="2"/>`,{x:X,y:gy});s.add('sl',Tx(`${a}m`,15),{x:X+18,y:gy-U/2});
  s.add('shl',Tx(`かげ ${a*k}m`,15),{x:X-k*U/2,y:gy+26});
  range(k).forEach(i=>{s.add('c'+i,`<rect x="0" y="-5" width="${U}" height="10" fill="#B7895A" stroke="${CI}" stroke-width="2"/>`,{x:X,y:gy-U,o:0,r:90});s.add('n'+i,`<circle r="11" fill="${CA}"/>`+Tx(i+1,13,'#fff'),{x:X-(i+.5)*U,y:gy-30,o:0})});
  s.step(`ぼうの 長さは ${a}m、かげは ${a*k}m。かげは ぼうの 何倍 かな？`);
  s.step(`ぼうと 同じ 長さ（${a}m）を、かげの 上に ならべてみよう。`,J(M(range(k).map(i=>'c'+i),i=>({x:X-(i+1)*U,y:gy-14,r:0,o:1,d:i*.5,u:1})),M(range(k).map(i=>'n'+i),i=>({o:1,d:.8+i*.5}))));
  s.step(`${k}こ 分で ぴったり！`,{},`${a}m が ${k}こ 分`);
  s.step(`${a*k} ÷ ${a} = ${k}。かげの 長さは、ぼうの ${k}倍 だよ。`,{},`${a*k} ÷ ${a} = ${k}倍`);return s};

/* ---------- のぞき問題 ---------- */
const QZ=(s,c,set,quiz)=>{s.st.push({c,set:set||{},quiz});return s};
const NZ={};
NZ.n_body=()=>{const s=SC(340,210),X=t=>30+(t-34)*70,y=96;
  let sc=`<rect x="${X(34)-14}" y="${y-14}" width="${X(38)-X(34)+40}" height="28" rx="14" fill="${CP}" stroke="${CI}" stroke-width="3"/>`;
  for(let i=0;i<=40;i++){const t=34+i/10,h=i%10?(i%5?6:10):14;sc+=`<line x1="${X(t)}" y1="${y+16}" x2="${X(t)}" y2="${y+16+h}" stroke="${CI}" stroke-width="${i%10?1:2.5}"/>`;if(i%10===0)sc+=`<text x="${X(t)}" y="${y+46}" text-anchor="middle" font-size="16" font-weight="900" fill="${CI}">${t}</text>`}
  s.add('th',sc,{o:0});s.add('liq',`<rect x="0" y="-5" width="${X(36.5)-X(34)}" height="10" rx="5" fill="#E53950"/>`,{x:X(34),y,sx:0});
  s.add('hl',`<rect x="${X(36)}" y="${y+12}" width="${X(37)-X(36)}" height="20" fill="${CY}" opacity=".7"/>`,{o:0});
  s.add('lb',Tx('1目もり = 0.1度',17,CA),{x:X(36.5),y:y-38,o:0,s:.4});
  s.add('k0',`<rect x="0" y="0" width="${X(36.5)-X(36)}" height="8" rx="3" fill="${CB}"/>`+Tx('5目もり',14,CB,{x:(X(36.5)-X(36))/2,y:22}),{x:X(36),y:y+52,o:0,sx:0});
  s.add('ans',Tx('36.5度',26,CA),{x:X(36.5),y:y-40,o:0,s:.3});s.add('ic',Tx('🤒',36),{x:300,y:180,o:0});
  s.step('かぜを ひいた とき、体温計で 熱を はかった こと ある？ 体温計の 目もりを、近くで 見てみよう。',{th:{o:1}});
  s.step('温度計の 目もりは、1目もりが 1度 だったね。でも 体温計は、1度の あいだが、さらに 10こに 分かれている！',{hl:{o:1}},'1度を 10こに 分けている');
  s.step('1を 10こに 分けた 1つ分… 3年生で ならったね。そう、0.1！ 体温計の 1目もりは 0.1度 なんだ。',{lb:{o:1,s:1}},'1目もり = 0.1度');
  QZ(s,'えきが、36度から 5目もり 先まで のびたよ。',{liq:{sx:1,u:1.6},lb:{o:0}},{ask:'何度 かな？',choices:['36.5度','41度','36.05度','31度'],ans:'36.5度'});
  s.step('36度から、1、2、3、4、5目もり。0.1 が 5こで 0.5。',{k0:{o:1,sx:1,u:1.4}},'0.1 × 5 = 0.5');
  s.step('36 と 0.5 で、36.5度！',{ans:{o:1,s:1}},'こたえ：36.5度');
  s.step('ふつうの 体温は、だいたい 36度から 37度くらい。37.5度より 高いと「熱が ある」と いうことが 多いよ。',{ic:{o:1}});
  s.step('「はかる」わざ と 小数で、体温計が 読めた！ お医者さんや かんごしさんは、毎日 この 小さな 目もりを 読んで、みんなの 体を 見まもって いるんだ。',{},'からだの島が 見えた！');return s};
NZ.n_water=()=>{const s=SC(340,220);
  const bottle=`<path d="M-12 -70 L12 -70 L12 -58 L22 -46 L22 0 L-22 0 L-22 -46 L-12 -58Z" fill="#BFE6F5" stroke="${CI}" stroke-width="2.5"/>`+Tx('1L',15,CI,{y:-24});
  s.add('fr',Tx('🇫🇷',40),{x:70,y:60,o:0,s:.4});s.add('frl',Tx('むかしの フランス',15),{x:70,y:100,o:0});
  s.add('sc',`<rect x="-70" y="0" width="140" height="34" rx="8" fill="#DDE3EA" stroke="${CI}" stroke-width="3"/><rect x="-80" y="-8" width="160" height="10" rx="4" fill="#B9C2CC" stroke="${CI}" stroke-width="2.5"/><rect x="-36" y="8" width="72" height="20" rx="4" fill="#1B2A4A"/>`,{x:220,y:176});
  s.add('disp',Tx('0',15,'#7CFC9A'),{x:212,y:194});s.add('u',Tx('g',12,'#7CFC9A'),{x:244,y:194});
  [0,1,2].forEach(i=>s.add('w'+i,bottle,{x:110+i*0,y:110,o:0}));
  s.step('1kg って、だれが どうやって きめたんだろう？');
  s.step('今から 230年くらい 前、フランスで、世界中の 人が 同じ ものさしを 使えるように、長さや 重さの たんいを 新しく きめたんだ。',{fr:{o:1,s:1},frl:{o:1}});
  s.step('そのとき、重さの もとに したのが… どこにでも ある「水」！',{w0:{o:1,x:120}},'重さの もと = 水');
  s.step('水 1L を はかりに のせると… ほぼ 1000g。つまり 1kg！',{w0:{x:220,y:168},disp:{t:'1000'}},'水 1L ＝ ほぼ 1000g');
  QZ(s,'では、水を 3L に すると…',{w1:{o:1,x:174,y:168,d:.2},w2:{o:1,x:266,y:168,d:.4},w0:{x:220,y:168},fr:{o:0},frl:{o:0}},{ask:'何g に なる かな？',choices:['3000g','300g','1003g','30g'],ans:'3000g'});
  s.step('1L で 1000g。それが 3つ分 だから、1000 × 3 = 3000g。3kg だね！',{disp:{t:'3000',s:1.2}},'1000 × 3 = 3000g');
  s.step('かさ（L）と 重さ（kg）は、水で つながって いたんだ！ だから ペットボトル 2L の 水は、だいたい 2kg。',{disp:{s:1}});
  s.step('中学の 理科では、水だけでなく、鉄や 木の「かさと 重さの かんけい」も しらべるよ。天びんの 島で、鉄が 重かった わけも わかるんだ。',{},'みずと重さの島が 見えた！');return s};
NZ.n_speed=()=>{const s=SC(340,206),X=m=>30+m*4.6;
  s.add('tr',Ln(0,0,280,0,CI,3),{x:30,y:120});[0,20,40,60].forEach(m=>s.add('m'+m,Ln(0,-8,0,8,CI,3)+Tx(m+'m',14,CI,{y:24}),{x:X(m),y:120}));
  s.add('tt',Tx('🐢',34),{x:X(0),y:96});range(3).forEach(i=>s.add('c'+i,Tx(`${i+1}分`,15,CA),{x:X((i+1)*20),y:64,o:0}));
  range(3).forEach(i=>s.add('sg'+i,`<rect x="0" y="-6" width="${20*4.6-3}" height="12" rx="3" fill="${[CB,CY,CG][i]}" stroke="${CI}" stroke-width="2"/>`+Tx('20m',12,CI,{x:46,y:22}),{x:X(i*20)+1,y:168,o:0}));
  s.step('ゴムの 車で、走った きょりを はかったね。こんどは、きょりを 使って「はやさ」を 考えてみよう。');
  s.step('カメの カメ吉が、3分 かけて、60m 歩いたよ。',J({tt:{x:X(60),u:3}},M(range(3).map(i=>'c'+i),i=>({o:1,d:.9+i*1}))),'3分で 60m');
  QZ(s,'カメ吉は、ずっと 同じ はやさで 歩いたよ。',{},{ask:'1分で 何m 歩いた かな？',choices:['20m','180m','63m','57m'],ans:'20m'});
  s.step('60m を、3分 ぶんに 同じだけ 分ける。60 ÷ 3 = 20。1分で 20m！',M(range(3).map(i=>'sg'+i),i=>({o:1,d:i*.4})),'60 ÷ 3 = 20m');
  s.step('この「1分で 何m 進むか」を「はやさ」と いうよ。5年生の 算数で ならうんだ。');
  s.step('電車も、新幹線も、ニュースの 台風の 動きも、ぜんぶ「1時間で 何km」の はやさで あらわすよ。はかる わざと わり算で、はやさが くらべられる！',{},'はやさの島が 見えた！');return s};
NZ.n_crowd=()=>{const s=SC(340,220),mat=(x)=>`<rect x="-24" y="-18" width="48" height="36" rx="6" fill="#FFE58F" stroke="${CI}" stroke-width="2.5"/>`;
  const L=[60,120],Rr=[205,260,315];L.forEach((x,i)=>s.add('lm'+i,mat(),{x,y:150}));Rr.forEach((x,i)=>s.add('rm'+i,mat(),{x,y:150}));
  s.add('ll',Tx('しきもの 2まいに 6人',13),{x:90,y:194});s.add('rl',Tx('3まいに 9人',13),{x:260,y:194});s.add('sep',Ln(0,0,0,180,'var(--soft)',2,{dash:'4 6'}),{x:166,y:10});
  const sp=(n,cx)=>range(n).map(i=>[cx-36+(i%3)*30+R(-6,6),40+Math.floor(i/3)*26+R(-4,4)]);const lp=sp(6,90),rp=sp(9,260);
  lp.forEach(([x,y],i)=>s.add('lp'+i,`<circle r="9" fill="${CB}" stroke="${CI}" stroke-width="2"/>`,{x,y}));rp.forEach(([x,y],i)=>s.add('rp'+i,`<circle r="9" fill="${CA}" stroke="${CI}" stroke-width="2"/>`,{x,y}));
  s.add('lr',Tx('1まいに 3人',15,CB),{x:90,y:110,o:0});s.add('rr',Tx('1まいに 3人',15,CA),{x:260,y:110,o:0});
  const seat=(xs,i)=>[xs[Math.floor(i/3)]-14+(i%3)*14,150];
  s.step('ピクニックで、しきものを しいたよ。左と 右、どっちが こんでいる かな？');
  s.step('人数は、右の ほうが 多い。でも、しきものも 右の ほうが 多いね。このままだと、くらべにくい…。',{},'人数も しきものも ちがう');
  QZ(s,'じっくり 考えてみよう。',{},{ask:'どっちが こんでいる？',choices:['左','右','同じ'],ans:'同じ'});
  s.step('天びんの 島では、同じ 大きさに「そろえて」から くらべたね。ここでも そろえよう。しきもの「1まい あたり」何人 かな？');
  s.step('左は、6人を 2まいに 分けて、6 ÷ 2 = 3人。',J(M(range(6).map(i=>'lp'+i),i=>({x:seat(L,i)[0],y:seat(L,i)[1],d:i*.1})),{lr:{o:1,d:.8}}),'左：6 ÷ 2 = 3人');
  s.step('右は、9人を 3まいに 分けて、9 ÷ 3 = 3人。',J(M(range(9).map(i=>'rp'+i),i=>({x:seat(Rr,i)[0],y:seat(Rr,i)[1],d:i*.08})),{rr:{o:1,d:.8}}),'右：9 ÷ 3 = 3人');
  s.step('どちらも 1まいに 3人。だから こみぐあいは 同じ！');
  s.step('「1つ あたり」に そろえて くらべる わざは、5年生の 算数で ならうよ。社会では、国や 町の こみぐあい（人口みつど）を くらべるのにも 使うんだ。',{},'こみぐあいの島が 見えた！');return s};
NZ.n_line=()=>{const s=SC(340,230),T=[6,8,10,12,14,16,18],V=[6,8,11,15,17,14,10],X=t=>40+(t-6)*23,Y=v=>196-v*8;
  let ax=`<line x1="34" y1="196" x2="320" y2="196" stroke="${CI}" stroke-width="2.5"/><line x1="34" y1="196" x2="34" y2="24" stroke="${CI}" stroke-width="2.5"/>`;
  [0,5,10,15,20].forEach(v=>ax+=`<line x1="34" y1="${Y(v)}" x2="320" y2="${Y(v)}" stroke="${CI}" stroke-opacity=".15"/><text x="28" y="${Y(v)+5}" text-anchor="end" font-size="13" font-weight="900" fill="${CI}">${v}</text>`);
  T.forEach(t=>ax+=`<text x="${X(t)}" y="216" text-anchor="middle" font-size="12" font-weight="900" fill="${CI}">${t}時</text>`);ax+=`<text x="8" y="16" font-size="12" font-weight="700" fill="${CI}">（度）</text>`;
  s.add('ax',ax);T.forEach((t,i)=>s.add('p'+i,`<circle r="6" fill="${CA}" stroke="${CI}" stroke-width="2"/>`,{x:X(t),y:Y(V[i]),o:0,s:.3}));
  s.add('ln',`<polyline points="${T.map((t,i)=>X(t)+','+Y(V[i])).join(' ')}" fill="none" stroke="${CA}" stroke-width="3.5" stroke-linejoin="round"/>`,{o:0});
  s.add('br',`<path d="M0 0 L-8 0 L-8 ${Y(8)-Y(15)} L0 ${Y(8)-Y(15)}" fill="none" stroke="${CB}" stroke-width="3"/>`+Tx('7度',16,CB,{x:-30,y:(Y(8)-Y(15))/2}),{x:X(12)+18,y:Y(15),o:0});
  s.add('l8',Tx('8度',13,CA),{x:X(8),y:Y(8)-16,o:0});s.add('l12',Tx('15度',13,CA),{x:X(12),y:Y(15)-16,o:0});
  s.step('日なたと 日かげの 温度の ちがいを 出したね。こんどは、1日の あいだに 気温が どう かわるか 見てみよう。');
  s.step('朝 8時の 気温は 8度。',{p1:{o:1,s:1},l8:{o:1}},'8時：8度');
  QZ(s,'昼 12時の 気温は 15度に なったよ。',{p3:{o:1,s:1},l12:{o:1}},{ask:'8時から 12時までに、何度 上がった？',choices:['7度','23度','8度','15度'],ans:'7度'});
  s.step('ちがいは ひき算。15 − 8 = 7。7度 上がったね。',{br:{o:1}},'15 − 8 = 7度');
  s.step('2時間ごとに はかって、点を うっていくと…',J(M([0,2,4,5,6].map(i=>'p'+i),i=>({o:1,s:1,d:i*.3})),{br:{o:0}}));
  s.step('点を 線で つなぐと… 気温が 上がって、昼すぎに いちばん 高くなり、また 下がる ようすが、ひと目で わかる！',{ln:{o:1,u:1.4}},'点を つなぐと 山の 形');
  s.step('これを「おれ線グラフ」と いうよ。4年生で ならうんだ。天気よほうの 気温の グラフも、これなんだよ。',{},'おれ線グラフの島が 見えた！');return s};
function crabArt(){let g='';[[-1,1],[1,1]].forEach(([sd])=>{for(let i=0;i<4;i++)g+=`<path d="M${sd*24} ${-2+i*6} l${sd*20} ${-6+i*5} l${sd*8} ${10}" fill="none" stroke="${CI}" stroke-width="3" stroke-linecap="round"/>`;
  g+=`<path d="M${sd*20} -12 l${sd*14} -16" stroke="${CI}" stroke-width="3"/><path d="M${sd*30} -36 q${sd*14} -2 ${sd*10} 12 q${sd*-8} -2 ${sd*-10} -12z" fill="#E5484D" stroke="${CI}" stroke-width="2.5"/>`});
  return g+`<ellipse rx="30" ry="18" fill="#E5484D" stroke="${CI}" stroke-width="3"/><circle cx="-8" cy="-20" r="4" fill="${CI}"/><circle cx="8" cy="-20" r="4" fill="${CI}"/>`}
NZ.n_crab=()=>{const s=SC(340,230);
  s.add('ins',`<g transform="scale(.42) translate(-120 -90)">${insectArt()}</g>`,{x:60,y:96});s.add('il',Tx('こん虫：あし6本',12),{x:60,y:160});
  s.add('tri',`<path d="M0 -26 L26 18 L-26 18Z" fill="${CB}" fill-opacity=".3" stroke="${CI}" stroke-width="3"/>`,{x:60,y:96,o:0});
  s.add('cr',crabArt(),{x:420,y:100,o:0});s.add('sp',`<g transform="scale(.75)">${spiderArt(0,-14)}</g>`,{x:290,y:90,o:0});
  s.add('cl',Tx('カニ',14),{x:180,y:150,o:0});s.add('spl',Tx('クモ：あし8本',12),{x:290,y:160,o:0});
  const lp=[[-52,-6],[-52,2],[-52,10],[-52,18],[52,-6],[52,2],[52,10],[52,18],[-38,-36],[38,-36]];
  lp.forEach(([x,y],i)=>s.add('n'+i,`<circle r="9" fill="${CB}"/>`+Tx(i+1,10,'#fff'),{x:180+x*1.15,y:100+y*1.25,o:0}));
  s.add('big',`<ellipse rx="160" ry="84" fill="none" stroke="${CG}" stroke-width="4" stroke-dasharray="10 7"/>`+Tx('あしに ふしが ある なかま',15,CG,{y:-96}),{x:170,y:110,o:0,s:.7});
  s.step('こん虫は「体が 3つ・あしが 6本」という きまりで、なかま分け したね。',{},'こん虫：体3つ・あし6本');
  s.step('三角形も「3つの 辺が 同じなら 正三角形」という きまりで 分けた。どちらも「きまりに あてはまるか」で なかまを 決めたんだ。',{ins:{o:0},il:{o:0},tri:{o:1}});
  s.step('では、海の この 生き物は？ カニだよ。',{tri:{o:0},ins:{o:1},il:{o:1},cr:{x:180,o:1,u:1.2},cl:{o:1}});
  QZ(s,'カニの あしを よく 見てね。はさみも、あしの なかま だよ。',{},{ask:'カニの あしは、はさみも 入れて 何本？',choices:['10本','6本','8本','4本'],ans:'10本'});
  s.step('いっしょに 数えよう。1、2、3… 10本！ あしが 6本 では ないから、カニは こん虫 では ないね。',M(range(10).map(i=>'n'+i),i=>({o:1,d:i*.25})),'カニ：あし10本 → こん虫ではない');
  s.step('クモも あしが 8本で、こん虫 では なかった。でも よく 見ると… こん虫も、クモも、カニも、あしに「ふし」（まがる ところ）が あるんだ。',J({sp:{o:1},spl:{o:1}},M(range(10).map(i=>'n'+i),()=>({o:0}))));
  s.step('だから この 3つは、もっと 大きな なかま「あしに ふしが ある なかま（せっそく動物）」に まとめられる！',{big:{o:1,s:1}},'大きな なかまの 中に、小さな なかま');
  s.step('なかまの 中に、もっと 小さな なかまが ある。中学の 理科で、生き物の なかま分けの 大きな 地図を ならうよ。図かんも、この なかま分けの じゅんに ならんで いるんだ。',{},'いきもの地図の島が 見えた！');return s};
NZ.n_earth=()=>{const s=SC(340,230);
  s.add('cp',`<circle r="34" fill="${CP}" stroke="${CI}" stroke-width="3"/><g class="needle"><path d="M0 -26 L7 0 L-7 0Z" fill="#E5484D" stroke="${CI}" stroke-width="2"/><path d="M0 26 L7 0 L-7 0Z" fill="#3E7BD6" stroke="${CI}" stroke-width="2"/></g>`+Tx('北',14,CI,{y:-44}),{x:60,y:120});
  s.add('gl',`<circle r="78" fill="#7FC8F8" stroke="${CI}" stroke-width="3"/><path d="M-50 -30 q20 -24 46 -10 q10 18 -10 26 q-30 6 -36 -16z M10 20 q26 -10 40 8 q-4 26 -30 22 q-18 -10 -10 -30z" fill="${CG}" opacity=".85"/>`,{x:230,y:118,o:0,s:.5});
  s.add('mg',`<rect x="-14" y="-56" width="28" height="56" fill="#3E7BD6" stroke="${CI}" stroke-width="2.5"/><rect x="-14" y="0" width="28" height="56" fill="#E5484D" stroke="${CI}" stroke-width="2.5"/>`+Tx('S',18,'#fff',{y:-30})+Tx('N',18,'#fff',{y:28}),{x:230,y:118,o:0});
  s.add('nl',Tx('北',15,CI),{x:230,y:28,o:0});s.add('ar',`<path d="M0 0 C40 -60 100 -80 150 -60" fill="none" stroke="${CA}" stroke-width="3" stroke-dasharray="6 6"/>`,{x:80,y:86,o:0});
  s.add('bd',Tx('🕊️',30),{x:20,y:30,o:0});
  s.step('方位じしんの はりの、色の ついた ほう（N極）は、いつも 北を さすね。どうしてだろう？',{},'N極は いつも 北');
  s.step('じつは… 地球 ぜんたいが、とても 大きな じしゃく なんだ！',{gl:{o:1,s:1,u:1.2},mg:{o:.85,d:.8},nl:{o:1,d:.8}},'地球は 大きな じしゃく');
  QZ(s,'方位じしんの N極は、北に 引っぱられて いる。',{ar:{o:1}},{ask:'ということは、地球の 北の ほうには、何極が ある？',choices:['S極','N極'],ans:'S極'});
  s.step('じしゃくの 島で ならったね。ちがう 極どうしは 引き合う。N極を 引っぱるのは… S極！',{mg:{s:1.08}},'北には S極');
  s.step('3年生の「ちがう極は 引き合う」で、地球の ひみつが 1つ わかったね。',{mg:{s:1}});
  s.step('わたり鳥は、この 地球の じしゃくを 感じて、遠くまで 方角を まちがえずに 飛ぶ と 考えられているよ。くわしくは 中学の 理科で。',{bd:{x:300,y:20,o:1,u:4}},'地球じしゃくの島が 見えた！');return s};
NZ.n_switch=()=>{const s=SC(340,240),sc=1.5,cx=60,G=[cx+14*sc,6+74*sc];
  s.add('cr',`<g transform="scale(${sc})">${circuitArt('gap',0,0,0)}</g>`,{x:cx,y:6});s.add('lit',`<g transform="scale(${sc})">${circuitArt('gap',0,0,1)}</g>`,{x:cx,y:6,o:0});
  s.add('pl',`<line x1="0" y1="0" x2="0" y2="${10*sc+2}" stroke="#999" stroke-width="5" stroke-linecap="round"/><rect x="-6" y="${10*sc}" width="12" height="16" rx="4" fill="#333"/>`,{x:G[0],y:G[1],r:-60,o:0});
  s.add('yes',`<rect x="-62" y="-16" width="124" height="32" rx="16" fill="${CY}" stroke="${CI}" stroke-width="2"/>`+Tx('通す：金ぞく',13),{x:268,y:30});
  s.add('no',`<rect x="-62" y="-16" width="124" height="32" rx="16" fill="#E6ECF2" stroke="${CI}" stroke-width="2"/>`+Tx('通さない：プラ・ゴム',12),{x:268,y:74});
  s.add('cord',`<circle r="28" fill="#555" stroke="${CI}" stroke-width="2"/><circle r="12" fill="#E39B5A" stroke="${CI}" stroke-width="2"/>`+Tx('どう',11,CI)+Tx('ビニール',11,'#fff',{y:-38}),{x:270,y:180,o:0});
  s.step('電気を「通す物」と「通さない物」に、なかま分け したね。',{},'通す物・通さない物');
  s.step('この 2つの なかまを 組み合わせると、べんりな しかけが 作れるよ。どう線の とちゅうに、金ぞくの 板を つけてみよう。',{pl:{o:1}});
  s.step('板を 下げると… わに なって、明かりが ついた！ 上げると… 消えた！ これが「スイッチ」。',{pl:{r:0,u:.8},lit:{o:1,d:.6}},'金ぞくの 板で わを つなぐ');
  QZ(s,'スイッチには、手で さわる「つまみ」が あるね。',{},{ask:'つまみは、通す物と 通さない物、どっちで できている？',choices:['通さない物','通す物'],ans:'通さない物'});
  s.step('通さない物（プラスチック）で できているよ。電気が 手に 来ないから、あんぜん なんだ。',{},'つまみ：通さない物 → あんぜん');
  s.step('電気の コードも 同じ。中は どう（通す）、外は ビニール（通さない）で つつんで あるんだ。',{cord:{o:1,s:1}},'コード：中は通す・外は通さない');
  s.step('家の 電気は、この なかま分けの おかげで、あんぜんに 使えているんだね。4年生の 理科では、電池の つなぎ方を かえて、明るさを くらべるよ。',{},'スイッチの町が 見えた！');return s};
NZ.n_spring=()=>{const s=SC(340,240),top=24,X=120,L0=60,PX=10;
  const coil=n=>{let d='M0 0';for(let i=0;i<10;i++)d+=` l${i%2?-12:12} 6`;return d+' l0 0'};
  s.add('hk',`<rect x="-40" y="-8" width="80" height="8" fill="#888" stroke="${CI}" stroke-width="2"/>`,{x:X,y:top});
  s.add('sp',`<path d="${coil()}" fill="none" stroke="${CI}" stroke-width="3"/>`,{x:X,y:top,sy:1});
  let rl=`<rect x="0" y="0" width="22" height="${L0+100}" fill="#FFF3C9" stroke="${CI}" stroke-width="2"/>`;for(let c=0;c<=10;c++)rl+=`<line x1="0" y1="${L0+c*PX}" x2="${c%2?8:14}" y2="${L0+c*PX}" stroke="${CI}" stroke-width="1.5"/>`+(c%2?'':`<text x="26" y="${L0+c*PX+5}" font-size="11" font-weight="700" fill="${CI}">${c}cm</text>`);
  s.add('rl',rl,{x:X+64,y:top});
  const wt=k=>range(k).map(i=>`<rect x="-16" y="${i*16}" width="32" height="14" rx="3" fill="#8E99A4" stroke="${CI}" stroke-width="2"/>`).join('')+`<text x="24" y="${k*8+4}" font-size="13" font-weight="900" fill="${CI}">${k*10}g</text>`;
  [1,2,3].forEach(k=>s.add('w'+k,wt(k),{x:X,y:top+L0,o:0}));
  const at=cm=>({sp:{sy:(L0+cm*PX)/L0},...Object.fromEntries([1,2,3].map(k=>['w'+k,{y:top+L0+cm*PX}]))});
  s.add('rb',Tx('🚗 ゴムを のばすほど 遠く',14,CA),{x:250,y:200});
  s.step('わゴムは、長く のばすほど、車が 遠くまで 走ったね。「のばすほど → 遠く」という きまり。');
  s.step('こんどは「ばね」。おもりを つるすと、ばねが のびるよ。',{rb:{o:0}});
  s.step('10g の おもりを つるすと… 2cm のびた。',J(at(2),{w1:{o:1,y:top+L0+2*PX}}),'10g → 2cm');
  s.step('20g に すると… 4cm。',J(at(4),{w1:{o:0},w2:{o:1}}),'20g → 4cm');
  QZ(s,'おもりを 10g ふやすと、のびが どうなったか 見てみよう。',{},{ask:'30g を つるすと、何cm のびる かな？',choices:['6cm','30cm','12cm','3cm'],ans:'6cm'});
  s.step('おもりが 10g ふえるたびに、のびも 2cm ずつ ふえる。かけ算の 森の きまりと 同じ！ 2 × 3 = 6cm。',J(at(6),{w2:{o:0},w3:{o:1}}),'30g → 2 × 3 = 6cm');
  s.step('おもりが 2倍、3倍に なると、のびも 2倍、3倍に なる。この きまりを「比例」と いって、6年生の 算数で ならうよ。（のばしすぎると、ばねは もどらなく なるけどね）',{},'2倍・3倍 → 2倍・3倍');
  s.step('重さを はかる「ばねばかり」は、この きまりを 使って 作られて いるんだ。中学の 理科でも、ばねで 力を はかるよ。',{},'ばねの島が 見えた！');return s};
NZ.n_grow=()=>{const s=SC(340,230),V=[10,13,16,19,22],X=i=>60+i*58,Y=v=>196-v*6.5;
  let ax=`<line x1="30" y1="196" x2="330" y2="196" stroke="${CI}" stroke-width="2.5"/><line x1="30" y1="196" x2="30" y2="24" stroke="${CI}" stroke-width="2.5"/>`;
  [0,10,20].forEach(v=>ax+=`<text x="24" y="${Y(v)+5}" text-anchor="end" font-size="12" font-weight="900" fill="${CI}">${v}</text><line x1="30" y1="${Y(v)}" x2="330" y2="${Y(v)}" stroke="${CI}" stroke-opacity=".15"/>`);
  ['いま','1週後','2週後','3週後','4週後'].forEach((l,i)=>ax+=`<text x="${X(i)}" y="214" text-anchor="middle" font-size="12" font-weight="900" fill="${CI}">${l}</text>`);ax+=`<text x="4" y="16" font-size="12" font-weight="700" fill="${CI}">（cm）</text>`;
  s.add('ax',ax);V.forEach((v,i)=>{s.add('b'+i,`<rect x="-16" y="${-v*6.5}" width="32" height="${v*6.5}" fill="${i<3?CG:CY}" stroke="${CI}" stroke-width="2"/>`,{x:X(i),y:196,sy:0});s.add('t'+i,Tx(v,13,CI),{x:X(i),y:Y(v)-12,o:0})});
  s.add('q',Tx('？',30,CA),{x:X(4),y:Y(22)-10,o:0});s.add('pl',Tx('🌱',30),{x:300,y:40});
  s.step('ホウセンカの 高さを、ぼうグラフに したね。グラフに すると、のび方の「きまり」が 見えてくるよ。');
  s.step('いまの 高さは 10cm。',{b0:{sy:1},t0:{o:1}},'いま 10cm');
  s.step('1週間たつと 13cm、もう 1週間で 16cm。1週間に 3cm ずつ のびているね。',{b1:{sy:1},t1:{o:1,d:.4},b2:{sy:1,d:.8},t2:{o:1,d:1.2}},'1週間に 3cm ずつ');
  QZ(s,'このまま 1週間に 3cm ずつ のびると…',{q:{o:1}},{ask:'いまから 4週間後は 何cm？',choices:['22cm','13cm','12cm','40cm'],ans:'22cm'});
  s.step('3cm が 4つ分で、3 × 4 = 12cm。いまの 10cm と あわせて、10 + 12 = 22cm！',{q:{o:0},b3:{sy:1},t3:{o:1,d:.4},b4:{sy:1,d:.8},t4:{o:1,d:1.2}},'10 + 3 × 4 = 22cm');
  s.step('週が ふえると、高さも きまった だけ ふえる。こういう「いっしょに かわる 2つの 数」の きまりは、4年生の 算数で ならうよ。');
  s.step('本当の 植物は、天気で のび方が かわるけど、きまりを 見つけると「この先」を よそう できる。科学者も、こうやって よそうを 立てているんだ。',{},'よそうの島が 見えた！');return s};
NZ.n_quadrat=()=>{const s=SC(340,230),C=5,Rw=4,W=56,H=44,x0=30,y0=20;
  s.add('fd',`<rect x="${x0}" y="${y0}" width="${C*W}" height="${Rw*H}" rx="10" fill="#BDEBC9" stroke="${CI}" stroke-width="3"/>`);
  let gr='';for(let c=1;c<C;c++)gr+=`<line x1="${x0+c*W}" y1="${y0}" x2="${x0+c*W}" y2="${y0+Rw*H}" stroke="${CI}" stroke-width="1.5" stroke-dasharray="4 4"/>`;for(let r=1;r<Rw;r++)gr+=`<line x1="${x0}" y1="${y0+r*H}" x2="${x0+C*W}" y2="${y0+r*H}" stroke="${CI}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  s.add('gr',gr,{o:0});s.add('hl',`<rect x="0" y="0" width="${W}" height="${H}" fill="${CY}" stroke="${CA}" stroke-width="3"/>`,{x:x0,y:y0,o:0});
  const bug=`<ellipse rx="6" ry="4" fill="#666"/>`;
  for(let k=0;k<C*Rw;k++){const c=k%C,r=Math.floor(k/C);for(let j=0;j<3;j++)s.add(`d${k}_${j}`,bug,{x:x0+c*W+12+j*15,y:y0+r*H+14+(j%2)*14,o:0})}
  s.add('tot',Tx('3 × 20 = 60',22,CA),{x:170,y:214,o:0});
  s.step('校ていで 見つけた 生き物の 数を、ぼうグラフで 読んだね。');
  s.step('でも、広い 野原に いる 虫を ぜんぶ 数えるのは、とても 大へん…。研究者は どうしていると 思う？');
  s.step('野原を、同じ 大きさの 区画に 分けて… 1つの 区画 だけを、ていねいに 数えるんだ。',{gr:{o:1},hl:{o:1,d:.6},d0_0:{o:1,d:1},d0_1:{o:1,d:1.2},d0_2:{o:1,d:1.4}},'1つの 区画に 3びき');
  QZ(s,'1つの 区画に ダンゴムシが 3びき。同じような 区画が、ぜんぶで 20こ ある。',{},{ask:'野原 ぜんぶで、およそ 何びき？',choices:['60ぴき','23びき','20ぴき','3びき'],ans:'60ぴき'});
  const all={};for(let k=1;k<C*Rw;k++)for(let j=0;j<3;j++)all[`d${k}_${j}`]={o:1,d:k*.06};
  s.step('3びきが 20こ分 だから、3 × 20 = 60。およそ 60ぴき！',J(all,{tot:{o:1,d:1.2}}),'3 × 20 = 60ぴき');
  s.step('一部を しらべて、ぜんたいを よそうする。これは、生き物の 研究者が 本当に 使っている 方法だよ（「コドラート」と いう）。');
  s.step('「およその 数」は 4年生で、しらべた ことから よそうする 方法は、上の 学年で もっと ならうよ。グラフの わざと かけ算で、研究者の しごとが できちゃった！',{},'研究者の島が 見えた！');return s};
NZ.n_thales=()=>{const s=SC(340,220),gy=176;
  s.add('sun',sunIcon(0,0,16),{x:316,y:28});s.add('g',Ln(0,0,340,0,CI,2),{y:gy});
  s.add('py',`<path d="M-60 0 L0 -84 L60 0Z" fill="#E8C07A" stroke="${CI}" stroke-width="3"/>`,{x:200,y:gy});s.add('pys',`<path d="M-60 0 L-200 0 L60 0Z" fill="#555" opacity=".35"/><rect x="-200" y="-4" width="200" height="8" fill="#555" opacity=".35"/>`,{x:200,y:gy,o:0});
  s.add('th',Tx('🧔',30),{x:0,y:gy-20,o:0});s.add('thl',Tx('ターレス',13),{x:40,y:gy+20,o:0});
  s.add('st',`<rect x="-3" y="-28" width="6" height="28" fill="#B7895A" stroke="${CI}" stroke-width="1.5"/><rect x="-56" y="-3" width="56" height="6" fill="#555" opacity=".45"/>`,{x:110,y:gy,o:0});
  s.add('tr',`<rect x="-5" y="-70" width="10" height="70" fill="#8B5A2B"/><circle cy="-80" r="26" fill="${CG}" stroke="${CI}" stroke-width="2"/><rect x="-140" y="-4" width="140" height="8" fill="#555" opacity=".45"/>`,{x:270,y:gy,o:0});
  s.add('trl',Tx('木の かげ 10m',14),{x:200,y:gy+22,o:0});s.add('stl',Tx('ぼう 1m・かげ 2m',13),{x:80,y:gy+22,o:0});
  s.add('hb',`<path d="M0 0 L8 0 L8 -96 L0 -96" fill="none" stroke="${CA}" stroke-width="3"/>`+Tx('？m',18,CA,{x:30,y:-48}),{x:288,y:gy,o:0});
  s.step('かげの 長さが、ぼうの 何倍かを 考えたね。じつは この わざで、むかし 大はっけんを した 人が いるんだ。');
  s.step('今から 2600年くらい 前、ギリシャの ターレスと いう 学者が、エジプトの ピラミッドの 高さを 知りたいと 思った。',{th:{x:40,o:1},thl:{o:1}},'むかしの 学者 ターレス');
  s.step('でも ピラミッドは 大きすぎて、ものさしでは はかれない。のぼる ことも できない。どうしよう？');
  s.step('ターレスは、地面に ぼうを 立てて、かげを 見た。同じ 時こくなら、ぼうの かげも、ピラミッドの かげも、高さの「同じ 何倍」に なる！ そう 考えたと 言われているよ。',{st:{o:1},pys:{o:1,d:.6}},'同じ 時こく → かげは 高さの 同じ 何倍');
  s.step('では、きみも やってみよう。ピラミッドの かわりに、大きな 木。',{py:{o:0},pys:{o:0},th:{o:0},thl:{o:0},tr:{o:1},stl:{o:1},trl:{o:1}});
  QZ(s,'1mの ぼうの かげが 2m。同じ 時こくに、木の かげは 10m だったよ。',{},{ask:'木の 高さは 何m？',choices:['5m','20m','12m','8m'],ans:'5m'});
  s.step('ぼうの かげは、高さの 2倍。だから 木の かげも、高さの 2倍。高さは 10 ÷ 2 = 5m！',{hb:{o:1}},'10 ÷ 2 = 5m');
  s.step('のぼらなくても、かげと わり算で 高さが わかった！ この 考え方は、6年生の「かくだい図」や、中学の「そうじ」に つながっていくよ。',{},'学者の島が 見えた！');return s};

/* ---------- 橋をかける ---------- */
function islCard(id){const i=ISLM[id];return `<span class="isc">${i.ic}</span><span>${i.name}</span>`}
function bridgeSVG(b,anim){const a=ISLM[b.s],r=ISLM[b.r],c=WCOL[b.w];
  return `<svg viewBox="0 0 320 130" width="300" class="brsvg${anim?' anim':''}"><ellipse cx="54" cy="96" rx="46" ry="20" fill="var(--sand)" stroke="var(--line)" stroke-width="3"/><text x="54" y="96" text-anchor="middle" font-size="30">${a.ic}</text>
  <ellipse cx="266" cy="96" rx="46" ry="20" fill="#BDEBC9" stroke="var(--line)" stroke-width="3"/><text x="266" y="96" text-anchor="middle" font-size="30">${r.ic}</text>
  <path class="brpath" d="M86 86 Q160 6 234 86" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><text x="160" y="40" text-anchor="middle" font-size="26">${WAZA[b.w].ic}</text>
  <text x="54" y="126" text-anchor="middle" font-size="12" font-weight="900" fill="var(--ink)">${a.name}</text><text x="266" y="126" text-anchor="middle" font-size="12" font-weight="900" fill="var(--ink)">${r.name}</text></svg>`}
let CURBR=null;
function bridgeAsk(b,done){closeLayers();CURBR=b;const miss=(S.brMiss&&S.brMiss[b.id])||0;
  const others=shuffle(ISL.filter(i=>i.subj==='sansu'&&i.id!==b.s).sort((x,y)=>(unlocked(y.id)?1:0)-(unlocked(x.id)?1:0)).slice(0,6)).slice(0,3);
  const opts=shuffle([b.s,...others.map(i=>i.id)]);
  const el=document.createElement('div');el.className='sheet brwrap';
  el.innerHTML=`<div class="card pop"><div class="brhead"><svg viewBox="-40 -62 80 66" width="60" height="50">${petSVG(Math.max(1,level(S.stars)),S.wear)}</svg><div class="bubble sm">あれ？ まって！</div></div>
    <p class="brask">${b.ask}<br><b>この 考え方、さんすうの海でも 使わなかった？ どの 島 かな？</b></p>
    ${miss>=2?`<p class="note">ヒント：「${WAZA[b.w].ic} ${WAZA[b.w].n}」の わざ を 使った 島だよ。</p>`:''}
    <div class="brops">${opts.map(id=>`<button class="brop" data-o="${id}">${islCard(id)}</button>`).join('')}</div>
    <button class="ghost" id="brno">わからない</button></div>`;
  document.body.appendChild(el);speak('あれ？ まって！ この 考え方、さんすうの海でも 使わなかった？ どの 島 かな？');
  const fin=()=>{el.remove();done&&done()};
  el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{if(x.dataset.o===b.s)bridgeOk(b,el,miss>=2,fin);else bridgeNg(b,el,fin)});
  $('#brno').onclick=()=>bridgeNg(b,el,fin)}
function bridgeNg(b,el,fin){S.brMiss=S.brMiss||{};S.brMiss[b.id]=(S.brMiss[b.id]||0)+1;save();
  el.querySelector('.card').innerHTML=`<p class="brask"><b>うーん、ちがう 島 だった みたい。</b><br>だいじょうぶ！ また 今度、いっしょに さがそう。</p><button class="btn" id="brx">つぎへ</button>`;
  speak('うーん、ちがう 島 だった みたい。また 今度、いっしょに さがそう。');$('#brx').onclick=()=>{stopVoice();fin()}}
function bridgeOk(b,el,hinted,fin){S.br=S.br||{};S.br[b.id]={t:Date.now(),hint:hinted?1:0};S.stars+=3;save();tone([523,659,784,1047,1319],.1);
  const far=FAR[b.nz],w=WAZA[b.w];
  el.querySelector('.card').innerHTML=`<div class="brtitle pop">🌉 橋が かかった！</div>${bridgeSVG(b,1)}
    <div class="wazacard pop" style="--wc:${WCOL[b.w]}"><span class="wi">${w.ic}</span><div><b>わざ「${w.n}」</b><small>${w.d}</small></div></div>
    <p class="brask">${b.why}</p><p class="note" style="text-align:center">⭐ ボーナス 3こ</p>
    <div class="stack"><button class="btn glimpsebtn" id="brg">🔭 この先を のぞいてみる<small>${far.lab}の 問題</small></button><button class="ghost" id="brl">あとで（つながりの 画面から 見られるよ）</button></div>`;
  speak('やったー！ 橋が かかったよ！ '+b.why);
  $('#brg').onclick=()=>{stopVoice();el.remove();openGlimpse(b.nz,fin)};$('#brl').onclick=()=>{stopVoice();fin()}}
function openGlimpse(nid,onClose){const f=FAR[nid];let sc;try{sc=NZ[nid]()}catch(e){console.error(e);onClose&&onClose();return}
  openPlayer({sc,chip:f.lab,chipCls:'gx',title:'🔭 '+f.title,prob:`<span class="pv-tag nz">のぞき問題</span><div class="pv-qt">${f.teaser}</div>`,memoTitle:'見えてきたこと',endLine:'とおくの 島が 見えたよ！ いつか 行ってみようね。',glimpse:1,
    onEnd:()=>{S.far=S.far||{};if(!S.far[nid]){S.far[nid]=1;save()}},onClose})}
/* ---------- つながり画面 ---------- */
function linkMapSVG(){const built=BR.filter(b=>S.br&&S.br[b.id]),sIds=[...new Set(BR.map(b=>b.s))],rIds=[...new Set(BR.map(b=>b.r))];
  const H=Math.max(sIds.length,rIds.length)*44+46,ys=(i,n)=>20+i*((H-62)/(n-1||1));
  const P={};sIds.forEach((id,i)=>P[id]=[70,ys(i,sIds.length)]);rIds.forEach((id,i)=>P[id]=[270,ys(i,rIds.length)]);const ys2=ys;
  let s=`<svg viewBox="0 0 340 ${H}" width="340" class="lmap">`;
  built.forEach(b=>{const [x1,y1]=P[b.s],[x2,y2]=P[b.r];s+=`<path d="M${x1+56} ${y1} C170 ${y1} 170 ${y2} ${x2-56} ${y2}" fill="none" stroke="${WCOL[b.w]}" stroke-width="5" stroke-linecap="round"/><text x="${(x1+x2)/2}" y="${(y1+y2)/2+6}" text-anchor="middle" font-size="16">${WAZA[b.w].ic}</text>`});
  [...sIds,...rIds].forEach(id=>{const [x,y]=P[id],i=ISLM[id],on=built.some(b=>b.s===id||b.r===id);
    s+=`<g opacity="${on?1:.45}"><rect x="${x-56}" y="${y-15}" width="112" height="30" rx="15" fill="${i.subj==='sansu'?'var(--sand)':'#BDEBC9'}" stroke="var(--line)" stroke-width="2"/><text x="${x-50}" y="${y+6}" font-size="14">${i.ic}</text><text x="${x-31}" y="${y+5}" font-size="10.5" font-weight="900" fill="#1B2A4A">${i.name}</text></g>`});
  return s+`<text x="70" y="${H-4}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--soft)">🔢 さんすう</text><text x="270" y="${H-4}" text-anchor="middle" font-size="12" font-weight="900" fill="var(--soft)">🔬 りか</text></svg>`}
function linkView(){closeLayers();sess=null;const built=BR.filter(b=>S.br&&S.br[b.id]);const farSeen=Object.keys(S.far||{});
  $('#app').innerHTML=`
  <div class="top"><button class="ghost" id="bk">← もどる</button><h2>🌉 つながり</h2><span class="mini">橋 ${built.length}/${BR.length}</span></div>
  <p class="note">りかの 問題を といたとき、さんすうと にた 考え方（わざ）に 気づくと、橋が かかるよ。</p>
  <div class="card">${built.length?linkMapSVG():'<p class="note" style="text-align:center">まだ 橋は ないよ。りかの海で、さんすうと にている ところを さがしてみよう。</p>'}</div>
  <h3 class="sec">わざ</h3><div class="wgrid2">${Object.entries(WAZA).map(([k,w])=>{const n=built.filter(b=>b.w===k).length;return n?`<div class="wazacard" style="--wc:${WCOL[k]}"><span class="wi">${w.ic}</span><div><b>${w.n}</b><small>${w.d}</small><small>橋 ${n}本</small></div></div>`:`<div class="wazacard off"><span class="wi">？</span><div><b>？？？</b><small>まだ 見つけて いない わざ</small></div></div>`}).join('')}</div>
  <h3 class="sec">🔭 とおくの島</h3>
  <div class="horizon">${built.map(b=>{const f=FAR[b.nz],seen=S.far&&S.far[b.nz];return `<button class="faritem${seen?'':' new'}" data-n="${b.nz}"><span class="fi">${f.ic}</span><b>${f.name}</b><small>${f.lab}</small><span class="fbtn">${seen?'▶ もう一度 のぞく':'🔭 のぞく NEW'}</span></button>`}).join('')||'<p class="note">橋を かけると、その先に とおくの 島が 見えてくるよ。</p>'}</div>`;
  $('#bk').onclick=home;
  document.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>openGlimpse(x.dataset.n,linkView));
}

