/* ========== 理科のせつめい（v5で追加：げんしょうを 動かす） ========== */
/* 絵つきカード：ic（絵文字）、pic（図）、lines=[[字幕, 大きく出す ことば]]、memo */
EX.fact=({ic,lines,memo,pic})=>{const s=SC(340,240),hasPic=!!pic;
  s.add('ic',Tx(ic,hasPic?30:64),{x:hasPic?36:170,y:hasPic?28:84,o:0,s:.3});
  if(hasPic)s.add('pic',emb(pic,230),{x:55,y:14,o:0,s:.8});
  s.add('key',pill('',CY,230),{x:170,y:212,o:0,s:.6});
  lines.forEach(([c,k],i)=>{const set={key:{o:1,s:1,t:k,d:.2}};if(i===0){set.ic={o:1,s:1,u:.8};if(hasPic)set.pic={o:1,s:1,u:1}}else{set.ic={s:i%2?1.15:1};if(hasPic)set.pic={s:i%2?1.03:1}}
    s.step(c,set,i===lines.length-1?memo:undefined)});return s};
/* 虫めがね：見る物を 動かして ピントを 合わせる */
EX.loupe=()=>{const s=SC(340,220);s.add('eye',Tx('👁️',40),{x:40,y:100});s.add('lens',`<circle r="34" fill="#BFE6F5" fill-opacity=".6" stroke="${CI}" stroke-width="4"/><rect x="-6" y="32" width="12" height="40" rx="5" fill="#8B5A2B" stroke="${CI}" stroke-width="2.5"/>`,{x:104,y:96});
  s.add('fb',`<g opacity=".55"><text class="tx" x="0" y="0" text-anchor="middle" dominant-baseline="central" font-size="46" style="filter:blur(3px)">🌼</text></g>`,{x:290,y:96});
  s.add('fs',Tx('🌼',46),{x:290,y:96,o:0});s.add('ok',Tx('はっきり！',18,CA),{x:230,y:40,o:0});
  s.add('bad',Tx('✕ 太陽を 見ない',16,CA),{x:170,y:200,o:0});
  s.step('虫めがねは、目の 近くで もつよ。',{lens:{x:84,u:1}},'目の近くで もつ');
  s.step('手に もった 花を、前や 後ろに 動かしてみよう。ぼやけて いるね…',{fb:{x:200,u:1.2}});
  s.step('…ここで はっきり 見えた！ 動かすのは 見る物の ほうだよ。',{fb:{x:230,o:0,u:1},fs:{x:230,o:1,u:1},ok:{o:1}},'見る物を 動かす');
  s.step('動かせない 物を 見る ときは、自分が 近づいたり はなれたり するよ。');
  s.step('虫めがねで 太陽を 見るのは ぜったいに だめ。目を いためるよ。',{bad:{o:1}},'太陽は 見ない');return s};
/* よこから見た かげの長さ */
EX.sideShadow=()=>{const s=SC(340,220),G=170,S0=170;s.add('g',Ln(0,0,340,0,CI,2),{y:G});s.add('st',`<rect x="-4" y="-60" width="8" height="60" fill="#B7895A" stroke="${CI}" stroke-width="2"/>`,{x:S0,y:G});
  const pos=[[30,150,130,'朝'],[170,40,20,'昼'],[310,150,-130,'夕方']];
  s.add('sun',sunIcon(0,0,16),{x:30,y:150});s.add('sh',`<rect x="0" y="-5" width="100" height="10" rx="3" fill="#555" opacity=".5"/>`,{x:S0,y:G,sx:1.3});
  s.add('arc',`<path d="M30 150 Q170 -40 310 150" fill="none" stroke="#F2B807" stroke-width="2" stroke-dasharray="5 6"/>`,{o:0});s.add('lab',Tx('朝',18),{x:170,y:200});
  s.step('ぼうを よこから 見ているよ。朝、太陽は ひくい ところに ある。かげは 長いね。',{lab:{t:'朝：かげが 長い'}},'朝：長い');
  s.step('昼に なると、太陽は 南の 空の 高い ところへ。',{arc:{o:1},sun:{x:170,y:40,u:2},sh:{sx:.2,x:S0,u:2},lab:{t:'昼：かげが いちばん 短い'}},'昼：いちばん 短い');
  s.step('夕方、太陽が また ひくく なると、かげは 反対がわに 長く のびる。',{sun:{x:310,y:150,u:2},sh:{sx:-1.3,u:2},lab:{t:'夕方：また 長い'}},'夕方：長い');
  s.step('太陽が 高いほど、かげは 短い。だから 正午ごろが いちばん 短いんだ。');return s};
