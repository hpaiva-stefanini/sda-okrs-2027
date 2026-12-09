iniciarFicha({ root:'ficha-root', lider:false, key:'ficha-okr-2027-v3', titulo:'Ficha de OKRs · 2027', arquivo:'Ficha-OKR-2027-' });

/* ===== Janela da ficha (botão flutuante e botão da Parte 4) ===== */
(function(){
  const modal=$('ficha-modal'), corpo=$('ficha-corpo'), fechar=$('ficha-fechar');
  let origem=null;
  const focaveis=()=>Array.from(modal.querySelectorAll('button,input,select,textarea,a[href],summary,[tabindex]:not([tabindex="-1"])')).filter(e=>!e.disabled&&e.offsetParent!==null);
  function abrir(de){
    origem=de||document.activeElement; modal.hidden=false; document.body.style.overflow='hidden'; $('fab-ficha').style.display='none';
    corpo.scrollTop=0; fechar.focus();
  }
  function fecharJanela(){
    modal.hidden=true; document.body.style.overflow=''; $('fab-ficha').style.display='';
    if(origem&&origem.focus) origem.focus();
  }
  document.querySelectorAll('[data-abrir-ficha]').forEach(b=>b.addEventListener('click',()=>abrir(b)));
  fechar.addEventListener('click',fecharJanela);
  modal.addEventListener('mousedown',e=>{ if(e.target===modal) fecharJanela(); });
  document.addEventListener('keydown',e=>{
    if(modal.hidden) return;
    if(e.key==='Escape'){ fecharJanela(); return; }
    if(e.key==='Tab'){ const f=focaveis(); if(!f.length) return; const a=f[0], z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } }
  });
})();
