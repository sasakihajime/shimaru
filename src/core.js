/* ========== 教科・島 ========== */
SANSU.forEach(k=>k.subj='sansu');
const SK=[...SANSU,...RIKA];
const SKM=Object.fromEntries(SK.map(k=>[k.id,k]));
/* ---- 出題のしくみ ----
   T(n)：型 1..n を「山札」から1まいずつ配る（同じ型が つづかない＝交互練習）。
   スキルの L:[…] は 型ごとの レベル（1 基本・2 応用・3 発展）。GEN.lo〜GEN.hi の型だけ 配る。 */
let GEN={sk:null,force:null,lo:1,hi:3,t:null,used:null};
const DECK={};
function T(n){const k=SKM[GEN.sk]||{},L=k.L||[],lv=i=>L[i-1]||1;
  if(GEN.force&&GEN.force<=n){GEN.t=GEN.force;GEN.force=null;return GEN.t}
  const all=Array.from({length:n},(_,i)=>i+1);let cand=all.filter(i=>lv(i)>=GEN.lo&&lv(i)<=GEN.hi);if(!cand.length)cand=all.filter(i=>lv(i)<=GEN.hi);if(!cand.length)cand=all;
  if(GEN.used){const fresh=cand.filter(i=>!GEN.used.has(GEN.sk+':'+i));if(fresh.length)cand=fresh}
  const key=GEN.sk+':'+n;let d=DECK[key]||[];let ix=d.findIndex(i=>cand.includes(i));
  if(ix<0){d=DECK[key]=shuffle(all);ix=d.findIndex(i=>cand.includes(i))}
  const t=d.splice(ix,1)[0];GEN.t=t;return t}
const qsig=q=>(q.text||'')+'|'+JSON.stringify(q.form||'')+'|'+(q.choices?q.choices.slice().sort().join(','):'')+'|'+JSON.stringify(q.ans);
/* opt: avoid(Set) 同じ問題をさける / force 型を指定（まちがえた型の出しなおし） / lo,hi レベル */
function makeQ(id,opt){opt=opt||{};const k=SKM[id];let q,tries=0,sg;
  do{GEN={sk:id,force:opt.force||null,lo:opt.lo||1,hi:opt.hi||3,t:null,used:opt.used||null};q=k.gen();q.vt=GEN.t||0;sg=qsig(q);tries++}
  while(opt.avoid&&opt.avoid.has(sg)&&tries<40);
  if(opt.avoid)opt.avoid.add(sg);if(opt.used)opt.used.add(id+':'+q.vt);
  q.skill=id;q.lv=q.vt?((k.L||[])[q.vt-1]||1):1;q.traps=(q.traps||[]).filter(t=>!isRight(q,String(t.when).split(',')));return q}
