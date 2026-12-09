/* ===== Mesa da campanha: a ficha do líder (mestre) e as fichas dos liderados, com anotações só do líder ===== */
const KEY_MESA = 'mesa-okr-2027-v1';           // fichas importadas + anotações privadas (só neste navegador)
const KEY_FICHA = 'ficha-lider-okr-2027-v3';    // a ficha do líder, editada aqui mesmo (mesma chave de antes)
const msgM = $('mesa-msg'), area = $('mesa');
let mesa = { fichas:{}, notas:{}, chg:{} };
try{
  const s = JSON.parse(localStorage.getItem(KEY_MESA)||'null');
  if(s && typeof s==='object') mesa = Object.assign(mesa, s);
}catch(e){}
['fichas','notas','chg'].forEach(k=>{ if(!mesa[k]||typeof mesa[k]!=='object') mesa[k]={}; });
let aviso = '';
function salvarMesa(){
  try{ localStorage.setItem(KEY_MESA, JSON.stringify(mesa)); return true; }
  catch(e){ aviso='Este navegador não está guardando a Mesa (modo privado ou bloqueio). Faça o backup da campanha.'; return false; }
}
const chave = n => String(n||'').trim().toLowerCase()||'(sem nome)';
const slug = n => (String(n||'').trim().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'SemNome');
const ultima = o => { const h=Array.isArray(o&&o.h)?o.h:[]; return h.length?String(h[h.length-1].t||''):''; };
const aviar = t => { msgM.textContent = t; };

/* arquétipo de uma ficha importada (reaproveita a regra da ficha, sem mexer no estado real) */
function arqDe(o){
  const se=estado, sc=CFG;
  estado = Object.assign({}, se, { qtd:o.q }); CFG = { lider:!!o.l };
  try{ return arquetipo(); } finally { estado=se; CFG=sc; }
}


/* o que mudou entre a ficha guardada e a nova: as versões do histórico que ainda não estavam lá */
function novidades(antes,novo){
  const hn = Array.isArray(antes.h)?antes.h.length:0;
  const linhas = (Array.isArray(novo.h)?novo.h:[]).slice(hn).flatMap(v=>v.a||[]);
  if(linhas.length) return linhas;
  return JSON.stringify(antes)===JSON.stringify(novo) ? [] : ['Ficha atualizada (sem versão nova no histórico)'];
}

/* coloca uma ficha na mesa; devolve um texto curto para o aviso */
function adicionar(o){
  const nome = String(o.n||'').trim()||'(sem nome)';
  if(o.l) return nome+': é uma ficha de líder. A sua ficha é feita aqui na Mesa (use Importar backup nela)';
  const antes = mesa.fichas[chave(nome)];
  let linhas;
  if(antes){
    const hl=x=>Array.isArray(x.h)?x.h.length:0;
    if(ultima(antes) > ultima(o) || (ultima(antes)===ultima(o) && hl(antes)>hl(o))) return nome+': backup mais antigo que o da Mesa, ignorado';
    linhas = novidades(antes,o);
    if(!linhas.length) return nome+': sem mudanças';
  } else linhas = ['Ficha nova na Mesa'];
  const k = chave(nome);
  mesa.fichas[k]=o;
  mesa.chg[k] = { em:agoraISO(), linhas };
  return nome+(antes?': atualizada ('+linhas.length+' '+(linhas.length>1?'mudanças':'mudança')+')':': nova na Mesa');
}

