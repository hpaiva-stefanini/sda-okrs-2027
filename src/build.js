const fs=require('fs'), path=require('path');
const R=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n');
const svg0=n=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>';
const engine=R('engine.js');
const FAV='<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,'+fs.readFileSync(path.join(__dirname,'favicon.svg')).toString('base64')+'">\n<link rel="icon" type="image/png" sizes="128x128" href="data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'favicon.png')).toString('base64')+'">';
const comIcone=h=>h.replace('</title>',()=>'</title>\n'+FAV);
let css=R('shared.css').replace('#msg{','#msg,#f-msg{');
css+=`

#f-print-view{display:none}
#f-print-view.on{display:block;position:fixed;inset:0;z-index:99999;background:#fff;color:#111;overflow:auto;font:14px/1.5 system-ui,Segoe UI,Arial,sans-serif}
.p-bar{position:sticky;top:0;display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#eef2f7;border-bottom:1px solid #cbd5e1}
.p-bar span{font-size:.85rem;color:#334155}
.p-doc{max-width:860px;margin:0 auto;padding:18px 24px 40px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p-head{display:flex;justify-content:space-between;align-items:center;gap:16px;background:#14213d;color:#fff;border-radius:10px;padding:16px 20px;border-bottom:4px solid #0b6e6e}
.p-head small{font-size:.68rem;letter-spacing:.14em;color:#4fd1c5}.p-head h1{margin:2px 0;font-size:1.55rem;color:#fff;letter-spacing:.01em}.p-who{margin:0;color:#dbe4f3}
.p-arq{display:flex;align-items:center;gap:10px;text-align:left;border:1px solid #4fd1c5;border-radius:8px;padding:8px 12px;max-width:260px}
.p-arq svg{width:34px;height:34px;stroke:#4fd1c5;fill:none;stroke-width:1.7;flex:none}.p-arq small{display:block;color:#4fd1c5}.p-arq b{display:block;color:#fff}.p-arq span{font-size:.78rem;color:#c3cde0}
.p-prog{margin:12px 0 4px;font-size:.8rem;color:#475569}
.p-bar2{height:7px;background:#e2e8f0;border-radius:4px;overflow:hidden;margin:4px 0}.p-bar2 u{display:block;height:100%;background:#0b6e6e}
.p-attrs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0 6px}
.p-attr{border:1px solid #cbd5e1;border-top:3px solid #0b6e6e;border-radius:8px;padding:9px 11px;background:#f8fafc}.p-attr.ok{border-top-color:#18794e;background:#eefaf3}
.p-attr small{display:block;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:#475569}.p-attr b{font-size:1.7rem;color:#14213d;line-height:1.1}.p-attr b i{font-size:.9rem;font-style:normal;color:#64748b;font-weight:500}.p-attr em{font-style:normal;font-size:.72rem;color:#64748b}
.p-sec{margin-top:16px;break-inside:avoid-page}.p-doc h3{font-size:1rem;margin:0 0 8px;color:#14213d;border-bottom:2px solid #0b6e6e;padding-bottom:3px}
.p-flag{font-size:.65rem;border:1px solid #b7791f;color:#b7791f;border-radius:10px;padding:1px 7px;margin-left:6px;vertical-align:middle}
.p-card{display:flex;gap:12px;border:1px solid #cbd5e1;border-left:4px solid #b7791f;border-radius:8px;padding:8px 12px;margin:0 0 8px;break-inside:avoid;background:#fff}
.p-card.t-prata{border-left-color:#94a3b8}.p-card.t-bronze{border-left-color:#b4793f}.p-card.t-ouro{border-left-color:#d4a017}
.p-cost{flex:none;width:46px;text-align:center;background:#14213d;color:#fff;border-radius:6px;padding:4px 0;align-self:flex-start}.p-cost b{display:block;font-size:1.25rem;line-height:1.1}.p-cost small{font-size:.58rem;letter-spacing:.08em;color:#4fd1c5}
.p-info h4{margin:0 0 3px;font-size:.92rem}.p-tier{font-size:.68rem;font-weight:500;color:#64748b;margin-left:4px}.p-info ul{margin:2px 0 0;padding-left:1.1em;font-size:.84rem}
.p-mut{color:#64748b;font-weight:400}.p-ver{margin:6px 0}.p-ver ul{margin:2px 0 4px;padding-left:1.2em;font-size:.82rem}
.p-cod{margin-top:22px;font:8.5px/1.3 monospace;word-break:break-all;color:#64748b}.p-foot{font-size:.72rem;color:#94a3b8;margin:4px 0 0}
@media print{
  body.imprimindo>*:not(#f-print-view){display:none!important}
  #f-print-view.on{position:static;overflow:visible}
  .p-bar{display:none}.p-doc{max-width:none;padding:0}
}
.od{margin-top:12px;font-size:.9rem}.od summary{cursor:pointer;color:var(--accent)}.od ol{margin:8px 0;padding-left:1.3em}.od code{background:var(--accent-soft);padding:1px 6px;border-radius:4px;word-break:break-all}
.sheet-head .obj{grid-column:1/-1}
.sheet-head textarea{background:#0f1830;color:#f4f6fb;border:1px solid #3c4a6b;border-radius:8px;min-height:84px;font:400 .95rem/1.5 var(--body);text-transform:none;letter-spacing:0;padding:10px 12px;resize:vertical}
.sheet-head textarea:focus-visible{outline-color:#7be0d6}
.krs-item{margin-top:12px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.krs-item h6{margin:0 0 6px;font:700 .75rem var(--display);letter-spacing:.08em;text-transform:uppercase;color:var(--ink)}
.krs-item .krprog{font:500 .72rem var(--body);letter-spacing:0;text-transform:none;color:var(--muted);margin-left:6px}
.krhint{margin:0 0 8px;font-size:.8rem;color:var(--muted)}
.krl{list-style:none;margin:0 0 8px;padding:0;display:grid;gap:8px}
.kr-li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:6px 8px;align-items:start}
.kr-li .kn{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--accent-soft);color:var(--accent);font:700 .75rem var(--display)}
.kr-li input.krt,.kr-li input.krp{font-size:.9rem;padding:7px 10px;width:100%;min-width:0}
.kr-li .kn{margin-top:4px}
.kr-extra{grid-column:2;display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.kr-extra .krp{width:auto;flex:0 1 170px}
.kr-li .krc input{width:auto;margin:0}
.kr-li .krc{display:flex;flex-direction:row;align-items:center;gap:5px;font-size:.8rem;color:var(--muted);white-space:nowrap}
.kr-li.feita input.krt{text-decoration:line-through;opacity:.75}.kr-li.feita .kn{background:var(--good);color:#fff}
.krres{margin:2px 0 4px;padding-left:1.2em;list-style:none;font-size:.88rem;color:var(--muted)}.krres li.feita{text-decoration:line-through;opacity:.8}
.unit.travada .fields input:disabled,.unit.travada .fields select:disabled,.unit.cancelada .fields input:disabled,.unit.cancelada .fields select:disabled,.krs-item input:disabled{opacity:.8;cursor:not-allowed}
.selo-trav,.selo-canc{display:inline-block;font:700 .6rem/1 var(--display);letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:3px 8px;margin-left:6px;vertical-align:middle}
.selo-trav{color:var(--muted);border:1px solid var(--line)}
.selo-canc{color:#fff;background:var(--bad);border:1px solid var(--bad)}
.unit.cancelada{border-top:2px solid var(--bad);background:color-mix(in srgb,var(--bad) 9%,transparent);border-radius:8px;padding:10px}
.unit.cancelada .fields,.unit.cancelada .krs-item{text-decoration:line-through;text-decoration-color:var(--bad)}
.unit.cancelada h5{color:var(--bad)}
.unit-acoes{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}
.unit-acoes .hint{margin:0;font-size:.8rem}
button.danger{color:var(--bad);border-color:var(--bad)}button.danger:hover:not(:disabled){background:var(--bad);color:#fff}
.res li.canc,.krres li.canc,.its li.canc{color:var(--bad);text-decoration:line-through}
.diario{margin:16px 0}
.dia-lista{list-style:none;margin:10px 0;padding:0;display:grid;gap:8px}
.dia-lista li{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:8px;padding:10px 12px;background:var(--surface)}
.dia-data{flex:none;width:46px;text-align:center;background:#14213d;color:#fff;border-radius:6px;padding:4px 0}
.dia-data b{display:block;font:700 1.15rem/1.1 var(--display)}.dia-data small{font:600 .6rem/1 var(--display);letter-spacing:.1em;text-transform:uppercase;color:#7be0d6}
.dia-lista p{flex:1;margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
.btn.mini{padding:2px 8px;font-size:.75rem;flex:none}
.diario .novo{display:grid;gap:6px;margin-top:12px}
.diario .novo label{font:600 .75rem/1.2 var(--display);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.diario .novo label small{text-transform:none;letter-spacing:0;font:400 .78rem/1.2 var(--body)}
.diario .novo textarea{width:100%;min-height:84px;font:400 .95rem/1.5 var(--body);resize:vertical}
.diario .novo-acoes{display:flex;justify-content:flex-end}
.datafield input{font:inherit}
.hist{margin-top:18px}.hist .reg{margin:0 0 6px;font-size:.95rem}
.hist .alt,.hist .ver ul,.vers .ver ul{margin:4px 0 8px;padding-left:1.2em;font-size:.9rem}
.hist .vers,.vers{margin-top:8px;font-size:.9rem}.vers summary{cursor:pointer;color:var(--accent,#0f766e)}
.vers .ver{margin:8px 0 0}.dt{font-size:.78rem;color:var(--muted);font-weight:400}
.conf{margin-top:12px;padding:12px 14px;border:1px solid var(--line,#cbd5e1);border-radius:8px}.conf p{margin:0 0 8px}
`;
css+=`
.kr3{padding:24px;border-top:1px solid var(--line)}
.kr3 .items{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
.kr3 .hint strong{font-weight:700}
.kr.opt{border-style:dashed}
.pill{display:inline-block;font:700 .75rem/1 var(--display);letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:999px;border:1px solid currentColor;white-space:nowrap}
.pill.ok{color:var(--good)} .pill.low{color:var(--warn)} .pill.bad{color:var(--bad)}
.stats{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:24px}
.stat{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
.stat b{display:block;font:800 1.8rem/1 var(--display);font-variant-numeric:tabular-nums}
.stat span{font-size:.85rem;color:var(--muted)}
.empty{color:var(--muted);padding:20px 14px}
code{font-family:ui-monospace,Consolas,monospace;font-size:.9em}
#entrada{min-height:180px;margin-top:0}

/* ===== Identidade visual da ficha ===== */
:root{--ouro:#b7791f;--prata:#64748b;--bronze:#a8552b}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--ouro:#f2c261;--prata:#a3b1c6;--bronze:#e08a5b}}
:root[data-theme="dark"]{--ouro:#f2c261;--prata:#a3b1c6;--bronze:#e08a5b}
.sheet{position:relative}
.corner{position:absolute;width:18px;height:18px;border:3px solid var(--gold);pointer-events:none;z-index:2}
.corner.tl{top:8px;left:8px;border-right:0;border-bottom:0;border-top-left-radius:4px}
.corner.tr{top:8px;right:8px;border-left:0;border-bottom:0;border-top-right-radius:4px}
.corner.bl{bottom:8px;left:8px;border-right:0;border-top:0;border-bottom-left-radius:4px}
.corner.br{bottom:8px;right:8px;border-left:0;border-top:0;border-bottom-right-radius:4px}
.sheet-head{background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:22px 22px;padding-top:26px}
.sheet-head .kick{grid-column:1/-1;font:600 .7rem/1 var(--display);letter-spacing:.2em;text-transform:uppercase;color:#aab4cc}
.sheet-head h3{margin-top:-6px;text-transform:none}
.ic{display:inline-block;width:1.1em;height:1.1em;flex:none}
.topo{display:grid;gap:16px;padding:22px 24px 0;grid-template-columns:1fr}
@media (min-width:760px){.topo{grid-template-columns:1fr 1fr;align-items:center}}
.arq{display:flex;gap:14px;align-items:center}
.arq .ic{width:46px;height:46px;padding:10px;border-radius:12px;background:var(--accent-soft);color:var(--accent)}
.arq small{display:block;font:600 .65rem/1 var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.arq b{display:block;font:800 1.2rem/1.1 var(--display)}
.arq span{font-size:.85rem;color:var(--muted)}
.prog .row{display:flex;justify-content:space-between;font:700 .8rem var(--display);letter-spacing:.06em;text-transform:uppercase;margin-bottom:6px}
.bar{height:10px;border-radius:999px;background:var(--line);overflow:hidden}
.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--gold));border-radius:999px;transition:width .3s}
.attrs{display:grid;gap:12px;padding:20px 24px 24px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.attr{border:1px solid var(--line);border-radius:12px;padding:14px 16px;background:var(--surface);min-width:0}
.attr-top{display:flex;align-items:center;gap:8px;font:700 .72rem var(--display);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.attr-top .ic{width:20px;height:20px;color:var(--accent)}
.attr-num{display:flex;align-items:baseline;gap:6px;margin:6px 0 8px}
.attr-num b{font:800 2.7rem/1 var(--display);font-variant-numeric:tabular-nums}
.attr-num span{font:600 1rem var(--display);color:var(--muted)}
.attr-sub{font-size:.8rem;color:var(--muted);margin-top:8px}
.attr.ok{border-color:var(--good)}
.attr.ok .bar i{background:var(--good)}
.attr.ok .attr-num b{color:var(--good)}
.selo{margin-left:auto;font:700 .62rem/1 var(--display);letter-spacing:.08em;color:var(--good);border:1px solid var(--good);border-radius:999px;padding:4px 8px}
.selo.pop{animation:pop .5s ease-out}
@keyframes pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.15);opacity:1}100%{transform:scale(1);opacity:1}}
.cols{border-top:1px solid var(--line)}
.col-head h3 .ic{width:20px;height:20px;vertical-align:-3px;margin-right:8px;color:var(--accent)}
.tier-ouro{--tc:var(--ouro)}
.tier-prata{--tc:var(--prata)}
.tier-bronze{--tc:var(--bronze)}
.item{border-left:5px solid var(--tc,var(--line))}
.item.picked{border-color:var(--accent);border-left-color:var(--tc)}
.cost{color:var(--tc);background:color-mix(in srgb,var(--tc) 13%,var(--surface))}
.cost b{font:800 1.3rem/1 var(--display)}
.item .info{min-width:0}
.item h4 .tier{font:700 .58rem/1 var(--display);letter-spacing:.1em;text-transform:uppercase;color:var(--tc);border:1px solid var(--tc);border-radius:4px;padding:2px 5px;margin-left:6px;vertical-align:middle;white-space:nowrap}
.slots{display:flex;gap:5px;align-items:center;margin-top:8px}
.slot{width:16px;height:16px;border-radius:4px;border:2px dashed var(--line);transition:background .15s}
.slot.on{border:2px solid var(--tc);background:var(--tc)}
.slots em{font:600 .75rem var(--display);font-style:normal;color:var(--muted);margin-left:4px}
h4.reg{margin:0 0 14px;font:700 .8rem var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
@media (prefers-reduced-motion:reduce){.selo.pop{animation:none}}
`;

