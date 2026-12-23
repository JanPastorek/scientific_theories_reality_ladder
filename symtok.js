/* Finds the symbols used in a TeX formula and matches them to a sheet's symbol table.
   Used by the page (to print the "where" list under a formula) and by tools/check-symbols.js
   (to fail when a formula uses a symbol nobody has defined). */
const SymTok = (() => {
  const GREEK = 'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi varpi rho varrho sigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Upsilon Phi Psi Omega ell hbar Re Im aleph wp Box nabla succsim succeq succ'.split(' ');
  const ACC = 'hat bar dot ddot tilde vec widehat widetilde overline underline mathbf mathbb mathcal mathfrak mathsf mathscr boldsymbol bm'.split(' ');
  const WORD = 'mathrm operatorname mathit'.split(' ');
  const TEXT = 'text textit textrm textbf textsf mbox tag label'.split(' ');
  const FN = new Set('ln log exp sin cos tan cot sinh cosh tanh arctan arcsin arccos min max arg lim sup inf det dim ker Pr gcd deg'.split(' '));
  const UNIT=new Set('m s kg g A K mol cd Hz N Pa J W C V F S T H Wb eV keV MeV GeV TeV PeV meV nm pm fm cm mm km um dm mL ml L l h min yr Myr Gyr kyr ms ns ps fs mV pA nA nK mK uK pN kPa MPa GPa kJ kcal cal mol M mM nM pM uM Mpc kpc pc ly AU amu u Da kDa bp kb Mb sr rad deg bit bits dB ppm ppb SNU barn mb pb fb erg G kT ohm Ohm kHz MHz GHz day days week weeks year years hr hour hours W pS nS kW MW hPa Gt GtC Pg mmHg mOsm mosmol nat nats mas arcsec Torr atm bar kg K kbp cM ions site gen generation generations zJ pK mHz mPa century arcsec decade'.split(' '));
  const isUnit = g => { const w=g.replace(/\\(?:rm|mathrm|text|mu|Omega|circ|AA|cdot|times|;|:|,|!| )/g,' ').replace(/\^\{?-?\d+\}?/g,' ').replace(/[{}^_\-\d\/().~,\s]+/g,' ').trim(); return !w || w.split(' ').every(x=>UNIT.has(x)); };
  const norm = k => k.replace(/\\(?:rm|bf|it|sf|cal|mathrm|operatorname|text|textrm|mathit|mathsf)\b\s*/g,'').replace(/\\[ ,;:!]/g,'').replace(/[{}\s]/g,'').replace(/~/g,'').replace(/\\(lVert|rVert|Vert|\|)/g,'');
  function group(s,i){ // returns [content,next]
    while(s[i]===' ')i++;
    if(s[i]==='{'){ let d=1,j=i+1; while(j<s.length&&d){ if(s[j]==='\\'){j+=2;continue;} if(s[j]==='{')d++; else if(s[j]==='}')d--; j++; } return [s.slice(i+1,j-1),j]; }
    if(s[i]==='\\'){ const m=/^\\([a-zA-Z]+|.)/.exec(s.slice(i)); if(!m) return ['',i+1];
      if(WORD.includes(m[1])||ACC.includes(m[1])||TEXT.includes(m[1])){ const [g,j]=group(s,i+m[0].length); return [m[0]+'{'+g+'}',j]; }
      return [m[0],i+m[0].length]; }
    return [s[i]||'',i+1];
  }
  function scan(s, out=[]){
    let i=0;
    const scripts = (base,j,plain)=>{ // attach _ and ^ and primes
      let sub='',sup='';
      for(;;){
        while(s[j]===' ')j++;
        if(s[j]==="'"){ while(s[j]==="'"){sup+="'";j++;} continue; }
        if(s[j]==='_'){ const [g,k]=group(s,j+1); sub=g; j=k; continue; }
        if(s[j]==='^'){ const [g,k]=group(s,j+1); sup+=g; j=k; continue; }
        break;
      }
      out.push({base:norm(base),sub:norm(sub),sup:norm(sup),rawsub:sub,rawsup:sup});
      if(sup) scanSup(sup,out);
      if(sub) scanSub(sub,out);
      return j;
    };
    while(i<s.length){
      const c=s[i];
      if(c==='\\'){
        const m=/^\\([a-zA-Z]+|.)/s.exec(s.slice(i)); if(!m){i++;continue;}
        const n=m[1]; let j=i+m[0].length;
        if(TEXT.includes(n)){ j=group(s,j)[1]; i=j; continue; }
        if(n==='begin'||n==='end'){ j=group(s,j)[1]; if(s[j]==='{'&&/array/.test(s.slice(i,j))) j=group(s,j)[1]; i=j; continue; }
        if(n==='mathsf'||WORD.includes(n)){ const [g,k]=group(s,j); const w=norm(g); const before=s.slice(0,i).replace(/(\\[ ,;:!]|~|\s|\\(?:mu|text\{ *\}))+$/,''); if(isUnit(g)&&(/[\d)}]$|\\circ$|\\infty$/.test(before)||/^(keV|MeV|GeV|TeV|eV|mV|kJ|kcal)/.test(w)||/[ \/^,;~]/.test(g.trim()))){ i=k; if(s[i]==='^'||s[i]==='_') i=group(s,i+1)[1]; continue; } if(!w||FN.has(w)||/^d$/.test(w)){ i=k; continue; } i=scripts(g,k); continue; }
        if(ACC.includes(n)){ const [g,k]=group(s,j); const b=norm(g);
          if(/^[A-Za-z]$|^\\[a-zA-Z]+$|^(\\[a-z]+)*[A-Za-z]$|^\\[a-z]+\\[a-zA-Z]+$/.test(b)){ i=scripts('\\'+n+g,k); continue; }
          scan(g,out); i=k; continue; }
        if(n==='rm'||n==='bf'||n==='it'){ const w=/^\s*([A-Za-z]+)/.exec(s.slice(j)); if(w&&w[1].length>1&&!FN.has(w[1])){ i=scripts(w[1],j+w[0].length); continue; } i=j; continue; }
        if(n==='mu'&&/^\s*(\\,)?\s*\\(mathrm|text|rm)\b/.test(s.slice(j))&&/[\d}](\\[ ,;:!]|\s|~)*$/.test(s.slice(0,i))){ i=j; continue; }
        if(GREEK.includes(n)){ i=scripts('\\'+n,j); continue; }
        i=j; continue;
      }
      if(/[A-Za-z]/.test(c)){ const gm=/^(?:SU|SO|U|SL|GL)\((\w|\d,\d)\)/.exec(s.slice(i)); if(gm){ i+=gm[0].length; continue; } i=scripts(c,i+1); continue; }
      if(c==='_'||c==='^'){ const [g,k]=group(s,i+1); if(c==='^') scanSup(g,out); else scanSub(g,out); i=k; continue; }
      i++;
    }
    return out;
  }
  function scanSup(g,out){ if(/^\s*(?:\\?(?:alpha|beta|gamma|nu|delta|eta|zeta|tau|sigma|epsilon)|[nNzxypqm])\s*$/.test(g)){ out.push({base:norm(g),sub:'',sup:'',soft:true}); return; } if(/[A-Za-z]/.test(g) && !/^\s*\\(rm|mathrm|text)/.test(g) && /[-+*\/=()\d,]|\\frac|\\cdot|\\[a-z]+\s*[A-Za-z]|[A-Za-z][A-Za-z]/.test(g)) scan(g,out); }
  function scanSub(){ }
  const IDX=/^(?:[a-nijklmnpqrstxy0-9,+\-=()|<>\[\]]|\\(?:mu|nu|rho|sigma|alpha|beta|gamma|lambda|tau|neq|ne|infty|cdot|le|ge|in|ldots))*$/;
  const SKIP=new Set(['d','e','\\pi','D^','\\nabla']);
  /* table: [{s:'key | key', ...}]  -> {found:[entries], missing:[keys]} */
  function keysOf(e){ return e.s.split(' | ').map(norm); }
  function index(table){ const m=new Map(); for(const e of table) for(const k of keysOf(e)){ if(!m.has(k)) m.set(k,[]); m.get(k).push(e); } return m; }
  function pick(list,scope){ return list && (list.find(e=>e.in&&e.in.includes(scope)) || list.find(e=>!e.in)); }
  function match(tex, table, scope){ return matchAtoms(scan(tex), table, scope); }
  function matchAtoms(atoms, table, scope){
    const ix=index(table), found=[], missing=[];
    const add=e=>{ if(!found.includes(e)) found.push(e); };
    for(const a of atoms){
      const b=a.base, su=a.sub?'_'+a.sub:'', sp=a.sup?'^'+a.sup:'';
      const cands=[b+su+sp,b+sp+su,b+su,...(a.sup||!a.sub?[b+sp]:[])];
      let e=null; for(const k of cands){ e=pick(ix.get(k),scope); if(e) break; }
      if(!e){ const p=pick(ix.get(b),scope); if(p && (!a.sub || p.any || IDX.test(a.sub))) e=p; }
      if(e){ if(!(a.soft&&e.k==='index')) add(e); continue; }
      if(a.soft) continue;
      if(SKIP.has(b)&&!a.sub) continue;
      if(b==='i'&&!a.sub) continue;
      missing.push(b+su+(a.sup&&!/^[-+0-9\/]*$/.test(a.sup)?sp:''));
    }
    return {found, missing:[...new Set(missing)]};
  }
  /* relations: own entries first, then the target sheet, then the source sheet */
  function matchRel(tex, own, tb, ta){
    const found=[],missing=[],from=[];
    for(const a of scan(tex)){ const one=t=>matchAtoms([a],t,'');
      const o=one(own); if(o.found[0]){ if(!found.includes(o.found[0]))found.push(o.found[0]); continue; }
      const b=one(tb).found[0], c=one(ta).found[0];
      if(b||c){ const e=b||c; if(!found.includes(e)){ found.push(e); from.push({e,other:b&&c?c:null}); } continue; }
      if(o.missing.length) missing.push(o.missing[0]); }
    return {found,missing:[...new Set(missing)],from};
  }
  return {scan,match,matchRel,norm,keysOf};
})();
/* Plain-text subscripts and superscripts in prose (T_{μν}, E_n, k_BT, GeV^{3/2}) become <sub>/<sup>.
   Works on rendered text nodes and leaves TeX, SVG and form fields alone. */
