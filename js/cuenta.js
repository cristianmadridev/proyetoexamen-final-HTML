/* Mi cuenta: perfil, historial y repetir pedido */
(function(){
  'use strict';
  var s=sesion(); if(!s){ location.replace('registro.html?modo=login'); return; }
  $('#cNombreTit').textContent=s.nombre.split(' ')[0].toUpperCase();
  $('#perNombre').value=s.nombre; $('#perCorreo').value=s.correo;

  $('#formPerfil').addEventListener('submit',function(e){
    e.preventDefault(); var n=$('#perNombre').value.trim();
    if(n.length<3){ $('#ePerNombre').textContent='Escribe tu nombre completo.'; $('#perNombre').parentNode.classList.add('invalido'); return; }
    $('#ePerNombre').textContent=''; $('#perNombre').parentNode.classList.remove('invalido');
    var us=leer('ambar_usuarios',[]); us.forEach(function(u){ if(u.correo===s.correo){u.nombre=n} });
    guardar('ambar_usuarios',us); s.nombre=n; guardar('ambar_sesion',s);
    $('#cNombreTit').textContent=n.split(' ')[0].toUpperCase(); aviso('Perfil actualizado');
  });

  function historial(){
    var h=leer('ambar_pedidos',[]).filter(function(p){return p.correo===s.correo}).reverse(), ul=$('#hist');
    $('#sinHist').hidden=h.length>0; ul.innerHTML='';
    h.forEach(function(p,i){
      var li=document.createElement('li');
      li.innerHTML='<div><strong>Pedido #'+esc(p.num)+'</strong><small>'+p.lineas.map(function(l){return l.cant+'× '+esc(l.nombre)}).join(', ')+'</small></div>'+
        '<div class="linea__der"><strong>'+dinero(p.total)+'</strong><button type="button" class="btn btn--borde btn--chico" data-i="'+i+'">Repetir</button></div>';
      ul.appendChild(li);
    });
    ul.onclick=function(e){
      var b=e.target.closest('button[data-i]'); if(!b) return;
      var p=h[+b.dataset.i]; guardar('ambar_carrito',p.lineas); location.href='pedido.html';
    };
  }
  historial();

  $('#btnSalir').addEventListener('click',function(){ try{localStorage.removeItem('ambar_sesion')}catch(e){} location.href='index.html'; });
  $('#btnBorrar').addEventListener('click',function(){
    if(!confirm('¿Eliminar tu cuenta y tu historial en este navegador?')) return;
    guardar('ambar_usuarios',leer('ambar_usuarios',[]).filter(function(u){return u.correo!==s.correo}));
    guardar('ambar_pedidos',leer('ambar_pedidos',[]).filter(function(p){return p.correo!==s.correo}));
    try{localStorage.removeItem('ambar_sesion');localStorage.removeItem('ambar_carrito');localStorage.removeItem('ambar_ultimo')}catch(e){}
    location.href='index.html';
  });
})();
