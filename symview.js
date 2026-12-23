/* Renders symbol tables, conventions and "where" lists. Shared by the page and the print build. */
const KIND_SYM={constant:'Constants',parameter:'Parameters',variable:'Variables',field:'Fields',function:'Functions',operator:'Operators',index:'Indices',set:'Sets, spaces and groups',label:'Labels'};
const KIND_SYM_D={constant:'the same in every system',parameter:'fixed for one system; measured, fitted or chosen',variable:'what the theory solves for or lets vary',field:'defined at every point of space or spacetime',function:'maps and functionals',operator:'act on states or functions',index:'',set:'',label:'names, not quantities'};
const symKey = e => e.s.split(' | ').map(k=>`\\(${esc(k)}\\)`).join(', ');
const prose = s => md(s);
function whereRow(e){
  return `<li><span class="ws">${symKey(e)}</span><span class="wn">${prose(e.n)}${e.u?`<i>${esc(e.u==='1'?'dimensionless':e.u)}</i>`:''}${e.v?`<b>\\(${esc(e.v)}\\)</b>`:''}</span></li>`;
}
function whereList(found, open){
  if(!found.length) return '';
  return `<details class="where"${open?' open':''}><summary>${open?'Where':'Symbols'} (${found.length})</summary><ul>${found.map(whereRow).join('')}</ul></details>`;
}
const isSentence = s => !/\\/.test(s) && /[A-Za-z]{2,}[ ,;][^=]*[a-z]{2,} [a-z]{2,}/.test(s);
function whereFor(t, scope, tex, open){ return isSentence(tex) ? '' : whereList(SymTok.match(tex, SYMS[t.id]||[], scope).found, open); }
function whereRel(r){ return whereList(SymTok.matchRel(r.param+' \\; '+r.tex, SYMRELS[r.a+'>'+r.b]||[], SYMS[r.b]||[], SYMS[r.a]||[]).found, false); }
function eqBlock(t,e,i){ const id='eq'+(i+1);
  return `<div class="eq" id="${t.id}-${id}"><div class="nm"><a href="#${t.id}-${id}" data-at="${id}" class="en">Eq. ${i+1}</a> ${esc(e.name)}<button class="cp" data-copy="tex" data-tex="${esc(e.tex).replace(/"/g,'&quot;')}">Copy TeX</button></div>
    <div class="eqbox">\\[${esc(e.tex)}\\]</div>${whereFor(t,id,e.tex,true)}<p class="gl">${md(e.gloss)}</p></div>`; }
function convBlock(t){ const c=CONVS[t.id]; if(!c) return '';
  return `<section id="${t.id}-conv"><h3 class="sec-h t">Conventions used on this sheet</h3><dl class="conv">${c.map(x=>`<div><dt>${esc(x.t)}</dt><dd>${prose(x.d)}</dd></div>`).join('')}</dl></section>`; }
const USED={};
function usage(t){ if(USED[t.id]) return USED[t.id]; const tab=SYMS[t.id]||[], m=new Map(tab.map(e=>[e,[]]));
  const run=(sc,lab,tex)=>{ if(tex&&!isSentence(tex)) SymTok.match(tex,tab,sc).found.forEach(e=>m.get(e).push([sc,lab])); };
  t.eqs.forEach((e,i)=>run('eq'+(i+1),'Eq. '+(i+1),e.tex));
  (t.axioms||[]).forEach((a,i)=>run('ax'+(i+1),'A'+(i+1),a.s));
  (t.preds||[]).forEach((p,i)=>run('pr'+(i+1),'P'+(i+1),p.num==='—'?'':p.num));
  return USED[t.id]=m; }
function symTable(t){ const tab=SYMS[t.id]; if(!tab) return '';
  const u=usage(t); 
  return `<section id="${t.id}-symbols"><h3 class="sec-h t">Symbols and parameters</h3>
   <p class="symlead">Every symbol in the formulas on this sheet: ${tab.length} entries. A letter with two meanings has one entry for each, and the last column says where each applies. <button class="cp" data-copy="table" data-t="${t.id}">Copy table (TSV)</button></p>
   ${Object.keys(KIND_SYM).map(k=>{ const L=tab.map((e,i)=>[e,i]).filter(([e])=>e.k===k); if(!L.length) return '';
     return `<h4 class="symk">${KIND_SYM[k]}${KIND_SYM_D[k]?` <span>${KIND_SYM_D[k]}</span>`:''}</h4><div class="symt">${L.map(([e,i])=>`<div id="${t.id}-sym${i+1}"><div class="sy">${symKey(e)}</div>
       <div class="sd"><b>${prose(e.n)}</b><p>${prose(e.d)}</p></div>
       <div class="su">${e.u?`<span>${esc(e.u==='1'?'dimensionless':e.u)}</span>`:''}${e.v?`<span class="sv">\\(${esc(e.v)}\\)</span><small>${esc(e.src)}</small>`:''}</div>
       <div class="sw">${u.get(e).map(([sc,l])=>`<a href="#${t.id}-${sc}" data-at="${sc}">${l}</a>`).join(' ')||'<span>in a definition</span>'}</div></div>`).join('')}</div>`; }).join('')}</section>`; }
function symTSV(t){ const u=usage(t), c=s=>String(s||'').replace(/\\[()]/g,'$').replace(/\*\*?/g,'').replace(/[\t\n]+/g,' ');
  return ['symbol (TeX)\tkind\tname\tunit\tvalue\tsource\tdefinition\tused in'].concat(SYMS[t.id].map(e=>[e.s,e.k,e.n,e.u,e.v,e.src,e.d,u.get(e).map(x=>x[1]).join(', ')].map(c).join('\t'))).join('\n'); }
