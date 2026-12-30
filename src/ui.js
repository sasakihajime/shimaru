/* ========== 画面 ========== */
const $=s=>document.querySelector(s);
let sess=null;
const LINE_HOME=['hi1','hi2','hi3','hi4'];
function subjProgress(subj){const is=ISL.filter(i=>i.subj===subj);return {stars:is.reduce((a,i)=>a+islStars(i.id),0),max:is.length*3,open:is.filter(i=>unlocked(i.id)).length,n:is.length}}
function home(){
  sess=null;closeLayers();const l=level(S.stars),next=LV[l+1],prev=LV[l];const pct=next?Math.round((S.stars-prev)/(next-prev)*100):100;
  const f=focusMap(),fk=Object.keys(f),line=pick(LINE_HOME);
  const mig=MIGRATED.length&&!S.migShown;
  $('#app').innerHTML=`
  <div class="top"><h1 class="title">しまるの島めぐり</h1><button class="icon" id="snd" aria-label="音">${S.sound===false?'🔇':'🔊'}</button></div>
  ${!STORE_OK?`<div class="warn">⚠ 記録を 保存できていません。「きろく」で バックアップを とってください。</div>`:''}
  ${mig?`<div class="levelup pop">これまでの がんばりで、${MIGRATED.length}この 島に ★が ついたよ！</div>`:''}
  <div class="hero"><button class="bubble" id="bub">${VOICE_LINES[line]}</button><button class="petbtn" id="pet" aria-label="しまる">${heroSVG(l)}</button>
    <div class="petname">${NAME}の ${LVNAME[l]} <span style="color:var(--soft);font-weight:700">Lv.${l+1}</span></div>
    <div class="lvbar"><i style="width:${pct}%"></i></div>
    <div class="starline">⭐ ${S.stars}${next?`　あと ${next-S.stars} こで大きくなるよ`:'　さいごのすがた！'}</div>
  </div>
  <div class="subjrow">${Object.entries(SUBJ).map(([k,v])=>{const p=subjProgress(k);return `<button class="btn subj s-${k}" data-s="${k}"><span class="sic">${v.icon}</span>${v.name}の海<small>★${p.stars}/${p.max}　島 ${p.open}/${p.n}</small></button>`}).join('')}</div>
  ${fk.length?`<button class="btn train" id="train" style="margin-top:12px">とっくんする<small>${fk.length}つの単元で もうすこし練習しよう</small></button>`:''}
  <div class="row4"><button class="btn" id="ward">👕<span>きせかえ</span></button><button class="btn" id="zuk">📖<span>ずかん</span></button><button class="btn" id="lnk">🌉<span>つながり</span>${BR.some(b=>S.br&&S.br[b.id]&&!(S.far&&S.far[b.nz]))?'<i class="dot"></i>':''}</button><button class="btn" id="rec">📊<span>きろく</span></button></div>`;
  if(mig){S.migShown=1;save()}
  $('#snd').onclick=()=>{S.sound=S.sound===false;save();home()};
  const talk=()=>{unlockAudio();const id=pick(['tap','tap2',line]);$('#bub').textContent=VOICE_LINES[id];speak(id);const p=$('#pet svg');if(p){p.classList.remove('jump');void p.offsetWidth;p.classList.add('jump')}};
  $('#pet').onclick=talk;$('#bub').onclick=talk;
  document.querySelectorAll('.subj').forEach(b=>b.onclick=()=>{unlockAudio();mapView(b.dataset.s)});
  if($('#train'))$('#train').onclick=()=>{unlockAudio();start('train')};
  $('#ward').onclick=wardrobe;$('#zuk').onclick=zukan;$('#lnk').onclick=linkView;$('#rec').onclick=recView;
}
/* ---------- 地図 ---------- */
function blob(seed){const f=seed%2?1:-1,k=1+(seed%3)*.04;return `M${-38*k} 4 C${-40*k} -14 ${-20*f} -25 ${-2*f} -22 C${14*f} -30 ${38*k} -18 ${38*k} 0 C${40*k} 16 ${18*f} 25 0 23 C${-18*f} 26 ${-36*k} 20 ${-38*k} 4Z`}
function mapSVG(subj){const is=ISL.filter(i=>i.subj===subj),H=SUBJ[subj].h,f=focusMap();let s=`<svg viewBox="0 0 340 ${H}" width="340" class="map" role="group" aria-label="${SUBJ[subj].sea}">`;
  s+=`<rect width="340" height="${H}" rx="22" fill="var(--sea2)" opacity=".45"/>`;
  for(let y=40;y<H;y+=70)for(let x=(y/70%2)*40+20;x<340;x+=110)s+=`<path d="M${x} ${y} q8 -6 16 0 t16 0" fill="none" stroke="var(--paper)" stroke-width="2" opacity=".6"/>`;
  is.forEach(i=>i.need.forEach(n=>{const a=ISLM[n],op=unlocked(i.id);s+=`<path d="M${a.x} ${a.y} Q${(a.x+i.x)/2+((i.x>a.x)?-18:18)} ${(a.y+i.y)/2} ${i.x} ${i.y}" fill="none" stroke="${op?'var(--sand)':'var(--paper)'}" stroke-width="${op?7:4}" stroke-dasharray="${op?'2 10':'3 9'}" stroke-linecap="round" opacity="${op?1:.7}"/>`}));
  is.forEach((i,k)=>{const op=unlocked(i.id),stn=islStars(i.id),bad=i.sk.some(x=>f[x]),rev=op&&!S.seen[i.id];
    s+=`<g class="isl${op?'':' locked'}" data-isl="${i.id}" transform="translate(${i.x} ${i.y})" tabindex="0" role="button" aria-label="${op?i.name:'きりの島'}">
      <ellipse cx="0" cy="8" rx="44" ry="26" fill="var(--sea)" opacity=".25"/>
      <path d="${blob(k+1)}" fill="${op?'var(--sand)':'#C9D3DB'}" stroke="var(--line)" stroke-width="3"/>
      <ellipse cx="0" cy="-6" rx="22" ry="11" fill="${op?'var(--leaf)':'#AEB9C2'}" opacity=".85"/>
      <text x="0" y="2" text-anchor="middle" font-size="24">${op?i.ic:''}</text>
      ${op?`<g transform="translate(0 -36)">${[0,1,2].map(j=>`<text x="${(j-1)*15}" y="0" text-anchor="middle" font-size="15" fill="${j<stn?'#F2B807':'var(--paper)'}" stroke="var(--line)" stroke-width="1">★</text>`).join('')}</g>`:''}
      <rect x="-50" y="22" width="100" height="20" rx="10" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/>
      <text x="0" y="37" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--ink)">${op?i.name:'？？？'}</text>
      ${bad&&op?`<g transform="translate(34 -18)"><circle r="10" fill="var(--coral)" stroke="var(--line)" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">!</text></g>`:''}
      ${!op||rev?`<g class="fog${rev?' reveal':''}"><ellipse cx="-14" cy="-4" rx="30" ry="20" fill="#fff" opacity=".92"/><ellipse cx="16" cy="2" rx="28" ry="18" fill="#fff" opacity=".92"/><ellipse cx="0" cy="-14" rx="22" ry="14" fill="#fff" opacity=".95"/>${!op?'<text x="0" y="-2" text-anchor="middle" font-size="18" font-weight="900" fill="#8896A3">？</text>':''}</g>`:''}
    </g>`});
  const cur=S.lastIsl[subj]&&ISLM[S.lastIsl[subj]];if(cur)s+=`<g transform="translate(${cur.x+40} ${cur.y+6}) scale(.42)" class="bobs">${petSVG(Math.max(1,level(S.stars)),S.wear)}</g>`;
  return s+`</svg>`}
function mapView(subj){sess=null;closeLayers();const p=subjProgress(subj);
  $('#app').innerHTML=`
  <div class="top"><button class="ghost" id="bk">← もどる</button><h2>${SUBJ[subj].icon} ${SUBJ[subj].sea}</h2><span class="mini">★${p.stars}/${p.max}</span></div>
  <div class="tabs">${Object.entries(SUBJ).map(([k,v])=>`<button class="tab${k===subj?' on':''}" data-s="${k}">${v.icon} ${v.name}</button>`).join('')}</div>
  <div class="mapwrap">${mapSVG(subj)}</div>
  <button class="btn main" id="omk" style="margin-top:14px">おまかせぼうけん<small>ひらいた島から 10もん</small></button>
  ${subj==='sansu'?`<h3 class="sec">ふるさとの島<small>1・2年 もどり学習</small></h3><div class="tiles">${SK.filter(k=>k.subj==='sansu'&&k.g<3).sort((a,b)=>a.g-b.g).map(k=>tileHTML(k,focusMap())).join('')}</div>`:''}`;
  $('#bk').onclick=home;
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>mapView(b.dataset.s));
  $('#omk').onclick=()=>start('adv',subj);
  const svg=$('.map');svg.addEventListener('click',e=>{const g=e.target.closest('[data-isl]');if(g)islSheet(g.dataset.isl)});
  svg.addEventListener('keydown',e=>{if(e.key==='Enter'){const g=e.target.closest('[data-isl]');if(g)islSheet(g.dataset.isl)}});
  document.querySelectorAll('.tile').forEach(t=>t.onclick=()=>tileSheet(t.dataset.id));
  const rv=ISL.filter(i=>i.subj===subj&&unlocked(i.id)&&!S.seen[i.id]);if(rv.length){rv.forEach(i=>S.seen[i.id]=1);save();setTimeout(()=>speak('unlock'),400)}
  const cur=S.lastIsl[subj]&&ISLM[S.lastIsl[subj]];if(cur){const w=$('.mapwrap');w.scrollTop=Math.max(0,cur.y-160)}
}
function tileHTML(k,f){const s=status(k.id),h=hist(k.id);
  return `<button class="tile ${f[k.id]?'focus':''}" data-id="${k.id}"><b>${k.name}</b><span class="st ${s}">${f[k.id]&&f[k.id].type==='check'&&s!=='weak'?'たしかめ':STL[s]}</span>
  <span class="dots">${h.map(x=>`<i class="${x>=1?'o':x>0?'h':''}"></i>`).join('')}</span></button>`}
function sheet(html){closeLayers();const el=document.createElement('div');el.className='sheet';el.innerHTML=`<div class="card pop">${html}</div>`;document.body.appendChild(el);el.onclick=e=>{if(e.target===el)el.remove()};return el}
function closeLayers(){document.querySelectorAll('.sheet,.chestwrap').forEach(x=>x.remove())}
function starRow(n,big){return `<span class="stars${big?' big':''}">${[0,1,2].map(j=>`<i class="${j<n?'on':''}">★</i>`).join('')}</span>`}
function islSheet(id){const i=ISLM[id],op=unlocked(id),f=focusMap();
  if(!op){sheet(`<div class="qskill">きりの島</div><h3 class="sh3">？？？</h3><p class="note">まだ きりの中。${i.need.map(n=>`「${ISLM[n].name}」`).join('と')}で ★を とると 見えてくるよ。</p><button class="ghost" id="shx">とじる</button>`);$('#shx').onclick=closeLayers;speak('fog');return}
  const el=sheet(`<div class="ishead"><span class="isic">${i.ic}</span><div><h3 class="sh3">${i.name}</h3>${starRow(islStars(id),1)}</div></div>
    <ul class="sklist">${i.sk.map(k=>`<li><span class="st ${status(k)}">${f[k]?(f[k].type==='weak'?'にがて':'たしかめ'):STL[status(k)]}</span><b>${SKM[k].name}</b><button class="minivid" data-v="${k}">📖 黒板</button></li>`).join('')}</ul>
    <p class="note">8もん ちょうせん：5もん せいかいで★、7もんで★★、ぜんぶ せいかい（ヒントなし）で★★★。★が ふえると たからばこが もらえるよ。</p>
    <div class="stack"><button class="btn main" id="shq">ちょうせんする<small>8もん</small></button><button class="ghost" id="shx">とじる</button></div>`);
  $('#shx').onclick=closeLayers;$('#shq').onclick=()=>{closeLayers();start('isle',id)};
  el.querySelectorAll('.minivid').forEach(b=>b.onclick=()=>{closeLayers();openVideo(makeQ(b.dataset.v))});$('#shq').focus()}
function tileSheet(id){const k=SKM[id],s=status(id);
  sheet(`<div class="qskill"><span class="gchip g${k.g}">${k.g}年</span>${STL[s]}</div><h3 class="sh3">${k.name}</h3>
  <div class="stack"><button class="btn main" id="shq">もんだいをとく<small>8もん</small></button><button class="btn vid" id="shv">📖 黒板で 見る</button><button class="ghost" id="shx">とじる</button></div>`);
  $('#shx').onclick=closeLayers;$('#shq').onclick=()=>{closeLayers();start('one',id)};$('#shv').onclick=()=>{closeLayers();openVideo(makeQ(id))};$('#shq').focus()}
/* ---------- もんだい ---------- */
function start(mode,arg){
  unlockAudio();const n=mode==='adv'||mode==='train'?10:8;
  const queue=mode==='isle'?buildQueue('isle',8,null,arg):mode==='one'?buildQueue('one',8,arg):buildQueue(mode,n,null,arg);
  if(!queue.length){home();return}
  if(mode==='isle'){S.lastIsl[ISLM[arg].subj]=arg;save()}
  sess={mode,arg,queue,i:0,results:[],combo:0,best:0,gained:0,hints:0,retryN:0,avoid:new Set(),used:new Set(),lvl:{},exSeen:new Set(),lv0:level(S.stars),open0:ISL.filter(i=>unlocked(i.id)).map(i=>i.id)};
  paceLog('s');save();speak(mode==='train'?'train':'go');const lsk=lessonFor();if(lsk)runLesson(lsk,()=>{if(sess)nextQ()});else nextQ();
}
function nextQ(){
  if(sess.i>=sess.queue.length){result();return}
  const it=qItem(sess.queue[sess.i]);sess.item=it;const L=lvlOf(it.id);
  sess.q=makeQ(it.id,{avoid:sess.avoid,used:sess.used,force:it.force,lo:it.retry||it.rev?1:L.lo,hi:it.retry?3:it.rev?2:L.hi});sess.user=(sess.q.form||[]).filter(x=>typeof x==='number').map(()=>'');sess.active=0;sess.hint=false;sess.locked=false;sess.t0=Date.now();
  renderQ();
}
/* キューの1こ：'id' か {id, rev:ふくしゅう, retry:まちがえた型の出しなおし, force:型} */
const qItem=x=>typeof x==='string'?{id:x}:x;
/* 足場かけ：はじめは とくい度に合わせたレベル。2もん つづけて できたら 上げ、まちがえたら 下げる */
function lvlOf(id){if(!sess.lvl[id]){const t=status(id),hi=t==='good'?3:t==='shaky'?2:1;sess.lvl[id]={hi,lo:hi===3?2:1,run:0}}return sess.lvl[id]}
function lvlStep(id,ok){const L=lvlOf(id);if(ok){if(++L.run>=2){L.hi=Math.min(3,L.hi+1);L.lo=L.hi===3?2:1;L.run=0}}else{L.hi=Math.max(1,L.hi-1);L.lo=1;L.run=0}}
function formHTML(){const q=sess.q;return q.form.map(x=>typeof x==='number'?`<button class="blank ${x===sess.active&&!sess.locked?'on':''}" data-b="${x}" aria-label="こたえ${x+1}">${esc(sess.user[x])}</button>`:`<span>${x}</span>`).join('')}
function sessTitle(){if(sess.mode==='isle'){const i=ISLM[sess.arg];return `${i.ic} ${i.name}`}if(sess.mode==='adv')return `${SUBJ[sess.arg].icon} おまかせぼうけん`;if(sess.mode==='train')return '💪 とっくん';return '🏝️ れんしゅう'}
function renderQ(){
  const q=sess.q,k=SKM[q.skill];
  const showEx=!LESSON[q.skill]&&status(q.skill)==='new'&&!sess.exSeen.has(q.skill)&&!sess.item.rev&&!!buildScene(q);if(status(q.skill)!=='new')sess.exSeen.add(q.skill);
  const dots=sess.queue.map((_,i)=>`<i class="${i<sess.i?(sess.results[i]&&sess.results[i].ok?'ok':'ng'):i===sess.i?'now':''}"></i>`).join('');
  const hasDot=(q.keys||'').includes('.'),hasSl=(q.keys||'').includes('/'),multi=sess.user.length>1;
  $('#app').innerHTML=`
  <div class="qtop"><button class="ghost" id="quit">やめる</button><div class="prog">${dots}</div><div class="combo">${sess.combo>=2?'🔥'+sess.combo:''}</div></div>
  <div class="qtitle">${sessTitle()}</div>
  <div class="card qcard pop">
    <div class="qskill"><span class="gchip g${k.g}">${k.subj==='rika'?'りか':k.g+'年'}</span>${k.name}${sess.item.rev?'<span class="qtag rev">🔁 ふくしゅう</span>':sess.item.retry?'<span class="qtag retry">🔄 もういちど</span>':q.lv>=3?'<span class="qtag lv3">🔥 チャレンジ</span>':q.lv===2?'<span class="qtag lv2">⛰️ おうよう</span>':''}</div>
    ${sess.item.retry?'<div class="qnote">さっきと にた もんだい。すうじが かわったよ。</div>':sess.item.rev?'<div class="qnote">まえに クリアした 島から。わすれて いないかな？</div>':''}
    ${q.text?`<div class="qtext">${q.text}</div>`:''}
    ${q.visual?`<div class="visual">${q.visual}</div>`:''}
    ${q.form?`<div class="form" id="form">${formHTML()}</div>`:''}
  </div>
  ${q.choices?`<div class="choices${q.choices.some(c=>c.length>9)?' wide':''}" id="choices">${q.choices.map((c,i)=>`<button class="choice" data-i="${i}">${c.includes('/')&&/^\d+\/\d+$/.test(c)?fr(...c.split('/')):esc(c)}</button>`).join('')}</div>`:`
  <div class="keys" id="keys">
    <button class="key" data-k="7">7</button><button class="key" data-k="8">8</button><button class="key" data-k="9">9</button><button class="key sub" data-k="del" aria-label="けす">けす</button>
    <button class="key" data-k="4">4</button><button class="key" data-k="5">5</button><button class="key" data-k="6">6</button><button class="key go" data-k="ok">こたえる</button>
    <button class="key" data-k="1">1</button><button class="key" data-k="2">2</button><button class="key" data-k="3">3</button>
    <button class="key" data-k="0">0</button><button class="key" data-k="." ${hasDot?'':'disabled'}>.</button><button class="key" data-k="/" ${hasSl?'':'disabled'}>/</button><button class="key sub" data-k="next" ${multi?'':'disabled'}>つぎの□</button>
  </div>`}
  <div id="fb" aria-live="polite"></div>
  ${showEx?`<button class="btn vid exb" id="exb">📖 はじめての もんだい。さきに 黒板で れいだいを 見る<small>すうじの ちがう 同じ型の もんだいで、とき方を 見られるよ</small></button>`:''}
  ${q.hint?`<button class="hintbtn" id="hintb">💡 ヒントを見る</button>`:''}`;
  if(showEx)$('#exb').onclick=()=>{sess.exSeen.add(q.skill);let eq,g=0;do{eq=makeQ(q.skill,{force:q.vt})}while(qsig(eq)===qsig(q)&&g++<15);$('#exb').remove();openVideo(eq,()=>{})};
  $('#quit').onclick=()=>{stopVoice();if(sess.results.filter(Boolean).length)result(true);else home()};
  if(q.hint)$('#hintb').onclick=()=>{if(sess.locked)return;sess.hint=true;sess.hints++;$('#fb').innerHTML=`<div class="fb hint">💡 ${q.hint}</div>`;$('#hintb').remove();speak(q.hint)};
  if(q.choices)$('#choices').onclick=e=>{const b=e.target.closest('.choice');if(!b||sess.locked)return;submit([q.choices[+b.dataset.i]],b)};
  else{$('#keys').onclick=e=>{const b=e.target.closest('.key');if(b&&!b.disabled)press(b.dataset.k)};
    $('#form').onclick=e=>{const b=e.target.closest('.blank');if(b&&!sess.locked){sess.active=+b.dataset.b;refreshForm()}}}
}
function refreshForm(){const f=$('#form');if(f)f.innerHTML=formHTML()}
function press(k){
  if(sess.locked)return;const u=sess.user,a=sess.active;
  if(k==='ok'){if(u.every(x=>x!==''))submit(u.slice());else{const e=u.findIndex(x=>x==='');sess.active=e;refreshForm()}return}
  if(k==='del')u[a]=u[a].slice(0,-1);
  else if(k==='next')sess.active=(a+1)%u.length;
  else if(u[a].length<7){if((k==='.'&&u[a].includes('.'))||(k==='/'&&u[a].includes('/')))return;u[a]+=k}
  refreshForm();
}
function answerText(q){if(q.choices)return q.ans[0];return q.form.map(x=>typeof x==='number'?(Array.isArray(q.ans[x])?q.ans[x][0]:q.ans[x]):x).join('')}
function submit(user,btn){
  const q=sess.q,ms=Date.now()-sess.t0,ok=isRight(q,user);sess.locked=true;
  let score=ok?1:0;if(ok&&sess.hint)score=.5;else if(ok&&SKM[q.skill].fluent&&ms>9000)score=.75;
  record(q.skill,score,ms);paceLog('q');
  const trap=ok?null:matchTrap(q,user);if(trap&&trap.tag){st(trap.tag).flag=1;save()}
  sess.results[sess.i]={ok,skill:q.skill,score,hint:sess.hint,rev:!!sess.item.rev,retry:!!sess.item.retry};lvlStep(q.skill,ok&&score>=.75);
  const eb=$('#exb');if(eb)eb.remove();
  const fb=$('#fb');refreshForm();const kp=$('#keys');if(kp)kp.style.display='none';
  if(btn)btn.classList.add(ok?'picked-ok':'picked-ng');
  if(ok){sess.combo++;sess.best=Math.max(sess.best,sess.combo);let g=sess.hint?0:1;if(sess.combo>0&&sess.combo%3===0&&!sess.hint)g++;sess.gained+=g;S.stars+=g;save();
    tone(sess.combo>=3?[660,880,1175]:[660,990]);const cb=sess.combo>=3&&sess.combo%3===0;speak(cb?'combo':pick(['ok1','ok2','ok3','ok4']));
    fb.innerHTML=`<div class="fb ok pop"><div class="big">${sess.combo>=3?NAME+'、すごい！':'せいかい！'} ${g?'⭐'.repeat(g):''}</div>${cb?`<div>${sess.combo}れんぞく！ボーナス⭐</div>`:''}${sess.hint?'<div>ヒントなしでもできるかな？</div>':''}</div>`;
    const hb=$('#hintb');if(hb)hb.remove();
    const ab=aibouDue(q),adv=()=>{if(ab)aibouTurn(q.skill,()=>{if(sess){sess.i++;nextQ()}});else{sess.i++;nextQ()}};
    const go=(fast)=>{const brq=!ab&&!sess.brAsked&&bridgeFor(q);
      if(brq){sess.brAsked=1;setTimeout(()=>{if(sess&&!PL)bridgeAsk(brq,()=>{if(sess){sess.i++;nextQ()}})},fast?600:cb?1700:1300)}
      else setTimeout(()=>{if(sess&&sess.locked&&sess.results[sess.i]&&!PL&&!document.querySelector('.brwrap'))adv()},fast?900:cb?1700:1200)};
    const wy=!ab&&!sess.hint&&!sess.item.rev&&whyFor(q);
    if(wy&&(q.lv>=2||Math.random()<.5)&&(sess.whyN||0)<3){sess.whyN=(sess.whyN||0)+1;setTimeout(()=>{if(sess&&sess.q===q)askWhy(q,wy,()=>go(1))},cb?1500:1000)}else go();
  }else{sess.combo=0;tone([330,247],.16);speak(pick(['ng1','ng2','ng3']));
    const again=!sess.item.retry&&sess.retryN<3;if(again){sess.retryN++;sess.queue.splice(Math.min(sess.i+3,sess.queue.length),0,{id:q.skill,force:q.vt,retry:1})}
    fb.innerHTML=`<div class="fb ng pop"><div class="big">おしい！</div>
      <div>こたえ：<b>${esc(answerText(q))}</b></div>
      ${trap?`<div>👀 ${trap.msg}</div>`:''}
      <div style="margin-top:4px">${q.explain||''}</div>
      ${again?'<div class="note" style="margin-top:4px">🔄 すうじを かえた にた問題が、すこしあとで もう1回 出るよ。</div>':''}
      ${q.p?`<button class="btn vid" id="vd">📖 黒板で たしかめる</button>`:''}
      <button class="btn" id="nx">つぎへ</button></div>`;
    if($('#vd'))$('#vd').onclick=()=>openVideo(q,()=>{teachBtn();const n=$('#nx');if(n)n.focus()});
    const hb=$('#hintb');if(hb)hb.remove();
    $('#nx').onclick=()=>{stopVoice();sess.i++;nextQ()};$('#nx').focus();
  }
}
/* 論証の芽：正解のあとに「どうして？」 */
function askWhy(q,w,done){const ch=shuffle(w.choices),fb=$('#fb');if(!fb){done();return}
  fb.insertAdjacentHTML('beforeend',`<div class="why pop"><div class="whyt">🤔 ${w.ask}</div><div class="choices wide">${ch.map((c,i)=>`<button class="choice" data-w="${i}">${esc(c)}</button>`).join('')}</div></div>`);speak(w.ask);
  fb.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(fb.dataset.wd)return;fb.dataset.wd=1;const ok=ch[+b.dataset.w]===w.ans;b.classList.add(ok?'picked-ok':'picked-ng');
    S.why=S.why||{n:0,ok:0};S.why.n++;if(ok){S.why.ok++;S.stars++;sess.gained++}save();tone(ok?[660,990,1320]:[440,392],.12);
    fb.insertAdjacentHTML('beforeend',`<div class="fb ${ok?'ok':'ng'} pop" style="margin-top:6px">${ok?'わけも せつめい できたね！ ⭐':'わけは「'+esc(w.ans)+'」だよ。'}</div>`);speak(ok?'すごい！ わけも ばっちり！':'わけも いっしょに おぼえよう。',()=>setTimeout(done,300))})}
/* 口で せつめい：しまるに 教える */
function teachBtn(){const nx=$('#nx');if(!nx||$('#teach'))return;nx.insertAdjacentHTML('beforebegin',`<button class="btn" id="teach">🗣️ しまるに とき方を 声で 教えてあげる<small>見た せつめいを、自分の ことばで 話してみよう</small></button>`);
  $('#teach').onclick=()=>{S.teach=(S.teach||0)+1;S.stars++;if(sess)sess.gained++;save();$('#teach').outerHTML=`<div class="fb ok pop">しまる：「ありがとう！ よく わかったよ」 ⭐</div>`;speak('ありがとう！ よく わかったよ。');const n=$('#nx');if(n)n.focus()}}
function result(quit){
  const r=sess.results.filter(Boolean),okN=r.filter(x=>x.ok).length,l1=level(S.stars);S.sessions=(S.sessions||0)+1;save();
  const by={};r.forEach(x=>{(by[x.skill]=by[x.skill]||[]).push(x.ok)});
  const good=Object.keys(by).filter(k=>by[k].every(Boolean)),more=Object.keys(by).filter(k=>!by[k].every(Boolean));
  let starsGot=0,old=0,rewards=[],isl=null,okM=null;const revR=r.filter(x=>x.rev),retR=r.filter(x=>x.retry);
  if(sess.mode==='isle'&&!quit){isl=ISLM[sess.arg];old=islStars(isl.id);const main=r.filter(x=>!x.rev&&!x.retry);okM=main.filter(x=>x.ok).length;const hintAny=main.some(x=>x.hint);
    starsGot=okM===8&&!hintAny?3:okM>=7?2:okM>=5?1:0;if(starsGot>old){S.isl[isl.id]=starsGot;save();rewards=rewardFor(isl.id,starsGot,old)}}
  const newly=ISL.filter(i=>unlocked(i.id)&&!sess.open0.includes(i.id));
  const f=focusMap();const back=Object.keys(f).filter(k=>SKM[k].g<3);
  const mode=sess.mode,arg=sess.arg,subj=mode==='isle'?ISLM[arg].subj:mode==='adv'?arg:(mode==='one'?SKM[arg].subj:'sansu');
  const msg=okN===r.length&&r.length?'パーフェクト！':okN>=r.length*.7?'よくがんばったね！':'おつかれさま！';
  $('#app').innerHTML=`
  ${l1>sess.lv0?`<div class="levelup pop">${NAME}のしまるが「${LVNAME[l1]}」になった！</div>`:''}
  <div class="card" style="text-align:center">
    ${isl?`<div class="ishead c"><span class="isic">${isl.ic}</span><b>${isl.name}</b></div><div class="resstars">${[0,1,2].map(j=>`<i class="${j<Math.max(starsGot,old)?'on':''}${j>=old&&j<starsGot?' new':''}" style="animation-delay:${.3+j*.35}s">★</i>`).join('')}</div>
      <div style="font-weight:900">${starsGot>old?`★が ${starsGot}こに なった！`:starsGot?'★は そのまま。つぎは もっと ねらおう！':'あと すこし！ 5もん せいかいで ★ だよ。'}</div>`:''}
    <div style="font-weight:900;font-size:1.2rem;margin-top:6px">${NAME}、${msg}</div>
    <div class="res-grid"><div><span>${okM!=null?'島の 8もん':'せいかい'}</span><b>${okM!=null?okM+'/8':okN+'/'+r.length}</b></div><div><span>もらった星</span><b>⭐${sess.gained}</b></div><div><span>さいこうれんぞく</span><b>${sess.best}</b></div></div>
    ${revR.length||retR.length?`<div class="note" style="margin-top:6px">${revR.length?`🔁 ふくしゅう ${revR.filter(x=>x.ok).length}/${revR.length}`:''}${revR.length&&retR.length?'　':''}${retR.length?`🔄 もういちど ${retR.filter(x=>x.ok).length}/${retR.length}`:''}</div>`:''}
    ${heroSVG(l1)}
  </div>
  ${rewards.length?`<button class="btn chestbtn pop" id="chest">🎁 たからばこを あける<small>${rewards.length}こ</small></button>`:''}
  ${newly.length?`<div class="newisl pop">🗺️ あたらしい島が 見えた！ ${newly.map(i=>`<b>${i.ic} ${i.name}</b>`).join('、')}</div>`:''}
  <div class="card" style="margin-top:14px">
    ${good.length?`<div style="font-weight:900">◎ ばっちり</div><ul class="list">${good.map(k=>`<li>${SKM[k].name}</li>`).join('')}</ul>`:''}
    ${more.length?`<div style="font-weight:900;margin-top:8px">△ もうすこし</div><ul class="list">${more.map(k=>`<li>${SKM[k].name}<button class="minivid" data-v="${k}">📖 黒板</button></li>`).join('')}</ul>`:''}
    ${back.length?`<div class="note" style="margin-top:8px">とっくんでは、${back.map(k=>`${SKM[k].g}年の「${SKM[k].name}」`).join('、')}にもどってたしかめるよ。</div>`:''}
  </div>
  <div class="stack" style="margin-top:14px">
    ${isl?`<button class="btn main" id="again">もう1回 ちょうせん</button>`:mode==='adv'?`<button class="btn main" id="again">もう1回 ぼうけん</button>`:''}
    ${Object.keys(f).length?`<button class="btn train" id="train">とっくんする</button>`:''}
    <button class="btn" id="mp">${SUBJ[subj].icon} 地図にもどる</button>
    <button class="btn" id="hm">ホームへ</button>
  </div>`;
  const best=starsGot>old?'star'+starsGot:okN===r.length&&r.length?'res3':okN>=r.length*.7?'res2':'res1';
  const lvUp=l1>sess.lv0;setTimeout(()=>speak(lvUp?'lvup':newly.length&&!rewards.length?'unlock':best),300);
  if(okN>=r.length*.7&&r.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const b=document.createElement('div');b.className='burst';
    for(let i=0;i<18;i++){const s=document.createElement('span');s.textContent=pick(['⭐','✨','🐚']);s.style.left=R(0,95)+'vw';s.style.animationDelay=(Math.random()*.6)+'s';b.appendChild(s)}
    document.body.appendChild(b);setTimeout(()=>b.remove(),2800);tone([523,659,784,1047],.12)}
  sess=null;
  if($('#chest'))$('#chest').onclick=()=>{$('#chest').remove();openChest(rewards.slice())};
  if($('#train'))$('#train').onclick=()=>start('train');
  if($('#again'))$('#again').onclick=()=>start(mode,arg);
  $('#mp').onclick=()=>mapView(subj);$('#hm').onclick=home;
  document.querySelectorAll('.minivid').forEach(b=>b.onclick=()=>openVideo(makeQ(b.dataset.v)));
}
/* ---------- たからばこ ---------- */
const CHEST=`<svg viewBox="0 0 160 130" width="180"><g class="lid"><path d="M18 52 Q80 4 142 52z" fill="#C9822F" stroke="#1B2A4A" stroke-width="4"/><rect x="72" y="36" width="16" height="16" fill="#FFD66B" stroke="#1B2A4A" stroke-width="3"/></g><rect x="18" y="52" width="124" height="66" rx="6" fill="#E9A54B" stroke="#1B2A4A" stroke-width="4"/><rect x="18" y="74" width="124" height="10" fill="#C9822F"/><rect x="70" y="60" width="20" height="24" rx="3" fill="#FFD66B" stroke="#1B2A4A" stroke-width="3"/></svg>`;
function openChest(list){if(!list.length)return;const rw=list.shift();closeLayers();
  const el=document.createElement('div');el.className='chestwrap';el.innerHTML=`<div class="chestbox shake">${CHEST}</div><div class="chestmsg">タップして あけよう！</div>`;document.body.appendChild(el);speak('chest');tone([392,494,587],.1);
  let opened=false;el.onclick=()=>{if(opened)return;opened=true;el.querySelector('.chestbox').classList.remove('shake');el.querySelector('.chestbox').classList.add('open');tone([523,659,784,1047,1319],.09);
    let art,nm,ds,btns='';
    if(rw.kind==='tr'){const i=ISLM[rw.isl];art=`<div class="trbig">${i.tr[0]}</div>`;nm=i.tr[1];ds=`${i.name}の たからもの。${i.tr[2]}<br><b>ずかんに のったよ！</b>`}
    else if(rw.kind==='wear'){const w=WEARM[rw.id];art=`<svg viewBox="-60 -110 120 120" width="150">${petSVG(Math.max(2,level(S.stars)),Object.assign({},S.wear,{[w.slot]:w.id}))}</svg>`;nm=w.name;ds=`しまるの ${SLOTN[w.slot]}に つけられるよ。`;btns=`<button class="btn main" id="cwear">つけてみる</button>`}
    else{art='<div class="trbig">⭐</div>';nm='ボーナス ⭐5';ds='きせかえを ぜんぶ あつめたので、星を 5こ プレゼント！'}
    setTimeout(()=>{el.innerHTML=`<div class="card pop chestcard"><div class="burstin">${art}</div><h3 class="sh3">${nm}</h3><p class="note">${ds}</p><div class="stack">${btns}<button class="btn" id="cnext">${list.length?`つぎの たからばこ（あと${list.length}）`:'とじる'}</button></div></div>`;
      speak(rw.kind==='tr'?'zukan':'item');
      if($('#cwear'))$('#cwear').onclick=e=>{e.stopPropagation();const w=WEARM[rw.id];S.wear[w.slot]=w.id;save();speak('wear');$('#cwear').textContent='つけたよ！';$('#cwear').disabled=true;const h=document.querySelector('.hero,.card .isle');const isl=document.querySelector('#app svg.isle');if(isl)isl.outerHTML=heroSVG(level(S.stars))};
      $('#cnext').onclick=e=>{e.stopPropagation();el.remove();if(list.length)openChest(list)}},650)}}
/* ---------- きせかえ ---------- */
function wardrobe(){closeLayers();const l=level(S.stars),own=WEAR.filter(w=>S.items[w.id]).length;
  $('#app').innerHTML=`
  <div class="top"><button class="ghost" id="bk">← もどる</button><h2>きせかえ</h2><span class="mini">${own}/${WEAR.length}</span></div>
  <div class="hero" id="wh">${heroSVG(l)}</div>
  ${l===0?'<p class="note" style="text-align:center">たまごが かえったら、きせかえ できるよ。星を 15こ あつめよう。</p>':''}
  ${Object.entries(SLOTN).map(([sl,nm])=>`<h3 class="sec">${nm}${S.wear[sl]?`<button class="minivid" data-off="${sl}">はずす</button>`:''}</h3><div class="wgrid">${WEAR.filter(w=>w.slot===sl).map(w=>S.items[w.id]?`<button class="witem${S.wear[sl]===w.id?' on':''}" data-w="${w.id}">${wearIcon(w.id)}<span>${w.name}</span></button>`:`<div class="witem off"><span class="q">？</span><span>島で 見つけよう</span></div>`).join('')}</div>`).join('')}`;
  $('#bk').onclick=home;
  document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=WEARM[b.dataset.w];S.wear[w.slot]=S.wear[w.slot]===w.id?undefined:w.id;if(!S.wear[w.slot])delete S.wear[w.slot];save();speak('wear');wardrobe()});
  document.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>{delete S.wear[b.dataset.off];save();wardrobe()});
}
/* ---------- ずかん ---------- */
function zukan(){closeLayers();const n=ISL.filter(i=>S.items['t_'+i.id]).length;
  $('#app').innerHTML=`
  <div class="top"><button class="ghost" id="bk">← もどる</button><h2>しまの ずかん</h2><span class="mini">${n}/${ISL.length}</span></div>
  <p class="note">島で はじめて ★を とると、その島の たからものが ずかんに のるよ。</p>
  ${Object.entries(SUBJ).map(([k,v])=>`<h3 class="sec">${v.icon} ${v.sea}</h3><div class="zgrid">${ISL.filter(i=>i.subj===k).map(i=>S.items['t_'+i.id]?`<button class="zitem" data-z="${i.id}"><span class="ze">${i.tr[0]}</span><b>${i.tr[1]}</b><small>${i.name}</small></button>`:`<div class="zitem off"><span class="ze">？</span><b>？？？</b><small>${unlocked(i.id)?i.name:'きりの島'}</small></div>`).join('')}</div>`).join('')}`;
  $('#bk').onclick=home;
  document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const i=ISLM[b.dataset.z];sheet(`<div class="trbig">${i.tr[0]}</div><h3 class="sh3" style="text-align:center">${i.tr[1]}</h3><p class="note" style="text-align:center">${i.name}の たからもの。<br>${i.tr[2]}</p><button class="btn" id="shx">とじる</button>`);$('#shx').onclick=closeLayers})}
/* ---------- きろく ---------- */
/* ページの中で たしかめる（claude.ai の中では confirm() が止められているため） */
function askIn(el,msg,okLabel,onOk){if(!el)return;el.innerHTML=`<div class="card askin" style="margin-top:8px"><p class="note" style="font-weight:700"></p><div class="row2"><button class="btn" data-ask="no">やめる</button><button class="btn main" data-ask="ok"></button></div></div>`;
  el.querySelector('p').textContent=msg;const ok=el.querySelector('[data-ask=ok]');ok.textContent=okLabel;
  el.querySelector('[data-ask=no]').onclick=()=>{el.innerHTML=''};ok.onclick=()=>{el.innerHTML='';onOk()};ok.scrollIntoView({block:'nearest'})}
function recView(){closeLayers();
  const f=focusMap();
  const chains=SK.filter(k=>status(k.id)==='weak').map(k=>{const pre=Object.keys(f).filter(p=>f[p].because===k.id);
    return `<li>「${k.name}」（${k.subj==='rika'?'りか':k.g+'年'}）が にがて${pre.length?` → ${pre.map(p=>`「${SKM[p].name}」（${SKM[p].subj==='rika'?'りか':SKM[p].g+'年'}・${f[p].type==='weak'?'にがて':'たしかめ'}）`).join('、')}`:''}</li>`});
  const traps=SK.filter(k=>f[k.id]&&f[k.id].because==='trap').map(k=>`<li>「${k.name}」：まちがい方から、もういちど たしかめたい</li>`);
  const table=subj=>{const rows=SK.filter(k=>k.subj===subj&&hist(k.id).length).map(k=>{const a=acc(k.id),t=S.sk[k.id].t,avg=t.length?Math.round(t.reduce((x,y)=>x+y,0)/t.length/1000):0;
    return `<tr><td>${subj==='rika'?'3年':k.g+'年'}</td><td>${k.name}<br><small class="fld">${FIELD(k.id)}</small></td><td>${Math.round(a*100)}%</td><td>${S.sk[k.id].n||hist(k.id).length}</td><td>${avg}秒</td><td>${S.sk[k.id].vid||0}</td><td>${STL[status(k.id)]}</td><td>${(()=>{const d=dueDays(k.id);return d==null?'—':d<=0?'きょう':d+'日後'})()}</td></tr>`}).join('');
    return rows?`<div class="tablewrap"><table><tr><th>学年</th><th>単元</th><th>正答率</th><th>回数</th><th>平均</th><th>動画</th><th>判定</th><th>つぎの復習</th></tr>${rows}</table></div>`:'<p class="note">まだ記録がありません。</p>'};
  const lb=S.lastBackup?new Date(S.lastBackup):null,g=gcfg()||{},vm=voiceMode();
  $('#app').innerHTML=`
  <div class="top"><button class="ghost" id="bk">← もどる</button><h2>${NAME}のきろく</h2><span style="width:60px"></span></div>
  <details class="card design"><summary class="h3s">出題のしくみ（保護者の方へ）</summary>
    <ul class="list" style="font-size:.88rem">
      <li><b>型を順番にくばる</b>：1回の8問で同じ問題は出しません。問題の「型」を山札のように配り、いろいろな型をまぜて解きます（交互練習）。</li>
      <li><b>まちがえた型だけ、もう一度</b>：まちがえると、数字を変えた同じ型が2〜3問あとに「もういちど」として出ます（すぐの想起練習）。</li>
      <li><b>日をあけて復習</b>：単元ごとに、できた日から 1・2・4・8・16日後と間をのばして復習を出します。島の挑戦にも、クリアした島から最大2問まぜます（間隔反復）。</li>
      <li><b>やさしい型から</b>：型を「基本・応用・チャレンジ」に分け、2問つづけて正解したら上げ、まちがえたら下げます（足場かけ）。</li>
      <li><b>はじめての単元は例題から</b>：数字のちがう同じ型の例題アニメを先に見られます（例題効果）。</li>
      <li><b>前の学年へさかのぼる</b>：にがての原因になりやすい1・2年の単元を見つけて「とっくん」で練習します。</li>
    </ul>
    <h4 class="h4s">次の学習指導要領（2030年度〜・案）から先取りしたこと</h4>
    <ul class="list" style="font-size:.88rem">
      <li><b>社会を読み解く算数</b>：「くらしの港」で、買いものの見つもり、ごみの量のグラフ、目もりのちがうグラフのくらべ方（情報の読みとり）、くじの当たりやすさ（データと確からしさ）などをあつかいます。</li>
      <li><b>理科と日常生活</b>：「くらしの町」で、分別にじしゃく、ソーラーパネルの向き、木かげのすずしさなど、学んだことをくらしに当てはめます。</li>
      <li><b>わけを言う（論証の芽）</b>：正解のあとにときどき「どうして？」と、理由をえらぶ問題が出ます。</li>
      <li><b>口で説明する</b>：まちがえて黒板（説明アニメ）を見たあと、しまるに声でとき方を教えるボタンが出ます（AI時代に重視される、自分で考え言葉にする学び）。</li>
      <li><b>分野をこえてつなぐ</b>：理科を解いたあと、算数のどの「わざ」を使ったか自分で選ぶ「橋」（統合的な理解）。</li>
    </ul>
    <p class="note">これまで：「どうして？」${S.why?`${S.why.ok}/${S.why.n}`:'0/0'}　しまるに教えた ${S.teach||0}回。下の表の小さな字は、次の学習指導要領（案）の分野です。</p><p class="note">★の数は島の8問だけで決まります。復習と「もういちど」の問題は★に数えません。</p></details>
  <div class="card"><h3 class="h3s">いま、とっくんする単元</h3>
    ${chains.length||traps.length?`<ul class="chain">${chains.join('')}${traps.join('')}</ul>`:'<p class="note">にがては まだ 見つかっていないよ。</p>'}</div>
  <div class="card" style="margin-top:14px"><h3 class="h3s">おうちの方へ</h3>
    <p class="note">直近8回の結果で判定します（ヒント使用は0.5、九九などの基本計算で9秒以上かかった正解は0.75）。単元が「にがて」になると、前提となる単元（算数は1・2年まで）を「とっくん」で出題し、そこも崩れていればさらに手前へさかのぼります。まちがい方（くり上がり忘れ、分母どうしをたす、じしゃくと電気の混同 など）からも、たしかめる単元を追加します。島は、となりの島で★を1つ取ると霧が晴れて挑戦できるようになります。</p>
    <h4 class="h4s">🔢 さんすう</h4>${table('sansu')}<h4 class="h4s">🔬 りか</h4>${table('rika')}
    <h4 class="h4s">🌉 つながりに 気づいた 記録</h4>
    <p class="note">理科の問題を解いた直後に「この考え方、算数のどの島で使った？」と本人に選ばせています。答えは教えず、2回外したときだけ「わざ」の名前をヒントに出します。正答率とは別の、分野をこえて考え方を見つける力の記録です。</p>
    ${(()=>{const rows=BR.filter(b=>(S.br&&S.br[b.id])||(S.brMiss&&S.brMiss[b.id])).map(b=>{const d=S.br&&S.br[b.id],m=(S.brMiss&&S.brMiss[b.id])||0;
      return `<tr><td>${WAZA[b.w].ic} ${WAZA[b.w].n}</td><td>${ISLM[b.s].name} ↔ ${ISLM[b.r].name}</td><td>${d?(d.hint?'ヒントで気づいた':'自分で気づいた'):'まだ'}</td><td>${m}</td><td>${S.far&&S.far[b.nz]?'見た':'—'}</td></tr>`}).join('');
      return rows?`<div class="tablewrap"><table><tr><th>わざ</th><th>橋</th><th>結果</th><th>外した回数</th><th>のぞき</th></tr>${rows}</table></div>`:'<p class="note">まだ問いかけは出ていません。</p>'})()}</div>
  <div class="card" style="margin-top:14px"><h3 class="h3s">記録のバックアップ</h3>
    <p class="note">${STORE_OK?'✓ いまは この端末のブラウザに 保存できています。':'⚠ この端末に 保存できていません。いますぐ 書き出してください。'}　ブラウザのデータが消えたときや、別の端末へ移すときに使います。${lb?`前回の書き出し：${lb.getMonth()+1}月${lb.getDate()}日`:'まだ 書き出したことがありません。'}</p>
    <div class="row2"><button class="btn" id="exp">書き出す</button><button class="btn" id="imp">読み込む</button></div>
    <div id="bkarea"></div></div>
  ${paceCard()}
  <div class="card" style="margin-top:14px"><h3 class="h3s">しまるの声</h3>
    <p class="note">いまの声：<b>${vm==='clips'?`Irodori-TTSで作った しまるの声（${Object.keys(VOICE_CLIPS).length}セリフ）。せつめいの読み上げは 端末の声`:vm==='live'?'Googleの音声合成（その場で作成）':'端末の声を 高くして 代用中'}</b></p>
    <details><summary>Googleの音声合成を その場で使う（自分のサイトに置いたとき用）</summary>
      <p class="note">Google Cloud の Text-to-Speech API のキーを入れると、せつめいの読み上げも しまるの声に なります。claude.ai の中では 通信が止められるため使えず、自動で端末の声に もどります。キーは この端末にだけ保存され、バックアップには 含まれません。キーには 置いたサイトのURL制限を かけてください。</p>
      <label class="fld">APIキー<input id="gk" type="password" autocomplete="off" value="${esc(g.key||'')}"></label>
      <label class="fld">声の名前<input id="gv" value="${esc(g.voice||'ja-JP-Neural2-B')}"></label>
      <div class="row2"><label class="fld">高さ<input id="gp" type="number" step="1" min="-20" max="20" value="${g.pitch==null?6:g.pitch}"></label><label class="fld">はやさ<input id="gr" type="number" step=".05" min=".5" max="2" value="${g.rate||1.05}"></label></div>
      <div class="row2"><button class="btn" id="gsave">保存して 試す</button><button class="btn" id="gclr">キーを 消す</button></div><p class="note" id="gmsg"></p></details>
    <button class="btn" id="vtest" style="margin-top:10px">🔊 しまるの声を 聞く</button></div>
  <button class="btn" id="reset" style="margin-top:14px;font-size:1rem">記録をぜんぶ消す</button><div id="rsmsg"></div>`;
  $('#bk').onclick=home;
  $('#vtest').onclick=()=>{unlockAudio();speak('hi2')};
  $('#exp').onclick=()=>{const c=exportCode();$('#bkarea').innerHTML=`<p class="note">この文字を コピーして、メモやメールなど 消えない所に 保存してください。</p><textarea class="code" id="bkc" readonly>${c}</textarea><button class="btn" id="cp">コピーする</button>`;
    const ta=$('#bkc');ta.focus();ta.select();$('#cp').onclick=()=>{ta.select();let done=false;try{done=document.execCommand('copy')}catch(e){}
      if(navigator.clipboard)navigator.clipboard.writeText(c).then(()=>{$('#cp').textContent='コピーしました'}).catch(()=>{$('#cp').textContent=done?'コピーしました':'うまく コピーできません。文字を 長おしして コピーしてください'});else $('#cp').textContent=done?'コピーしました':'文字を 長おしして コピーしてください'}};
  $('#imp').onclick=()=>{$('#bkarea').innerHTML=`<p class="note">書き出した文字を はりつけてください。いまの記録は 上書きされます。</p><textarea class="code" id="bki" placeholder="SHIMARU1:…"></textarea><button class="btn main" id="doimp">読み込む</button><p class="note" id="imsg"></p><div id="imask"></div>`;
    $('#doimp').onclick=()=>{const r=importCode($('#bki').value);if(!r.ok){$('#imsg').textContent=r.msg;return}$('#imsg').textContent='';
      askIn($('#imask'),`星 ${r.data.stars}こ の記録を 読み込みます。いまの記録は 上書きされます。よろしいですか？`,'読み込む',()=>{S=r.data;save();home()})}};
  $('#gsave').onclick=async()=>{const k=$('#gk').value.trim();if(!k){$('#gmsg').textContent='キーを 入れてください。';return}
    setGcfg({key:k,voice:$('#gv').value.trim()||'ja-JP-Neural2-B',pitch:Number($('#gp').value),rate:Number($('#gr').value)||1.05});G_FAIL=false;G_CACHE.clear();$('#gmsg').textContent='ためしています…';
    try{await gSynth('やっほー、ぼく しまる！');$('#gmsg').textContent='つながりました。';unlockAudio();speak('やっほー、ぼく しまる！')}catch(e){$('#gmsg').textContent='つながりませんでした（'+(e&&e.message||'通信できません')+'）。端末の声を 使います。'}};
  $('#gclr').onclick=()=>{setGcfg(null);G_FAIL=false;recView()};
  paceBind();
  $('#reset').onclick=()=>{askIn($('#rsmsg'),'星・しまる・島・きせかえ・記録を ぜんぶ消します。よろしいですか？（先に バックアップを とることを おすすめします）','ぜんぶ消す',()=>{S=fill(blank());S.v=4;save();home()})};
}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
  if(PL){if(e.key==='Escape')closeVideo();else if(e.key===' '){e.preventDefault();$('#pvp').click()}else if(e.key==='ArrowRight')$('#pvn').click();else if(e.key==='ArrowLeft')$('#pvb').click();return}
  if($('.sheet,.chestwrap')){if(e.key==='Escape')closeLayers();return}
  if(!sess||!sess.q)return;
  if(sess.locked){if(e.key==='Enter'&&$('#nx')){e.preventDefault();$('#nx').click()}return}
  if(sess.q.choices){const n=parseInt(e.key,10);if(n>=1&&n<=sess.q.choices.length){const b=document.querySelectorAll('.choice')[n-1];submit([sess.q.choices[n-1]],b)}return}
  const k=e.key;
  if(/^[0-9]$/.test(k))press(k);
  else if(k==='.'&&(sess.q.keys||'').includes('.'))press('.');
  else if(k==='/'&&(sess.q.keys||'').includes('/'))press('/');
  else if(k==='Backspace'){e.preventDefault();press('del')}
  else if(k==='Enter'){e.preventDefault();press('ok')}
  else if((k==='Tab'||k==='ArrowRight')&&sess.user.length>1){e.preventDefault();press('next')}
});
if(typeof document!=='undefined'&&document.getElementById('app'))home();
if(typeof module!=='undefined')module.exports={BR,NZ,FAR,bridgeFor,EX,buildScene,stateAt,sayify,SK,SKM,makeQ,isRight,matchTrap,buildQueue,focusMap,status,record,getS:()=>S,ISL,ISLM,unlocked,rewardFor,exportCode,importCode,WEAR,wearArt,petSVG};
