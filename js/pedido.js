/* Pedido: catálogo con fotos, "Añadir normal" o "Personalizar", carrito, ITBMS y tiempo estimado */
(function(){
  'use strict';
  var s=sesion();
  if(!s){ location.replace('registro.html'); return; }
  $('#saludo').textContent=s.nombre.split(' ')[0];

  var TAM={chico:{n:'Chico',p:0,t:0},mediano:{n:'Mediano',p:.75,t:.5},grande:{n:'Grande',p:1.25,t:1}};
  var LECHE={entera:{n:'Entera',p:0},deslactosada:{n:'Deslactosada',p:0},avena:{n:'Avena',p:.5},almendra:{n:'Almendra',p:.5},sin:{n:'Sin leche',p:0}};
  var DULZOR=['Sin azúcar','Poco dulce','Normal','Muy dulce'];
  var COLA_BASE=2;
  var carrito=leer('ambar_carrito',[]), cupon=leer('ambar_cupon','');
  var modal=$('#modal'), actual=null;

  function porId(id){return MENU.filter(function(m){return m.id===id})[0]}
  function usaLeche(m){return m.cat==='leche'||m.id==='icedlatte'||m.id==='cortado'}
  var lecheDef='entera';

  /* Construye una línea del pedido a partir de una configuración */
  function construir(m,c){
    var precio=m.precio,t=m.tiempo,det=[];
    if(!m.fijo){
      var tam=TAM[c.tam],le=LECHE[c.leche];
      precio+=tam.p+(usaLeche(m)?le.p:0)+(c.shot?.75:0); t+=tam.t+(c.shot?.5:0);
      det.push(tam.n);
      if(usaLeche(m)) det.push('Leche '+le.n.toLowerCase());
      det.push(DULZOR[c.dulzor]);
      det.push(m.cat==='frio'?'Hielo '+c.temp.toLowerCase():c.temp);
      if(c.shot) det.push('Shot extra');
    }
    return {id:m.id,grupo:m.grupo,nombre:m.nombre,det:det,nota:c.nota||'',cant:c.cant,unit:precio,tiempo:t};
  }
  function configNormal(m){return {tam:'chico',leche:lecheDef,dulzor:2,temp:'Normal',shot:false,cant:1,nota:''}}

  function agregar(l){ carrito.push(l); pintarCarrito(); aviso(l.nombre+' agregado'); }

  /* Ventana de personalizar */
  function abrirModal(m){
    actual=m;
    $('#mImg').style.setProperty('--foto',fotoCSS(m.id));
    $('#mTitulo').textContent=m.nombre; $('#mDesc').textContent=m.desc;
    $('#grupoLeche').hidden=!usaLeche(m);
    var frio=m.cat==='frio', t=$('#bTemp'); t.innerHTML='';
    (frio?['Poco','Normal','Mucho']:['Tibio','Normal','Extra caliente']).forEach(function(x){var o=document.createElement('option');o.textContent=x;if(x==='Normal')o.selected=true;t.appendChild(o)});
    $('#lblTemp').textContent=frio?'Cantidad de hielo':'Temperatura';
    $('#bTam').value='chico'; $('#bLeche').value=lecheDef; $('#bDulzor').value=2; $('#bShot').checked=false; $('#bCant').value=1; $('#bNota').value='';
    vista(); if(modal.showModal) modal.showModal(); else modal.setAttribute('open','');
  }
  function leerForm(){
    return {tam:$('#bTam').value,leche:$('#bLeche').value,dulzor:+$('#bDulzor').value,temp:$('#bTemp').value,shot:$('#bShot').checked,
            cant:Math.max(1,Math.min(10,parseInt($('#bCant').value,10)||1)),nota:$('#bNota').value.trim().slice(0,80)};
  }
  function vista(){ var l=construir(actual,leerForm()); $('#bPrecio').textContent=dinero(l.unit*l.cant); $('#bDulzorTxt').textContent=DULZOR[+$('#bDulzor').value]; }
  $('#formBebida').addEventListener('input',vista);
  $('#formBebida').addEventListener('submit',function(e){ e.preventDefault(); agregar(construir(actual,leerForm())); modal.close(); });
  $('#cerrarModal').addEventListener('click',function(){modal.close()});
  modal.addEventListener('click',function(e){ if(e.target===modal) modal.close(); });

  /* Catálogo */
  function elegir(id,accion){
    var m=porId(id); if(!m) return;
    if(accion==='personalizar'&&!m.fijo) abrirModal(m); else agregar(construir(m,configNormal(m)));
  }
  renderCatalogo({contenedor:$('#catalogo'),filtros:$('#filtros'),modo:'pedido',alElegir:elegir});

  /* Resumen */
  function totales(){
    var sub=0,t=0; carrito.forEach(function(l){sub+=l.unit*l.cant;t+=l.tiempo*l.cant});
    var d=calcDescuento(carrito,cupon), desc=d.ok?d.monto:0, base=sub-desc;
    return {sub:sub,desc:desc,dmsg:d.msg,dok:d.ok,imp:base*ITBMS,total:base*(1+ITBMS),min:carrito.length?Math.ceil(t+COLA_BASE):0};
  }
  function pintarCarrito(){
    var ul=$('#lineas'); ul.innerHTML='';
    carrito.forEach(function(l,i){
      var li=document.createElement('li');
      li.innerHTML='<div><strong>'+l.cant+'× '+esc(l.nombre)+'</strong><small>'+esc(l.det.join(' · '))+(l.nota?' · “'+esc(l.nota)+'”':'')+'</small></div>'+
        '<div class="linea__der"><span>'+dinero(l.unit*l.cant)+'</span><button type="button" class="quitar" data-i="'+i+'" aria-label="Quitar '+esc(l.nombre)+'">✕</button></div>';
      ul.appendChild(li);
    });
    var t=totales();
    $('#vacio').hidden=carrito.length>0; $('#resumenTot').hidden=!carrito.length;
    $('#filaDesc').hidden=!t.desc; $('#tDesc').textContent='−'+dinero(t.desc);
    $('#msgCupon').textContent=cupon?t.dmsg:''; $('#msgCupon').className='cupon__msg'+(cupon&&!t.dok?' mal':'');
    $('#cupon').value=cupon||'';
    $('#tSub').textContent=dinero(t.sub); $('#tImp').textContent=dinero(t.imp); $('#tTot').textContent=dinero(t.total);
    $('#tMin').textContent=t.min+' min'; $('#btnConfirmar').disabled=!carrito.length;
    $('#contador').textContent=carrito.reduce(function(a,l){return a+l.cant},0);
    guardar('ambar_carrito',carrito);
  }
  $('#btnCupon').addEventListener('click',function(){
    var v=$('#cupon').value.trim().toUpperCase();
    if(!v){ cupon=''; guardar('ambar_cupon',''); pintarCarrito(); return; }
    cupon=v; guardar('ambar_cupon',cupon); pintarCarrito();
    if(calcDescuento(carrito,cupon).ok) aviso('Cupón aplicado');
  });
  $('#lineas').addEventListener('click',function(e){ var b=e.target.closest('.quitar'); if(!b) return; carrito.splice(+b.dataset.i,1); pintarCarrito(); });
  $('#btnConfirmar').addEventListener('click',function(){ if(carrito.length) location.href='pago.html'; });
  $('#btnSalir').addEventListener('click',function(){ try{localStorage.removeItem('ambar_sesion')}catch(e){} location.href='index.html'; });

  /* Llegó desde un producto: ?id=latte */
  var idUrl=new URLSearchParams(location.search).get('id'), mu=idUrl&&porId(idUrl);
  if(mu){ history.replaceState(null,'','pedido.html'); if(mu.fijo) agregar(construir(mu,configNormal(mu))); else abrirModal(mu); }
  pintarCarrito();
})();