const cssFab=`
.fab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:900;display:flex;align-items:center;gap:0;max-width:52px;overflow:hidden;white-space:nowrap;
  background:var(--accent);color:var(--accent-ink);border:2px solid var(--accent);border-right:0;border-radius:14px 0 0 14px;padding:12px 14px;cursor:pointer;
  font:700 .95rem var(--display);letter-spacing:.04em;text-decoration:none;box-shadow:-4px 4px 18px rgba(0,0,0,.28);transition:max-width .25s ease,gap .25s ease}
.fab .ic{width:22px;height:22px;flex:none}
.fab span{opacity:0;transition:opacity .2s ease .05s}
.fab:hover,.fab:focus-visible{max-width:260px;gap:10px;outline:none}
.fab:hover span,.fab:focus-visible span{opacity:1}
.fab:focus-visible{box-shadow:0 0 0 3px var(--gold),-4px 4px 18px rgba(0,0,0,.28)}
@media (hover:none){.fab{max-width:260px;gap:10px;padding:12px 12px}.fab span{opacity:1}}
@media (prefers-reduced-motion:reduce){.fab,.fab span{transition:none}}
.fmodal{position:fixed;inset:0;z-index:1000;background:rgba(6,10,20,.66);display:flex;align-items:stretch;justify-content:center;padding:max(10px,2vh) 10px}
.fmodal[hidden]{display:none}
.fmodal-box{display:flex;flex-direction:column;width:min(1100px,100%);background:var(--bg);border:1px solid var(--line);border-radius:14px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45)}
.fmodal-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;background:#0a0f1c;color:#f4f6fb;border-bottom:2px solid #4fd1c5;flex:none}
.fmodal-bar b{font:700 1rem var(--display);letter-spacing:.06em;text-transform:uppercase;color:#f4f6fb}
.fmodal-bar .btn.ghost{background:transparent;color:#7be0d6;border-color:#7be0d6}.fmodal-bar .btn.ghost:hover{background:#7be0d6;color:#06201f}
.fmodal-body{overflow:auto;padding:16px;flex:1}
.abrir-ficha{margin:8px 0 0}
a.btn{display:inline-block;font:700 .95rem var(--display);letter-spacing:.04em;padding:11px 20px;border-radius:8px;border:2px solid var(--accent);background:var(--accent);color:var(--accent-ink);text-decoration:none}
a.btn:hover{filter:brightness(1.08)}a.btn:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
`;

