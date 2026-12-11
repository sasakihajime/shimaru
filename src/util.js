/* ========== 小道具 ========== */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const dec=t=>String(Math.round(t)/10);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function uniqChoices(correct,wrongs,filler){
  const out=[correct];
  for(const w of wrongs){if(w!=null&&!out.includes(w))out.push(w);if(out.length===4)break}
  let guard=0;while(out.length<4&&filler&&guard++<40){const f=filler();if(!out.includes(f))out.push(f)}
  return shuffle(out);
}
function noCarryAdd(a,b){let s=0,p=1;while(a||b){s+=((a%10+b%10)%10)*p;a=Math.floor(a/10);b=Math.floor(b/10);p*=10}return s}
function noBorrowSub(a,b){let s=0,p=1;while(a||b){s+=Math.abs(a%10-b%10)*p;a=Math.floor(a/10);b=Math.floor(b/10);p*=10}return s}
function mulNoCarry(a,b){const d=String(a).split('').reverse().map(Number);let s=0,p=1;d.forEach((x,i)=>{s+=(i===d.length-1?x*b:(x*b)%10)*p;p*=10});return s}
function hissan(a,b,op){return `<div class="hs"><div>${a}</div><div>${op}&#8195;${b}</div><div class="l"></div></div>`}
const tlabel=(h,m)=>m===0?`${h}時`:`${h}時${m}分`;


