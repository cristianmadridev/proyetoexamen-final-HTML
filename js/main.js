/* ===== Utilidades compartidas por todas las páginas ===== */
(function(){
  'use strict';
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  window.$ = $; window.$$ = $$;

  /* Escapar texto antes de meterlo en el HTML (evita inyección con nombres de usuario) */
  window.esc = function(t){var d=document.createElement('div');d.textContent=String(t);return d.innerHTML};
  window.dinero = function(n){return '$'+n.toFixed(2)};

  /* Almacenamiento seguro (por si el navegador lo bloquea) */
  window.guardar = function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  window.leer = function(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return def}};
  window.sesion = function(){return leer('ambar_sesion',null)};

  /* Mensaje flotante */
  window.aviso = function(txt){
    var t=document.createElement('div');t.className='aviso';t.setAttribute('role','status');t.textContent=txt;
    document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('ver')});
    setTimeout(function(){t.classList.remove('ver');setTimeout(function(){t.remove()},400)},2600);
  };

  /* Navegación */
  var nav=$('#nav');
  function solido(){ if(nav) nav.classList.toggle('solido',window.scrollY>40) }
  window.addEventListener('scroll',solido,{passive:true}); solido();
  var burger=$('#burger');
  if(burger) burger.addEventListener('click',function(){
    var a=$('#navLinks').classList.toggle('abierto'); burger.setAttribute('aria-expanded',a);
  });
  var atras=$('#btnAtras');
  if(atras) atras.addEventListener('click',function(){
    if(history.length>1) history.back(); else location.href='index.html';
  });
  var cta=$('#navCta'), s=sesion();
  if(cta && s){ cta.textContent='Hola, '+s.nombre.split(' ')[0]; cta.setAttribute('href','cuenta.html'); }

  /* Aparecer al hacer scroll + contadores */
  function contar(el){
    var meta=+el.getAttribute('data-cuenta'), suf=el.getAttribute('data-sufijo')||'', ini=null;
    function paso(t){ if(!ini) ini=t; var k=Math.min(1,(t-ini)/1600), e=1-Math.pow(1-k,3);
      el.textContent=Math.round(meta*e)+suf; if(k<1) requestAnimationFrame(paso); }
    requestAnimationFrame(paso);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('visible');
        $$('[data-cuenta]',e.target).forEach(contar); io.unobserve(e.target);} });
    },{threshold:.15});
    $$('.reveal').forEach(function(el){io.observe(el)});
  } else { $$('.reveal').forEach(function(el){el.classList.add('visible')}); $$('[data-cuenta]').forEach(contar); }

  /* Titulares letra por letra (data-texto) */
  $$('.titular[data-texto]').forEach(function(t){
    var txt=t.getAttribute('data-texto'), n=0; t.setAttribute('aria-label',txt);
    txt.split(' ').forEach(function(pal,i,arr){
      var w=document.createElement('span'); w.className='palabra'; w.setAttribute('aria-hidden','true');
      pal.split('').forEach(function(ch){var l=document.createElement('span');l.className='letra';l.textContent=ch;l.style.transitionDelay=(n++*35)+'ms';w.appendChild(l)});
      t.appendChild(w); if(i<arr.length-1) t.appendChild(document.createTextNode(' '));
    });
    if(!t.closest('.capitulo')) setTimeout(function(){t.classList.add('entra')},150);
  });
})();
