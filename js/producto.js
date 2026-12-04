/* Detalle de producto: ?id=latte */
(function(){
  'use strict';
  var id=new URLSearchParams(location.search).get('id');
  var m=MENU.filter(function(x){return x.id===id})[0], cont=$('#ficha');
  if(!m){ cont.innerHTML='<div class="panel"><h2 class="subtitulo">No encontramos ese producto</h2><p class="texto">Puede que el enlace esté incompleto.</p><a class="btn btn--primario" href="menu.html">Ver el menú</a></div>'; return; }
  document.title=m.nombre+' — Ámbar Café';
  var d=DETALLE[m.id]||{}, puntos='';
  if(d.intensidad){ for(var i=1;i<=5;i++) puntos+='<i class="'+(i<=d.intensidad?'on':'')+'"></i>'; }
  cont.innerHTML=
    '<div class="foto-slot foto-slot--alto" style="--foto:'+fotoCSS(m.id)+'" role="img" aria-label="'+esc(m.nombre)+'"></div>'+
    '<div><span class="etiqueta">'+esc(GRUPOS[m.grupo])+'</span>'+
    '<h1 class="titular titular--chico">'+esc(m.nombre)+'</h1>'+
    '<p class="texto">'+esc(m.desc)+'</p>'+
    '<dl class="ficha">'+
      (d.origen?'<div><dt>'+(m.fijo?'Hecho':'Origen')+'</dt><dd>'+esc(d.origen)+'</dd></div>':'')+
      (d.notas?'<div><dt>Notas</dt><dd>'+esc(d.notas)+'</dd></div>':'')+
      (puntos?'<div><dt>Intensidad</dt><dd><span class="puntos" aria-label="'+d.intensidad+' de 5">'+puntos+'</span></dd></div>':'')+
      '<div><dt>Preparación</dt><dd>≈ '+m.tiempo+' min</dd></div>'+
      (m.grupo==='bebidas'?'<div><dt>Cafeína</dt><dd>'+(d.cafeina?'Sí (puedes pedirlo descafeinado)':'No')+'</dd></div>':'')+
    '</dl>'+
    '<div class="agregar"><strong>'+dinero(m.precio)+'</strong>'+
    '<a class="btn btn--primario" href="pedido.html?id='+encodeURIComponent(m.id)+'">'+(m.fijo?'Agregar al pedido':'Personalizar y pedir')+'</a></div>'+
    '<p><a class="enlace" href="menu.html">← Volver al menú</a></p></div>';
  var rel=MENU.filter(function(x){return x.grupo===m.grupo&&x.id!==m.id}).slice(0,3), r=$('#relacionados');
  if(!rel.length){ $('#secRel').hidden=true; return; }
  rel.forEach(function(x){
    var a=document.createElement('article'); a.className='tarjeta';
    a.innerHTML='<a href="producto.html?id='+encodeURIComponent(x.id)+'" class="tarjeta__enlace"><div class="tarjeta__img" style="--foto:'+fotoCSS(x.id)+'"></div><h3>'+esc(x.nombre)+'</h3></a><p>'+esc(x.desc)+'</p><div class="tarjeta__pie"><span class="precio">'+dinero(x.precio)+'</span></div>';
    r.appendChild(a);
  });
})();