const SUBJ={sansu:{name:'さんすう',icon:'🔢',sea:'さんすうの海',h:770},rika:{name:'りか',icon:'🔬',sea:'りかの海',h:560}};
const ISL=[
 {id:'s_hama',subj:'sansu',name:'たしざんの浜',ic:'🏖️',sk:['g3_addsub'],need:[],x:170,y:62,tr:['🐚','さくらがい','浜で見つけた、うすい ピンクの 貝がら。']},
 {id:'s_mori',subj:'sansu',name:'かけ算の森',ic:'🌲',sk:['g3_kakezan','g3_mul1'],need:['s_hama'],x:66,y:178,tr:['🌰','どんぐり','森の 大きな木の 下に おちていた。']},
 {id:'s_tokei',subj:'sansu',name:'時計台の町',ic:'🕰️',sk:['g3_time'],need:['s_hama'],x:170,y:200,tr:['⏳','すなどけい','さらさら おちる すなで 時間を はかる。']},
 {id:'s_yama',subj:'sansu',name:'大きな数の山',ic:'🏔️',sk:['g3_bignum'],need:['s_hama'],x:274,y:178,tr:['🦴','きょうりゅうの ほね','山の 地そうから 出てきた かせき。']},
 {id:'s_iseki',subj:'sansu',name:'円と三角の遺跡',ic:'🏛️',sk:['g3_circle','g3_triangle'],need:['s_mori'],x:55,y:292,tr:['🏺','いせきの つぼ','円い 口の、むかしの つぼ。']},
 {id:'s_tani',subj:'sansu',name:'わり算の谷',ic:'🏞️',sk:['g3_div','g3_divr'],need:['s_mori'],x:128,y:348,tr:['💎','すいしょう','谷の いわの すきまで 光っていた。']},
 {id:'s_ichiba',subj:'sansu',name:'はかりの市場',ic:'📏',sk:['g3_length','g3_weight'],need:['s_tokei'],x:218,y:306,tr:['🍎','市場の りんご','はかりで はかったら 300g。']},
 {id:'s_toudai',subj:'sansu',name:'グラフの灯台',ic:'🗼',sk:['g3_graph'],need:['s_yama'],x:288,y:402,tr:['🦀','灯台の かに','灯台の 下に すんでいる。']},
 {id:'s_tou',subj:'sansu',name:'ひっ算の塔',ic:'🧮',sk:['g3_mul2'],need:['s_tani'],x:60,y:476,tr:['🔔','塔の かね','ひっ算が とけると 鳴るらしい。']},
 {id:'s_dokutsu',subj:'sansu',name:'□のどうくつ',ic:'🕳️',sk:['g3_box'],need:['s_tani'],x:172,y:474,tr:['🦇','こうもり','どうくつの 天じょうで ねていた。']},
 {id:'s_ie',subj:'sansu',name:'小数の入り江',ic:'🐙',sk:['g3_decimal','g3_soroban'],need:['s_toudai'],x:282,y:524,tr:['🐙','入り江の たこ','0.1こずつ すみを はく。']},
 {id:'s_shiro',subj:'sansu',name:'文しょう題の城',ic:'🏯',sk:['g3_word'],need:['s_tou','s_dokutsu'],x:112,y:614,tr:['👑','城の かんむり','さんすうの海を めぐった あかし。']},
 {id:'s_hana',subj:'sansu',name:'分数の花畑',ic:'🌷',sk:['g3_fraction'],need:['s_ie'],x:250,y:640,tr:['🌷','チューリップ','花びらを 分けると 分数になる。']},
 {id:'s_kurashi',subj:'sansu',name:'くらしの港',ic:'🏪',sk:['g3_society'],need:['s_toudai','s_tani'],x:196,y:716,tr:['🧾','レシート','買いものの 見つもりが ぴったり 当たった。']},
 {id:'r_nohara',subj:'rika',name:'草花の野原',ic:'🌱',sk:['r_plant','r_pgrow'],need:[],x:170,y:62,tr:['🌻','ひまわりの たね','まけば、また 大きな 花が さく。']},
 {id:'r_kusamura',subj:'rika',name:'こん虫の草むら',ic:'🦗',sk:['r_insect','r_cycle'],need:['r_nohara'],x:64,y:184,tr:['🦋','モンシロチョウ','さなぎから かえった ばかり。']},
 {id:'r_tenbin',subj:'rika',name:'重さの天びん島',ic:'⚖️',sk:['r_weight'],need:['r_nohara'],x:170,y:228,tr:['⚖️','てんびん','重さを くらべる どうぐ。']},
 {id:'r_oka',subj:'rika',name:'日なたの丘',ic:'☀️',sk:['r_shadow','r_temp'],need:['r_nohara'],x:276,y:184,tr:['🧭','方位じしん','はりの 色のついた ほうが 北。']},
 {id:'r_sumika',subj:'rika',name:'生きもののすみか',ic:'🪨',sk:['r_habitat'],need:['r_kusamura'],x:58,y:330,tr:['🐞','テントウムシ','アブラムシを 食べてくれる。']},
 {id:'r_hansen',subj:'rika',name:'風とゴムの港',ic:'⛵',sk:['r_wind'],need:['r_tenbin'],x:136,y:372,tr:['🪁','たこ','風が 強いほど 高く あがる。']},
 {id:'r_misaki',subj:'rika',name:'光のかがみ岬',ic:'🔦',sk:['r_light'],need:['r_oka'],x:222,y:330,tr:['🔍','虫めがね','光を 小さく 集める。']},
 {id:'r_kozan',subj:'rika',name:'じしゃくの鉱山',ic:'🧲',sk:['r_magnet'],need:['r_oka'],x:290,y:296,tr:['🧲','じしゃく石','鉄を 引きつける ふしぎな 石。']},
 {id:'r_horaana',subj:'rika',name:'音のほら穴',ic:'🥁',sk:['r_sound'],need:['r_misaki'],x:200,y:476,tr:['🎵','ほら穴の 音','声が ふるえて ひびく。']},
 {id:'r_hatsuden',subj:'rika',name:'電気の発電所',ic:'💡',sk:['r_circuit','r_conduct'],need:['r_kozan'],x:288,y:452,tr:['🔋','かん電池','＋と− が わに なると 明かりが つく。']},
 {id:'r_kurashi',subj:'rika',name:'くらしの町',ic:'🏘️',sk:['r_life'],need:['r_hatsuden','r_hansen'],x:96,y:478,tr:['☀️','ソーラーパネル','南を 向けると よく 光を うける。']},
];
/* 次の学習指導要領（案）の 分野（算数6分野・理科4分野）。測定の行き先は 案でも まだ はっきりしないので「量と測定」 */
const FIELD=(id=>{const m={g3_circle:'図形',g3_triangle:'図形',g2_shape:'図形',g3_graph:'データと確からしさ',g3_society:'社会を読み解く数学',g3_box:'変化と関係',
  g2_clock:'量と測定',g2_length:'量と測定',g2_volume:'量と測定',g3_time:'量と測定',g3_length:'量と測定',g3_weight:'量と測定',
  r_plant:'生物',r_pgrow:'生物',r_insect:'生物',r_cycle:'生物',r_habitat:'生物',r_shadow:'地学',r_temp:'地学',r_light:'物理',r_sound:'物理',r_magnet:'物理',r_circuit:'物理',r_conduct:'物理',r_wind:'物理',r_weight:'化学',r_life:'理科と日常生活'};
  return m[id]||(id[0]==='g'?'数と式':'')});
