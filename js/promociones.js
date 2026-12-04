/* Promociones de temporada: cuenta regresiva, cupón y bebidas navideñas */
(function(){
  'use strict';
  /* Catálogo solo con la temporada (sin chips ni títulos) */
  renderCatalogo({contenedor:$('#catalogo'),modo:'menu',solo:TEMPORADA.grupo,sinTitulo:true});

  /* Cuenta regresiva hasta la fiesta (25 dic) */
  var fin=new Date(TEMPORADA.fiesta+'T00:00:00').getTime();
  function dos(n){return n<10?'0'+n:String(n)}
  function tick(){
    var d=fin-Date.now();
    if(d<=0){ $('#cuenta').hidden=true; $('#cdTexto').textContent='¡Feliz Navidad! Las bebidas siguen hasta el '+TEMPORADA.textoHasta+'.'; return; }
    var s=Math.floor(d/1000);
    $('#cdDias').textContent=Math.floor(s/86400); $('#cdHoras').textContent=dos(Math.floor(s%86400/3600));
    $('#cdMin').textContent=dos(Math.floor(s%3600/60)); $('#cdSeg').textContent=dos(s%60);
  }
  tick(); setInterval(tick,1000);

  /* Vigencia y cupón */
  $('#vigencia').textContent=TEMPORADA.textoHasta;
  var cod=$('#codigoCupon').textContent.trim();
  $('#btnCopiar').addEventListener('click',function(){
    function ok(){ aviso('Código '+cod+' copiado'); }
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(cod).then(ok,ok); else ok();
  });
  $('#btnUsar').addEventListener('click',function(){ guardar('ambar_cupon',cod); });
})();