/* 方位じしん：文字ばんを 回す */
EX.compass=()=>{const s=SC(340,230),cx=170,cy=112;
  s.add('dial',emb(compassSVG(0,0).replace(/<g transform="rotate\(0 100 100\)"><path d="M100 40[\s\S]*?<\/g>/,''),200).replace('<svg','<svg'),{x:cx-100,y:cy-100,r:55});
  s.add('nd',`<path d="M0 -60 L10 0 L-10 0z" fill="#E5484D" stroke="${CI}" stroke-width="2"/><path d="M0 60 L10 0 L-10 0z" fill="#fff" stroke="${CI}" stroke-width="2"/><circle r="6" fill="${CI}"/>`,{x:cx,y:cy,r:40});
  s.add('hand',Tx('✋',28),{x:300,y:200,o:0});
  s.step('方位じしんを 手のひらに のせて、水平に もつよ。',{hand:{o:1}});
  s.step('はりが ゆれて… 止まった。色の ついた はりの 先が さしているのが 北。',{nd:{r:-20,u:.6}},'はりの色 = 北');
  s.step('はりは さわらない。文字ばんを 回して…',{nd:{r:0,u:.6},dial:{r:20,u:.8}});
  s.step('「北」の 字を、はりの 色の ついた 先に 合わせる。',{dial:{r:0,u:1.4}},'文字ばんの 北を 合わせる');
  s.step('これで 東・西・南も わかるね。');return s};
/* かがみ：向きを かえると 光の点が 動く */
const _mirror=EX.mirror;EX.mirror=p=>{if(!p.tilt)return _mirror(p);const s=SC(340,230),M0=[150,170];
  s.add('sun',sunIcon(0,0,18),{x:40,y:40});s.add('wall',`<rect width="16" height="210" fill="#ddd" stroke="${CI}" stroke-width="2"/>`,{x:300,y:10});
  s.add('ri',Ln(0,0,110,130,'#F2B807',4),{x:40,y:40});
  s.add('ro',Ln(0,0,150,0,'#F2B807',4),{x:M0[0],y:M0[1],r:-25});s.add('m',`<rect x="-24" y="-5" width="48" height="10" fill="#BFE6F5" stroke="${CI}" stroke-width="2.5"/>`,{x:M0[0],y:M0[1]});
  s.add('sp',`<ellipse rx="9" ry="18" fill="#FFE066"/>`,{x:302,y:100});
  s.step('かがみで はね返した 日光が、かべに 当たっているよ。','','光は まっすぐ');
  s.step('かがみの 向きを 少し 上に 向けると…',{m:{r:-8,u:1},ro:{r:-40,u:1},sp:{y:44,u:1}});
  s.step('光の 点も 上に 動いた！ はね返る 向きが かわったんだ。',{},'向きを かえると 光も 動く');
  s.step('下に 向けると、下に 動くよ。',{m:{r:6,u:1},ro:{r:-12,u:1},sp:{y:140,u:1}});
  s.step('はね返した 光は まっすぐ 進む。かがみの 向きで、行き先を かえられるんだ。');s.st[0].set={};return s};
/* 音：鉄ぼう・にぎる・わゴム */
const _sound=EX.sound;EX.sound=p=>{const m=p.m;
  if(m==='rod'){const s=SC(340,200);s.add('bar',Ln(0,0,260,0,'#8E99A4',12),{x:40,y:80});s.add('hm',Tx('🔨',30),{x:30,y:44});s.add('ear',Tx('👂',30),{x:310,y:56,o:0});
    s.add('wave',`<line x1="0" y1="0" x2="260" y2="0" class="flow" stroke="${CA}" stroke-width="5" stroke-dasharray="6 14"/>`,{x:40,y:80,o:0,sx:0});s.add('nt',Tx('コーン…',18,CB),{x:300,y:120,o:0});
    s.step('鉄ぼうの はしを 軽く たたくよ。',{hm:{r:-30,u:.3}});
    s.step('たたいた ところが ふるえて、その ふるえが 鉄ぼうの 中を つたわっていく。',{hm:{r:0},wave:{o:1,sx:1,u:2}},'ふるえが つたわる');
    s.step('反対の はしに 耳を あてると… 聞こえた！',{ear:{o:1},nt:{o:1}},'物の中も 音は つたわる');
    s.step('糸電話の 糸と 同じ。音は 物の ふるえとして つたわるよ。');return s}
  if(m==='grip'){const s=SC(340,220);s.add('tri',`<path d="M0 -70 L64 50 L-64 50 Z" fill="none" stroke="#8E99A4" stroke-width="8" stroke-linejoin="round"/>`,{x:170,y:110});
    s.add('vb',`<g class="vibA"><path d="M0 -70 L64 50 L-64 50 Z" fill="none" stroke="${CA}" stroke-width="3" stroke-linejoin="round"/></g>`,{x:170,y:110,o:0});
    s.add('nt',`<g class="pulse">${[0,1,2].map(i=>`<path d="M${i*16} -16 Q${10+i*16} 0 ${i*16} 16" fill="none" stroke="${CB}" stroke-width="3"/>`).join('')}</g>`,{x:250,y:90,o:0});s.add('hand',Tx('✊',44),{x:330,y:120,o:0});
    s.step('トライアングルを たたくと…',{vb:{o:1},nt:{o:1}});s.step('チーン。トライアングルが ふるえて、音が 出ているよ。',{},'ふるえて 音が出る');
    s.step('手で ぎゅっと にぎると…',{hand:{x:214,y:110,o:1,u:1}});
    s.step('ふるえが 止まって、音も 止まった！',{vb:{o:0},nt:{o:0}},'ふるえが止まる → 音も止まる');
    s.step('音が 出ている 物は ふるえている。ふるえを 止めると 音も 止まるんだ。');return s}
  if(m==='band'){const s=SC(340,220);s.add('box',B(220,90,'#E9C38B',{rx:6}),{x:60,y:90});s.add('hole',`<circle r="22" fill="#5B3B1E"/>`,{x:170,y:135});
    s.add('b0',Ln(0,0,220,0,CA,3),{x:60,y:110});s.add('b1',`<g class="vibA"><path d="M0 0 Q110 -10 220 0 Q110 10 0 0" fill="none" stroke="${CA}" stroke-width="3"/></g>`,{x:60,y:110,o:0});
    s.add('b2',`<g class="vibB"><path d="M0 0 Q110 -28 220 0 Q110 28 0 0" fill="none" stroke="${CA}" stroke-width="3"/></g>`,{x:60,y:110,o:0});
    s.add('lab',Tx('',18),{x:170,y:44});
    s.step('わゴムを はじいて、音と ふるえを くらべるよ。');
    s.step('弱く はじくと… 小さい 音。わゴムの ふるえも 小さい。',{b0:{o:0},b1:{o:1},lab:{t:'小さい音：ふるえ 小さい'}},'小さい音 → ふるえ 小さい');
    s.step('強く はじくと… 大きい 音。ふるえも 大きい！',{b1:{o:0},b2:{o:1},lab:{t:'大きい音：ふるえ 大きい'}},'大きい音 → ふるえ 大きい');
    s.step('音の 大きさは、ふるえの 大きさで かわるんだね。');return s}
  return _sound(p)};
/* じしゃく：磁化・きょり・両はし・切る */
const _magnet=EX.magnet;EX.magnet=p=>{const m=p.m;
  if(m==='mag'){const s=SC(340,220);s.add('bar',`<g>${BAR(0,0,140,'N')}</g>`,{x:30,y:44});s.add('nail',NAIL(0,0,0,60),{x:44,y:76});
    range(3).forEach(i=>s.add('c'+i,CLIP(0,0,0),{x:230+i*28,y:190}));
    if(p.cmp)s.add('cp',emb(compassSVG(0,0),110),{x:210,y:80,o:0});
    s.add('lab',Tx('',16,CA),{x:170,y:14,o:0});
    s.step('鉄の くぎを、じしゃくに しばらく つけておくよ。',{nail:{x:60,y:74}});
    s.step('くぎを はなして…',{nail:{x:150,y:110,u:1.2}});
    if(p.cmp)s.step('方位じしんに 近づけると、はりが くぎの ほうへ 動いた！',{cp:{o:1}},'はりが 動く');
    else s.step('クリップに 近づけると…',{nail:{x:244,y:120,u:1}});
    if(!p.cmp)s.step('クリップが くっついた！',M(range(2).map(i=>'c'+i),i=>({x:244+i*4,y:186-2,d:i*.2,u:.5})),'くぎが クリップを 引きつけた');
    s.step('じしゃくに ついた 鉄は、じしゃくに なるんだ。N極と S極も できるよ。',{lab:{o:1,t:'鉄 → じしゃくに なる'}},'鉄は じしゃくに なる');return s}
  if(m==='dist'){const s=SC(340,220);s.add('bar',`<g>${BAR(0,0,110,'N')}</g>`,{x:10,y:90});s.add('clip',CLIP(0,0,-90),{x:300,y:103});
    if(p.through)s.add('sh',`<rect x="-5" y="-50" width="10" height="100" fill="#9BD3F0" fill-opacity=".7" stroke="${CI}" stroke-width="2"/>`,{x:200,y:103});
    s.add('lab',Tx('',16,CA),{x:170,y:40});
    s.step(p.through?'じしゃくと クリップの 間に、下じきを はさんだよ。':'じしゃくを、クリップに 少しずつ 近づけていくよ。');
    s.step('まだ 遠い。クリップは 動かない。',{bar:{x:60,u:1}},'遠い：弱い');
    s.step('もう少し 近づけると…',{bar:{x:p.through?78:120,u:1}});
    s.step(p.through?'下じきが あっても、クリップが 引きよせられた！':'ぴょん！ クリップが 飛びついた！',{clip:{x:p.through?213:236,u:.4},lab:{t:p.through?'間に 物が あっても 引きつける':'近いほど 強く 引きつける'}},p.through?'間に物があっても 引きつける':'近いほど 強い');
    s.step('じしゃくの 力は、近いほど 強く、はなれるほど 弱く なる。間に 紙や 下じきが あっても とどくよ。');return s}
  if(m==='ends'){const s=SC(340,200);s.add('bar',`<g>${BAR(0,0,220,'N')}</g>`,{x:60,y:60});
    const pts=[[64,96],[74,100],[60,104],[84,96],[270,96],[262,100],[276,104],[252,96],[170,96]];
    pts.forEach(([x,y],i)=>s.add('c'+i,CLIP(0,0,0),{x:30+i*34,y:180}));
    s.step('ぼうじしゃくを、クリップの 山に 近づけて、もちあげるよ。');
    s.step('どこに たくさん つくかな？',M(range(8).map(i=>'c'+i),i=>({x:pts[i][0],y:pts[i][1]+10,d:i*.1})));
    s.step('両はしに たくさん ついた！ まん中には ほとんど つかない。',{c8:{y:182}},'両はし（極）が いちばん 強い');
    s.step('じしゃくの 力が いちばん 強い 両はしを「極」と いう。N極と S極だよ。');return s}
  if(m==='cut'){const s=SC(340,200),N=(x,l)=>`<g>${BAR(0,0,120,l)}</g>`;s.add('L',`<g><rect x="0" y="0" width="120" height="26" fill="#E5484D" stroke="${CI}" stroke-width="2.5"/>${Tx('N',15,'#fff',{x:30,y:13})}</g>`,{x:50,y:80});
    s.add('R',`<g><rect x="0" y="0" width="120" height="26" fill="#3E7BD6" stroke="${CI}" stroke-width="2.5"/>${Tx('S',15,'#fff',{x:90,y:13})}</g>`,{x:170,y:80});
    s.add('L2',N(0,'N'),{x:20,y:80,o:0});s.add('R2',N(0,'N'),{x:200,y:80,o:0});s.add('cut',Tx('✂️',30),{x:170,y:50,o:0});
    s.step('N極と S極が ある ぼうじしゃく。まん中で 切ってみよう。',{cut:{o:1}});
    s.step('チョキン！',{L:{x:20,u:.8},R:{x:200,u:.8},cut:{o:0}});
    s.step('すると… 切った ところにも 極が できた！ どちらも N極と S極を もつ じしゃく に なる。',{L:{o:0},R:{o:0},L2:{o:1},R2:{o:1}},'どちらにも N・S ができる');
    s.step('じしゃくは、どんなに 小さく しても、N極と S極が セットで できるんだ。');return s}
  return _magnet(p)};
/* 豆電球（口金の 2か所） */
EX.bulb=()=>{const s=SC(340,230);s.add('img',emb(bulbSVG(),220),{x:20,y:10});
  s.add('bt',`<rect x="0" y="0" width="70" height="30" rx="4" fill="#6FA8DC" stroke="${CI}" stroke-width="2.5"/><rect x="70" y="8" width="6" height="14" fill="#aaa" stroke="${CI}" stroke-width="2"/>`,{x:250,y:180});
  s.add('w1',`<path d="M326 195 L336 195 L336 118 L142 118" stroke="${CA}" stroke-width="4" fill="none"/>`,{o:0});s.add('w2',`<path d="M250 195 L121 195 L121 156" stroke="${CB}" stroke-width="4" fill="none"/>`,{o:0});
  s.add('glow',`<circle r="48" fill="#FFE066" opacity=".55"/>`,{x:130,y:66,o:0,s:.5});
  s.step('豆電球の 中の 細い 線（フィラメント）は、口金の 横と、下の でっぱりに つながっているよ。');
  s.step('かん電池の ＋きょくから、口金の 横へ どう線を つなぐ。',{w1:{o:1}},'口金の 横');
  s.step('−きょくから、口金の 下の でっぱりへ つなぐ。',{w2:{o:1}},'口金の 下の でっぱり');
  s.step('ついた！ 電気が 1つの「わ」に なって 流れたんだ。',{glow:{o:1,s:1}},'2か所に つなぐと わに なる');return s};
/* ショート回路 */
EX.short=()=>{const s=SC(340,220);s.add('img',emb(shortSVG(),300),{x:20,y:20});
  s.add('hot',`<path d="M0 0 L-40 0 L-40 -60 L140 -60 L140 0 L110 0" fill="none" stroke="#FF6B3D" stroke-width="7" opacity=".85"/>`,{x:112,y:135,o:0});
  s.add('heat',Tx('🔥',26),{x:120,y:46,o:0});s.add('ng',pill('✕ ぜったいに しない',CA,200),{x:170,y:205,o:0});
  s.step('＋きょくと −きょくを、豆電球を 通さずに どう線だけで つないで しまうと…');
  s.step('電気が 一気に たくさん 流れて、どう線が どんどん あつく なる！',{hot:{o:1,u:1.5},heat:{o:1,d:.8}},'どう線が あつくなる');
  s.step('やけどを したり、電池が いたんだり して きけん。これを ショート回路と いうよ。',{ng:{o:1}},'ショート回路は きけん');return s};
/* スイッチ */
EX.switch=()=>{const s=SC(340,230);s.add('off',emb(switchSVG(0),280),{x:30,y:20});s.add('on',emb(switchSVG(1),280),{x:30,y:20,o:0});
  s.add('lab',Tx('',18,CA),{x:170,y:216});
  s.step('スイッチが 切れている。電気の 通り道が とちゅうで あいているね。',{lab:{t:'わに なっていない → つかない'}});
  s.step('スイッチを 入れると…',{off:{o:0},on:{o:1}});
  s.step('通り道が つながって 1つの わに なった。明かりが ついた！',{lab:{t:'わに なった → つく'}},'入れる → わ → つく');
  s.step('もう一度 切ると…',{off:{o:1},on:{o:0},lab:{t:'切れる → 消える'}});
  s.step('スイッチは、電気の 通り道を つないだり 切ったり する とびら なんだ。',{},'切る → わが 切れる → 消える');return s};
/* ぬりものの ある アルミかん */
EX.can=()=>{const s=SC(340,230);s.add('img',emb(canSVG(),240),{x:50,y:10});
  s.add('scr',`<rect x="0" y="0" width="22" height="30" fill="#D9DEE3" stroke="${CI}" stroke-width="1.5"/>`,{x:178,y:70,o:0,sx:.1});s.add('pp',Tx('🧽',26),{x:210,y:60,o:0});
  s.add('bulb',`<circle r="16" fill="${CP}" stroke="${CI}" stroke-width="2.5"/>`,{x:300,y:40});s.add('lit',`<circle r="16" fill="#FFE066" stroke="${CI}" stroke-width="2.5"/><circle r="26" fill="#FFE066" opacity=".4"/>`,{x:300,y:40,o:0});
  s.step('アルミかんは 金ぞく。でも 表面には 色（ぬりもの）が ぬってある。');
  s.step('ぬりものは 電気を 通さない。だから 明かりが つかなかったんだ。',{},'ぬりもの → 通さない');
  s.step('紙やすりで 表面を けずって、ぴかぴかの 金ぞくを 出そう。',{pp:{o:1,x:190,u:.4},scr:{o:1,sx:1,u:1.2}});
  s.step('そこに つなぐと… ついた！',{pp:{o:0},lit:{o:1}},'けずる → 金ぞく → つく');
  s.step('電気を 通すのは 金ぞくの ところ。ぬりものや プラスチックは 通さないよ。');return s};
/* ゴム・風：条件・本数・目ひょう */
const _rubber=EX.rubber;EX.rubber=p=>{const m=p.m;const car=`<rect x="-26" y="-16" width="52" height="20" rx="5" fill="${CB}" stroke="${CI}" stroke-width="2.5"/><circle cx="-14" cy="6" r="7" fill="${CI}"/><circle cx="14" cy="6" r="7" fill="${CI}"/>`;
  if(m==='fair'){const s=SC(340,230),sail=`<path d="M0 -16 L0 -46 L22 -20z" fill="#fff" stroke="${CI}" stroke-width="2"/>`;
    ['A','B'].forEach((k,i)=>{const y=i?170:80;s.add('ln'+k,Ln(0,0,300,0,'var(--soft)',2,{dash:'4 6'}),{x:30,y:y+12});s.add('st'+k,Ln(0,-20,0,20,CI,3),{x:40,y});s.add('car'+k,car+sail,{x:40,y});s.add('fan'+k,Tx('🌬️',i?32:20),{x:10,y:y-6})});
    s.add('chk',`<g>${['✔ 同じ 車','✔ 同じ スタート','✔ 同じ はかり方'].map((t,i)=>Tx(t,14,CB,{x:0,y:i*22,a:'start'})).join('')}</g>`,{x:200,y:16,o:0});
    s.add('dif',Tx('ちがうのは 風の 強さ だけ',15,CA),{x:170,y:216,o:0});
    s.step('風の 強さと 走る きょりの かんけいを 調べるよ。');
    s.step('車も、スタートの 場所も、はかり方も 同じに する。',{chk:{o:1}},'ほかは ぜんぶ 同じ');
    s.step('かえるのは 風の 強さ だけ。',{dif:{o:1}},'かえるのは 1つ だけ');
    s.step('弱い 風と 強い 風で 走らせると…',{carA:{x:130,u:1.2},carB:{x:270,u:1.6}});
    s.step('ほかが 同じ だから、ちがいは 風の 強さの せい だと わかるね。',{},'しらべる こと 1つだけを かえる');return s}
  if(m==='count'){const s=SC(340,220);['A','B'].forEach((k,i)=>{const y=i?160:80;s.add('ln'+k,Ln(0,0,300,0,'var(--soft)',2,{dash:'4 6'}),{x:30,y:y+12});s.add('car'+k,car,{x:60,y});
      s.add('rb'+k,`<g>${range(i+1).map(j=>Ln(0,j*6-3,-30,j*6-3,CA,4)).join('')}</g>`,{x:34,y});s.add('t'+k,Tx(i?'わゴム 2本':'わゴム 1本',14),{x:60,y:y-34})});
    s.step('同じ 長さだけ のばして、わゴム 1本と 2本で くらべよう。');
    s.step('1本だと… ここまで。',{carA:{x:150,u:1.2},rbA:{o:0}},'1本：ちかい');
    s.step('2本だと… もっと 遠くまで！',{carB:{x:280,u:1.6},rbB:{o:0}},'2本：遠い');
    s.step('わゴムを ふやすと 力が 大きく なって、車は 遠くまで 走るよ。');return s}
  if(m==='target'){const s=SC(340,200),gx=230;s.add('ln',Ln(0,0,320,0,CI,2),{x:10,y:120});s.add('goal',Ln(0,-40,0,4,CA,4,{dash:'6 4'})+Tx('目ひょう',13,CA,{y:-50}),{x:gx,y:120});
    s.add('car',car,{x:70,y:108});s.add('rb',Ln(0,0,-50,0,CA,4),{x:44,y:108});s.add('lab',Tx('',16,CB),{x:170,y:170});
    s.step('1回目：わゴムを 長く のばして 走らせたら…',{rb:{sx:1.2}});
    s.step('目ひょうを こえて しまった！',{car:{x:300,u:1.4},rb:{o:0},lab:{t:'行きすぎ → 力が 大きすぎた'}},'行きすぎ');
    s.step('2回目：のばす 長さを 短くして、力を 小さく するよ。',{car:{x:70,u:.1},rb:{o:1,sx:.6,u:.4},lab:{t:'のばす 長さを 短く'}});
    s.step('ぴったり 止まった！',{car:{x:gx,u:1.4},rb:{o:0},lab:{t:'ちょうど いい 力'}},'短く → 力が 小さく');
    s.step('ゴムを のばす 長さで、車を 動かす 力の 大きさを かえられるね。');return s}
  return _rubber(p)};

