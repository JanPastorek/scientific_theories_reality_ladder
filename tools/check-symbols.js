/* node tools/check-symbols.js [theory-id ...]
   Fails if any formula on a sheet, or on a relation, uses a symbol its table does not define. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'..'),S=require(path.join(dir,'symtok.js'));
const ctx={R:String.raw,console};vm.createContext(ctx);
const files=[...fs.readFileSync(dir+'/index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!/^http|lib\/|app\.js$|symtok|^sym-/.test(f));
files.push(...fs.readdirSync(dir).filter(f=>/^sym-.*\.js$/.test(f)));
for(const f of files) vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8').replace(/^const /gm,'var '),ctx,{filename:f});
const T=[],REL=[],AX={},SYM={},SYMREL={},CONV={};
for(const [k,v] of Object.entries(ctx)){
  if(Array.isArray(v)&&v[0]&&v[0].id)T.push(...v); else if(Array.isArray(v)&&v[0]&&v[0].kind&&v[0].a)REL.push(...v);
  else if(/^AX_/.test(k))Object.assign(AX,v); else if(/^SYMREL_/.test(k))Object.assign(SYMREL,v);
  else if(/^SYM_/.test(k))Object.assign(SYM,v); else if(/^CONV_/.test(k))Object.assign(CONV,v); }
for(const t of T) if(AX[t.id]) for(const k of ['axioms','hyps','preds']) if(!t[k]) t[k]=AX[t.id][k];
const KINDS=['constant','parameter','variable','field','function','operator','index','set','label'];
const want=process.argv.slice(2); let bad=0; const say=m=>{bad++;console.log(m)};
const lint=(where,e)=>{ for(const f of ['s','n','k','d']) if(!e[f]) say(`${where}: entry ${e.s} lacks ${f}`);
  if(!KINDS.includes(e.k)) say(`${where}: ${e.s} bad kind ${e.k}`);
  if(!e.u && !['operator','index','set','label'].includes(e.k)) say(`${where}: ${e.s} lacks unit u (use '1' for dimensionless)`);
  if(e.v&&!e.src) say(`${where}: ${e.s} has a value but no source`);
  if(/\\(boldsymbol|bm)\b/.test(JSON.stringify(e))) say(`${where}: ${e.s} uses boldsymbol`); };
for(const t of T){ if(want.length&&!want.includes(t.id)) continue;
  const tab=SYM[t.id]; if(!tab){say(`${t.id}: NO TABLE`);continue;}
  if(!CONV[t.id]||!CONV[t.id].length) say(`${t.id}: no conventions`);
  tab.forEach(e=>lint(t.id,e));
  const seen={}; for(const e of tab) for(const k of S.keysOf(e)){ const q=k+'@'+(e.in||['*']).join(); if(seen[q]) say(`${t.id}: ${k} defined twice for the same scope`); seen[q]=1; }
  const used=new Set(), run=(scope,tex)=>{ const r=S.match(tex,tab,scope); r.found.forEach(e=>used.add(e)); if(r.missing.length) say(`${t.id} ${scope}: undefined ${r.missing.join('  ')}`); };
  t.eqs.forEach((e,i)=>run('eq'+(i+1),e.tex)); t.axioms.forEach((a,i)=>{ if(/\\/.test(a.s)) run('ax'+(i+1),a.s); });
  t.preds.forEach((p,i)=>run('pr'+(i+1),p.num&&p.num!=='—'?p.num:''));
  const un=tab.filter(e=>!used.has(e)); if(un.length) console.log(`  note ${t.id}: defined but in no formula: ${un.map(e=>e.s).join('  ')}`);
  for(const r of REL.filter(r=>r.b===t.id)){ const key=r.a+'>'+r.b, own=SYMREL[key]||[]; own.forEach(e=>lint(key,e));
    const {missing,from}=S.matchRel(r.param+' \\; '+r.tex,own,tab,SYM[r.a]||[]);
    for(const m of missing) say(`${key}: undefined ${m} (define it in SYMREL)`);
    for(const f of from) if(f.other&&f.other.n!==f.e.n) console.log(`  note ${key}: ${f.e.s} is "${f.e.n}" on ${r.b} but "${f.other.n}" on ${r.a}; the relation shows the ${r.b} meaning`);
  }
}
console.log(bad?`${bad} problems`:'OK: every symbol in every checked formula is defined'); process.exit(bad?1:0);
