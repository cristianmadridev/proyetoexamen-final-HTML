/* Pago / retiro: simulado (no se piden ni guardan datos de tarjeta) */
(function(){
  'use strict';
  var s=sesion(); if(!s){ location.replace('registro.html'); return; }
  var carrito=leer('ambar_carrito',[]);
  if(!carrito.length){ location.replace('pedido.html'); return; }
  var COLA_BASE=2;
  var sub=0,t=0; carrito.forEach(function(l){sub+=l.unit*l.cant;t+=l.tiempo*l.cant});
  var d=calcDescuento(carrito,leer('ambar_cupon','')), desc=d.ok?d.monto:0;
  var imp=(sub-desc)*ITBMS, total=sub-desc+imp, min=Math.ceil(t+COLA_BASE);

  $('#pLineas').innerHTML=carrito.map(function(l){
    return '<li><div><strong>'+l.cant+'× '+esc(l.nombre)+'</strong><small>'+esc(l.det.join(' · '))+(l.nota?' · “'+esc(l.nota)+'”':'')+'</small></div><span>'+dinero(l.unit*l.cant)+'</span></li>';}).join('');
  $('#pFilaDesc').hidden=!desc; $('#pDesc').textContent='−'+dinero(desc);
  $('#pSub').textContent=dinero(sub); $('#pImp').textContent=dinero(imp); $('#pTot').textContent=dinero(total); $('#pMin').textContent=min+' min';
  $('#pNombre').value=s.nombre.split(' ')[0];

  var formas=$$('input[name=pago]');
  function metodoInfo(){
    var v=formas.filter(function(r){return r.checked})[0].value;
    $('#infoPago').textContent={caja:'Pagas al recoger tu pedido en caja.',tarjeta:'Pagas con tarjeta en el local al recoger. (Demo: este sitio no pide ni guarda datos de tarjeta.)',yappy:'Pagas con Yappy al recoger, escaneando el QR de la caja.'}[v];
  }
  formas.forEach(function(r){r.addEventListener('change',metodoInfo)}); metodoInfo();

  $('#formPago').addEventListener('submit',function(e){
    e.preventDefault();
    var nom=$('#pNombre').value.trim();
    if(nom.length<2){ $('#ePNombre').textContent='Escribe el nombre para llamarte.'; $('#pNombre').parentNode.classList.add('invalido'); return; }
    var hist=leer('ambar_pedidos',[]);
    var inicioDif=parseInt($('#pHora').value,10)||0; /* minutos hasta que quiere recoger */
    var p={num:String(100+hist.length+1),correo:s.correo,nombre:nom,metodo:formas.filter(function(r){return r.checked})[0].value,
           lineas:carrito.slice(),descuento:desc,total:total,min:min+inicioDif,inicio:Date.now()};
    hist.push(p); guardar('ambar_pedidos',hist); guardar('ambar_ultimo',p); guardar('ambar_carrito',[]);
    location.href='seguimiento.html';
  });
})();
