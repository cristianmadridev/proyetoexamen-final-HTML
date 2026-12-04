/* Presentación automática de imágenes con transición de humo.
   Uso: crearSlideshow({contenedor, clase, lista, ms, humo, puntos}) */
window.crearSlideshow = function(opt){
  'use strict';
  var slides=[], idx=0, timer=null, listo=false;
  var reducido=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function probar(src,ok,mal){ var i=new Image(); i.onload=function(){ok(src)}; i.onerror=mal; i.src=src; }
  /* Si la foto real no existe, usa la ilustración .svg de ejemplo con el mismo nombre */
  function resolver(src,cb){
    probar(src,cb,function(){
      var alt=src.replace(/\.(jpe?g|png|webp)$/i,'.svg');
      if(alt!==src) probar(alt,cb,function(){cb(null)}); else cb(null);
    });
  }
  var pendientes=opt.lista.length, encontradas=new Array(opt.lista.length);
  opt.lista.forEach(function(src,i){
    resolver(src,function(ok){ encontradas[i]=ok; if(--pendientes===0) montar(); });
  });
  if(!opt.lista.length) pendientes=0;

  function montar(){
    var fotos=encontradas.filter(Boolean);
    fotos.forEach(function(src,i){
      var d=document.createElement('div'); d.className=opt.clase+(i===0?' activa':'');
      d.style.backgroundImage='url("'+src+'")'; opt.contenedor.appendChild(d); slides.push(d);
      if(opt.puntos){
        var b=document.createElement('button'); b.type='button'; b.className='punto'+(i===0?' activo':'');
        b.setAttribute('aria-label','Imagen '+(i+1)); b.addEventListener('click',function(){ir(i,true)}); opt.puntos.appendChild(b);
      }
    });
    listo=true; if(slides.length>1) iniciar();
    if(opt.puntos) opt.puntos.hidden=slides.length<2;
  }
  function soplo(){
    if(!opt.humo||reducido) return;
    opt.humo.classList.remove('cambio'); void opt.humo.offsetWidth; opt.humo.classList.add('cambio');
  }
  function ir(n,manual){
    if(!slides.length||n===idx) return;
    slides.forEach(function(s,i){s.classList.toggle('activa',i===n)});
    if(opt.puntos) Array.prototype.forEach.call(opt.puntos.children,function(p,i){p.classList.toggle('activo',i===n)});
    idx=n; soplo(); if(manual){ parar(); iniciar(); }
  }
  function siguiente(){ ir((idx+1)%slides.length); }
  function iniciar(){ if(reducido||timer||slides.length<2) return; timer=setInterval(siguiente,opt.ms||6000); }
  function parar(){ clearInterval(timer); timer=null; }
  document.addEventListener('visibilitychange',function(){ if(document.hidden) parar(); else if(listo&&!opt.pausado) iniciar(); });
  return {ir:ir,parar:function(){opt.pausado=true;parar()},iniciar:function(){opt.pausado=false;iniciar()}};
};