const ISLM=Object.fromEntries(ISL.map(i=>[i.id,i]));
const SK2ISL={};ISL.forEach(i=>i.sk.forEach(k=>SK2ISL[k]=i.id));

/* ========== 着せかえ ========== */
const WEAR=[
 {id:'ribbon',slot:'head',name:'リボン'},{id:'straw',slot:'head',name:'むぎわらぼうし'},{id:'helmet',slot:'head',name:'たんけんぼう'},
 {id:'flower',slot:'head',name:'はなかざり'},{id:'sailor',slot:'head',name:'マリンぼう'},{id:'doctor',slot:'head',name:'はかせぼう'},
 {id:'glasses',slot:'face',name:'まるめがね'},{id:'goggles',slot:'face',name:'ゴーグル'},{id:'shades',slot:'face',name:'サングラス'},{id:'stars',slot:'face',name:'ほしのほっぺ'},
 {id:'bowtie',slot:'neck',name:'ちょうネクタイ'},{id:'scarf',slot:'neck',name:'マフラー'},{id:'medal',slot:'neck',name:'メダル'},
 {id:'cape',slot:'back',name:'マント'},{id:'ring',slot:'back',name:'うきわ'},{id:'pack',slot:'back',name:'リュック'},
];
const WEARM=Object.fromEntries(WEAR.map(w=>[w.id,w]));
const SLOTN={head:'あたま',face:'かお',neck:'むね',back:'せなか'};

/* ========== きろく ========== */
const LS='sansu-shima-v1';
let STORE_OK=true;
function testStore(){try{localStorage.setItem('shimaru-test','1');const ok=localStorage.getItem('shimaru-test')==='1';localStorage.removeItem('shimaru-test');return ok}catch(e){return false}}
function blank(){return {stars:0,sk:{},sessions:0,sound:true}}
function fill(o){o.sk=o.sk||{};o.isl=o.isl||{};o.items=o.items||{};o.wear=o.wear||{};o.seen=o.seen||{};o.lastIsl=o.lastIsl||{};o.br=o.br||{};o.brMiss=o.brMiss||{};o.far=o.far||{};o.mind=o.mind||{};o.lesson=o.lesson||{};o.paceLog=o.paceLog||{};o.stars=o.stars||0;if(o.sound==null)o.sound=true;return o}
function load(){try{const r=localStorage.getItem(LS);if(r){const o=JSON.parse(r);if(o&&o.sk)return fill(o)}}catch(e){}return fill(blank())}
let S=load();
function save(){try{localStorage.setItem(LS,JSON.stringify(S));STORE_OK=true}catch(e){STORE_OK=false}}
const st=id=>S.sk[id]||(S.sk[id]={h:[],t:[],last:0,flag:0,n:0});
function hist(id){return S.sk[id]?S.sk[id].h.slice(-8):[]}
function acc(id){const h=hist(id);return h.length?h.reduce((a,b)=>a+b,0)/h.length:null}
function status(id){const h=hist(id),n=h.length;if(!n)return 'new';const a=acc(id);
  if(n>=2&&a<.5)return 'weak';if(n<3)return 'few';if(a<.65)return 'weak';if(a<.85)return 'shaky';return 'good'}
