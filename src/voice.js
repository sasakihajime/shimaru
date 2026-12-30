/* ========== 音 ========== */
let ac=null;
function tone(fs,dur=.11){if(S.sound===false)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t0=ac.currentTime;
  fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;const t=t0+i*dur;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.02)})}catch(e){}}

/* ========== しまるの声 ==========
   1) VOICE_CLIPS に、Googleの音声合成で作った声（mp3）が入っていれば それを使う
   2) 保護者がGoogleのAPIキーを入れていて、通信できれば、その場で しまるの声を作る
   3) どちらもなければ、端末の声を 高めにして使う */
const VOICE_LINES={
 hi1:'むぎさん、きょうも ぼうけん いこう！',hi2:'やっほー！ ぼく、しまる。どの しまに いく？',hi3:'むぎさん、まってたよ！',hi4:'きょうは どんな たからものが みつかるかな？',
 go:'しゅっぱーつ！',ok1:'せいかい！',ok2:'やったね！',ok3:'すごーい！',ok4:'そのちょうし！',combo:'れんぞく せいかい！ むぎさん、すごい！',
 ng1:'おしい！',ng2:'だいじょうぶ。いっしょに かんがえよう。',ng3:'まちがえても へっちゃら！',hint:'ヒントだよ。',
 res3:'パーフェクト！ むぎさん、てんさい！',res2:'よく がんばったね！',res1:'おつかれさま！ また いっしょに いこうね。',
 star1:'ほしを ゲット！',star2:'ほしが ふたつに なったよ！',star3:'ほし みっつ！ この しまの たつじんだ！',
 unlock:'あたらしい しまが みえたよ！',chest:'たからばこ だ！ あけてみよう！',item:'やったー！ なにが でたかな？',wear:'どう？ にあう？',zukan:'ずかんに のったよ！',
 lvup:'ぼく、おおきく なったよ！ ありがとう、むぎさん！',train:'とっくん、がんばろう！',map:'どの しまに いこうか？',fog:'まだ きりの なかだよ。となりの しまを クリアしよう。',
 exs:'いっしょに かんがえよう！',exe:'わかったかな？ もういちど みても いいよ。',tap:'えへへ、くすぐったいよ。',tap2:'むぎさん、がんばってるね！'};
let VOICE_CLIPS={}; /* VOICE_CLIPS_INJECT */
const GKEY='shimaru-gtts';
function gcfg(){try{return JSON.parse(localStorage.getItem(GKEY)||'null')}catch(e){return null}}
function setGcfg(c){try{if(c)localStorage.setItem(GKEY,JSON.stringify(c));else localStorage.removeItem(GKEY)}catch(e){}}
let G_FAIL=false;const G_CACHE=new Map();
async function gSynth(text){const c=gcfg();if(!c||!c.key||G_FAIL)throw 0;if(G_CACHE.has(text))return G_CACHE.get(text);
  const body={input:{text},voice:{languageCode:'ja-JP',name:c.voice||'ja-JP-Neural2-B'},audioConfig:{audioEncoding:'MP3',pitch:c.pitch==null?6:c.pitch,speakingRate:c.rate||1.05}};
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),6000);
  try{const r=await fetch('https://texttospeech.googleapis.com/v1/text:synthesize?key='+encodeURIComponent(c.key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:ctl.signal});
    clearTimeout(tm);if(!r.ok)throw new Error('http '+r.status);const j=await r.json();const u='data:audio/mp3;base64,'+j.audioContent;G_CACHE.set(text,u);return u}
  catch(e){clearTimeout(tm);G_FAIL=true;throw e}}
const AU=typeof Audio!=='undefined'?new Audio():null;let auToken=0;
function unlockAudio(){if(!AU||AU._u)return;AU._u=1;try{AU.src='data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAACAAAA/oAR0dHR0dHR0dHR0dHYmJiYmJiYmJiYmJifHx8fHx8fHx8fHx8fJaWlpaWlpaWlpaWlrGxsbGxsbGxsbGxsbHLy8vLy8vLy8vLy8vl5eXl5eXl5eXl5eXl////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQC1AAAAAAAAAP6yysejgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==';AU.play().catch(()=>{})}catch(e){}}
function stopVoice(){auToken++;try{if(AU){AU.pause();AU.onended=null;AU.onerror=null}}catch(e){}try{if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel()}catch(e){}}
let jaVoice=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang));jaVoice=vs.find(v=>/Kyoko|O-ren|Google|Nanami|Haruka|Ayumi/i.test(v.name))||vs[0]||null}catch(e){}}
if(typeof speechSynthesis!=='undefined'){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch(e){}}
function browserSay(text,done){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(sayify(text));u.lang='ja-JP';if(jaVoice)u.voice=jaVoice;u.rate=.95;u.pitch=(typeof PL!=='undefined'&&PL)?1.05:1.55;/* 黒板（説明アニメ）は ふつうの高さ、しまるは 高い声 */
  u.onend=()=>done&&done(true);u.onerror=()=>done&&done(false);speechSynthesis.speak(u)}catch(e){done&&done(false)}}
function playUrl(url,tok,done){if(!AU){done&&done(false);return}AU.onended=()=>{if(tok===auToken)done&&done(true)};AU.onerror=()=>{if(tok===auToken)done&&done(false)};AU.src=url;AU.play().catch(()=>{if(tok===auToken)done&&done(false)})}
/* id か 文 を しまるの声で話す。done(ok) は 話しおわったら（または話せなかったら）よばれる */
function speak(idOrText,done){stopVoice();const tok=auToken;
  if(S.sound===false){done&&done(false);return}
  const id=VOICE_LINES[idOrText]?idOrText:null,text=id?VOICE_LINES[id]:String(idOrText);
  if(id&&VOICE_CLIPS[id]){const c=VOICE_CLIPS[id];playUrl(typeof c==='string'?'data:audio/mp3;base64,'+c:'data:'+c.mime+';base64,'+c.b64,tok,done);return}
  const c=gcfg();
  if(c&&c.key&&!G_FAIL){gSynth(sayify(text)).then(u=>{if(tok===auToken)playUrl(u,tok,done)}).catch(()=>{if(tok===auToken)browserSay(text,done)});return}
  if(typeof speechSynthesis!=='undefined')browserSay(text,done);else done&&done(false)}
const say=(...ids)=>speak(pick(ids));
const voiceMode=()=>Object.keys(VOICE_CLIPS).length?'clips':(gcfg()&&gcfg().key&&!G_FAIL?'live':'device');

