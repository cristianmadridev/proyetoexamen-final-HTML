/* Catálogo con fotos, agrupado por secciones. Se usa en menu.html y pedido.html.
   modo 'menu'   → botones: Ver detalle / Pedir
   modo 'pedido' → botones: Añadir normal / Personalizar (bebidas) o Añadir (panes, dulces, salados) */
window.renderCatalogo = function(cfg){
  var cont=cfg.contenedor, filtros=cfg.filtros, grupo=cfg.solo||'todos';
  var claves=['todos'].concat(Object.keys(GRUPOS));
  if(filtros) claves.forEach(function(k){
    var b=document.createElement('button'); b.type='button'; b.className='chip'+(k===grupo?' activo':'');
    b.dataset.g=k; b.textContent=k==='todos'?'Todo':GRUPOS[k]; filtros.appendChild(b);
  });
  function tarjeta(m){
    var enlace='producto.html?id='+encodeURIComponent(m.id), acc;
    if(cfg.modo==='pedido'){
      acc=m.fijo
        ? '<div class="acciones acciones--una"><button type="button" class="btn btn--primario btn--chico" data-a="normal" data-id="'+esc(m.id)+'">Añadir</button></div>'
        : '<div class="acciones"><button type="button" class="btn btn--primario btn--chico" data-a="normal" data-id="'+esc(m.id)+'">Añadir normal</button>'+
          '<button type="button" class="btn btn--borde btn--chico" data-a="personalizar" data-id="'+esc(m.id)+'">Personalizar</button></div>';
    } else {
      acc='<div class="acciones"><a class="btn btn--borde btn--chico" href="'+enlace+'">Ver detalle</a>'+
          '<a class="btn btn--primario btn--chico" href="pedido.html?id='+encodeURIComponent(m.id)+'">Pedir</a></div>';
    }
    return '<article class="tarjeta"><a class="tarjeta__enlace" href="'+enlace+'" aria-label="Ver '+esc(m.nombre)+'">'+
      '<div class="tarjeta__img" style="--foto:'+fotoCSS(m.id)+'"></div><h3>'+esc(m.nombre)+'</h3></a>'+
      '<p>'+esc(m.desc)+'</p><div class="tarjeta__precio"><span class="precio">'+dinero(m.precio)+'</span>'+(m.fijo?'':'<small>personalizable</small>')+'</div>'+acc+'</article>';
  }
  function pintar(){
    var html='';
    Object.keys(GRUPOS).forEach(function(g){
      if(grupo!=='todos'&&grupo!==g) return;
      var items=MENU.filter(function(m){return m.grupo===g});
      html+='<section class="grupo" id="g-'+g+'">'+(cfg.sinTitulo?'':'<h2 class="grupo__titulo">'+GRUPOS[g]+'</h2>')+'<div class="rejilla-cat">'+items.map(tarjeta).join('')+'</div></section>';
    });
    cont.innerHTML=html;
  }
  if(filtros) filtros.addEventListener('click',function(e){
    var b=e.target.closest('.chip'); if(!b) return; grupo=b.dataset.g;
    $$('.chip',filtros).forEach(function(c){c.classList.toggle('activo',c===b)}); pintar();
  });
  if(cfg.alElegir) cont.addEventListener('click',function(e){
    var b=e.target.closest('button[data-a]'); if(b) cfg.alElegir(b.dataset.id,b.dataset.a);
  });
  pintar();
};