/* ---------- cartões ---------- */
function itensHtml(f){
  if(!f.itens.length) return '<p class="mut">Nenhum item escolhido.</p>';
  return '<ul class="its">'+f.itens.map(i=>'<li><b>'+i.nAt+'× '+esc(i.nome)+'</b><ul>'+i.det.map((d,u)=>'<li'+(i.cx[u]?' class="canc"':'')+'>'+esc(i.un+(i.n>1?' '+(u+1):''))+(i.cx[u]?' (cancelado em '+esc(fmtD(i.cx[u]))+')':'')+': '+(d?esc(d):'<span class="warn">sem detalhes</span>')+(i.dt[u]?' <span class="dt">· '+esc(i.dt[u])+'</span>':'')+(i.cx[u]?'':krsHtml(i.krs[u]))+'</li>').join('')+'</ul></li>').join('')+'</ul>';
}
function krsHtml(l){
  if(!l||!l.length) return '<ul class="krres"><li><span class="warn">sem KRs cadastradas</span></li></ul>';
  return '<ul class="krres">'+l.map(k=>'<li class="'+(k.c?'feita':'')+'">'+(k.c?'&#10003; ':'&#9675; ')+esc(k.t)+(k.p?' <span class="dt">· prazo '+esc(fmtD(k.p))+'</span>':'')+'</li>').join('')+'</ul>';
}
const krProg = f => f.krTot ? f.krOk+'/'+f.krTot+' KRs concluídas' : 'sem KRs cadastradas';
function notasHtml(k){
  const ns = mesa.notas[k]||[];
  return '<section class="notas" aria-label="Anotações do mestre, só você vê">'+
    '<h4><span class="lock" aria-hidden="true">&#128274;</span> Anotações do mestre <small>só você vê · nunca vão na ficha exportada</small></h4>'+
    (ns.length?'<ul class="nl">'+ns.slice().map((n,i)=>({n:n,i:i})).reverse().map(x=>'<li><div><b>'+esc(fmtT(x.n.d))+'</b><p>'+esc(x.n.t)+'</p></div><button type="button" class="btn ghost mini" data-nota-del="'+esc(k)+'" data-i="'+x.i+'" aria-label="Apagar anotação">Apagar</button></li>').join('')+'</ul>':'<p class="mut">Nenhuma anotação ainda.</p>')+
    '<label class="f" for="nt-'+esc(k)+'">Nova anotação<textarea id="nt-'+esc(k)+'" rows="3" maxlength="1500" placeholder="Combinados, percepções, pontos para a próxima conversa..."></textarea></label>'+
    '<div class="acoes"><button type="button" class="btn" data-nota-add="'+esc(k)+'">Adicionar anotação</button></div></section>';
}
const recolhidos = new Set();   // só em memória: ao abrir a página, tudo vem expandido
function aplicarTg(art,k,rec){
  art.classList.toggle('recolhido',rec);
  const b=art.querySelector('[data-tg]'); if(b){ b.textContent=rec?'Expandir':'Recolher'; b.setAttribute('aria-expanded',rec?'false':'true'); }
  if(rec) recolhidos.add(k); else recolhidos.delete(k);
}
function cartaoPj(o,k){
  const f = calcular(o), arq = arqDe(o), a = ARQ[arq];
  const sit = f.excede?'<span class="pill bad">Excede</span>':f.completo?'<span class="pill ok">Completa</span>':'<span class="pill low">Incompleta</span>';
  const kr3 = f.lider ? f.kr3pts+' pts (mín. '+MIN_KR3_LIDER+')' : (f.kr3n ? f.kr3n+' entr. · '+(f.cred.kr1+f.cred.kr2)+' créd.' : 'não escolheu');
  const barras = FRENTES.map(fr=>{ const p=Math.min(100,Math.round(f.pts[fr.id]/Math.max(1,f.req[fr.id])*100)); return '<div class="pb"><span>'+esc(fr.titulo.split(' · ')[0])+' <b>'+f.pts[fr.id]+'/'+f.req[fr.id]+'</b></span><div class="bar"><i style="width:'+p+'%"></i></div></div>'; }).join('')+
    '<div class="pb"><span>KR3 <b>'+kr3+'</b></span></div>';
  const ch = mesa.chg[k];
  const mud = ch ? '<details class="vers" open><summary>Última importação · '+esc(fmtT(ch.em))+'</summary><ul>'+ch.linhas.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul></details>' : '';
  const rec = recolhidos.has(k);
  return '<article class="pj'+(rec?' recolhido':'')+'" id="pj-'+esc(k)+'">'+
    '<header class="pj-top"><div class="arq">'+svg(arq)+'<div><small>'+'Personagem'+' · '+esc(a[0])+'</small><b>'+esc(f.nome)+'</b><span>'+esc(f.area||'sem especialidade')+'</span></div></div>'+
    '<div class="pj-sit"><span class="pj-sit-l">'+sit+'<button type="button" class="btn ghost mini" data-tg="'+esc(k)+'" aria-expanded="'+(rec?'false':'true')+'" aria-controls="pc-'+esc(k)+'">'+(rec?'Expandir':'Recolher')+'</button></span><span class="dt">'+(f.atualT?'Atualizada em '+esc(fmtT(f.atualT)):f.atual?'Atualizada em '+esc(fmtD(f.atual)):'sem data')+'</span></div></header>'+
    '<div class="pbs">'+barras+'</div>'+
    '<div class="pj-corpo" id="pc-'+esc(k)+'">'+
    mud+
    (f.obj?'<div class="pj-obj"><h4 class="reg">Objetivo para 2027</h4><p>'+esc(f.obj)+'</p></div>':'')+
    '<details class="vers"><summary>Itens escolhidos ('+f.itens.length+') · '+krProg(f)+'</summary>'+itensHtml(f)+'</details>'+
    (f.diario.length?'<details class="vers"><summary>Diário do personagem ('+f.diario.length+')</summary><ul class="its">'+f.diario.slice().reverse().map(x=>'<li><b>'+esc(fmtD(x.d))+'</b> '+esc(x.t)+'</li>').join('')+'</ul></details>':'')+
    histCel(f)+
    notasHtml(k)+
    '<div class="acoes fim"><button type="button" class="btn" data-exp="'+esc(k)+'">Exportar ficha para o liderado</button>'+
    '<button type="button" class="btn ghost" data-rem="'+esc(k)+'">Remover da Mesa</button></div>'+
    '</div></article>';
}
/* ---------- consolidado do time ---------- */
function fichaViva(){
  const nome=String(estado.nome||'').trim(), tem=Object.keys(estado.qtd||{}).some(id=>estado.qtd[id]>0);
  if(!nome&&!tem) return null;
  const sc=CFG; CFG={lider:true};
  try{ return objFicha(true); } finally { CFG=sc; }
}
let consFichas=[];
function renderConsolidado(){
  const todas=[]; const eu=fichaViva(); if(eu) todas.push(eu);
  Object.keys(mesa.fichas).forEach(k=>todas.push(mesa.fichas[k]));
  consFichas = todas.map(o=>calcular(o)).sort((a,b)=>(b.lider-a.lider)||a.nome.localeCompare(b.nome,'pt-BR'));
  $('csv').disabled = consFichas.length===0;
  const alvo=$('cons-corpo');
  if(!consFichas.length){ alvo.innerHTML='<p class="empty">Nenhuma ficha ainda. Preencha a sua ficha ou importe os backups do time.</p>'; return; }
  const f0=consFichas;
  const soma=fn=>f0.reduce((t,f)=>t+f.itens.filter(fn).reduce((s,i)=>s+i.nAt,0),0);
  let h='<div class="stats">'+
    '<div class="stat"><b>'+f0.length+'</b><span>fichas</span></div>'+
    '<div class="stat"><b>'+f0.filter(f=>f.completo).length+'</b><span>completas</span></div>'+
    '<div class="stat"><b>'+soma(i=>/^cert/.test(i.id))+'</b><span>certificações</span></div>'+
    '<div class="stat"><b>'+soma(i=>i.id==='apres')+'</b><span>apresentações elaboradas</span></div>'+
    '<div class="stat"><b>'+soma(i=>/^ent/.test(i.id))+'</b><span>entregas da KR3</span></div>'+
    '<div class="stat"><b>'+f0.reduce((t,f)=>t+f.krOk,0)+'/'+f0.reduce((t,f)=>t+f.krTot,0)+'</b><span>KRs dos itens concluídas</span></div></div>';
  h+='<div class="tablewrap"><table><caption><strong>Por pessoa</strong> · pontos gastos / pontos exigidos depois do abono da KR3</caption><thead><tr><th>Nome</th><th>Área</th><th>Perfil</th>'+
    FRENTES.map(f=>'<th>'+esc(f.titulo.split(' ')[0])+'</th>').join('')+'<th>KR3</th><th>Situação</th><th>KRs</th><th>Atualizada em</th><th>Itens escolhidos</th></tr></thead><tbody>';
  f0.forEach(f=>{
    const sit=f.excede?'<span class="pill bad">Excede</span>':f.completo?'<span class="pill ok">Completa</span>':'<span class="pill low">Incompleta</span>';
    const itens=f.itens.length?'<ul style="margin:0;padding-left:1.1em">'+f.itens.map(i=>'<li><strong>'+i.nAt+'× '+esc(i.nome)+'</strong><ul style="margin:2px 0 6px;padding-left:1.1em;color:var(--muted);font-size:.9rem">'+i.det.map((d,u)=>'<li'+(i.cx[u]?' class="canc"':'')+'>'+esc(i.un+(i.n>1?' '+(u+1):''))+(i.cx[u]?' (cancelado em '+esc(fmtD(i.cx[u]))+')':'')+': '+(d?esc(d):'<span style="color:var(--warn)">sem detalhes</span>')+(i.dt[u]?' <span class="dt">· '+esc(i.dt[u])+'</span>':'')+(i.cx[u]?'':krsHtml(i.krs[u]))+'</li>').join('')+'</ul></li>').join('')+'</ul>':'<span style="color:var(--muted)">nenhum</span>';
    const kr3=f.lider?(f.kr3pts>=MIN_KR3_LIDER?f.kr3n+' · '+f.kr3pts+' pts':'<span style="color:var(--warn)">'+f.kr3pts+' pts (mínimo '+MIN_KR3_LIDER+')</span>'):(f.kr3n?f.kr3n+' · '+(f.cred.kr1+f.cred.kr2)+' créd.<br><span style="color:var(--muted);font-size:.85rem">KR1 '+f.cred.kr1+' · KR2 '+f.cred.kr2+'</span>':'<span style="color:var(--muted)">não escolheu</span>');
    h+='<tr><td>'+esc(f.nome)+'</td><td>'+esc(f.area||'-')+'</td><td>'+(f.lider?'Líder':'Time')+'</td>'+
      FRENTES.map(fr=>'<td class="num">'+f.pts[fr.id]+'/'+f.req[fr.id]+'</td>').join('')+'<td>'+kr3+'</td><td>'+sit+'</td><td>'+(f.krTot?f.krOk+'/'+f.krTot+(f.semKr?'<br><span class="warn">'+f.semKr+' item(ns) sem KR</span>':''):'<span class="warn">nenhuma</span>')+'</td><td>'+(f.atualT?esc(fmtT(f.atualT)):f.atual?esc(fmtD(f.atual)):'<span style="color:var(--muted)">sem data</span>')+'</td><td>'+itens+'</td></tr>';
  });
  h+='</tbody></table></div><div class="tablewrap"><table><caption><strong>Total por item</strong></caption><thead><tr><th>Item</th><th>Pessoas</th><th>Unidades</th></tr></thead><tbody>';
  TODOS.forEach(i=>{
    const pessoas=f0.filter(f=>f.itens.some(x=>x.id===i.id)).length;
    const un=f0.reduce((t,f)=>t+f.itens.filter(x=>x.id===i.id).reduce((s,x)=>s+x.nAt,0),0);
    h+='<tr><td>'+esc(i.nome)+'</td><td class="num">'+pessoas+'</td><td class="num">'+un+'</td></tr>';
  });
  alvo.innerHTML=h+'</tbody></table></div>';
}
const csvCel=v=>'"'+String(v).replace(/"/g,'""')+'"';
$('csv').addEventListener('click',()=>{
  if(!consFichas.length) return;
  const cab=['Nome','Área','Perfil',...FRENTES.flatMap(f=>[f.titulo.split(' ')[0]+' pontos',f.titulo.split(' ')[0]+' exigidos']),'KR3 (créditos ou pontos)','Situação','KRs concluídas','KRs cadastradas','Itens sem KR',...TODOS.map(i=>i.nome),'Detalhes'];
  const linhas=consFichas.map(f=>[
    f.nome,f.area,f.lider?'Líder':'Time',...FRENTES.flatMap(fr=>[f.pts[fr.id],f.req[fr.id]]),(f.lider?f.kr3pts:f.cred.kr1+f.cred.kr2),situacao(f),f.krOk,f.krTot,f.semKr,
    ...TODOS.map(i=>{const x=f.itens.find(y=>y.id===i.id);return x?x.nAt:0;}),
    f.itens.map(i=>i.nome+' - '+i.det.map((d,u)=>(i.n>1?(u+1)+') ':'')+(d||'sem detalhes')+(i.cx[u]?' [CANCELADO em '+fmtD(i.cx[u])+']':'')+' {KRs: '+((i.krs[u]||[]).map(krTxt).join('; ')||'nenhuma')+'}').join(' / ')).join(' | ')
  ]);
  const txt='﻿'+[cab,...linhas].map(l=>l.map(csvCel).join(';')).join('\r\n');
  const blob=new Blob([txt],{type:'text/csv;charset=utf-8'}); const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download='Consolidado-OKR-2027.csv'; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000);
  aviar('CSV do consolidado salvo.');
});
$('cons-tg').addEventListener('click',()=>{
  const c=$('cons-corpo'), rec=!c.hidden; c.hidden=rec;
  $('cons-tg').textContent=rec?'Expandir consolidado':'Recolher consolidado'; $('cons-tg').setAttribute('aria-expanded',rec?'false':'true');
});
/* a ficha do líder muda o consolidado: recalcula depois de qualquer clique ou digitação nela */
['input','click','change'].forEach(ev=>$('ficha-root').addEventListener(ev,()=>setTimeout(renderConsolidado,0)));

