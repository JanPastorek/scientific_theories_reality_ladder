/* The interactive relation map: theories as tiles on their level, relations drawn only for what is in focus.
   Reads THEORIES, RELS, BY, POS, SHORT, ROWLAB, KINDLAB, relCard and typeset from app.js. */

const KINDDEF = {
  limit:'A regular expansion in a small dimensionless parameter.',
  singular:'The limit does not exist pointwise, and the interesting physics lives where it fails.',
  eft:'Heavy degrees of freedom are integrated out, with a computable error.',
  coarse:'Degrees of freedom are averaged over. The upper level is defined, not derived.',
  instantiation:'A special case, with contingent extra structure.',
  constitutive:'Composition, without a derivation of the dynamics.',
  contested:'A standard textbook reduction claim that the literature does not support.',
  analogy:'Shared mathematics, with no dependence relation.',
  upward:'The lower level is constrained by the upper one.'
};

/* What is in focus: {m:'all'} | {m:'theory',id} | {m:'kind',k} | {m:'path',from,to,steps,along} */
let focusState = {m:'all'};
let onlyLinked = false;   /* set from the screen width in renderMap */
let allLines = false;
let lastPick = null;

const mapName = id => SHORT[id] || BY[id].n;
const mapWide = () => !matchMedia('(max-width:900px)').matches;
const kindLine = k => `<svg class="kl e-${k}" viewBox="0 0 26 6" aria-hidden="true"><path d="M0 3H26"/></svg>`;

/* Shortest chain of relations; follows the arrows if it can, otherwise ignores their direction. */
function findPath(from, to){
  for(const along of [true, false]){
    const prev = {[from]:null}, queue = [from];
    while(queue.length && !(to in prev)){
      const at = queue.shift();
      RELS.forEach((r,i)=>{
        const next = r.a===at ? r.b : !along && r.b===at ? r.a : null;
        if(next && !(next in prev)){ prev[next] = {at, i}; queue.push(next); }
      });
    }
    if(!(to in prev)) continue;
    const steps = [];
    for(let n=to; prev[n]; n=prev[n].at) steps.unshift(prev[n].i);
    return {steps, along};
  }
  return null;
}

/* Indices of the relations in focus. */
function focusRels(){
  const f = focusState, all = RELS.map((r,i)=>i);
  if(f.m==='theory') return all.filter(i=>RELS[i].a===f.id || RELS[i].b===f.id);
  const shown = all.filter(i=>filter.has(BY[RELS[i].a].dom) && filter.has(BY[RELS[i].b].dom));
  if(f.m==='kind') return shown.filter(i=>RELS[i].kind===f.k);
  if(f.m==='path') return f.steps;
  return allLines ? shown : [];
}

function setFocus(next){
  if(next.m==='theory') lastPick = next.id;
  focusState = next;
  mappanel.classList.remove('up');
  drawMap();
  if(next.m!=='all'){
    if(!mapWide()) mapstage.scrollIntoView({block:'start'});
  } else if(lastPick && !mapWide()){
    const tile = mapstage.querySelector(`[data-pick="${lastPick}"]`);
    if(tile) tile.scrollIntoView({block:'center'});
  }
}

/* ---------------- tiles ---------------- */
function drawMap(){
  const f = focusState, rels = focusRels(), focused = f.m!=='all';
  const lit = new Set(rels.flatMap(i=>[RELS[i].a, RELS[i].b]));
  if(f.m==='theory') lit.add(f.id);
  const ends = f.m==='theory' ? [f.id] : f.m==='path' ? [f.from, f.to] : [];
  const visible = id => focused && lit.has(id) ? true : focused && onlyLinked ? false : filter.has(BY[id].dom);

  const rows = [...new Set(Object.values(POS).map(p=>p.row))].sort((a,b)=>a-b);
  mapbands.innerHTML = rows.map(row=>{
    const ids = Object.keys(POS).filter(id=>POS[id].row===row && visible(id)).sort((a,b)=>POS[a].x-POS[b].x);
    if(!ids.length) return '';
    return `<div class="band"><h3>${esc(ROWLAB[row])}</h3><div class="tiles">${ids.map(id=>{
      const n = RELS.filter(r=>r.a===id || r.b===id).length;
      const cls = ends.includes(id) ? ' on' : focused && !lit.has(id) ? ' dim' : '';
      return `<button class="tile${cls}" data-pick="${id}" aria-pressed="${ends.includes(id)}" title="${esc(BY[id].n)}"
        aria-label="${esc(BY[id].n)}, ${n} relations"><span class="dot d-${BY[id].dom}"></span>${esc(mapName(id))}<small>${n}</small></button>`;
    }).join('')}</div></div>`;
  }).join('');

  mapkinds.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed', String(f.m==='kind' && f.k===b.dataset.kind)));
  maponly.checked = onlyLinked; mapall.checked = allLines;
  maponly.parentElement.hidden = !focused; mapall.parentElement.hidden = focused;
  mapclear.hidden = !focused;
  mapwrapEl().classList.toggle('focused', focused);
  markFind();
  drawPanel(rels);
  drawLines();
}
const mapwrapEl = () => document.getElementById('view-map');