/* ---------- tabelas de regras (compartilhadas) ---------- */
const linhasKr1=(lim)=>`
        <tr><td>Certificação de alto nível</td><td class="num">4</td>${lim?'<td class="num">2</td>':''}<td>Prova de nível profissional ou expert, na faixa de US$ 200 ou mais, com preparo longo</td></tr>
        <tr><td>Certificação de fornecedor estratégico</td><td class="num">2</td>${lim?'<td class="num">4</td>':''}<td>Fornecedor que a SDA considera estratégico, em nível de entrada ou intermediário</td></tr>
        <tr><td>Certificação estratégica para a área</td><td class="num">1</td>${lim?'<td class="num">4</td>':''}<td>Importante para o futuro da área (por exemplo, IA), mesmo sem ser de um fornecedor estratégico</td></tr>
        <tr><td>Trilha ou badge com comprovante</td><td class="num">1</td>${lim?'<td class="num">4</td>':''}<td>Carga horária concluída, com evidência</td></tr>
        <tr><td>Laboratório com resultado demonstrável</td><td class="num">1</td>${lim?'<td class="num">3</td>':''}<td>Critério de validação definido antes de começar</td></tr>
        <tr><td>Artefato de software documentado</td><td class="num">3</td>${lim?'<td class="num">1</td>':''}<td>Acelerador reutilizável, com documentação, orientação de uso e validação</td></tr>`;
