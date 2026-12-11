// 島ごとに 8問セッションを 何回も 作り、同じ問題・同じ型の 重なりを 数える
//   node tests/repeat.js [回数=1000]
const G=require('../dist/game.js');const N=+process.argv[2]||1000;
const sig=q=>(q.text||'')+'|'+JSON.stringify(q.form||'')+'|'+(q.choices?q.choices.slice().sort().join(','):'')+'|'+JSON.stringify(q.ans);
let worst=0;console.log('島\t同じ問題が出た回\t1回あたり同じ問題\t1回あたり同じ型');
for(const isl of G.ISL){let dupN=0,dupS=0,typeRep=0;
  for(let s=0;s<N;s++){const av=new Set(),us=new Set();const qs=G.buildQueue('isle',8,null,isl.id).map(x=>typeof x==='string'?x:x.id).map(id=>G.makeQ(id,{avoid:av,used:us,lo:1,hi:3}));
    const a=qs.map(sig),d=a.length-new Set(a).size;dupN+=d;if(d)dupS++;const t=qs.map(q=>q.skill+':'+q.vt);typeRep+=t.length-new Set(t).size}
  worst=Math.max(worst,dupS);console.log(`${isl.name}\t${(dupS/N*100).toFixed(0)}%\t${(dupN/N).toFixed(2)}\t${(typeRep/N).toFixed(2)}`)}
process.exit(worst?1:0);
