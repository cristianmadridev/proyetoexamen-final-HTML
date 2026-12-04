/* Seguimiento del último pedido */
(function(){
  'use strict';
  var s=sesion(); if(!s){ location.replace('registro.html'); return; }
  var VELOCIDAD_DEMO=6; /* avanza 6× más rápido para la presentación */
  var p=leer('ambar_ultimo',null);
  if(!p || p.correo!==s.correo){ $('#conPedido').hidden=true; $('#sinPedido').hidden=false; return; }
  var NOMBRES={caja:'Efectivo en caja',tarjeta:'Tarjeta al recoger',yappy:'Yappy al recoger'};
  $('#numPedido').textContent='#'+p.num; $('#sNombre').textContent=p.nombre||s.nombre.split(' ')[0];
  $('#sMetodo').textContent=NOMBRES[p.metodo]||'—'; $('#sTotal').textContent=dinero(p.total);
  $('#sLineas').innerHTML=p.lineas.map(function(l){return '<li>'+l.cant+'× '+esc(l.nombre)+'<small>'+esc(l.det.join(' · '))+'</small></li>'}).join('');
  var timer;
  function tick(){
    var seg=(Date.now()-p.inicio)/1000*VELOCIDAD_DEMO, total=p.min*60, k=Math.min(1,seg/total);
    $('#barraPedido').style.width=(k*100)+'%';
    var etapa=k>=1?2:(k>.15?1:0);
    $$('#etapas li').forEach(function(li,i){li.classList.toggle('hecho',i<=etapa)});
    $('#estadoTxt').textContent=['RECIBIMOS TU PEDIDO','TU BARISTA ESTÁ PREPARANDO','¡LISTO PARA RECOGER!'][etapa];
    $('#restTxt').textContent=k>=1?'Dile tu nombre al barista en la barra.':'Faltan aprox. '+Math.max(1,Math.ceil((total-seg)/60))+' min';
    if(k>=1) clearInterval(timer);
  }
  tick(); timer=setInterval(tick,1000);
})();
