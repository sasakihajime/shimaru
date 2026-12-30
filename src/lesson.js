/* ========== 授業（単元に入る前）==========
   docs/lessons/g3_divr.md。しまるは 麦さんが 分かったことしか 分からない。きまりを 言うのは 黒板（📖）、
   正しいかどうかを 見せるのは 黒板で やってみた けっか。しまるは 聞く・まちがえる・教わる。
   コース：じっくり（はじめて／にがて）・ふつう・ちょっと（とくい）。毎回かならず 通る。
   記録：S.lesson[sk] = {n, done, last, log:[{d,c,pred,tt}]}（tt＝教えるのに かかった回数） */
const LESSON={
  g3_divr:{
    scenes:[
      {it:'🍪',iu:'まい',what:'クッキー',n:14,b:3,who:['しまる','タコ','カニ'],ic:['','🐙','🦀'],n2:17},
      {it:'🐚',iu:'こ',what:'貝がら',n:18,b:4,who:['しまる','タコ','カニ','カメ'],ic:['','🐙','🦀','🐢'],n2:22},
      {it:'🍙',iu:'こ',what:'おにぎり',n:23,b:5,who:['しまる','タコ','カニ','カメ','ペンギン'],ic:['','🐙','🦀','🐢','🐧'],n2:27}]}
};
const lessonRec=sk=>(S.lesson=S.lesson||{},S.lesson[sk]||(S.lesson[sk]={n:0,done:0,log:[]}));
function lessonCourse(sk){const R=lessonRec(sk),s=status(sk);if(!R.done||s==='weak')return 'jikkuri';if(s==='good')return 'chotto';return 'futsuu'}
const COURSE_NAME={jikkuri:'じっくり',futsuu:'ふつう',chotto:'ちょっと'};
/* この セッションで 授業が いるか */
function lessonFor(){if(typeof window!=='undefined'&&window.NO_LESSON)return null;if(!sess)return null;
  const sks=sess.mode==='isle'?ISLM[sess.arg].sk:sess.mode==='one'?[sess.arg]:[];
  const sk=sks.find(k=>LESSON[k]);return sk||null}