const linhasKr2=(lim)=>`
        <tr><td>Apresentação elaborada</td><td class="num">3</td>${lim?'<td class="num">2</td>':''}<td>Tech Talk, Templo Jedi, Academia Jedi ou palestra, com material preparado e espaço para perguntas</td></tr>
        <tr><td>Vídeo com apoio do Marketing</td><td class="num">2</td>${lim?'<td class="num">2</td>':''}<td>Roteiro, gravação e publicação em parceria com o Marketing</td></tr>
        <tr><td>Palavra do Especialista</td><td class="num">2</td>${lim?'<td class="num">3</td>':''}<td>Artigo publicado na SDA News</td></tr>
        <tr><td>Wiki ou material de treinamento</td><td class="num">1</td>${lim?'<td class="num">4</td>':''}<td>Conteúdo reutilizável publicado no repositório da equipe</td></tr>`;
const linhasKr3=(lim)=>`
        <tr><td>Entrega em cliente de alto impacto</td><td class="num">3</td>${lim?'<td class="num">1</td>':''}<td>Resultado mensurável e evidência validada, com impacto relevante na operação do cliente</td></tr>
        <tr><td>Entrega em cliente com resultado mensurável</td><td class="num">2</td>${lim?'<td class="num">2</td>':''}<td>Resultado demonstrável, com evidência de conclusão combinada com o líder</td></tr>`;
