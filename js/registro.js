/* Cuenta: registro e inicio de sesión (simulado con localStorage; en un sitio real iría un servidor) */
(function(){
  'use strict';
  var params=new URLSearchParams(location.search);
  var vistaForm=$('#vistaForm'), vistaSesion=$('#vistaSesion');

  function mostrar(){
    var s=sesion();
    vistaForm.hidden=!!s; vistaSesion.hidden=!s;
    if(s){ $('#nombreSesion').textContent=s.nombre; $('#correoSesion').textContent=s.correo; }
  }
  /* "Hash" básico solo para no guardar la clave en texto plano en este demo */
  function hash(t){var h=5381,i;for(i=0;i<t.length;i++){h=((h<<5)+h+t.charCodeAt(i))|0}return String(h)}
  function error(id,msg){var e=$('#'+id); e.textContent=msg||''; e.parentNode.classList.toggle('invalido',!!msg)}
  function irPedido(){ location.href='pedido.html'; }

  /* Pestañas */
  var tabs=$$('.tab');
  function pestana(n){
    tabs.forEach(function(t){var a=t.dataset.tab===n;t.classList.toggle('activo',a);t.setAttribute('aria-selected',a)});
    $('#formRegistro').hidden=n!=='registro'; $('#formLogin').hidden=n!=='login';
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){pestana(t.dataset.tab)})});
  pestana(params.get('modo')==='login'?'login':'registro');

  /* Registro */
  $('#formRegistro').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#rNombre').value.trim(), c=$('#rCorreo').value.trim().toLowerCase(),
        p=$('#rClave').value, p2=$('#rClave2').value, ok=true;
    error('eNombre',n.length<3?'Escribe tu nombre completo.':''); if(n.length<3) ok=false;
    var okCorreo=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c);
    error('eCorreo',okCorreo?'':'Correo no válido.'); if(!okCorreo) ok=false;
    error('eClave',p.length<6?'Mínimo 6 caracteres.':''); if(p.length<6) ok=false;
    error('eClave2',p!==p2?'Las contraseñas no coinciden.':''); if(p!==p2) ok=false;
    error('eTerm',$('#rTerm').checked?'':'Debes aceptar los términos.'); if(!$('#rTerm').checked) ok=false;
    if(!ok) return;
    var us=leer('ambar_usuarios',[]);
    if(us.some(function(u){return u.correo===c})){ error('eCorreo','Ese correo ya tiene una cuenta.'); return; }
    var u={nombre:n,correo:c,clave:hash(p)};
    us.push(u); guardar('ambar_usuarios',us);
    guardar('ambar_sesion',{nombre:n,correo:c});
    aviso('¡Cuenta creada! Bienvenida, '+n.split(' ')[0]); setTimeout(irPedido,700);
  });

  /* Login */
  $('#formLogin').addEventListener('submit',function(e){
    e.preventDefault();
    var c=$('#lCorreo').value.trim().toLowerCase(), p=$('#lClave').value;
    var u=leer('ambar_usuarios',[]).filter(function(x){return x.correo===c&&x.clave===hash(p)})[0];
    if(!u){ error('eLogin','Correo o contraseña incorrectos.'); return; }
    error('eLogin',''); guardar('ambar_sesion',{nombre:u.nombre,correo:u.correo});
    aviso('Sesión iniciada'); setTimeout(irPedido,600);
  });

  $('#btnSalir').addEventListener('click',function(){ try{localStorage.removeItem('ambar_sesion')}catch(e){} aviso('Sesión cerrada'); setTimeout(function(){location.href='index.html'},600); });
  mostrar();
})();
