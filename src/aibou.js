/* ========== しまると いっしょに（相棒）==========
   しまるは、麦さんに 教えてもらった ことしか 分からない（docs/lesson-design.md）。
   ペース（S.pace）：aibou＝相棒交代型（しまるも 問題を とく）／omake＝おまけ型／kugiri＝区切り型（じゅんびちゅう）／off
   S.mind[skill][idea] = {t:日時, w:麦さんの ことば}  … しまるの ノート
   S.paceLog[pace] = {s:回数, q:麦さんが といた数, turn:しまるの番, teach:教えた数} … 保護者が くらべる用 */
const PACES=[
  {id:'aibou',name:'相棒交代型',ready:1,desc:'麦さんが 解いたあと、ときどき しまるも 同じ型を 解きます。麦さんは〇✕で判定し、まちがいを見つけたら 理由を しまるに 教えます。しまるは 教えてもらったことしか 分かりません。'},
  {id:'omake',name:'おまけ型',ready:0,desc:'問題は止まらずに進み、しまるの「教えて？」は すみの吹き出しだけ。（じゅんびちゅう）'},
  {id:'kugiri',name:'区切り型',ready:0,desc:'前半4問・後半4問のあとに「しまるタイム」。（じゅんびちゅう）'},
  {id:'off',name:'なし',ready:1,desc:'いままでどおり。しまるは 解きません。'}];
const paceOf=()=>{const p=S.pace||'aibou';return (PACES.find(x=>x.id===p)||{}).ready?p:'off'};
function paceLog(k,n){const p=paceOf();S.paceLog=S.paceLog||{};const L=S.paceLog[p]||(S.paceLog[p]={s:0,q:0,turn:0,teach:0});L[k]=(L[k]||0)+(n||1)}

/* しまるの あたまの中：型ごとに 使う「わかったこと」と、まだ 知らないときの まちがい（ゲームの traps から） */
const MIND={
  g3_divr:{
    ideas:{
      small:{name:'あまりは わる数より 小さい',
        ok:'あまりで、まだ くばれるよ。あまりは わる数より 小さく なるんだ。',
        ng:['かけ算の 答えを まちがえてるよ。','あまりは いつも 1こ なんだよ。']},
      story:{name:'あまりを どうするかは お話で きめる',
        ok:'あまりを どうするかは、お話を よく 見て きめるんだよ。',
        ng:['わる数と わられる数が 反対だよ。','あまりは いつも すてて いいんだよ。']}},
    types:{1:'small',3:'story',4:'story'},
    hint:{1:'あまりの 数と、わる数を くらべてみて。',3:'あまりの 人は どこに すわるかな？',4:'のこりで、いっぱいに なるかな？'}}
};
const mindOf=sk=>(S.mind=S.mind||{},S.mind[sk]||(S.mind[sk]={}));
const knows=(sk,idea)=>!!mindOf(sk)[idea];

/* しまるが 解く 問題を つくる。知らない「わかったこと」が あれば その型を 多めに */
function aibouProblem(sk){const M=MIND[sk],ts=Object.keys(M.types).map(Number);
  const unknown=ts.filter(t=>!knows(sk,M.types[t]));
  const pool=unknown.length&&Math.random()<.75?unknown:ts;
  for(let g=0;g<30;g++){const t=pick(pool),q=makeQ(sk,{force:t});if(q.vt!==t)continue;
    const idea=M.types[t],tr=(q.traps||[])[0];if(!knows(sk,idea)&&!tr)continue;
    return {q,t,idea,wrong:!knows(sk,idea),say:knows(sk,idea)?answerArr(q):String(tr.when).split(',')}}
  return null}
const answerArr=q=>q.choices?[q.ans[0]]:q.ans.map(a=>Array.isArray(a)?a[0]:a);
function filledForm(q,vals){if(q.choices)return `<div class="ab-ans">${esc(vals[0])}</div>`;
  return `<div class="form ab-form">${q.form.map(x=>typeof x==='number'?`<span class="blank filled">${esc(vals[x]==null?'':vals[x])}</span>`:`<span>${x}</span>`).join('')}</div>`}