function runLesson(sk,done){const R=lessonRec(sk),course=lessonCourse(sk),L=LESSON[sk];
  const sc=L.scenes[R.n%L.scenes.length],log={d:Date.now(),c:course,pred:null,tt:0};
  const W=340,H=236,pet=l=>`<svg viewBox="-40 -62 80 66" width="${l||58}" height="${(l||58)*.83}">${petSVG(Math.max(1,level(S.stars)),S.wear)}</svg>`;
  let pile=[],plates=[],ids=0;
  $('#app').innerHTML=`<div class="qtop"><button class="ghost" id="lsq">やめる</button><div class="lstag">📖 じゅぎょう・${COURSE_NAME[course]}</div><span style="width:60px"></span></div>
    <div class="qtitle">${SKM[sk].name}</div>
    <div class="card lscard"><div class="brhead">${pet()}<div class="bubble sm" id="lsb"></div></div>
      <div class="lsboard" id="lsbd" style="height:${H}px"></div>
      <div class="lsnote" id="lsn"></div>
      <div id="lsc" class="lsc"></div></div>`;
  $('#lsq').onclick=()=>{stopVoice();home()};
  const bd=$('#lsbd'),ctl=$('#lsc');
  const bub=t=>{$('#lsb').textContent=t;speak(t)};
  const note=(t,read)=>{$('#lsn').innerHTML=t?`<div class="pop">📖 ${t}</div>`:'';if(t&&read)speak($('#lsn').textContent.replace('📖',''))};
  const btns=(arr)=>{ctl.innerHTML=`<div class="choices wide">${arr.map((a,i)=>`<button class="choice" data-c="${i}">${esc(a[0])}</button>`).join('')}</div>`;
    ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ctl.querySelectorAll('[data-c]').forEach(x=>x.disabled=true);b.classList.add('picked');arr[+b.dataset.c][1](b)})};
  const one=(lbl,fn,cls)=>{ctl.innerHTML=`<button class="btn ${cls||'main'}" id="ls1">${lbl}</button>`;$('#ls1').onclick=fn};
  /* 黒板：お皿と 山 */
  function setup(n,b){bd.innerHTML='';pile=[];plates=Array.from({length:b},()=>[]);ids=0;
    const pw=W/b;sc.who.slice(0,b).forEach((w,i)=>bd.insertAdjacentHTML('beforeend',`<div class="lsplate" style="left:${pw*i+4}px;width:${pw-8}px"><div class="lswho">${sc.ic[i]||pet(30)}<span>${w}</span></div></div>`));
    bd.insertAdjacentHTML('beforeend',`<div class="lscount" id="lsct"></div>`);
    for(let i=0;i<n;i++){const d=document.createElement('span');d.className='lsit';d.textContent=sc.it;d.id='it'+(ids++);bd.appendChild(d);pile.push(d)}
    layout()}
  function layout(){const pw=W/plates.length;
    pile.forEach((d,i)=>{d.style.left=(12+(i%10)*31)+'px';d.style.top=(10+Math.floor(i/10)*30)+'px'});
    const c=plates.length<=3?3:2;plates.forEach((p,j)=>p.forEach((d,i)=>{d.style.left=(pw*j+pw/2-c*12+(i%c)*24)+'px';d.style.top=(H-80-Math.floor(i/c)*23)+'px'}));
    $('#lsct').textContent=`のこり ${pile.length}${sc.iu}`}
  /* 1まいずつ ぜんぶに くばる（たりなければ くばれる ぶんだけ → もどす） */
  function dealRound(cb){const b=plates.length;if(pile.length>=b){for(let j=0;j<b;j++)plates[j].push(pile.pop());tone([520+plates[0].length*30]);layout();setTimeout(()=>cb(true),420);return}
    const got=pile.length,moved=[];for(let j=0;j<got;j++){const d=pile.pop();plates[j].push(d);moved.push([j,d])}layout();tone([392,330],.14);
    bd.querySelectorAll('.lsplate')[got]&&bd.querySelectorAll('.lsplate')[got].classList.add('miss');
    setTimeout(()=>{moved.reverse().forEach(([j,d])=>{plates[j].pop();pile.push(d)});bd.querySelectorAll('.lsplate.miss').forEach(x=>x.classList.remove('miss'));layout();cb(false)},1500)}
  function dealTo(k,cb){/* 1人 k こまで くばる（はやおくり） */const go=()=>{if(plates[0].length>=k){cb();return}dealRound(()=>go())};go()}
  const q=Math.floor(sc.n/sc.b),r=sc.n%sc.b,q2=Math.floor(sc.n2/sc.b),r2=sc.n2%sc.b;
  const finish=()=>{R.n++;R.done=1;R.last=Date.now();R.log=(R.log||[]).concat([log]).slice(-20);save();stopVoice();done()};
  const toIsland=()=>{note('');one('🏝️ 島へ しゅっぱつ！',finish)};

  /* ---- じっくり：こまりごと → 予想 → くばる → あまり → 式 → しまるの まちがい → 教える → ノート ---- */
  const sJ1=()=>{setup(sc.n,sc.b);bub(`${NAMEY}、たすけて！ ${sc.what}が ${sc.n}${sc.iu} あるんだ。${sc.b}びきで 同じ 数ずつ 分けたいけど、どうしたら いいか わからないんだ。`);
    btns([['いっしょに やってみよう',sJ2]])};
  const sJ2=()=>{bub(`ひとり 何${sc.iu}に なると 思う？`);
    btns([[`${q}${sc.iu}`,()=>{log.pred=q;sJ3()}],[`${q+1}${sc.iu}`,()=>{log.pred=q+1;sJ3()}],['わからない',()=>{log.pred=0;sJ3()}]])};
  const sJ3=()=>{bub('よし、やってみよう！ 1こずつ、みんなに くばって みて。');note('');
    const tap=()=>{if(pile.length<sc.b){sJ4();return}one(`${sc.it} 1こずつ みんなに くばる`,()=>{$('#ls1').disabled=true;dealRound(()=>tap())})};tap()};
  const sJ4=()=>{bub(`あと ${pile.length}${sc.iu}。まだ みんなに くばれるかな？`);
    btns([['くばれる',()=>{bub('やってみよう！');dealRound(()=>{bub(`あれ、もらえない 子が いた！ ${sc.b}${sc.iu} ないと くばれないんだね。`);setTimeout(sJ5,2600)})}],
      ['くばれない',()=>{bub(`ほんとだ。${sc.b}${sc.iu} ないと みんなには くばれないね。`);setTimeout(sJ5,2200)}]])};
  const sJ5=()=>{bub(`のこった ${r}${sc.iu}…。これ、なんて いうんだろう？`);
    note(`同じ 数ずつ くばって、のこった 数を「<b>あまり</b>」と いうよ。`,true);
    btns([['そうなんだ！ しきに してみる',sJ6]])};
  const sJ6=()=>{const vals=[null,null];bub(`しきに すると どうなる？ お皿を 見てね。`);
    const draw=()=>{ctl.innerHTML=`<div class="form lsform"><span>${sc.n} ÷ ${sc.b} = </span><span class="blank ${vals[0]==null?'on':''}">${vals[0]??''}</span><span> あまり </span><span class="blank ${vals[0]!=null&&vals[1]==null?'on':''}">${vals[1]??''}</span></div>
      <div class="choices">${(vals[0]==null?[q-1,q,q+1]:[r-1,r,r+1].filter(x=>x>=0)).map(v=>`<button class="choice" data-v="${v}">${v}</button>`).join('')}</div>`;
      ctl.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const v=+b.dataset.v,i=vals[0]==null?0:1,ok=v===(i?r:q);
        if(!ok){tone([330,247],.14);bub(i?`のこりの 数を 見てみよう。`:`1ぴきの お皿に 何${sc.iu} ある？`);b.classList.add('picked-ng');return}
        vals[i]=v;tone([660,990]);if(i){draw();ctl.querySelectorAll('[data-v]').forEach(x=>x.remove());
          bub(`${sc.n} ÷ ${sc.b} = ${q} あまり ${r}！ ${log.pred===q?'さいしょの 予想、あたってたね！':'できた！'}`);setTimeout(()=>knows(sk,'small')?(course==='futsuu'?toIsland():sJ9()):sJ7(),2400)}else draw()})};draw()};
  /* しまるの まちがい：まだ「あまりは わる数より 小さい」を 知らないから 自然に まちがう */
  const sJ7=()=>{setup(sc.n2,sc.b);dealTo(q2-1,()=>{const left=pile.length;
    bub(`わかった！ しまるも やってみる。${sc.n2}${sc.iu} だったら… ひとり ${q2-1}${sc.iu}で、あまり ${left}${sc.iu}！ ${sc.n2} ÷ ${sc.b} = ${q2-1} あまり ${left}。あってる？`);
    btns([['⭕ あってる',()=>{bub('ほんと？ のこりを もう1回 くばれるか、たしかめて みよう。');one(`${sc.it} 1こずつ みんなに くばる`,()=>{$('#ls1').disabled=true;dealRound(()=>{bub(`あれ？ まだ くばれた！ ひとり ${q2}${sc.iu}、あまり ${r2}${sc.iu} だ。しまる、どこを まちがえたのかな？ 教えて！`);setTimeout(()=>sJ8(0),600)})})}],
      ['❌ ちがう',()=>{bub('え、ちがうの？ どこが ちがうか、教えて！');setTimeout(()=>sJ8(0),400)}]])})};
  const sJ8=(tries)=>{const I=MIND[sk].ideas.small,opts=shuffle([I.ok,...I.ng]);log.tt=tries+1;
    ctl.innerHTML=`<div class="whyt">しまるに どう 教える？</div><div class="choices wide">${opts.map((o,i)=>`<button class="choice" data-t="${i}">${esc(o)}</button>`).join('')}</div>
      ${tries?`<p class="note">📖 のこりの 数と、くばる ひきの 数（${sc.b}）を くらべて みよう。</p><button class="btn vid" id="lsex">📖 黒板で にた もんだいを 見る</button>`:''}`;
    const ex=$('#lsex');if(ex)ex.onclick=()=>openVideo(makeQ(sk,{force:1}),()=>{});
    ctl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.t];
      if(o!==I.ok){b.classList.add('picked-ng');tone([392,330],.12);bub('うーん、それだと まだ わからないや。ほかの 言い方で 教えて？');setTimeout(()=>sJ8(tries+1),1100);return}
      b.classList.add('picked-ok');tone([660,990,1320]);
      const fin=()=>{bub(`わかった！ のこりで まだ くばれたら、あまりじゃ ないんだね。ありがとう、${NAMEY}！`);note('<b>あまりは、わる数より 小さい</b>。',false);
        mindOf(sk).small={t:Date.now(),w:I.ok};S.stars++;save();setTimeout(sJ9,2600)};
      if(plates[0].length<q2)dealRound(fin);else fin()})};
  const sJ9=()=>{const m=mindOf(sk).small;bub('しまるの ノートに 書いて おくね。');
    ctl.innerHTML=`<div class="lsbook">📒 しまるの ノート<br><b id="lsw">${esc(m?m.w:'あまりは わる数より 小さい')}</b></div>
      <label class="fld abw">${NAMEY}の ことばに なおしても いいよ（キーボードの 🎤 で 話せるよ）<input id="lsin" autocomplete="off" placeholder="かかなくても いいよ"></label>
      <button class="btn main" id="ls1">🏝️ 島へ しゅっぱつ！</button>`;
    $('#ls1').onclick=()=>{const w=($('#lsin').value||'').trim().slice(0,120);if(w&&mindOf(sk).small){mindOf(sk).small.w=w;save()}finish()}};

  /* ---- ふつう：場面 → くばる（はやおくり可）→ 式 → （しまるが 知っていれば）まとめ ---- */
  const sF1=()=>{setup(sc.n,sc.b);bub(`きょうは ${sc.what} ${sc.n}${sc.iu}を ${sc.b}びきで 分けるよ。ひとり 何${sc.iu}で、あまりは いくつ かな？`);
    ctl.innerHTML=`<div class="row2"><button class="btn" id="lsa">${sc.it} 1こずつ くばる</button><button class="btn" id="lsall">⏩ ぜんぶ くばる</button></div>`;
    const after=()=>{if(pile.length<sc.b)sJ6()};
    $('#lsa').onclick=()=>{if(pile.length<sc.b)return;$('#lsa').disabled=true;dealRound(()=>{$('#lsa')&&($('#lsa').disabled=false);after()})};
    $('#lsall').onclick=()=>{ctl.innerHTML='';dealTo(q,after)}};

  /* ---- ちょっと：1問だけ（あまりを どうするか）→ 島へ ---- */
  const sC1=()=>{const n=13,b=4;setup(0,1);bd.innerHTML=`<div class="lsquiz">🪑🪑🪑 ？<br><small>1きゃく ${b}人がけ</small></div>`;
    bub(`クイズ！ ${n}人が、1きゃく ${b}人がけの 長いすに すわるよ。長いすは 何きゃく いる？`);
    btns([['3きゃく',()=>{log.pred=3;bub('おしい！ 3きゃくだと、のこりの 1人が 立ったまま だよ。もう 1きゃく いるね。');note('あまりを どうするかは、お話で きめる。',false);setTimeout(toIsland,2400)}],
      ['4きゃく',()=>{log.pred=4;tone([660,990]);bub('さすが！ のこりの 1人も すわれるもんね。');setTimeout(toIsland,1800)}]])};

  ({jikkuri:sJ1,futsuu:sF1,chotto:sC1})[course]()}

/* 保護者の画面：授業の 記録 */
function lessonCard(){const rows=Object.keys(LESSON).map(sk=>{const R=(S.lesson||{})[sk];if(!R||!R.log||!R.log.length)return '';
  return R.log.slice(-6).reverse().map(l=>{const d=new Date(l.d);return `<tr><td>${d.getMonth()+1}/${d.getDate()}</td><td>${SKM[sk].name}</td><td>${COURSE_NAME[l.c]||l.c}</td><td>${l.tt?l.tt+'回で 教えた':'—'}</td></tr>`}).join('')}).join('');
  return `<h4 class="h4s">📖 じゅぎょう（単元に入る前）</h4><p class="note">毎回かならず通ります。はじめて・にがては「じっくり」（3分くらい）、とくいは「ちょっと」（1問）、そのあいだは「ふつう」。</p>
    ${rows?`<div class="tablewrap"><table><tr><th>日</th><th>単元</th><th>コース</th><th>しまるに 教えた</th></tr>${rows}</table></div>`:'<p class="note">まだ 記録が ありません。</p>'}`}
