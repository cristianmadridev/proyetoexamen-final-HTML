/* ===========================================================
   CONFIGURACIÓN DE IMÁGENES DE PORTADA
   Pon tus fotos en la carpeta img/ y escribe aquí sus nombres.
   - Pasan solas, una tras otra, con efecto de humo.
   - Puedes poner todas las que quieras (se recomienda de 3 a 6).
   - Para agregar una: añade otra línea  'img/mi-foto.jpg',
   - Formatos: .jpg, .png o .webp. Si una foto no existe, se omite.
   =========================================================== */
window.CONFIG = {
  intervalo: 6000,   /* milisegundos entre imagen e imagen (6000 = 6 segundos) */

  /* VIDEO de fondo de la bienvenida (opcional). Si existe, reemplaza la bebida dibujada y los anillos.
     Pon tu video en img/ y escribe aquí su nombre. Mejor mp4 (H.264) sin sonido y de menos de 8 MB. */
  /* Velocidad del video: 1 = normal, 0.7 = más lento, 0.5 = mitad de velocidad */
  velocidadVideo: 0.7,
  videoPortada: ['img/portada.mp4', 'img/portada.webm'],

  /* Bebida de la portada: PNG con fondo transparente (se centra sola). Si no existe, se dibuja una de ejemplo. */
  portada: 'img/portada.png',

  /* Fondo de la página de inicio (detrás de las frases al hacer scroll) */
  inicio: [
    'img/inicio1.jpeg',
    'img/inicio2.jpeg',
    'img/inicio3.jpeg',
    'img/inicio4.jpeg'
  ],

  /* Fondo de la pantalla de bienvenida (la primera que se ve) */
  bienvenida: [
    'img/bienvenida-1.jpg',
    'img/bienvenida-2.jpg',
    'img/bienvenida-3.jpg'
  ]
};