/* 麦さんが 正解したあと：しまるの番を 出すか */
function aibouDue(q){if(paceOf()!=='aibou'||!sess||!MIND[q.skill])return false;
  if(sess.item.rev||sess.mode==='adv'||sess.mode==='train')return false;
  if((sess.abN||0)>=3||sess.abLast===sess.i-1)return false;
  return (sess.abSeen=(sess.abSeen||0)+1)>=2&&((sess.abSeen-2)%2===0)}  // その単元で 2問目・4問目・6問目… の正解のあと

function aibouTurn(sk,done){const P=aibouProblem(sk);if(!P){done();return}
  sess.abN=(sess.abN||0)+1;sess.abLast=sess.i;paceLog('turn');save();
  const M=MIND[sk],q=P.q,el=document.createElement('div');el.className='sheet brwrap abwrap';
  const pet=`<svg viewBox="-40 -62 80 66" width="60" height="50">${petSVG(Math.max(1,level(S.stars)),S.wear)}</svg>`;
  const fin=()=>{stopVoice();el.remove();done&&done()};
  const head=t=>`<div class="brhead">${pet}<div class="bubble sm" id="abb"></div></div>`;
  el.innerHTML=`<div class="card pop">${head()}
    <div class="abq">${q.text?`<div class="qtext">${q.text}</div>`:''}${q.visual?`<div class="visual">${q.visual}</div>`:''}${filledForm(q,P.say)}</div>
    <p class="brask"><b>しまるの 答え、あってる？</b></p>
    <div class="row2 abjudge"><button class="btn ab-ok" data-j="1">⭕ あってる</button><button class="btn ab-ng" data-j="0">❌ ちがう</button></div>
    <div id="abfb"></div></div>`;
  document.body.appendChild(el);
  const bub=t=>{const b=el.querySelector('#abb');if(b)b.textContent=t};
  const say=(t,cb)=>{bub(t);speak(t,cb)};
  say('こんどは しまるの ばん！ やってみたよ。あってるか 見て？');
  const fb=el.querySelector('#abfb');
  const nextBtn=(lbl)=>{fb.insertAdjacentHTML('beforeend',`<button class="btn main" id="abnx">${lbl||'つぎの 問題へ'}</button>`);el.querySelector('#abnx').onclick=fin};
  const showRight=()=>{const f=el.querySelector('.abq .ab-form,.abq .ab-ans');if(f)f.outerHTML=filledForm(q,answerArr(q))};
  /* 黒板で たしかめる（説明アニメ）。正しさを きめるのは しまるではなく やってみた けっか */
  const check=cb=>{const sc=(()=>{try{return buildScene(q)}catch(e){return null}})();if(sc)openVideo(q,cb);else cb()};
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-j]').forEach(x=>x.disabled=true);
    const sayOk=b.dataset.j==='1';el.querySelectorAll('.abjudge,.brask').forEach(x=>x.remove());
    el.querySelector('.abq').insertAdjacentHTML('beforeend',`<div class="note" style="text-align:center">${NAME}の はんてい：${sayOk?'⭕ あってる':'❌ ちがう'}</div>`);
    if(!P.wrong&&sayOk){S.stars++;sess.gained++;save();tone([660,990]);
      say(`やった！ むぎさんに 教えてもらった「${M.ideas[P.idea].name}」を つかったよ。`);fb.innerHTML=`<div class="fb ok pop">しまるも せいかい！ ⭐</div>`;nextBtn()}
    else if(!P.wrong&&!sayOk){say('そうかな？ 黒板で たしかめて みよう。');
      fb.innerHTML=`<button class="btn vid" id="abv">📖 黒板で たしかめる</button>`;el.querySelector('#abv').onclick=()=>check(()=>{fb.innerHTML=`<div class="fb ok pop">たしかめたら、しまるの 答えで あってたね。</div>`;say('あってた みたい！ よかった。');nextBtn()})}
    else if(P.wrong&&!sayOk){S.stars++;sess.gained++;save();tone([660,990]);say('え、ちがうの？ どこが ちがうか、しまるに 教えて！');teach()}
    else{say('ほんと？ 黒板で たしかめて みよう。');
      fb.innerHTML=`<button class="btn vid" id="abv">📖 黒板で たしかめる</button>`;el.querySelector('#abv').onclick=()=>check(()=>{showRight();say('あれ、しまるの 答え、ちがってた みたい。どこが ちがったか、教えて くれる？');teach()})}});
  /* 教える：理由を えらぶ（＋自分の ことば）。正しい 理由を 教えてもらえたら、しまるは わかる */
  function teach(tries){tries=tries||0;const I=M.ideas[P.idea],opts=shuffle([I.ok,...I.ng]);
    fb.innerHTML=`<div class="abteach pop"><div class="whyt">どう 教える？</div>
      <div class="choices wide">${opts.map((o,i)=>`<button class="choice" data-t="${i}">${esc(o)}</button>`).join('')}</div>
      <label class="fld abw">じぶんの ことばでも 教えられるよ（キーボードの 🎤 で 話せるよ）<input id="abword" autocomplete="off" placeholder="（かかなくても いいよ）"></label>
      ${tries?`<p class="note">ヒント：${esc(M.hint[P.t]||'')}</p>`:''}</div>`;
    fb.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.t],w=(el.querySelector('#abword').value||'').trim().slice(0,120);
      if(o===I.ok){b.classList.add('picked-ok');mindOf(sk)[P.idea]={t:Date.now(),w:w||o};S.stars++;sess.gained++;paceLog('teach');save();tone([660,990,1320]);
        showRight();fb.innerHTML=`<div class="fb ok pop"><div class="big">しまるが わかった！ ⭐</div><div>📒 しまるの ノートに 書いたよ：「${esc(w||o)}」</div></div>`;
        say(`わかった！ ${I.name}、なんだね。ありがとう、むぎさん！`);nextBtn()}
      else{b.classList.add('picked-ng');tone([440,392],.12);
        if(tries>=1){say('うーん、まだ わからないや。黒板で いっしょに やって みよう。');
          fb.insertAdjacentHTML('beforeend',`<button class="btn vid" id="abv">📖 黒板で いっしょに やってみる</button>`);el.querySelector('#abv').onclick=()=>check(()=>teach(tries+1))}
        else{say('うーん、それだと まだ わからないや。ほかの 言い方で 教えて？');setTimeout(()=>teach(tries+1),900)}}})}
}