function renderizar(){
  const outros = Object.keys(mesa.fichas).map(k=>({k:k,o:mesa.fichas[k]})).sort((a,b)=>String(a.o.n||'').localeCompare(String(b.o.n||''),'pt-BR'));
  const h = outros.length ? outros.map(x=>cartaoPj(x.o,x.k)).join('') : '<p class="empty">Nenhum liderado na Mesa. Use <b>Importar fichas</b> e escolha os backups (<code>.json</code>) que o time enviou.</p>';
  const foco = document.activeElement && document.activeElement.id;
  const rasc = {}; area.querySelectorAll('textarea[id^="nt-"]').forEach(t=>{ rasc[t.id]=t.value; });
  area.innerHTML = h;
  renderConsolidado();
  Object.keys(rasc).forEach(id=>{ const t=document.getElementById(id); if(t) t.value=rasc[id]; });
  $('mesa-cont').textContent = outros.length ? outros.length+' liderado(s) na Mesa' : 'Nenhum liderado na Mesa';
}

/* ---------- ações ---------- */
function exportar(k){
  const o = mesa.fichas[k];
  if(!o) return;
  const nome = 'Backup-OKR-2027-'+(o.l?'Lider-':'')+slug(o.n)+'-'+carimbo()+'.json';
  baixarArquivo(nome, JSON.stringify({ formato:'okr27-backup', v:1, criadoEm:new Date().toISOString(), ficha:o }, null, 1));
  aviar('Ficha exportada como '+nome+'. O arquivo leva só a ficha: as suas anotações ficam fora. O liderado usa Importar backup na ficha dele.');
}
let removendo = null;
area.addEventListener('click',e=>{
  const b = e.target.closest('button'); if(!b) return;
  if(removendo && b.dataset.rem!==removendo){ removendo=null; renderizar(); }
  if(b.dataset.tg!==undefined){ const art=b.closest('.pj'); aplicarTg(art,b.dataset.tg,!art.classList.contains('recolhido')); return; }
  if(b.dataset.exp) return exportar(b.dataset.exp);
  if(b.dataset.notaAdd!==undefined){
    const k=b.dataset.notaAdd, t=document.getElementById('nt-'+k), txt=t?t.value.trim():'';
    if(!txt){ aviar('Escreva a anotação antes de adicionar.'); return; }
    (mesa.notas[k]=mesa.notas[k]||[]).push({ d:agoraISO(), t:txt });
    salvarMesa(); renderizar(); aviar(aviso||'Anotação guardada. Só você vê.'); aviso=''; return;
  }
  if(b.dataset.notaDel!==undefined){
    const k=b.dataset.notaDel, i=+b.dataset.i;
    if(mesa.notas[k]){ mesa.notas[k].splice(i,1); if(!mesa.notas[k].length) delete mesa.notas[k]; }
    salvarMesa(); renderizar(); aviar('Anotação apagada.'); return;
  }
  if(b.dataset.rem!==undefined){
    const k=b.dataset.rem;
    if(removendo!==k){ removendo=k; b.textContent='Confirmar remoção (apaga também as anotações)'; aviar('Clique de novo para remover. As anotações desta pessoa também serão apagadas.'); return; }
    removendo=null;
    delete mesa.fichas[k];
    delete mesa.notas[k]; delete mesa.chg[k];
    salvarMesa(); renderizar(); aviar('Removido da Mesa.'); return;
  }
});