const STL={new:'まだ',few:'ためし中',weak:'にがて',shaky:'もうすこし',good:'とくい'};
/* 間隔反復（ライトナー方式）：box 0〜5、つぎの ふくしゅう日 = 最後に できた日 + INT[box]日 */
const INT=[0,1,2,4,8,16],DAY=864e5;
function boxOf(id){const s=S.sk[id];if(!s)return 0;if(s.box==null){const t=status(id);s.box=t==='good'?2:t==='shaky'?1:0;s.due=(s.last||0)+INT[s.box]*DAY}return s.box}
function isDue(id){const s=S.sk[id];if(!s||!s.n)return false;boxOf(id);return Date.now()>=(s.due||0)}
function dueDays(id){const s=S.sk[id];if(!s||!s.n)return null;boxOf(id);return Math.ceil(((s.due||0)-Date.now())/DAY)}
function record(id,score,ms){const s=st(id);boxOf(id);s.h.push(score);if(s.h.length>12)s.h.shift();s.t.push(ms);if(s.t.length>12)s.t.shift();s.last=Date.now();s.n=(s.n||0)+1;
  const today=new Date().toDateString();
  if(score<.5){s.box=Math.min(s.box,1);s.due=Date.now()+INT[s.box]*DAY;s.boxDay=today}
  else if(score>=.75&&s.boxDay!==today&&Date.now()>=(s.due||0)-DAY/2){s.box=Math.min(5,s.box+1);s.due=Date.now()+INT[s.box]*DAY;s.boxDay=today}
  if(s.flag&&status(id)==='good')s.flag=0;save()}
/* 島 */
const islStars=id=>S.isl[id]||0;
function unlocked(id){return ISLM[id].need.every(n=>islStars(n)>=1)}
function migrate(){if(S.v>=4)return [];const got=[];
  ISL.filter(i=>i.subj==='sansu').forEach(i=>{if(i.sk.every(k=>hist(k).length>=3&&['good','shaky'].includes(status(k)))){S.isl[i.id]=1;S.items['t_'+i.id]=1;S.seen[i.id]=1;got.push(i.id)}});
  ISL.forEach(i=>{if(unlocked(i.id))S.seen[i.id]=1});S.v=4;save();return got}
const MIGRATED=migrate();

/* 弱点から、さかのぼって見るべき単元 */
function focusMap(){const f={};
  const up=(id,info)=>{if(!f[id]||(info.type==='weak'&&f[id].type!=='weak'))f[id]=info};
  const walk=(id,depth)=>{for(const p of SKM[id].pre){const s=status(p);if(s==='good')continue;
    up(p,{type:s==='weak'?'weak':'check',because:id});if(s==='weak'&&depth<4)walk(p,depth+1)}};
  for(const k of SK){const s=status(k.id);
    if(s==='weak'){up(k.id,{type:'weak'});walk(k.id,0)}
    else if(S.sk[k.id]&&S.sk[k.id].flag&&s!=='good')up(k.id,{type:'check',because:'trap'})}
  return f;
}
function playable(id){const k=SKM[id];if(k.g<3)return true;const i=SK2ISL[id];return !i||unlocked(i)}
function weightFor(id,f,mode){const k=SKM[id],s=status(id);
  if(mode==='train'){if(!f[id])return 0;return f[id].type==='weak'?(k.g<3?7:5):4}
  if(f[id])return f[id].type==='weak'?(k.g<3?6:5):3.5;
  if(k.g<3||!playable(id))return 0;
  let w={new:4,few:3.5,weak:5,shaky:3,good:1}[s];
  if(isDue(id)&&s!=='new')w+=2.5;return w;
}
/* 島のふくしゅう：ほかの島（★1いじょう）で、ふくしゅう日が来たスキル。おくれている じゅん */
function reviewFor(islId,max){const isl=ISLM[islId];
  return SK.filter(k=>k.subj===isl.subj&&!isl.sk.includes(k.id)&&SK2ISL[k.id]&&islStars(SK2ISL[k.id])>=1&&isDue(k.id))
    .sort((a,b)=>(S.sk[a.id].due||0)-(S.sk[b.id].due||0)).slice(0,max).map(k=>k.id)}