/* 保護者の画面：ペースの えらび方と しまるの ノート */
function paceCard(){const p=S.pace||'aibou',L=S.paceLog||{};
  const notes=Object.keys(MIND).flatMap(sk=>Object.keys(MIND[sk].ideas).map(id=>({sk,id,n:MIND[sk].ideas[id].name,m:(S.mind||{})[sk]&&S.mind[sk][id]})));
  return `<div class="card" style="margin-top:14px"><h3 class="h3s">しまると いっしょに（ためし中）</h3>
    <p class="note">しまるは、${NAME}に 教えてもらった ことしか 分かりません。3つの進め方を くらべるための ためしです。いまは「相棒交代型」だけ 動きます（わり算の谷の「あまりのあるわり算」）。</p>
    ${PACES.map(x=>`<label class="paceopt"><input type="radio" name="pace" value="${x.id}" ${p===x.id?'checked':''} ${x.ready?'':'disabled'}><b>${x.name}</b><small>${x.desc}</small></label>`).join('')}
    <div class="tablewrap"><table><tr><th>進め方</th><th>回数</th><th>本人が 解いた</th><th>しまるの番</th><th>教えた</th></tr>${PACES.map(x=>{const r=L[x.id];return r?`<tr><td>${x.name}</td><td>${r.s||0}</td><td>${r.q||0}</td><td>${r.turn||0}</td><td>${r.teach||0}</td></tr>`:''}).join('')||'<tr><td colspan="5">まだ 記録が ありません</td></tr>'}</table></div>
    <button class="btn" id="abtry" style="margin-top:10px">▶ 「あまりのあるわり算」で ためす<small>8もん。2・4・6問目の 正解のあとに しまるの番</small></button>
    ${lessonCard()}
    <h4 class="h4s">📒 しまるの ノート（${NAME}が 教えたこと）</h4>
    <ul class="list">${notes.map(o=>`<li>${o.m?'✅':'⬜'} ${SKM[o.sk].name}：${o.n}${o.m?`<br><small>「${esc(o.m.w)}」（${new Date(o.m.t).getMonth()+1}月${new Date(o.m.t).getDate()}日）</small>`:''}</li>`).join('')}</ul></div>`}
function paceBind(){const t=$('#abtry');if(t)t.onclick=()=>{if(paceOf()!=='aibou'){S.pace='aibou';save()}start('one','g3_divr')};document.querySelectorAll('input[name=pace]').forEach(r=>r.onchange=()=>{S.pace=r.value;save()})}