const tabela=(cap,cabItem,linhas,lim,colPts)=>`
  <div class="tablewrap">
    <table>
      <caption>${cap}</caption>
      <thead><tr><th>Item</th><th>${colPts}</th>${lim?'<th>Limite por pessoa</th>':''}<th>${lim?'Critério':'Quando vale'}</th></tr></thead>
      <tbody>${linhas}
      </tbody>
    </table>
  </div>`;
const tabelas=lim=>
  tabela('<strong>KR1 Autocapacitação</strong> · total de '+(lim?'10 pontos para o time e 8 para o líder · referência: 1 ponto ≈ 20 h de dedicação':'10 pontos'),'',linhasKr1(lim),lim,'Pontos')+
  tabela('<strong>KR2 Disseminação</strong> · total de '+(lim?'8 pontos para o time e 8 para o líder · referência: 1 ponto ≈ 6 h de preparo':'8 pontos'),'',linhasKr2(lim),lim,'Pontos')+
  tabela('<strong>KR3 Entregas em cliente</strong> · '+(lim?'líder: obrigatória, mínimo de 3 pontos, sem abono · time: opcional, cada entrega gera créditos que abatem pontos da KR1 ou da KR2':'opcional · cada entrega gera créditos que abatem pontos da KR1 ou da KR2'),'',linhasKr3(lim),lim,lim?'Créditos ou pontos':'Créditos');

