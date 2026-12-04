/* ===== Solo la página de inicio: bienvenida + escena con scroll ===== */
(function(){
  'use strict';
  var bienv=$('#bienvenida');
  function revelar(i){
    $$('.capitulo .titular').forEach(function(t){t.classList.remove('entra')});
    var c=$$('.capitulo')[i]; if(!c) return; var t=$('.titular',c);
    setTimeout(function(){ if(t) t.classList.add('entra') },80);
  }
  var showBienv=null, entrando=false;
  function entrar(){
    if(entrando) return; entrando=true;
    window.dispatchEvent(new Event('ambar:entrar'));
    if(showBienv) showBienv.parar();
    setTimeout(function(){
      bienv.classList.add('oculta'); document.body.classList.remove('bloqueado');
      try{sessionStorage.setItem('bienvenidaVista','1')}catch(e){}
      revelar(0);
      setTimeout(function(){ bienv.style.display='none'; },1100);
    },650);
  }
  /* También entra al deslizar con la rueda, el dedo o las flechas */
  var toque=0;
  bienv.addEventListener('wheel',function(e){ if(e.deltaY>20) entrar(); },{passive:true});
  bienv.addEventListener('touchstart',function(e){ toque=e.touches[0].clientY; },{passive:true});
  bienv.addEventListener('touchmove',function(e){ if(toque-e.touches[0].clientY>40) entrar(); },{passive:true});
  window.addEventListener('keydown',function(e){ if(!bienv.classList.contains('oculta')&&(e.key==='ArrowDown'||e.key==='PageDown'||e.key===' ')){ e.preventDefault(); entrar(); } });
  var bd=$('#btnDesliza'); if(bd) bd.addEventListener('click',entrar);
  $('#btnVerSitio').addEventListener('click',entrar);
  /* index.html?portada → vuelve a mostrar la pantalla de bienvenida con el video */
  if(/[?&]portada\b/.test(location.search)){
    try{sessionStorage.removeItem('bienvenidaVista')}catch(e){}
    history.replaceState(null,'','index.html');
  }
  var vista=false; try{vista=!!sessionStorage.getItem('bienvenidaVista')}catch(e){}
  if(vista){ bienv.classList.add('oculta'); bienv.style.display='none'; document.body.classList.remove('bloqueado'); }
  else showBienv=crearSlideshow({contenedor:$('#bienvFondos'),clase:'slide',lista:CONFIG.bienvenida,ms:CONFIG.intervalo,humo:$('#humoBienv')});
  /* Fondo del inicio: las imágenes pasan solas con efecto de humo */
  crearSlideshow({contenedor:$('#fondos'),clase:'escena__img',lista:CONFIG.inicio,ms:CONFIG.intervalo,humo:$('#humoEscena'),puntos:$('#puntosFondo')});

  /* ===== ESCENA AUTOMÁTICA: corre sola con su propio reloj, sin depender del scroll ===== */
  var escena=$('#escena'), img=$('#fondos'), foco=$('.escena__foco'), caps=$$('.capitulo'),
      temp=$('#hudTemp'), barra=$('#progresoBarra'), pista=$('#pista'), actual=-1;
  var AE=CONFIG.autoEscena||{};
  var CAP_MS=(AE.segundosPorCapitulo||5)*1000,      /* cuánto dura cada frase */
      HOLD_MS=(AE.pausaFinal||3)*1000,              /* pausa al llegar a 93 °C */
      REPETIR=AE.repetir!==false,                   /* vuelve a empezar solo */
      T_INI=AE.tempInicial||20, T_FIN=AE.tempFinal||93,
      CICLO=CAP_MS*caps.length, transcurrido=0, ultimo=0, corriendo=false, visible=true;

  function pintarEscena(p){
    var idx=Math.min(caps.length-1,Math.floor(p*caps.length));
    if(idx!==actual){ caps.forEach(function(c,i){c.classList.toggle('activo',i===idx)}); actual=idx; revelar(idx); }
    img.style.transform='scale('+(1.15-p*.12)+') translate3d('+(p*-3)+'%,'+(p*2)+'%,0)';
    foco.style.transform='rotate('+(p*-14)+'deg) translateX('+(p*-6)+'%)';
    temp.textContent=Math.round(T_INI+p*(T_FIN-T_INI)); barra.style.width=(p*100)+'%';
    pista.style.opacity=p>.04?0:'';
  }
  function bucle(t){
    requestAnimationFrame(bucle);
    var dt=Math.min(64,t-(ultimo||t)); ultimo=t;
    if(!corriendo||!visible||document.hidden) return;
    transcurrido+=dt;
    if(transcurrido>=CICLO+HOLD_MS){
      if(REPETIR){ transcurrido=0; actual=-1; } else { transcurrido=CICLO+HOLD_MS; }
    }
    pintarEscena(Math.min(1,transcurrido/CICLO));
  }
  /* Solo se anima mientras la escena está en pantalla (si bajas, se pausa y ahorra batería) */
  if('IntersectionObserver' in window)
    new IntersectionObserver(function(es){ visible=es[0].isIntersecting; },{threshold:.05}).observe(escena);

  function iniciarEscena(){ if(corriendo) return; corriendo=true; transcurrido=0; actual=-1; }
  window.addEventListener('ambar:entrar',function(){ setTimeout(iniciarEscena,900); });
  if(vista) iniciarEscena();
  pintarEscena(0); requestAnimationFrame(bucle);
})();
