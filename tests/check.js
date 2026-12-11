// 全スキルの 問題と せつめいアニメを たくさん 作って、こわれていないか しらべる
//   node tests/check.js [回数=300]
const G=require('../dist/game.js');const N=+process.argv[2]||300;let bad=0;const kinds=new Set();
const fail=(id,msg,q)=>{bad++;if(bad<=30)console.log('NG',id,msg,q?JSON.stringify({text:q.text,form:q.form,ans:q.ans,choices:q.choices,p:q.p&&q.p.k}).slice(0,300):'')};
for(const k of G.SK){for(let i=0;i<N;i++){let q;try{q=G.makeQ(k.id)}catch(e){fail(k.id,'gen error '+e.message);continue}
  const txt=JSON.stringify([q.text||'',q.form||[],q.ans||[],q.choices||[]]);
  if(/NaN|undefined|null|Infinity/.test(txt))fail(k.id,'NaN/undefined',q);
  if(!q.ans||!q.ans.length)fail(k.id,'no ans',q);
  const u=q.ans.map(a=>Array.isArray(a)?a[0]:a);
  if(q.choices&&!q.choices.includes(u[0]))fail(k.id,'ans not in choices',q);
  if(q.choices&&new Set(q.choices).size!==q.choices.length)fail(k.id,'dup choices',q);
  if(!G.isRight(q,u))fail(k.id,'isRight false',q);
  (q.traps||[]).forEach(t=>{if(G.isRight(q,String(t.when).split(',')))fail(k.id,'trap equals answer',q)});
  let s;try{s=G.buildScene(q)}catch(e){fail(k.id,'scene error '+e.message,q);continue}
  if(!s){fail(k.id,'no scene',q);continue}kinds.add(q.p&&q.p.k);
  const ids=new Set(s.o.map(o=>o.id));
  s.st.forEach((st,j)=>{for(const id in (st.set||{}))if(!ids.has(id))fail(k.id,`step${j} unknown id ${id}`,q);if(!st.c||/undefined|NaN/.test(st.c))fail(k.id,`step${j} caption`,q)});
  try{for(let j=0;j<s.st.length;j++)G.stateAt(s,j)}catch(e){fail(k.id,'stateAt '+e.message,q)}
}}
console.log(`skills ${G.SK.length} × ${N}  scene kinds ${kinds.size}  bad ${bad}`);process.exit(bad?1:0);