function buildQueue(mode,n,only,subj){
  if(only)return Array(n).fill(only);
  if(mode==='isle'){const sk=ISLM[subj].sk,out=[];for(let i=0;i<n;i++)out.push(sk[i%sk.length]);const main=shuffle(out);
    const rv=reviewFor(subj,2);rv.forEach((id,j)=>main.splice(j?6+j:3,0,{id,rev:1}));return main}
  const f=focusMap(),cap=mode==='train'?4:2,cnt={},out=[];
  const pool=SK.filter(k=>!subj||k.subj===subj).map(k=>({id:k.id,w:weightFor(k.id,f,mode)})).filter(x=>x.w>0);
  if(!pool.length)return [];
  for(let i=0;i<n;i++){const c=pool.filter(x=>(cnt[x.id]||0)<cap);if(!c.length)break;
    let tot=c.reduce((a,x)=>a+x.w,0),r=Math.random()*tot,ch=c[0];for(const x of c){r-=x.w;if(r<=0){ch=x;break}}
    cnt[ch.id]=(cnt[ch.id]||0)+1;out.push(ch.id)}
  if(mode==='train')out.sort((a,b)=>SKM[a].g-SKM[b].g);else{const easy=out.filter(x=>SKM[x].g<3),rest=shuffle(out.filter(x=>SKM[x].g===3));return [...easy,...rest]}
  return out;
}
/* 答えのくらべかた */
function normAns(x){x=String(x).trim();if(x==='')return '';if(x.includes('/'))return x.replace(/\s/g,'');const n=Number(x);return isNaN(n)?x:String(n)}
function isRight(q,user){return q.ans.every((a,i)=>{const list=Array.isArray(a)?a:[a];return list.some(v=>normAns(v)===normAns(user[i]||''))})}
function matchTrap(q,user){const key=user.map(normAns).join(',');return q.traps.find(t=>String(t.when).split(',').map(normAns).join(',')===key)}
/* ごほうび */
function rewardFor(islId,newStars,old){const out=[];
  for(let s=old+1;s<=newStars;s++){
    if(s===1&&!S.items['t_'+islId]){S.items['t_'+islId]=1;out.push({kind:'tr',isl:islId})}
    else{const left=WEAR.filter(w=>!S.items[w.id]);if(left.length){const w=pick(left);S.items[w.id]=1;out.push({kind:'wear',id:w.id})}else{S.stars+=5;out.push({kind:'bonus'})}}}
  save();return out}
/* バックアップ */
function enc(str){return btoa(unescape(encodeURIComponent(str)))}
function dec64(b){return decodeURIComponent(escape(atob(b)))}
function sum16(str){let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return (h%65536).toString(36)}
function exportCode(){const j=JSON.stringify(S),b=enc(j);S.lastBackup=Date.now();save();return 'SHIMARU1:'+b+':'+sum16(b)}
function importCode(code){code=String(code).replace(/\s/g,'');const m=code.match(/^SHIMARU1:([A-Za-z0-9+/=]+):([0-9a-z]+)$/);if(!m)return {ok:false,msg:'コードの形が ちがいます。さいしょの「SHIMARU1:」から さいごまで、ぜんぶ はりつけてください。'};
  if(sum16(m[1])!==m[2])return {ok:false,msg:'コードが とちゅうで 切れているか、まちがっています。'};
  let o;try{o=JSON.parse(dec64(m[1]))}catch(e){return {ok:false,msg:'コードを 読めませんでした。'}}
  if(!o||typeof o.sk!=='object'||typeof o.stars!=='number')return {ok:false,msg:'記録の中身が ただしくありません。'};
  return {ok:true,data:fill(o)}}