/* ---------------- lines ---------------- */
function drawLines(){
  const box = mapstage.getBoundingClientRect();
  if(!box.width) return;
  const at = {};
  mapbands.querySelectorAll('[data-pick]').forEach(el=>{
    const b = el.getBoundingClientRect();
    at[el.dataset.pick] = {x:b.left-box.left, y:b.top-box.top, w:b.width, h:b.height};
  });
  const mid = id => at[id].x + at[id].w/2;
  /* Each line leaves from its own point along the edge of a tile, ordered by where it is heading, so lines do not pile up. */
  const ports = {};
  const lines = focusRels().filter(i=>at[RELS[i].a] && at[RELS[i].b]).map(i=>{
    const r = RELS[i], A = at[r.a], B = at[r.b], level = Math.abs(A.y-B.y) < 8, down = B.y > A.y;
    const l = {i, r, level, sa: level || !down ? 'top' : 'bottom', sb: level || down ? 'top' : 'bottom'};
    (ports[r.a+l.sa] ||= []).push({l, end:'xa', to:mid(r.b)});
    (ports[r.b+l.sb] ||= []).push({l, end:'xb', to:mid(r.a)});
    return l;
  });
  for(const [key, list] of Object.entries(ports)){
    const b = at[key.replace(/(top|bottom)$/,'')], pad = Math.min(12, b.w/4);
    list.sort((p,q)=>p.to-q.to).forEach((p,n)=>{ p.l[p.end] = b.x + pad + (b.w-2*pad)*(n+1)/(list.length+1); });
  }
  const yOf = (id, side) => at[id].y + (side==='bottom' ? at[id].h : 0);
  mapsvg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  /* A line passing behind a tile reads as a relation to that tile, so each one is routed down the clearest lane. */
  const tiles = Object.entries(at), lanes = [];
  const hits = (pts, r) => tiles.filter(([id,b])=>id!==r.a && id!==r.b &&
    pts.some(([x,y])=>x>b.x-4 && x<b.x+b.w+4 && y>b.y-2 && y<b.y+b.h+2)).length;
  const route = (l, y1, y2) => {
    const s = Math.sign(y2-y1), g = Math.min(16, Math.abs(y2-y1)/4), top = Math.min(y1,y2), bot = Math.max(y1,y2);
    const ease = (p, q, y) => Array.from({length:9}, (_,n)=>{ const t = n/8; return [p+(q-p)*t*t*(3-2*t), y+s*2*g*t]; });
    let best = null;
    for(let x=8; x<=box.width-8; x+=6){
      const pts = [...ease(l.xa, x, y1), ...ease(x, l.xb, y2-s*2*g)];
      for(let y=top+2*g; y<bot-2*g; y+=8) pts.push([x,y]);
      const shared = lanes.filter(n=>Math.abs(n.x-x)<7 && n.top<bot-2*g && n.bot>top+2*g).length;
      const cost = hits(pts, l.r)*1000 + shared*120 + Math.abs(x-l.xa) + Math.abs(x-l.xb);
      if(!best || cost<best.cost) best = {x, cost};
    }
    const x = best.x;
    lanes.push({x, top, bot});
    return `M${l.xa} ${y1} C ${l.xa} ${y1+s*g}, ${x} ${y1+s*g}, ${x} ${y1+s*2*g} L ${x} ${y2-s*2*g} C ${x} ${y2-s*g}, ${l.xb} ${y2-s*g}, ${l.xb} ${y2}`;
  };
  mapsvg.innerHTML = lines.map(l=>{
    const y1 = yOf(l.r.a, l.sa), y2 = yOf(l.r.b, l.sb);
    const d = l.level ? `M${l.xa} ${y1} C ${l.xa} ${y1-24}, ${l.xb} ${y2-24}, ${l.xb} ${y2}` : route(l, y1, y2);
    return `<g class="ln" data-line="${l.i}"><title>${esc(l.r.t)} — ${esc(KINDLAB[l.r.kind])}</title>
      <path class="grab" d="${d}"/><path class="edge e-${l.r.kind}" d="${d}" marker-end="url(#arm)"/></g>`;
  }).join('');
}
function heat(i){
  mapsvg.classList.toggle('hot', i!=null);
  mapsvg.querySelectorAll('.ln').forEach(g=>g.classList.toggle('hot', i!=null && g.dataset.line===String(i)));
}

