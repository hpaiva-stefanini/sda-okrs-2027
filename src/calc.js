/* ===== Cálculo e blocos de leitura de uma ficha (usados no painel e na Mesa) ===== */
const krsDoObj = (o,id,u) => { const l=(o.kr&&Array.isArray(o.kr[id])&&Array.isArray(o.kr[id][u]))?o.kr[id][u]:[]; return l.map(x=>({t:String((x&&x[1])||'').trim(),p:/^2027-\d\d-\d\d$/.test((x&&x[2])||'')?x[2]:'',c:(x&&x[3])?1:0})).filter(k=>k.t); };
const krTxt = k => (k.c?'[x] ':'[ ] ')+k.t+(k.p?' (prazo '+fmtD(k.p)+')':'');
function calcular(o){
  const r = { nome:String(o.n||'').trim()||'(sem nome)', area:String(o.t||'').trim(), lider:!!o.l,
    krTot:0, krOk:0, semKr:0, pts:{}, req:{}, cred:{kr1:0,kr2:0}, itens:[], kr3n:0, kr3pts:0, faltaKr3:false, desconhecidos:0, versaoAntiga:!(o.v>=3), hist:Array.isArray(o.h)?o.h:[], atual:'', obj:String(o.o||''), diario:(Array.isArray(o.j)?o.j:[]).map(x=>({d:String((x&&x[0])||''),t:String((x&&x[1])||'')})) };
  FRENTES.forEach(f=>{ r.pts[f.id]=0; });
  Object.keys(o.q).forEach(id=>{
    const n = Math.max(0, Math.floor(Number(o.q[id])||0));
    if(!n) return;
    const it = itemDe(id);
    if(!it){ r.desconhecidos++; return; }
    const fr = frenteDe(id), eKr3 = !fr;
    const det = [];
    const cxl = (o.cx && Array.isArray(o.cx[id])) ? o.cx[id] : [];
    const canc = u => /^\d{4}-\d\d-\d\d$/.test(cxl[u]||'');
    let nAt = 0;
    for(let u=0;u<n;u++){
      const cancelado = canc(u); if(!cancelado) nAt++;
      const arr = (o.d && Array.isArray(o.d[id]) && Array.isArray(o.d[id][u])) ? o.d[id][u] : null;
      let txt='';
      if(arr){
        const vals = it.campos.map((c,ci)=>String(arr[ci]||'').trim().slice(0,80));
        if(eKr3 && !cancelado){
          const a = vals[it.campos.findIndex(c=>c.k==='a')];
          if(!r.lider && (a==='kr1'||a==='kr2')) r.cred[a]+=it.credito;
          if(it.campos.some((c,ci)=>!vals[ci] && !(r.lider && c.k==='a'))) r.faltaKr3=true;
        }
        txt = it.campos.map((c,ci)=>(!vals[ci]||(r.lider&&c.k==='a'))?'':(c.k==='a'?'abona '+vals[ci].toUpperCase():fmtV(c,vals[ci]))).filter(Boolean).join(' · ');
      } else {
        txt = (u===0 && o.k && o.k[id]) ? String(o.k[id]).slice(0,90) : '';
        if(eKr3 && !cancelado) r.faltaKr3=true;
      }
      det.push(txt);
    }
    if(fr) r.pts[fr.id]+=nAt*it.custo; else { r.kr3n+=nAt; r.kr3pts+=nAt*it.credito; }
    const dts=(o.dt&&o.dt[id])||[]; dts.forEach(p=>{ (p||[]).forEach(x=>{ if(x&&String(x)>r.atual) r.atual=String(x); }); });
    const krs=Array.from({length:n},(_,u)=>krsDoObj(o,id,u));
    krs.forEach((l,u)=>{ if(canc(u)) return; r.krTot+=l.length; r.krOk+=l.filter(k=>k.c).length; if(!l.length) r.semKr++; });
    r.itens.push({id, n, nAt, nome:it.nome, un:it.un, det, krs, cx:Array.from({length:n},(_,u)=>canc(u)?cxl[u]:''), dt:Array.from({length:n},(_,u)=>{ const p=dts[u]||[]; return p[0]?(p[1]&&p[1]!==p[0]?fmtD(p[0])+' (editado em '+fmtD(p[1])+')':fmtD(p[0])):''; })});
  });
  if(r.hist.length){ const t=r.hist[r.hist.length-1].t||''; r.atual=t.slice(0,10)>r.atual?t.slice(0,10):r.atual; r.atualT=t; }
  FRENTES.forEach(f=>{ r.req[f.id]=(r.lider?f.orcLider:f.orcamento)-r.cred[f.id]; });
  r.excede = FRENTES.some(f=>r.pts[f.id]>r.req[f.id]);
  r.completo = !r.excede && FRENTES.every(f=>r.pts[f.id]===r.req[f.id]) && !r.faltaKr3 && (!r.lider || r.kr3pts>=MIN_KR3_LIDER);
  return r;
}
const situacao = r => r.excede?'Excede':r.completo?'Completa':'Incompleta';
function histCel(f){
  if(!f.hist.length) return '';
  return '<details class="vers"><summary>Histórico ('+f.hist.length+' '+(f.hist.length>1?'versões':'versão')+')</summary>'+f.hist.map((v,i)=>({v:v,i:i})).reverse().map(x=>'<div class="ver"><b>Versão '+(x.i+1)+' · '+esc(fmtT(x.v.t))+'</b><ul>'+(x.v.a||[]).map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul></div>').join('')+'</details>';
}
function histObj(f){
  if(!f.obj&&!f.diario.length) return '';
  return '<details class="vers"><summary>Objetivo e diário'+(f.diario.length?' ('+f.diario.length+')':'')+'</summary>'+(f.obj?'<p><b>Objetivo 2027:</b> '+esc(f.obj)+'</p>':'')+(f.diario.length?'<ul>'+f.diario.map(x=>'<li><b>'+esc(fmtD(x.d))+'</b> '+esc(x.t)+'</li>').join('')+'</ul>':'')+'</details>';
}