/* ---------- time ---------- */
let team=R('team.tpl.html');
const okrsNovo=`<section id="okrs">
  <span class="tag">Parte 2</span>
  <h2>Como funcionam os OKRs de desenvolvimento</h2>
  <p class="lead">No início do ano, você e o seu líder combinam metas anuais de desenvolvimento técnico. O objetivo indica a direção. Os resultados-chave tornam o avanço verificável. O Playbook organiza esses resultados em três frentes.</p>
  <div class="krs">
    <div class="kr">
      <div class="n">KR1</div>
      <h3>Autocapacitação</h3>
      <p>Trilhas, laboratórios, artefatos de software, certificações e badges. Certificação conta com o comprovante da credencial.</p>
    </div>
    <div class="kr">
      <div class="n">KR2</div>
      <h3>Disseminação de conhecimento</h3>
      <p>Apresentações em Tech Talks, no Templo Jedi ou na Academia Jedi, artigos Palavra do Especialista na SDA News, vídeos com o Marketing e outros formatos.</p>
    </div>
    <div class="kr opt">
      <div class="n">KR3</div>
      <h3>Entregas em cliente</h3>
      <p>Entregas mensuráveis e demonstráveis, com valor real para o cliente. Você combina resultado, prazo e evidência com o seu líder. Na ficha ela é opcional: se você escolher, ela abate pontos da KR1 ou da KR2.</p>
    </div>
  </div>
  <div class="read" style="margin-top:28px">
    <h3>Regras do jogo</h3>
    <ul>
      <li>Todo KR é medido por um número ou por um resultado de sim ou não, com evidência definida desde o início.</li>
      <li>O time cumpre os OKRs por trimestre. A meta é concluir pelo menos 70% dos itens previstos em cada trimestre. Ao montar a ficha, pense em quando cada item vence.</li>
      <li>Uma entrega em cliente só vale se atender a uma necessidade real do cliente. Ela não serve só para completar o formulário de desenvolvimento.</li>
      <li>Mudou a estratégia ou surgiu uma urgência? A meta pode ser revisada com o seu líder, com registro da justificativa e da data. Meta não é alterada depois do prazo para esconder um compromisso não cumprido.</li>
    </ul>
  </div>
</section>

`;
const a1=team.indexOf('<section id="okrs">'), a2=team.indexOf('<section id="pontos">');
team=team.slice(0,a1)+okrsNovo+team.slice(a2);
const b1=team.indexOf('<section id="pontos">'), b2=team.indexOf('</main>');
const pontosTime=`<section id="pontos">
  <span class="tag">Parte 3</span>
  <h2>As regras de pontos</h2>
  <p class="lead">Como num personagem de 3D&amp;T, você recebe um total de pontos para cada frente e gasta tudo escolhendo itens. Cada item tem um custo. Quanto mais esforço, custo ou valor estratégico, mais ele consome do seu total.</p>
  <div class="callout"><strong>Proposta de 2027.</strong> Este sistema de pontos foi criado para organizar a escolha dos OKRs. Os valores podem ser ajustados pelo seu líder.</div>${tabelas(false)}
  <div class="read" style="margin-top:24px">
    <h3>Como a KR3 abona pontos</h3>
    <p>A KR3 é opcional. Cada entrega em cliente que você escolher vira créditos, e você marca se ela abate pontos da KR1 ou da KR2. Cada crédito reduz em 1 ponto o que você precisa gastar naquela frente.</p>
    <p><strong>Exemplo.</strong> Você escolhe uma entrega de alto impacto (3 créditos) e marca que ela abate a KR2. A KR2 passa de 8 para 5 pontos. A KR1 continua em 10.</p>
    <p>Nenhuma frente fica abaixo da metade do total. Por isso, o abono máximo é de 5 créditos na KR1 e de 4 na KR2. Se você escolher a KR3, precisa preencher todos os campos das entregas.</p>
    <p>Falar ao vivo para um grupo exige mais preparo e mais exposição do que escrever. Escrever para um canal oficial exige mais do que organizar material de consulta. Nas certificações, o fornecedor estratégico pesa mais porque reforça as parcerias da SDA.</p>
  </div>
</section>

<section id="ficha">
  <span class="tag">Parte 4</span>
  <h2>Monte a sua ficha</h2>
  <ol class="steps">
    <li>Escreva o seu nome e a sua área.</li>
    <li>Gaste todos os pontos da KR1 e da KR2 e preencha os detalhes de cada item.</li>
    <li>Se quiser, escolha entregas da KR3 e marque qual KR cada uma abate.</li>
    <li>Faça o backup da ficha e envie o arquivo ao seu líder. Para alterar depois, use Importar backup, mude o que precisar e faça outro backup: as diferenças ficam registradas no histórico.</li>
  </ol>
  <p class="abrir-ficha"><button type="button" class="btn" data-abrir-ficha>Abrir minha ficha</button></p>
  <p class="mut">A ficha abre numa janela na frente da página. Fechar a janela não perde nada: tudo é salvo sozinho neste navegador. O botão fixo na borda direita da tela faz a mesma coisa.</p>
</section>

`;
team=team.slice(0,b1)+pontosTime+team.slice(b2);
team=team.replace('<a href="#ficha">Monte sua ficha</a>','<a href="#ficha">Monte sua ficha</a>');
const fabTime=`
<button type="button" class="fab" id="fab-ficha" data-abrir-ficha aria-haspopup="dialog" aria-label="Abrir minha ficha">${svg0('kr3')}<span>Minha ficha</span></button>
<div class="fmodal" id="ficha-modal" role="dialog" aria-modal="true" aria-labelledby="ficha-modal-t" hidden>
  <div class="fmodal-box">
    <div class="fmodal-bar"><b id="ficha-modal-t">Minha ficha · OKRs 2027</b><button type="button" class="btn ghost" id="ficha-fechar">Fechar</button></div>
    <div class="fmodal-body" id="ficha-corpo"><div id="ficha-root"></div></div>
  </div>
</div>
`;
team=team.replace('<script>\n{{SCRIPT}}',()=>fabTime+'<script>\n{{SCRIPT}}');
team=team.replace('{{CSS}}',()=>css+cssFab).replace('{{SCRIPT}}',()=>engine+'\n'+R('team.page.js'));
fs.writeFileSync(path.join(__dirname,'..','index.html'),comIcone(team));