/* ---------------- panel ---------------- */
const moreLabel = (up, n) => up ? 'Hide relations' : `Show ${n} relation${+n===1?'':'s'}`;
const relRows = list => list.map(i=>`<div data-rel="${i}">${relCard(RELS[i],'out')}</div>`).join('');

function drawPanel(rels){
  const f = focusState;
  const head = (title, sub, more='') => `<header><div><h2>${title}</h2><p>${sub}</p></div>
    <button class="ico" data-clear aria-label="Back to the whole map">✕</button></header>
    <div class="acts">${more}<button class="chip more" data-more="${rels.length}" aria-expanded="false">${moreLabel(false, rels.length)}</button></div>`;
  const group = (label, list) => list.length ? `<h3 class="sec-h">${label} · ${list.length}</h3><div class="rels">${relRows(list)}</div>` : '';

  if(f.m==='all'){
    const hub = Object.keys(POS).map(id=>[id, RELS.filter(r=>r.a===id || r.b===id).length]).sort((a,b)=>b[1]-a[1])[0];
    mappanel.innerHTML = `<p class="hint"><b>Tap a theory</b> to see only its relations, or pick one kind of relation above.</p>
      <div class="tries"><button class="chip" data-pick="${hub[0]}">Most connected: ${esc(mapName(hub[0]))}</button>
      <button class="chip" data-kind="contested">The contested reductions</button>
      <button class="chip" data-route="qg,socio">From Quantum Gravity to Sociology</button></div>`;
    return;
  }
  if(f.m==='theory'){
    const t = BY[f.id];
    const inn = rels.filter(i=>RELS[i].b===f.id), out = rels.filter(i=>RELS[i].a===f.id);
    mappanel.innerHTML = head(esc(t.n), `${inn.length} arrows in, ${out.length} out`, `<button class="chip go" data-go="${f.id}">Open the sheet</button>`)
      + `<div class="pbody"><p class="one">${md(t.one)}</p>
      <label class="route">Trace a route to <select id="maproute"><option value="">choose a theory</option>${
        THEORIES.filter(x=>x.id!==f.id).map(x=>`<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></label>
      ${group('Arrows in', inn)}${group('Arrows out', out)}</div>`;
  }
  if(f.m==='kind'){
    mappanel.innerHTML = head(esc(KINDLAB[f.k][0].toUpperCase()+KINDLAB[f.k].slice(1)), esc(KINDDEF[f.k]))
      + `<div class="pbody">${group('Relations', rels)}</div>`;
  }
  if(f.m==='path'){
    const count = {};
    rels.forEach(i=>{ count[RELS[i].kind] = (count[RELS[i].kind]||0)+1; });
    const kinds = Object.entries(count).map(([k,n])=>`${n} ${KINDLAB[k]}`).join(', ');
    mappanel.innerHTML = head(`${esc(mapName(f.from))} to ${esc(mapName(f.to))}`,
        `${rels.length} step${rels.length===1?'':'s'}: ${esc(kinds)}`)
      + `<div class="pbody"><p class="one">A shortest route${f.along?' along the arrows':', ignoring which way the arrows point because no route follows them'}. There may be others, and a chain of relations is not a chain of derivations.</p>
      ${group('Steps in order', rels)}</div>`;
  }
}
function openPanel(up){
  mappanel.classList.toggle('up', up);
  const b = mappanel.querySelector('[data-more]');
  if(b){ b.textContent = moreLabel(up, b.dataset.more); b.setAttribute('aria-expanded', String(up)); }
}
function trace(from, to){
  const p = findPath(from, to);
  if(p) setFocus({m:'path', from, to, ...p});
}

/* ---------------- find ---------------- */
function findHits(){
  const q = mapfind.value.trim().toLowerCase();
  if(!q) return null;
  return Object.keys(POS).filter(id=>(BY[id].n+' '+mapName(id)).toLowerCase().includes(q));
}
function markFind(){
  const hits = findHits();
  mapbands.querySelectorAll('[data-pick]').forEach(el=>{
    el.classList.toggle('found', !!hits && hits.includes(el.dataset.pick));
    el.classList.toggle('miss', !!hits && !hits.includes(el.dataset.pick));
  });
  mapfound.textContent = !hits ? '' : hits.length ? `${hits.length} found` : 'No theory by that name';
}

function renderMap(){
  mapkinds.innerHTML = Object.keys(KINDLAB).map(k=>
    `<button class="chip" data-kind="${k}" aria-pressed="false">${kindLine(k)}${esc(KINDLAB[k])}<small>${RELS.filter(r=>r.kind===k).length}</small></button>`).join('');
  onlyLinked = !mapWide();
  document.querySelector('#mapallrels summary').textContent = `All ${RELS.length} relations as a list`;

  const wrap = mapwrapEl();
  wrap.addEventListener('click', e=>{
    const el = e.target.closest('[data-pick],[data-kind],[data-clear],[data-route],[data-more],[data-line]');
    if(!el) return;
    const d = el.dataset;
    if(d.pick) setFocus(focusState.m==='theory' && focusState.id===d.pick ? {m:'all'} : {m:'theory', id:d.pick});
    else if(d.kind) setFocus(focusState.m==='kind' && focusState.k===d.kind ? {m:'all'} : {m:'kind', k:d.kind});
    else if(d.route) trace(...d.route.split(','));
    else if('clear' in d) setFocus({m:'all'});
    else if('more' in d) openPanel(!mappanel.classList.contains('up'));
    else if(focusState.m==='all') setFocus({m:'theory', id:RELS[d.line].a});
    else {
      const row = mappanel.querySelector(`[data-rel="${d.line}"]`);
      openPanel(true);
      row.querySelector('details').open = true;
      row.scrollIntoView({block:'nearest'});
    }
  });
  wrap.addEventListener('change', e=>{
    if(e.target===maponly){ onlyLinked = maponly.checked; drawMap(); }
    else if(e.target===mapall){ allLines = mapall.checked; drawMap(); }
    else if(e.target.id==='maproute' && e.target.value) trace(focusState.id, e.target.value);
  });
  /* formulas are set only when a card is opened */
  wrap.addEventListener('toggle', e=>{
    const el = e.target;
    if(!el.open || el.dataset.set) return;
    if(el.id==='mapallrels'){ el.dataset.set = 1; maplist.innerHTML = `<div class="rels">${RELS.map(r=>relCard(r,'out')).join('')}</div>`; typeset(maplist); }
    else if(el.closest('#mappanel') && el.matches('.rel')){ el.dataset.set = 1; typeset(el); }
  }, true);
  mappanel.addEventListener('pointerover', e=>{ const r = e.target.closest('[data-rel]'); heat(r ? r.dataset.rel : null); });
  mappanel.addEventListener('pointerleave', ()=>heat(null));
  mapfind.addEventListener('input', markFind);
  mapfind.addEventListener('keydown', e=>{
    const hits = findHits();
    if(e.key==='Enter' && hits && hits.length){ mapfind.value = ''; mapfind.blur(); setFocus({m:'theory', id:hits[0]}); }
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape' && !wrap.hidden && focusState.m!=='all' && !e.target.matches('input,select')) setFocus({m:'all'});
  });
  new ResizeObserver(drawLines).observe(mapstage);
  drawMap();
}