/* importar backups de fichas (vários de uma vez) */
$('imp-btn').addEventListener('click',()=>$('imp-arq').click());
$('imp-arq').addEventListener('change',async e=>{
  const arqs=Array.from(e.target.files||[]); e.target.value=''; if(!arqs.length) return;
  const res=[], ruim=[]; let camp=false;
  for(const f of arqs){
    try{
      const txt = await f.text();
      const o = lerBackup(txt);
      if(o) res.push(adicionar(o));
      else { let j=null; try{ j=JSON.parse(txt); }catch(x){} if(j&&j.formato==='okr27-campanha') camp=true; else ruim.push(f.name); }
    }catch(x){ ruim.push(f.name); }
  }
  salvarMesa(); renderizar();
  aviar((res.length?res.join('. ')+'.':'')+(camp?' Esse arquivo é um backup da campanha: use Carregar backup da campanha.':'')+(ruim.length?' Ignorados (não são backups de ficha): '+ruim.join(', ')+'.':'')+(aviso?' '+aviso:''));
  aviso='';
});

/* backup e restauração da campanha inteira (inclui a ficha do líder) */
function lerFichaSalva(){ try{ const f=JSON.parse(localStorage.getItem(KEY_FICHA)||'null'); return (f&&f.qtd&&(String(f.nome||'').trim()||Object.keys(f.qtd).some(id=>f.qtd[id]>0)))?f:null; }catch(e){ return null; } }
$('camp-bk').addEventListener('click',()=>{
  const pacote = { formato:'okr27-campanha', v:1, criadoEm:new Date().toISOString(), ficha:lerFichaSalva(), fichas:mesa.fichas, notas:mesa.notas, chg:mesa.chg };
  baixarArquivo('Backup-Campanha-OKR-2027-'+carimbo()+'.json', JSON.stringify(pacote,null,1));
  aviar('Backup da campanha salvo. Ele contém as suas anotações privadas: guarde só para você e não envie ao time.');
});
let pendente = null;
$('camp-load').addEventListener('click',()=>$('camp-arq').click());
function aplicarCampanha(p){
  mesa = { fichas:p.fichas||{}, notas:p.notas||{}, chg:p.chg||{} };
  let fichaTrocada=false;
  if(p.ficha && typeof p.ficha==='object' && p.ficha.qtd){ try{ localStorage.setItem(KEY_FICHA, JSON.stringify(p.ficha)); fichaTrocada=true; }catch(e){} }
  salvarMesa(); renderizar();
  aviar('Campanha restaurada: '+(fichaTrocada?'a sua ficha, ':'')+Object.keys(mesa.fichas).length+' liderado(s) e '+Object.keys(mesa.notas).reduce((t,k)=>t+mesa.notas[k].length,0)+' anotação(ões).'+(aviso?' '+aviso:'')); aviso='';
  if(fichaTrocada){ abrirFicha(); renderConsolidado(); }
}
$('camp-arq').addEventListener('change',async e=>{
  const f=(e.target.files||[])[0]; e.target.value=''; if(!f) return;
  let p=null; try{ p=JSON.parse(await f.text()); }catch(x){}
  if(!p || p.formato!=='okr27-campanha' || typeof p.fichas!=='object'){
    aviar(lerBackup(typeof p==='object'?JSON.stringify(p):'')?'Esse é o backup de uma ficha, não da campanha. Use Importar fichas.':'Esse arquivo não é um backup da campanha.'); return;
  }
  const tem = lerFichaSalva() || Object.keys(mesa.fichas).length || Object.keys(mesa.notas).length;
  if(!tem){ aplicarCampanha(p); return; }
  pendente=p; $('camp-conf').hidden=false; aviar('');
});
$('camp-sim').addEventListener('click',()=>{ if(pendente) aplicarCampanha(pendente); pendente=null; $('camp-conf').hidden=true; });
$('camp-nao').addEventListener('click',()=>{ pendente=null; $('camp-conf').hidden=true; aviar('Restauração cancelada. A Mesa continua como estava.'); });

/* início: a ficha do líder vive aqui; depois, os cartões dos liderados */
function abrirFicha(){
  estado = { nome:'', tema:'', objetivo:'', diario:[], qtd:{}, det:{}, base:null, hist:[] };
  iniciarFicha({ root:'ficha-root', lider:true, key:KEY_FICHA, titulo:'Ficha do líder · OKRs 2027', arquivo:'Ficha-Lider-OKR-2027-' });
}
abrirFicha();
renderizar();

$('tg-abrir').addEventListener('click',()=>area.querySelectorAll('.pj').forEach(a=>aplicarTg(a,a.querySelector('[data-tg]').dataset.tg,false)));
$('tg-fechar').addEventListener('click',()=>area.querySelectorAll('.pj').forEach(a=>aplicarTg(a,a.querySelector('[data-tg]').dataset.tg,true)));
$('ficha-tg').addEventListener('click',()=>{
  const raiz=$('ficha-root'), rec=!raiz.hidden;
  raiz.hidden=rec; $('ficha-tg').textContent=rec?'Expandir minha ficha':'Recolher minha ficha'; $('ficha-tg').setAttribute('aria-expanded',rec?'false':'true');
});