const SUBSUP = (() => { const M='[\\u0300-\\u036f]*';
  const sub='\\{([^{}]{1,24})\\}|([A-Z][a-z]{2,9}|[A-Z]{2,3}(?![A-Za-z])|[A-Z]|[a-z]{2,10}(?![A-Za-z_])|[a-z0-9Α-Ωα-ωℓℵ∞*]'+M+')';
  const sup='\\{([^{}]{1,24})\\}|\\(([^()]{1,16})\\)|([−-]?[0-9]+(?:/[0-9]+)?|[A-Za-zα-ωμℵ][₀-₉⁰]?(?![A-Za-z])|local)';
  return new RegExp('(?:(?<=[^\\s_^A-Za-z0-9,.;:]'+M+')|(?<=(?<![A-Za-z])[A-Za-z]{1,2}'+M+')|(?<=[a-zA-Z0-9](?=_\\{))|(?<=[0-9](?=_)))_(?:'+sub+')|(?<=\\S)\\^(?:'+sup+')','g'); })();
function prettify(root){
  const w=document.createTreeWalker(root,4), L=[]; let n; while(n=w.nextNode()) if(/[_^]/.test(n.data)&&!n.parentElement.closest('mjx-container,svg,script,style,textarea,input,option')) L.push(n);
  for(const t of L){ const f=document.createDocumentFragment(); let ch=false;
    for(const [i,p] of t.data.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/).entries()){
      if(i%2){ f.append(p); continue; }
      let k=0; const q=p.replace(/([mNT])_([eiN])(?=[cskμuh])/g,'$1_{$2}').replace(/k_BT/g,'k_{B}T');
      for(const m of q.matchAll(SUBSUP)){ f.append(q.slice(k,m.index)); const e=document.createElement(m[0][0]==='_'?'sub':'sup'); e.textContent=m.slice(1).find(x=>x!==undefined); f.append(e); k=m.index+m[0].length; ch=true; }
      f.append(q.slice(k)); }
    if(ch) t.replaceWith(f); } }
if(typeof module!=='undefined') module.exports=SymTok;