/* ---------- líder ---------- */
let lead=R('leader.tpl.html');
lead=lead.replace('<a href="#pontos">Calibragem de pontos</a>','<a href="#pontos">Calibragem de pontos</a>\n      <a href="campanha/">Mesa da campanha</a>');
const c1=lead.indexOf('<section id="pontos">'), c2=lead.indexOf('</main>');
const pontosLider=`<section id="pontos">
  <span class="tag">Parte 4</span>
  <h2>Calibragem de pontos</h2>
  <p class="lead">O sistema de pontos é uma proposta nossa, não vem do Playbook. Cada total fecha a conta com itens de 1 ponto, então qualquer total é alcançável.</p>${tabelas(true)}
  <div class="read" style="margin-top:24px">
    <h3>A lógica</h3>
    <p>Cada valor combina esforço em horas, custo e aderência à estratégia. Nas certificações, o fornecedor estratégico pesa mais que o tema isolado, porque reforça a parceria da SDA. No KR2, falar ao vivo exige mais preparo e exposição que escrever, e escrever para um canal oficial exige mais que organizar material de consulta.</p>
    <h3>Como a KR3 funciona</h3>
    <p><strong>Para o time.</strong> Os totais são 10 pontos na KR1 e 8 na KR2. A KR3 (seção 6.2.3 do Playbook) é opcional. Cada entrega gera créditos, e a pessoa marca se ela abate a KR1 ou a KR2. Cada crédito reduz em 1 ponto o que ela precisa gastar naquela frente. O abono máximo é de 5 créditos na KR1 e de 4 na KR2, para que nenhuma frente fique abaixo da metade.</p>
    <p><strong>Para o líder.</strong> Os totais são 8 pontos na KR1 e 8 na KR2 (a KR2 do líder foi ampliada de 6 para 8, porque a KR3 é obrigatória e a disseminação é parte central do papel). A KR3 é obrigatória, vale no mínimo 3 pontos (uma entrega de alto impacto, ou duas entregas com resultado mensurável) e não substitui pontos da KR1 nem da KR2.</p>
    <p>Quem escolhe a KR3 precisa preencher todos os campos, e a ficha só gera PDF assim.</p>
    <p>As horas de referência (20 h e 6 h por ponto), os totais e os créditos são estimativas. Se você mudar um valor, as duas páginas precisam ser republicadas e as fichas já preenchidas devem ser refeitas.</p>
  </div>
</section>

<section id="minha-ficha">
  <span class="tag">Parte 5</span>
  <h2>Sua ficha de líder</h2>
  <p class="lead">A sua ficha, as fichas do time e o consolidado ficam na Mesa da campanha. Lá você preenche a sua ficha (8 pontos na KR1, 8 na KR2 e KR3 obrigatória, com no mínimo 3 pontos), importa os backups do time, escreve anotações só suas, exporta o CSV e faz o backup de tudo. Para não existir mais de uma ficha sua, ela não é feita neste painel.</p>
  <p class="abrir-ficha"><a class="btn" href="campanha/">Ir para a Mesa da campanha</a></p>
</section>

`;
lead=lead.slice(0,c1)+pontosLider+lead.slice(c2);
lead=lead.replace('<span class="tag">Parte 5</span>\n  <h2>Consolidar','<span class="tag">Parte 6</span>\n  <h2>Consolidar');
lead=lead.replace('<script>\n{{SCRIPT}}',()=>`<a class="fab" href="campanha/" aria-label="Ir para a Mesa da campanha">${svg0('kr3')}<span>Mesa da campanha</span></a>\n<script>\n{{SCRIPT}}`);
lead=lead.replace('{{CSS}}',()=>css+cssFab).replace('{{SCRIPT}}',()=>'/* painel sem script: tudo o que muda de estado fica na Mesa da campanha */');
fs.mkdirSync(path.join(__dirname,'..','lider'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','lider','index.html'),comIcone(lead));

/* ---------- Mesa da campanha (líder) ---------- */
const cssMesa=`
.barra{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.mut{color:var(--muted)}
.pj{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px 22px;margin:0 0 20px;position:relative}
.pj.mestre{border:2px solid var(--gold);background:linear-gradient(var(--gold-soft),var(--surface) 140px)}
.pj-top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.pj-sit{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.pbs{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-bottom:12px}
.pb span{display:flex;justify-content:space-between;font:700 .78rem var(--display);letter-spacing:.06em;text-transform:uppercase;margin-bottom:5px}
.pj-obj{margin:12px 0;padding:12px 14px;border-left:4px solid var(--accent);background:var(--accent-soft);border-radius:8px}
.pj-obj p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.its{margin:6px 0 10px;padding-left:1.2em;font-size:.92rem}.its ul{margin:2px 0 6px;padding-left:1.1em;color:var(--muted)}
.warn{color:var(--warn)}
.notas{margin-top:16px;padding:14px 16px;border:2px dashed var(--gold);border-radius:10px;background:var(--gold-soft)}
.notas h4{margin:0 0 10px;font:700 .85rem var(--display);letter-spacing:.1em;text-transform:uppercase}
.notas h4 small{font:400 .78rem var(--body);letter-spacing:0;text-transform:none;color:var(--muted);margin-left:6px}
.nl{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}
.nl li{display:flex;gap:12px;justify-content:space-between;align-items:flex-start;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:8px 12px}
.nl p{margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
.notas textarea{width:100%;min-height:72px;font:400 .95rem/1.5 var(--body);resize:vertical}
.acoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}.acoes.fim{margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
.pj.vazio{border-style:dashed}
.cab{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.pj-sit-l{display:flex;align-items:center;gap:10px}
.pj.recolhido .pj-corpo{display:none}.pj.recolhido{padding-bottom:16px}.pj.recolhido .pbs{margin-bottom:0}
.pj .vers summary,.pj .arq b{cursor:default}.pj .vers summary{cursor:pointer}
`;
let camp=R('campanha.tpl.html');
camp=camp.replace('{{CSS}}',()=>css+cssMesa).replace('{{SCRIPT}}',()=>engine+'\n'+R('calc.js')+'\n'+R('campanha.page.js'));
fs.mkdirSync(path.join(__dirname,'..','lider','campanha'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'..','lider','campanha','index.html'),comIcone(camp));
console.log('build ok', team.length, lead.length);
