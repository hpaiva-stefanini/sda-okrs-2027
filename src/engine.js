/* ===== Configuração compartilhada: orçamentos, pontos, limites e campos ===== */
const CAMPO_FORN = {k:'f', l:'Fornecedor', ph:'Ex.: IBM, Databricks, Microsoft'};
const ABONO = [{v:'kr1', l:'KR1 Autocapacitação'}, {v:'kr2', l:'KR2 Disseminação'}];
const FRENTES = [
  { id:'kr1', titulo:'KR1 · Autocapacitação', orcamento:10, orcLider:8, minimo:5,
    itens:[
      {id:'cert4', custo:4, max:2, un:'Certificação', nome:'Certificação de alto nível', desc:'Nível profissional ou expert, US$ 200 ou mais.',
        campos:[CAMPO_FORN,{k:'n', l:'Nome da certificação', ph:'Ex.: Professional Data Engineer'}]},
      {id:'cert2', custo:2, max:4, un:'Certificação', nome:'Certificação de fornecedor estratégico', desc:'Fornecedor estratégico da SDA, nível de entrada ou intermediário.',
        campos:[CAMPO_FORN,{k:'n', l:'Nome da certificação', ph:'Ex.: Associate'}]},
      {id:'cert1', custo:1, max:4, un:'Certificação', nome:'Certificação estratégica para a área', desc:'Ex.: IA. Importante para a área, fora do grupo de fornecedores estratégicos.',
        campos:[CAMPO_FORN,{k:'n', l:'Nome da certificação', ph:'Ex.: Claude Certified Architect'}]},
      {id:'trilha', custo:1, max:4, un:'Trilha ou badge', nome:'Trilha ou badge com comprovante', desc:'Carga horária concluída com evidência.',
        campos:[CAMPO_FORN,{k:'n', l:'Nome da trilha ou badge', ph:'Ex.: Fundamentos de IA'}]},
      {id:'lab', custo:1, max:3, un:'Laboratório', nome:'Laboratório com resultado demonstrável', desc:'Critério de validação definido antes de começar.',
        campos:[{k:'t', l:'Tema do laboratório', ph:'O que será construído ou testado'}]},
      {id:'artefato', custo:3, max:1, un:'Artefato', nome:'Artefato de software documentado', desc:'Acelerador reutilizável com documentação e validação.',
        campos:[{k:'n', l:'Nome do artefato', ph:'Nome'},{k:'d', l:'O que ele faz', ph:'Em uma frase'}]}
    ]},
  { id:'kr2', titulo:'KR2 · Disseminação de conhecimento', orcamento:8, orcLider:6, minimo:4,
    itens:[
      {id:'apres', custo:3, max:2, un:'Apresentação', nome:'Apresentação elaborada', desc:'Tech Talk, Templo Jedi, Academia Jedi ou palestra, com material preparado.',
        campos:[{k:'t', l:'Tema', ph:'Tema da apresentação'},
                {k:'o', l:'Onde', sel:['Tech Talk','Templo Jedi','Academia Jedi','Palestra no cliente','Palestra externa']}]},
      {id:'video', custo:2, max:2, un:'Vídeo', nome:'Vídeo com apoio do Marketing', desc:'Roteiro, gravação e publicação com Marketing.',
        campos:[{k:'t', l:'Tema do vídeo', ph:'Tema'}]},
      {id:'pde', custo:2, max:3, un:'Artigo', nome:'Palavra do Especialista', desc:'Artigo publicado na SDA News.',
        campos:[{k:'t', l:'Tema do artigo', ph:'Tema'}]},
      {id:'wiki', custo:1, max:4, un:'Material', nome:'Wiki ou material de treinamento', desc:'Conteúdo reutilizável publicado no repositório da equipe.',
        campos:[{k:'t', l:'Tema do material', ph:'Tema'}]}
    ]}
];
const CAMPOS_ENTREGA = [
  {k:'c', l:'Cliente ou projeto', ph:'Onde será entregue'},
  {k:'r', l:'Resultado esperado', ph:'Resultado mensurável'},
  {k:'p', l:'Prazo (mês de 2027)', mes:true},
  {k:'a', l:'Abona qual KR?', sel:ABONO}
];
const KR3 = { id:'kr3', titulo:'KR3 · Entregas em cliente',
  itens:[
    {id:'ent3', credito:3, max:1, un:'Entrega', nome:'Entrega em cliente de alto impacto', desc:'Resultado mensurável e evidência validada, com impacto relevante na operação do cliente.', campos:CAMPOS_ENTREGA},
    {id:'ent2', credito:2, max:2, un:'Entrega', nome:'Entrega em cliente com resultado mensurável', desc:'Resultado demonstrável, com evidência de conclusão combinada com o líder.', campos:CAMPOS_ENTREGA}
  ]};
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmtV=(c,v)=>(c&&c.mes&&/^\d{4}-\d{2}$/.test(v))?MESES[+v.slice(5)-1]+'/'+v.slice(0,4):v;
const TODOS = FRENTES.flatMap(f=>f.itens).concat(KR3.itens);

