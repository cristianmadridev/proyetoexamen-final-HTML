/* Portada = pantalla de bienvenida: entra sola, el listón y el anillo se expanden con el tiempo,
   y al pulsar "Ver sitio" (o deslizar) todo estalla y se abre la página. */
(function(){
  'use strict';
  var stage=$('#portadaStage'); if(!stage) return;
  var ov=$('#bienvenida'); if(ov.classList.contains('oculta')) return; /* ya la viste en esta visita */
  var reducido=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Tu foto de la bebida (PNG transparente) reemplaza el vaso dibujado */
  if(window.CONFIG&&CONFIG.portada){
    var im=new Image();
    im.onload=function(){ var v=$('.vaso-svg'); im.className='vaso-img'; im.alt='Bebida de Ámbar Café'; if(v) v.replaceWith(im); };
    im.src=CONFIG.portada;
  }
  if(window.fotoCSS) $('#cardImg').style.setProperty('--foto',fotoCSS('latte'));

  /* Video de fondo (opcional): si existe, reemplaza la bebida dibujada */
  var vid=$('#bienvVideo'), lista=(window.CONFIG&&CONFIG.videoPortada)||[];
  if(typeof lista==='string') lista=[lista];
  (function probar(i){
    if(!vid||i>=lista.length) return;
    function ok(){ vid.removeEventListener('error',mal); var v=(window.CONFIG&&CONFIG.velocidadVideo)||1; vid.defaultPlaybackRate=v; vid.playbackRate=v; stage.classList.add('con-video'); vid.classList.add('ver'); var pr=vid.play(); if(pr&&pr.catch) pr.catch(function(){}); }
    function mal(){ vid.removeEventListener('canplay',ok); vid.removeAttribute('src'); vid.load(); probar(i+1); }
    vid.addEventListener('canplay',ok,{once:true}); vid.addEventListener('error',mal,{once:true});
    vid.src=lista[i]; vid.load();
  })(0);

  /* Progreso p (0 a 1) animado por tiempo → variable CSS --p */
  var p=reducido?.8:0, destino=.8, raf=null;
  function pintar(){ stage.style.setProperty('--p',p.toFixed(4)); }
  function animar(){
    var d=destino-p; if(Math.abs(d)<.002){ p=destino; pintar(); raf=null; return; }
    p+=d*.035; pintar(); raf=requestAnimationFrame(animar);
  }
  function ir(v){ destino=v; if(!raf) raf=requestAnimationFrame(animar); }
  pintar();
  setTimeout(function(){ stage.classList.add('lista'); ir(.8); },200);

  /* Al entrar al sitio: el anillo se expande del todo */
  window.addEventListener('ambar:entrar',function(){ stage.classList.add('sale'); setTimeout(function(){ if(vid) vid.pause(); },1800); destino=1.5; if(!raf) raf=requestAnimationFrame(animar); });

  /* Parallax con el mouse */
  if(reducido||!window.matchMedia('(hover:hover)').matches) return;
  var pares=$$('.par',stage), mx=0,my=0,rf=null;
  ov.addEventListener('mousemove',function(e){
    mx=e.clientX/window.innerWidth-.5; my=e.clientY/window.innerHeight-.5;
    if(!rf) rf=requestAnimationFrame(function(){ rf=null;
      pares.forEach(function(el){ var d=+el.dataset.prof||10; el.style.transform='translate3d('+(mx*d)+'px,'+(my*d*.7)+'px,0)'; });
    });
  });
})();
