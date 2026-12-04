/* Contacto: validación del formulario (simulado, no se envía a ningún servidor) */
(function(){
  'use strict';
  var f=$('#formContacto');
  function err(id,m){var e=$('#'+id);e.textContent=m||'';e.parentNode.classList.toggle('invalido',!!m)}
  f.addEventListener('submit',function(e){
    e.preventDefault(); var ok=true;
    var n=$('#cNombre').value.trim(), c=$('#cCorreo').value.trim(), m=$('#cMensaje').value.trim();
    err('ecNombre',n.length<3?'Escribe tu nombre.':''); if(n.length<3) ok=false;
    var okc=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c); err('ecCorreo',okc?'':'Correo no válido.'); if(!okc) ok=false;
    err('ecMensaje',m.length<10?'Cuéntanos un poco más (mínimo 10 caracteres).':''); if(m.length<10) ok=false;
    if(!ok) return;
    f.reset(); $('#okContacto').hidden=false; $('#okContacto').scrollIntoView({behavior:'smooth',block:'center'});
  });
})();