/* ===== Estado ===== */
let CFG = null, estado = { nome:'', tema:'', objetivo:'', diario:[], qtd:{}, det:{}, base:null, hist:[] };
const q = id => estado.qtd[id]||0;
const valor = (id,i,k) => ((estado.det[id]&&estado.det[id][i]&&estado.det[id][i][k])||'').trim();
const gasto = f => f.itens.reduce((t,i)=>t+q(i.id)*i.custo,0);
const MIN_KR3_LIDER = 3;
const orc = f => CFG.lider ? f.orcLider : f.orcamento;
const camposAtivos = it => it.campos.filter(c=>!(CFG && CFG.lider && c.k==='a'));
const creditos = fid => CFG.lider ? 0 : KR3.itens.reduce((t,it)=>{ for(let i=0;i<q(it.id);i++) if(valor(it.id,i,'a')===fid) t+=it.credito; return t; },0);
const creditosTotal = () => KR3.itens.reduce((t,it)=>t+q(it.id)*it.credito,0);
const requerido = f => orc(f)-creditos(f.id);
const teto = f => f.orcamento-f.minimo;
const pad2 = n => String(n).padStart(2,'0');
const hoje = () => { const d=new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); };
const hoje27 = () => '2027-'+hoje().slice(5);
const em2027 = d => (/^\d{4}-\d{2}-\d{2}$/.test(d||'') ? '2027-'+d.slice(5) : hoje27());
const agoraISO = () => { const d=new Date(); return hoje()+'T'+pad2(d.getHours())+':'+pad2(d.getMinutes()); };
const fmtD = iso => iso ? iso.slice(8,10)+'/'+iso.slice(5,7) : '';
const fmtT = iso => iso ? iso.slice(8,10)+'/'+iso.slice(5,7)+'/'+iso.slice(0,4)+' '+iso.slice(11,16) : '';
/* Quando a unidade foi registrada e, se for outro dia, quando foi alterada */
function regUnidade(it,i){
  const u=(estado.det[it.id]||[])[i]||{};
  if(!u._c) return '';
  return u._a && u._a!==u._c ? fmtD(u._c)+' (editado em '+fmtD(u._a)+')' : fmtD(u._c);
}
const plural = (n,s,p) => n+' '+(n===1?s:p);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const itemDe = id => TODOS.find(i=>i.id===id);
const frenteDe = id => FRENTES.find(f=>f.itens.some(i=>i.id===id));
function salvar(){
  let ok=true;
  try{ localStorage.setItem(CFG.key, JSON.stringify(estado)); }catch(e){ ok=false; }
  const el=document.getElementById('f-salvo');
  if(el) el.textContent = ok ? 'Salvo automaticamente neste navegador às '+agoraISO().slice(11,16)+'. Faça um backup para guardar uma cópia em arquivo.' : 'Este navegador não está guardando a ficha (modo privado ou bloqueio). Faça o backup para não perder os dados.';
}

/* Mantém uma entrada de detalhes por unidade escolhida; descarta as das unidades removidas */
function garantirDatas(){ Object.keys(estado.det).forEach(id=>{ (estado.det[id]||[]).forEach(u=>{ if(!u) return; u._c=em2027(u._c); if(u._a) u._a=em2027(u._a); }); }); }
function sincronizar(id){
  const n=q(id); const a=estado.det[id]||(estado.det[id]=[]);
  while(a.length<n) a.push({_c:hoje27()});
  a.length=n;
  if(n===0){ delete estado.det[id]; delete estado.qtd[id]; }
}
const tituloUnidade = (it,i) => it.un+(q(it.id)>1?' '+(i+1):'');
function descUnidade(it,i){
  return camposAtivos(it).map(c=>{ const v=valor(it.id,i,c.k); return !v?'':(c.k==='a'?'abona '+v.toUpperCase():fmtV(c,v)); }).filter(Boolean).join(' · ');
}
function faltando(lista){
  let n=0;
  (lista||TODOS).forEach(it=>{ for(let i=0;i<q(it.id);i++) camposAtivos(it).forEach(c=>{ if(!valor(it.id,i,c.k)) n++; }); });
  return n;
}
/* O crédito de uma unidade cabe na KR? (teto de abono e pontos já gastos) */
function abonoBloqueado(it,i,fid){
  const f=FRENTES.find(x=>x.id===fid);
  const outros = creditos(fid) - (valor(it.id,i,'a')===fid?it.credito:0);
  const novo = outros+it.credito;
  return novo>teto(f) || gasto(f)>f.orcamento-novo;
}

/* ===== Versões e diferenças ===== */
const VAZIO = {nome:'',tema:'',objetivo:'',diario:[],qtd:{},det:{}};
const snap = () => JSON.parse(JSON.stringify({nome:estado.nome,tema:estado.tema,objetivo:estado.objetivo,diario:estado.diario,qtd:estado.qtd,det:estado.det}));
function descEm(st,it,i){
  const u=(st.det[it.id]&&st.det[it.id][i])||{};
  const t=camposAtivos(it).map(c=>{ const v=String(u[c.k]||'').trim(); return !v?'':(c.k==='a'?'abona '+v.toUpperCase():fmtV(c,v)); }).filter(Boolean).join(' · ');
  return (t||'(sem detalhes)')+(u._c?' · data '+fmtD(u._c):'');
}
const resumoTxt = s => { s=String(s||'').replace(/\s+/g,' ').trim(); return s.length>110?s.slice(0,107)+'...':s; };
function dif(base,atual){
  base=base||VAZIO; const L=[];
  [['nome','Nome'],['tema','Especialidade']].forEach(p=>{
    const a=(base[p[0]]||'').trim(), b=(atual[p[0]]||'').trim();
    if(a!==b) L.push(p[1]+': '+(a?a+' → ':'')+(b||'(vazio)'));
  });
  const ob=(base.objetivo||'').trim(), oa=(atual.objetivo||'').trim();
  if(ob!==oa) L.push(ob?(oa?'Objetivo atualizado: ':'Objetivo removido: ')+resumoTxt(oa||ob):'Objetivo definido: '+resumoTxt(oa));
  const db=base.diario||[], da=atual.diario||[];
  for(let i=0;i<Math.max(db.length,da.length);i++){
    if(i>=db.length) L.push('Diário ('+fmtD(da[i].d)+'): '+resumoTxt(da[i].t));
    else if(i>=da.length) L.push('Diário, anotação removida ('+fmtD(db[i].d)+'): '+resumoTxt(db[i].t));
    else if(db[i].t!==da[i].t||db[i].d!==da[i].d) L.push('Diário, anotação alterada ('+fmtD(da[i].d)+'): '+resumoTxt(da[i].t));
  }
  TODOS.forEach(it=>{
    const nb=base.qtd[it.id]||0, na=atual.qtd[it.id]||0;
    for(let i=0;i<Math.max(nb,na);i++){
      const rot=it.un+' '+(i+1)+' ('+it.nome+')';
      if(i>=nb) L.push('Adicionado: '+rot+' · '+descEm(atual,it,i));
      else if(i>=na) L.push('Removido: '+rot+' · '+descEm(base,it,i));
      else { const a=descEm(base,it,i), b=descEm(atual,it,i); if(a!==b) L.push('Alterado: '+rot+': '+a+' → '+b); }
    }
  });
  return L;
}
function novaEntrada(){
  let alt=dif(estado.base,snap());
  if(!alt.length){ if(estado.hist.length) return null; alt=['Versão inicial registrada.']; }
  return {t:agoraISO(), a:alt.slice(0,60).map(s=>s.slice(0,200))};
}
function histPrevisto(){ const n=novaEntrada(); return n?estado.hist.concat([n]):estado.hist.slice(); }
function registrarVersao(hp){ estado.hist=hp; estado.base=snap(); salvar(); renderHist(); }
function renderHist(){
  const alt=dif(estado.base,snap()), box=$('f-hist'); if(!box) return;
  let t='<h4 class="reg">Alterações desde a última versão</h4>';
  t += alt.length ? '<ul class="alt">'+alt.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul>'
    : '<p class="hint">'+(estado.hist.length?'Nenhuma alteração desde a versão '+estado.hist.length+'.':'Nada registrado ainda. A primeira versão é criada quando você faz o backup.')+'</p>';
  if(estado.hist.length){
    t+='<details class="vers"><summary>Versões registradas ('+estado.hist.length+')</summary>'+
      estado.hist.map((v,i)=>({v:v,i:i})).reverse().map(x=>'<div class="ver"><b>Versão '+(x.i+1)+' · '+esc(fmtT(x.v.t))+'</b><ul>'+x.v.a.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul></div>').join('')+'</details>';
  }
  box.innerHTML=t;
}
/* ===== Importação de PDF gerado por esta página ===== */
function decodificar(b64){
  try{
    const o = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if(!o || typeof o!=='object' || typeof o.q!=='object' || o.q===null) return null;
    return o;
  }catch(e){ return null; }
}
function aplicarImport(o){
  const novo={nome:String(o.n||''),tema:String(o.t||''),objetivo:String(o.o||'').slice(0,600),diario:(Array.isArray(o.j)?o.j:[]).slice(0,200).map(x=>({d:em2027(String((x&&x[0])||'')),t:String((x&&x[1])||'').slice(0,400)})).filter(x=>x.t),qtd:{},det:{},base:null,hist:[]};
  Object.keys(o.q||{}).forEach(id=>{
    const it=itemDe(id); if(!it) return;
    const n=Math.min(it.max,Math.max(0,Math.floor(+o.q[id]||0))); if(!n) return;
    novo.qtd[id]=n;
    novo.det[id]=Array.from({length:n},(_,i)=>{
      const arr=(o.d&&Array.isArray(o.d[id])&&Array.isArray(o.d[id][i]))?o.d[id][i]:[];
      const u={}; it.campos.forEach((c,ci)=>{ u[c.k]=String(arr[ci]||'').slice(0,80); });
      const dt=(o.dt&&o.dt[id]&&o.dt[id][i])||[];
      if(dt[0]) u._c=String(dt[0]); if(dt[1]) u._a=String(dt[1]);
      return u;
    });
  });
  novo.hist=Array.isArray(o.h)?o.h.map(v=>({t:String((v&&v.t)||''),a:(v&&Array.isArray(v.a)?v.a:[]).map(String)})):[];
  estado=novo; estado.base=snap();
}

/* ===== Render ===== */
const $ = id => document.getElementById(id);
function blocosUnidades(it){
  let h='';
  for(let i=0;i<q(it.id);i++){
    h += '<div class="unit"><h5>'+esc(tituloUnidade(it,i))+(regUnidade(it,i)?' <span class="dt">'+esc(regUnidade(it,i))+'</span>':'')+'</h5><div class="fields">'+
      camposAtivos(it).map(c=>{
        const fid='d-'+it.id+'-'+i+'-'+c.k, v=valor(it.id,i,c.k);
        const attrs='id="'+fid+'" data-id="'+it.id+'" data-i="'+i+'" data-k="'+c.k+'"';
        let ctl;
        if(c.sel){
          const ops=c.sel.map(o=>typeof o==='string'?{v:o,l:o}:o);
          ctl='<select '+attrs+'><option value="">Escolha</option>'+ops.map(o=>{
            const dis = c.k==='a' && o.v!==v && abonoBloqueado(it,i,o.v);
            return '<option value="'+esc(o.v)+'"'+(o.v===v?' selected':'')+(dis?' disabled':'')+'>'+esc(o.l)+(dis?' (sem espaço)':'')+'</option>';
          }).join('')+'</select>';
        } else {
          ctl = c.mes ? '<input type="month" '+attrs+' min="2027-01" max="2027-12" value="'+esc(/^2027-\d{2}$/.test(v)?v:'')+'">' : '<input type="text" '+attrs+' maxlength="80" placeholder="'+esc(c.ph||'')+'" value="'+esc(v)+'" autocomplete="off">';
        }
        return '<label for="'+fid+'">'+esc(c.l)+ctl+'</label>';
      }).join('')+'<label for="d-'+it.id+'-'+i+'-_c" class="datafield">Data do item<input type="date" min="2027-01-01" max="2027-12-31" id="d-'+it.id+'-'+i+'-_c" data-id="'+it.id+'" data-i="'+i+'" data-k="_c" value="'+esc(((estado.det[it.id]||[])[i]||{})._c||hoje27())+'"></label></div></div>';
  }
  return h;
}
const ICON = {
  kr1:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  kr2:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  kr3:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  certificador:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  construtor:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  comunicador:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  executor:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  polivalente:'<path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.2L12 17.2 6.5 20.1l1-6.2L3 9.5l6.3-.9z"/>',
  formacao:'<path d="M12 21V11"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 14c0-3-2-5-6-5 0 3 2 5 6 5z"/>'
};
const svg = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICON[n]+'</svg>';
const tier = n => n>=3?'ouro':n===2?'prata':'bronze';
const TIER_ROTULO = {ouro:'Ouro', prata:'Prata', bronze:'Bronze'};
const ARQ = {
  formacao:['Em formação','Escolha itens para definir o seu perfil.'],
  certificador:['Certificador','Foco em credenciais e certificações.'],
  construtor:['Construtor','Foco em laboratórios, trilhas e artefatos.'],
  comunicador:['Comunicador','Foco em compartilhar conhecimento.'],
  executor:['Executor','Foco em entregas no cliente.'],
  polivalente:['Polivalente','Perfil equilibrado entre as frentes.']
};
/* Arquétipo: a frente com mais peso nas escolhas (empate próximo = polivalente) */
function arquetipo(){
  const pts = id => q(id)*itemDe(id).custo;
  const sc=[['certificador',pts('cert4')+pts('cert2')+pts('cert1')],
            ['construtor',pts('artefato')+pts('lab')+pts('trilha')],
            ['comunicador',gasto(FRENTES[1])],
            ['executor',creditosTotal()*1.5]].sort((a,b)=>b[1]-a[1]);
  if(sc[0][1]===0) return 'formacao';
  if(sc[0][1]-sc[1][1]<=1) return 'polivalente';
  return sc[0][0];
}
/* Progresso da ficha: pontos gastos, campos preenchidos, nome e, para o líder, o mínimo da KR3 */
function progresso(){
  const p=FRENTES.map(f=>Math.min(1,gasto(f)/Math.max(1,requerido(f))));
  const tot=TODOS.reduce((t,it)=>t+q(it.id)*camposAtivos(it).length,0);
  p.push(tot?(tot-faltando())/tot:0);
  p.push((estado.nome||'').trim()?1:0);
  if(CFG.lider) p.push(Math.min(1,creditosTotal()/MIN_KR3_LIDER));
  return Math.round(p.reduce((a,b)=>a+b,0)/p.length*100);
}
const anterior={};
function atributo(icone,nome,g,r,ok,pop,sub,pct){
  return '<div class="attr'+(ok?' ok':'')+'"><div class="attr-top">'+svg(icone)+'<span>'+esc(nome)+'</span>'+(ok?'<span class="selo'+(pop?' pop':'')+'">Completo</span>':'')+'</div>'+
    '<div class="attr-num"><b>'+g+'</b>'+(r!==null?'<span>/ '+r+'</span>':'<span>créditos</span>')+'</div>'+
    (pct!==null?'<div class="bar"><i style="width:'+pct+'%"></i></div>':'')+
    '<div class="attr-sub">'+sub+'</div></div>';
}
function renderTopo(){
  const a=ARQ[arquetipo()], k=arquetipo(), p=progresso();
  let attrs='';
  FRENTES.forEach(f=>{
    const g=gasto(f), r=requerido(f), ok=g===r, ab=creditos(f.id);
    const pop=ok&&!anterior[f.id]; anterior[f.id]=ok;
    attrs+=atributo(f.id,f.titulo.split(' · ')[1],g,r,ok,pop,ab?'Total '+orc(f)+' menos '+ab+' abonados pela KR3':'Total de '+orc(f)+' pontos',Math.min(100,Math.round(g/Math.max(1,r)*100)));
  });
  const cr=creditosTotal();
  if(CFG.lider){
    const ok=cr>=MIN_KR3_LIDER, pop=ok&&!anterior.kr3; anterior.kr3=ok;
    attrs+=atributo('kr3','Entregas em cliente',cr,MIN_KR3_LIDER,ok,pop,'Obrigatória · mínimo de '+MIN_KR3_LIDER+' pontos',Math.min(100,Math.round(cr/MIN_KR3_LIDER*100)));
  } else {
    attrs+=atributo('kr3','Entregas em cliente',cr,null,false,false,cr?'Abonam KR1: '+creditos('kr1')+' · KR2: '+creditos('kr2'):'Opcional · abate pontos da KR1 ou da KR2',null);
  }
  $('f-topo').innerHTML=
    '<div class="topo"><div class="arq">'+svg(k)+'<div><small>Arquétipo</small><b>'+esc(a[0])+'</b><span>'+esc(a[1])+'</span></div></div>'+
    '<div class="prog"><div class="row"><span>Progresso da ficha</span><span>'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div>'+
    '<div class="attr-sub">'+(p===100?'Pronta para o backup e o envio ao líder.':'Gaste os pontos, preencha os detalhes e informe o seu nome.')+'</div></div></div>'+
    '<div class="attrs">'+attrs+'</div>';
}
function cartao(it,f){
  const n=q(it.id), val=f?it.custo:it.credito, t=tier(val);
  const podeMais = f ? (n<it.max && it.custo<=requerido(f)-gasto(f)) : n<it.max;
  const slots=Array.from({length:it.max},(_,k)=>'<span class="slot'+(k<n?' on':'')+'"></span>').join('');
  const el=document.createElement('div'); el.className='item tier-'+t+(n>0?' picked':'');
  el.innerHTML =
    '<div class="cost"><b>'+val+'</b><small>'+(f||CFG.lider?'PTS':'CRÉD.')+'</small></div>'+
    '<div class="info"><h4>'+esc(it.nome)+' <span class="tier">'+TIER_ROTULO[t]+'</span></h4><p class="d">'+esc(it.desc)+'</p>'+
    '<div class="slots" role="img" aria-label="'+n+' de '+it.max+' espaços usados">'+slots+'<em>'+n+'/'+it.max+'</em></div></div>'+
    '<div class="step"><button type="button" data-a="-" data-id="'+it.id+'" aria-label="Remover '+esc(it.nome)+'"'+(n===0?' disabled':'')+'>−</button>'+
    '<output aria-live="polite">'+n+'</output>'+
    '<button type="button" data-a="+" data-id="'+it.id+'" aria-label="Adicionar '+esc(it.nome)+'"'+(podeMais?'':' disabled')+'>+</button></div>'+
    (n>0?'<div class="units">'+blocosUnidades(it)+'</div>':'');
  return el;
}
function renderCols(){
  const cols=$('f-cols'); cols.innerHTML='';
  FRENTES.forEach(f=>{
    const g=gasto(f), req=requerido(f), resta=req-g, ab=creditos(f.id);
    const col=document.createElement('div'); col.className='col';
    const st = g===0?['zero','Nada gasto']:resta===0?['ok','Completo']:['low','Faltam '+plural(resta,'ponto','pontos')];
    col.innerHTML =
      '<div class="col-head"><h3>'+svg(f.id)+esc(f.titulo)+'</h3><span class="status '+st[0]+'">'+st[1]+'</span></div>'+
      '<div class="hint">'+(ab?'Total de '+orc(f)+' pontos, abatidos em '+ab+' pela KR3. ':'Total de '+orc(f)+' pontos. ')+'Gaste todos.</div>'+
      '<div class="items"></div>';
    cols.appendChild(col);
    const box=col.querySelector('.items');
    f.itens.forEach(it=>box.appendChild(cartao(it,f)));
  });
}
function renderKr3(){
  const n=KR3.itens.reduce((t,i)=>t+q(i.id),0), cr=creditosTotal();
  const box=$('f-kr3');
  let st, hint;
  if(CFG.lider){
    const ok=cr>=MIN_KR3_LIDER;
    st=[ok?'ok':'low', ok?'Completa':'Obrigatória'];
    hint='A KR3 é obrigatória para o líder e não substitui pontos da KR1 nem da KR2. Some ao menos '+MIN_KR3_LIDER+' pontos ('+cr+' até agora) e preencha todos os campos.';
  } else {
    const livres=cr-creditos('kr1')-creditos('kr2');
    st=n>0?['ok','Escolhida']:['zero','Opcional'];
    hint='A KR3 é opcional. Se escolher, preencha todos os campos e marque se cada entrega abate pontos da KR1 ou da KR2. Cada crédito abate 1 ponto. Máximo de '+teto(FRENTES[0])+' créditos na KR1 e '+teto(FRENTES[1])+' na KR2.'+(livres>0?' <strong class="faltou">Falta marcar o abono de '+plural(livres,'crédito','créditos')+'.</strong>':'');
  }
  box.innerHTML='<div class="col-head"><h3>'+svg('kr3')+esc(KR3.titulo)+'</h3><span class="status '+st[0]+'">'+st[1]+'</span></div><div class="hint">'+hint+'</div><div class="items"></div>';
  const itens=box.querySelector('.items');
  KR3.itens.forEach(it=>itens.appendChild(cartao(it,null)));
}
function renderResumo(){
  const partes = FRENTES.concat([KR3]).map(f=>{
    const kr3=f===KR3;
    const linhas = f.itens.filter(i=>q(i.id)>0).map(i=>{
      let us='';
      for(let k=0;k<q(i.id);k++){
        const d=descUnidade(i,k);
        us += '<li>'+esc(tituloUnidade(i,k))+': '+(d?esc(d):'<span class="faltou">preencher detalhes</span>')+(regUnidade(i,k)?' <span class="dt">· '+esc(regUnidade(i,k))+'</span>':'')+'</li>';
      }
      const pts = kr3 ? q(i.id)*i.credito+(CFG.lider?' pts':' créd.') : q(i.id)*i.custo+' pts';
      return '<li><strong>'+q(i.id)+'× '+esc(i.nome)+'</strong> ('+pts+')<ul>'+us+'</ul></li>';
    }).join('');
    const cab = kr3 ? esc(f.titulo)+' · '+creditosTotal()+(CFG.lider?'/mínimo '+MIN_KR3_LIDER+' pontos':' créditos') : esc(f.titulo)+' · '+gasto(f)+'/'+requerido(f);
    return '<div><h4>'+cab+'</h4>'+(linhas?'<ul class="res">'+linhas+'</ul>':'<span class="hint">'+(kr3&&!CFG.lider?'Não escolhida (opcional).':'Nenhum item escolhido ainda.')+'</span>')+'</div>';
  });
  $('f-sumgrid').innerHTML = partes.join('');
  $('f-texto').value = montarTexto();
  renderHist();
}
/* Código da ficha (versão 3): dados em base64 para o líder consolidar; terminador ~ */
function objFicha(comHist,histPar){
  const q2={}, d={}, dt={};
  TODOS.forEach(it=>{
    if(q(it.id)>0){
      q2[it.id]=q(it.id);
      d[it.id]=Array.from({length:q(it.id)},(_,i)=>it.campos.map(c=>valor(it.id,i,c.k).slice(0,80)));
      dt[it.id]=Array.from({length:q(it.id)},(_,i)=>{ const u=(estado.det[it.id]||[])[i]||{}; return [u._c||'',u._a||'']; });
    }
  });
  const obj={v:4,l:CFG.lider?1:0,n:(estado.nome||'').trim(),t:(estado.tema||'').trim(),o:(estado.objetivo||'').trim(),j:estado.diario.map(x=>[x.d,x.t]),q:q2,d:d,dt:dt};
  if(comHist) obj.h=histPar||estado.hist;
  return obj;
}
const codificar = obj => 'OKR27:'+btoa(unescape(encodeURIComponent(JSON.stringify(obj))))+'~';
function codigo(comHist,histPar){ return codificar(objFicha(comHist,histPar)); }
function nomeBackup(){
  const slug=(estado.nome||'').trim().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'SemNome';
  return 'Backup-OKR-2027-'+(CFG.lider?'Lider-':'')+slug+'.json';
}
function baixarArquivo(nome,texto){
  const blob=new Blob([texto],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=nome; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000);
}
/* arquivo de backup -> objeto da ficha (ou null) */
function lerBackup(texto){
  try{
    const j=JSON.parse(texto);
    const o=j && j.formato==='okr27-backup' ? j.ficha : null;
    return (o && typeof o==='object' && o.q && typeof o.q==='object') ? o : null;
  }catch(e){ return null; }
}
function montarTexto(){
  const L = ['FICHA DE OKRs 2027'+(CFG.lider?' (LÍDER)':''),'Nome: '+(estado.nome||'(não informado)'),'Área: '+(estado.tema||'(não informada)'),''];
  if((estado.objetivo||'').trim()) L.push('Objetivo para 2027: '+estado.objetivo.trim(),'');
  if(estado.diario.length){ L.push('Diário do personagem:'); estado.diario.forEach(x=>L.push('  - '+fmtD(x.d)+': '+x.t)); L.push(''); }
  FRENTES.concat([KR3]).forEach(f=>{
    const kr3=f===KR3;
    if(kr3) L.push(CFG.lider ? f.titulo+' — '+creditosTotal()+' pontos (mínimo '+MIN_KR3_LIDER+'; não abona KR1 nem KR2) (obrigatória)' : f.titulo+' — '+creditosTotal()+' créditos (KR1: '+creditos('kr1')+', KR2: '+creditos('kr2')+') (opcional)');
    else { const g=gasto(f), r=requerido(f); L.push(f.titulo+' — '+g+'/'+r+' pontos'+(creditos(f.id)?' ('+orc(f)+' menos '+creditos(f.id)+' abonados pela KR3)':'')+(g===r?' (completo)':' (INCOMPLETO)')); }
    const its=f.itens.filter(i=>q(i.id)>0);
    if(!its.length) L.push('  - nenhum item');
    its.forEach(i=>{
      L.push('  - '+q(i.id)+'x '+i.nome+' ('+(kr3?q(i.id)*i.credito+(CFG.lider?' pts':' créditos'):q(i.id)*i.custo+' pts')+')');
      for(let k=0;k<q(i.id);k++) L.push('      '+tituloUnidade(i,k)+': '+(descUnidade(i,k)||'(sem detalhes)')+(regUnidade(i,k)?' ['+regUnidade(i,k)+']':''));
    });
    L.push('');
  });
  L.push('Código da ficha (para o painel do líder):');
  L.push(codigo(false));
  return L.join('\n').trim();
}
function renderDiario(){
  const el=document.getElementById('f-diario'); if(!el) return;
  el.innerHTML = estado.diario.length ? '<ol class="dia-lista">'+estado.diario.map((x,i)=>'<li><div class="dia-data"><b>'+esc(x.d.slice(8,10))+'</b><small>'+esc(MESES[+x.d.slice(5,7)-1]||'')+'</small></div><p>'+esc(x.t)+'</p><button type="button" class="btn ghost mini" data-del="'+i+'" aria-label="Remover anotação de '+esc(fmtD(x.d))+'">Remover</button></li>').join('')+'</ol>' : '<p class="hint">Nenhuma anotação ainda.</p>';
}
function atualizar(){ garantirDatas(); renderDiario(); renderTopo(); renderCols(); renderKr3(); renderResumo(); salvar(); }

/* Pendências que impedem o PDF e avisos que só alertam */
function bloqueios(){
  const b=[];
  if(!(estado.nome||'').trim()) b.push('Escreva o seu nome.');
  const n3=KR3.itens.reduce((t,i)=>t+q(i.id),0);
  if(CFG.lider && creditosTotal()<MIN_KR3_LIDER) b.push('A KR3 é obrigatória: some ao menos '+MIN_KR3_LIDER+' pontos em entregas.');
  if(n3>0){
    if(faltando(KR3.itens)>0) b.push(CFG.lider?'Preencha todos os campos das entregas da KR3.':'Preencha todos os campos das entregas da KR3, inclusive a qual KR cada uma abona.');
  }
  return b;
}
function avisos(){
  const a=[];
  if(!FRENTES.every(f=>gasto(f)===requerido(f))) a.push('ainda há pontos sem gastar');
  const n=faltando(FRENTES.flatMap(f=>f.itens)); if(n) a.push(plural(n,'campo sem preencher','campos sem preencher'));
  return a.length?' Atenção: '+a.join(' e ')+'.':'';
}

/* ===== PDF ===== */
function iniciarFicha(opts){
  CFG = opts;
  try { const s = JSON.parse(localStorage.getItem(CFG.key)||'null'); if(s && typeof s==='object' && s.qtd && s.det) estado = Object.assign(estado, s); } catch(e){}
  if(!Array.isArray(estado.hist)) estado.hist=[];
  if(!Array.isArray(estado.diario)) estado.diario=[];
  if(typeof estado.objetivo!=='string') estado.objetivo='';
  $(CFG.root).innerHTML =
    '<div class="sheet"><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>'+
      '<div class="sheet-head"><span class="kick">Ficha de personagem · Ciclo 2027'+(CFG.lider?' · Líder':'')+'</span><h3>'+esc(CFG.titulo)+'</h3>'+
        '<label class="f" for="f-nome">Personagem<input type="text" id="f-nome" autocomplete="off" placeholder="Seu nome"></label>'+
        '<label class="f" for="f-tema">Especialidade<input type="text" id="f-tema" autocomplete="off" placeholder="Ex.: Governança de Dados"></label>'+
        '<label class="f obj" for="f-obj">Meu objetivo para 2027 · a história inicial do personagem<textarea id="f-obj" maxlength="600" rows="3" placeholder="O que você quer conquistar em 2027 e por quê? Ex.: virar referência em Databricks, então vou priorizar duas certificações de alto nível do fornecedor."></textarea></label></div>'+
      '<div id="f-topo"></div>'+
      '<div class="cols" id="f-cols"></div>'+
      '<div class="kr3" id="f-kr3"></div>'+
      '<div class="summary"><h4 class="reg">Registro do personagem</h4><div class="sumgrid" id="f-sumgrid"></div><div class="diario"><h4 class="reg">Diário do personagem</h4><p class="hint">Registre ao longo do ano o que mudou e por que, ligando cada anotação aos pontos que você distribuiu. Ex.: "Troquei a certificação de Databricks pela da AWS porque o cliente mudou de nuvem."</p><div id="f-diario"></div>'+
        '<div class="novo"><label for="f-dia-txt">Nova anotação <small>(a data de hoje é registrada automaticamente)</small></label><textarea id="f-dia-txt" maxlength="400" rows="3" placeholder="O que mudou ou o que você concluiu, e por quê"></textarea><div class="novo-acoes"><button type="button" class="btn" id="f-dia-add">Adicionar ao diário</button></div></div></div><div id="f-hist" class="hist"></div>'+
        '<p id="f-salvo" class="hint"></p><div class="actions"><button type="button" class="btn" id="f-backup">Fazer backup</button>'+
        '<button type="button" class="btn ghost" id="f-imp">Importar backup</button><input type="file" id="f-arq" accept="application/json,.json" hidden>'+
        '<button type="button" class="btn ghost" id="f-copiar">Copiar resumo</button>'+
        (CFG.extra?'<button type="button" class="btn ghost" id="f-extra">'+esc(CFG.extra.rotulo)+'</button>':'')+
        '<button type="button" class="btn ghost" id="f-limpar">Zerar ficha</button>'+
        '<span id="f-msg" role="status"></span></div><div id="f-conf" class="conf" hidden></div>'+
        '<details class="od"><summary>Como funciona o backup</summary><ol>'+
        '<li>A ficha é guardada automaticamente neste navegador, neste computador.</li>'+
        '<li><b>Fazer backup</b> baixa um arquivo <code>.json</code> com a ficha, as datas e o histórico. Guarde-o onde quiser, por exemplo no OneDrive.</li>'+
        '<li>Para enviar ao líder, mande esse arquivo. Para voltar a editar em outro computador, use <b>Importar backup</b>.</li>'+
        '</ol></details>'+
        '<details class="fb"><summary>Ver o texto do resumo</summary><textarea id="f-texto" readonly aria-label="Resumo da ficha para copiar"></textarea></details></div>'+
    '</div>';
  const nome=$('f-nome'), tema=$('f-tema'), msg=$('f-msg'), texto=$('f-texto');
  const obj=$('f-obj'); nome.value=estado.nome; tema.value=estado.tema; obj.value=estado.objetivo;
  nome.addEventListener('input',()=>{estado.nome=nome.value;renderTopo();renderResumo();salvar();});
  tema.addEventListener('input',()=>{estado.tema=tema.value;renderResumo();salvar();});
  obj.addEventListener('input',()=>{ estado.objetivo=obj.value; renderResumo(); salvar(); });
  $('f-dia-add').addEventListener('click',()=>{
    const t=$('f-dia-txt').value.trim(); if(!t){ msg.textContent='Escreva a anotação antes de adicionar ao diário.'; $('f-dia-txt').focus(); return; }
    estado.diario.push({d:hoje27(),t:t.slice(0,400)});
    $('f-dia-txt').value=''; msg.textContent='Anotação adicionada ao diário.';
    renderDiario(); renderResumo(); salvar();
  });
  $('f-diario').addEventListener('click',e=>{
    const b=e.target.closest('button[data-del]'); if(!b) return;
    estado.diario.splice(+b.dataset.del,1); renderDiario(); renderResumo(); salvar();
  });

  const raiz=$(CFG.root);
  raiz.addEventListener('click',e=>{
    const b=e.target.closest('button[data-id]'); if(!b) return;
    const id=b.dataset.id, it=itemDe(id), f=frenteDe(id), n=q(id);
    if(b.dataset.a==='+'){
      const cabe = f ? (n<it.max && it.custo<=requerido(f)-gasto(f)) : n<it.max;
      if(cabe) estado.qtd[id]=n+1;
    }
    if(b.dataset.a==='-' && n>0) estado.qtd[id]=n-1;
    sincronizar(id);
    atualizar();
    const foco=raiz.querySelector('button[data-id="'+id+'"][data-a="'+b.dataset.a+'"]:not(:disabled)')||raiz.querySelector('button[data-id="'+id+'"]:not(:disabled)');
    if(foco) foco.focus();
  });
  raiz.addEventListener('input',e=>{
    const t=e.target; if(!t.dataset || t.dataset.k===undefined) return;
    const a=estado.det[t.dataset.id]; if(!a) return;
    const u=(a[+t.dataset.i]||(a[+t.dataset.i]={})); if(t.dataset.k==='p' && t.type==='month' && !/^2027-(0[1-9]|1[0-2])$/.test(t.value)){ t.value=''; } if(t.dataset.k==='_c'){ u._c=/^2027-\d{2}-\d{2}$/.test(t.value)?t.value:hoje27(); if(t.value!==u._c) t.value=u._c; } else { u[t.dataset.k]=t.value; if(!u._c) u._c=hoje27(); u._a=hoje27(); }
    if(t.dataset.k==='a'){ const fid=t.id; atualizar(); const x=$(fid); if(x) x.focus(); }
    else { renderTopo(); renderResumo(); salvar(); }
  });
  $('f-copiar').addEventListener('click',async()=>{
    try{ await navigator.clipboard.writeText(texto.value); msg.textContent='Resumo copiado.'+avisos(); }
    catch(e){ texto.closest('details').open=true; texto.focus(); texto.select(); msg.textContent='Não foi possível copiar sozinho. O texto está selecionado: use Ctrl+C.'+avisos(); }
  });
  $('f-limpar').addEventListener('click',()=>{
    estado={nome:'',tema:'',objetivo:'',diario:[],qtd:{},det:{},base:null,hist:[]}; nome.value=''; tema.value=''; obj.value=''; msg.textContent='Ficha zerada.'; atualizar();
  });
  if(CFG.extra) $('f-extra').addEventListener('click',()=>{ msg.textContent=CFG.extra.fn(codigo(true,histPrevisto()))||''; });

  const vazia=()=>!Object.keys(estado.qtd).length && !(estado.nome||'').trim() && !(estado.tema||'').trim() && !estado.hist.length;
  const conf=$('f-conf');
  function concluirImport(o){
    aplicarImport(o); nome.value=estado.nome; tema.value=estado.tema; obj.value=estado.objetivo; conf.hidden=true; conf.innerHTML='';
    atualizar();
    msg.textContent='Ficha importada, com '+plural(estado.hist.length,'versão','versões')+' no histórico. Altere o que precisar e faça um novo backup para registrar a nova versão.';
  }
  $('f-backup').addEventListener('click',()=>{
    if(!(estado.nome||'').trim()){ msg.textContent='Escreva o seu nome para nomear o backup.'; nome.focus(); return; }
    try{
      const hp=histPrevisto(), nova=hp.length>estado.hist.length;
      baixarArquivo(nomeBackup(), JSON.stringify({formato:'okr27-backup',v:1,criadoEm:agoraISO(),ficha:objFicha(true,hp)},null,1));
      registrarVersao(hp);
      msg.textContent='Backup baixado: '+nomeBackup()+(nova?' (versão '+hp.length+' registrada)':'')+'.'+(CFG.lider?'':' Envie esse arquivo ao seu líder.')+avisos();
    }catch(e){ msg.textContent='Não foi possível gerar o backup. Use "Copiar resumo" como alternativa.'; }
  });
  $('f-imp').addEventListener('click',()=>$('f-arq').click());
  $('f-arq').addEventListener('change',async e=>{
    const f=e.target.files&&e.target.files[0]; e.target.value=''; if(!f) return;
    let o=null;
    try{ o=lerBackup(await f.text()); }catch(x){ o=null; }
    if(!o){ msg.textContent='Este arquivo não é um backup desta ficha. Escolha um arquivo .json gerado por "Fazer backup".'; return; }
    if(!!o.l!==!!CFG.lider){ msg.textContent=o.l?'Este backup é de uma ficha de líder. Importe-o na ficha do líder.':'Este backup é de uma ficha do time. Importe-o na ficha do time.'; return; }
    if(vazia()){ concluirImport(o); return; }
    conf.hidden=false;
    conf.innerHTML='<p>Importar este backup substitui a ficha que está na tela. Substituir?</p><div class="actions"><button type="button" class="btn" id="f-conf-sim">Substituir</button><button type="button" class="btn ghost" id="f-conf-nao">Cancelar</button></div>';
    $('f-conf-sim').addEventListener('click',()=>concluirImport(o));
    $('f-conf-nao').addEventListener('click',()=>{ conf.hidden=true; conf.innerHTML=''; msg.textContent='Importação cancelada.'; });
  });
  atualizar();
}
