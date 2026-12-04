/* ===== Datos del menú =====
   grupo: bebidas | panes | dulces | salados
   cat:   espresso | leche | frio (solo bebidas, define las opciones) o igual al grupo
   fijo:  true = no se personaliza (solo "Añadir")
   tiempo = minutos de preparación por unidad
   FOTOS: pon img/<id>.jpg (ej. img/latte.jpg). Si no existe, se muestra img/<id>.svg de ejemplo. */
window.MENU = [
  /* ===== TEMPORADA: Navidad. Para cambiar de temporada, edita estos productos, TEMPORADA y CUPONES ===== */
  { id: 'gingerbread', grupo: 'navidad', cat: 'leche', nombre: 'Latte Gingerbread', desc: 'Espresso, leche vaporizada, jengibre, canela y clavo de olor.', precio: 4.95, tiempo: 4 },
  { id: 'peppermint', grupo: 'navidad', cat: 'leche', nombre: 'Mocha de Menta', desc: 'Chocolate oscuro, espresso y un toque de menta fresca.', precio: 5.25, tiempo: 5 },
  { id: 'canelapanela', grupo: 'navidad', cat: 'leche', nombre: 'Latte de Canela y Panela', desc: 'Espresso con leche, canela en rama y panela caramelizada.', precio: 4.95, tiempo: 4 },
  { id: 'chocomarsh', grupo: 'navidad', cat: 'leche', nombre: 'Chocolate con Malvaviscos', desc: 'Chocolate caliente cremoso con malvaviscos tostados.', precio: 4.75, tiempo: 4 },
  { id: 'coldnaranja', grupo: 'navidad', cat: 'frio', nombre: 'Cold Brew Naranja y Canela', desc: 'Cold brew con jugo de naranja, canela y hielo.', precio: 5.25, tiempo: 3 },

  { id: 'espresso', grupo: 'bebidas', cat: 'espresso', nombre: 'Espresso Ámbar', desc: 'Notas de cacao y caramelo. Intenso y limpio.', precio: 2.50, tiempo: 2 },
  { id: 'americano', grupo: 'bebidas', cat: 'espresso', nombre: 'Americano', desc: 'Espresso alargado con agua caliente. Suave y aromático.', precio: 3.00, tiempo: 3 },
  { id: 'cortado', grupo: 'bebidas', cat: 'espresso', nombre: 'Cortado', desc: 'Espresso con un toque de leche texturizada.', precio: 3.25, tiempo: 3 },
  { id: 'flatwhite', grupo: 'bebidas', cat: 'leche', nombre: 'Flat White', desc: 'Doble shot con leche sedosa y microespuma.', precio: 4.00, tiempo: 4 },
  { id: 'latte', grupo: 'bebidas', cat: 'leche', nombre: 'Latte de Vainilla', desc: 'Cremoso, con vainilla natural y arte latte.', precio: 4.25, tiempo: 4 },
  { id: 'capuchino', grupo: 'bebidas', cat: 'leche', nombre: 'Capuchino', desc: 'Equilibrio clásico de espresso, leche y espuma.', precio: 4.00, tiempo: 4 },
  { id: 'mocha', grupo: 'bebidas', cat: 'leche', nombre: 'Mocha Oscuro', desc: 'Espresso con chocolate oscuro y leche vaporizada.', precio: 4.75, tiempo: 5 },
  { id: 'coldbrew', grupo: 'bebidas', cat: 'frio', nombre: 'Cold Brew', desc: 'Extracción en frío de 18 horas. Suave y dulce.', precio: 4.50, tiempo: 2 },
  { id: 'icedlatte', grupo: 'bebidas', cat: 'frio', nombre: 'Iced Latte', desc: 'Espresso doble sobre hielo con leche fría.', precio: 4.50, tiempo: 3 },
  { id: 'tonic', grupo: 'bebidas', cat: 'frio', nombre: 'Espresso Tonic', desc: 'Refrescante: espresso, agua tónica y cáscara de naranja.', precio: 4.75, tiempo: 3 },

  { id: 'croissant', grupo: 'panes', cat: 'panes', nombre: 'Croissant de Mantequilla', desc: 'Horneado cada mañana. Crujiente por fuera, suave por dentro.', precio: 3.25, tiempo: 2, fijo: true },
  { id: 'panqueso', grupo: 'panes', cat: 'panes', nombre: 'Pan de Queso', desc: 'Bolitas tibias de queso, suaves y filantes.', precio: 2.75, tiempo: 2, fijo: true },
  { id: 'masamadre', grupo: 'panes', cat: 'panes', nombre: 'Pan de Masa Madre', desc: 'Fermentación lenta, corteza crujiente y miga abierta.', precio: 3.50, tiempo: 2, fijo: true },
  { id: 'focaccia', grupo: 'panes', cat: 'panes', nombre: 'Focaccia de Romero', desc: 'Aceite de oliva, sal en escamas y romero fresco.', precio: 3.75, tiempo: 2, fijo: true },

  { id: 'brownie', grupo: 'dulces', cat: 'dulces', nombre: 'Brownie de Cacao', desc: 'Húmedo, con cacao 70 % y sal en escamas.', precio: 3.50, tiempo: 1, fijo: true },
  { id: 'galleta', grupo: 'dulces', cat: 'dulces', nombre: 'Galleta de Chispas', desc: 'Grande, tibia y con chocolate semiamargo.', precio: 2.25, tiempo: 1, fijo: true },
  { id: 'cheesecake', grupo: 'dulces', cat: 'dulces', nombre: 'Cheesecake de Frutos Rojos', desc: 'Cremoso, sobre base de galleta y salsa de frutos rojos.', precio: 4.75, tiempo: 1, fijo: true },
  { id: 'zanahoria', grupo: 'dulces', cat: 'dulces', nombre: 'Tarta de Zanahoria', desc: 'Especiada, con nueces y crema de queso.', precio: 4.25, tiempo: 1, fijo: true },

  { id: 'tostada', grupo: 'salados', cat: 'salados', nombre: 'Tostada de Aguacate', desc: 'Pan artesanal, aguacate, tomate cherry y limón.', precio: 5.25, tiempo: 4, fijo: true },
  { id: 'sandwich', grupo: 'salados', cat: 'salados', nombre: 'Sándwich de Pollo', desc: 'Pollo desmechado, lechuga, tomate y mayonesa de la casa.', precio: 5.75, tiempo: 5, fijo: true }
];
window.GRUPOS = { navidad: 'Navidad', bebidas: 'Bebidas', panes: 'Panes', dulces: 'Dulces', salados: 'Salados' };
window.ITBMS = 0.07; /* impuesto en Panamá */

/* CSS de la foto: primero tu .jpg real, y si no existe, la ilustración .svg de ejemplo */
window.fotoCSS = function (id) { return "url('../img/" + id + ".jpeg'),url('../img/" + id + ".svg')"; };

/* Ficha de cada producto (página producto.html) */
window.DETALLE = {
  espresso: { origen: 'Boquete, Chiriquí', notas: 'Cacao, caramelo, nuez', intensidad: 5, cafeina: true },
  americano: { origen: 'Volcán, Chiriquí', notas: 'Chocolate amargo, cítrico suave', intensidad: 3, cafeina: true },
  cortado: { origen: 'Boquete, Chiriquí', notas: 'Caramelo, leche dulce', intensidad: 4, cafeina: true },
  flatwhite: { origen: 'Boquete, Chiriquí', notas: 'Avellana, textura sedosa', intensidad: 4, cafeina: true },
  latte: { origen: 'Volcán, Chiriquí', notas: 'Vainilla, crema, galleta', intensidad: 2, cafeina: true },
  capuchino: { origen: 'Volcán, Chiriquí', notas: 'Cacao, espuma aireada', intensidad: 3, cafeina: true },
  mocha: { origen: 'Boquete, Chiriquí', notas: 'Chocolate oscuro, tostado', intensidad: 3, cafeina: true },
  coldbrew: { origen: 'Santa Clara, Chiriquí', notas: 'Panela, frutos rojos', intensidad: 3, cafeina: true },
  icedlatte: { origen: 'Volcán, Chiriquí', notas: 'Leche dulce, caramelo', intensidad: 2, cafeina: true },
  tonic: { origen: 'Santa Clara, Chiriquí', notas: 'Naranja, floral, burbujeante', intensidad: 3, cafeina: true },
  croissant: { origen: 'Horneado en casa', notas: 'Mantequilla, crujiente, hojaldrado' },
  panqueso: { origen: 'Horneado en casa', notas: 'Queso, tibio, suave' },
  masamadre: { origen: 'Horneado en casa', notas: 'Fermentación lenta, corteza crujiente' },
  focaccia: { origen: 'Horneado en casa', notas: 'Romero, aceite de oliva, sal' },
  brownie: { origen: 'Hecho en casa', notas: 'Cacao 70 %, sal en escamas' },
  galleta: { origen: 'Hecha en casa', notas: 'Mantequilla, chocolate semiamargo' },
  cheesecake: { origen: 'Hecho en casa', notas: 'Queso crema, frutos rojos' },
  zanahoria: { origen: 'Hecha en casa', notas: 'Canela, nuez, crema de queso' },
  gingerbread: { origen: 'Receta de temporada', notas: 'Jengibre, canela, clavo', intensidad: 3, cafeina: true },
  peppermint: { origen: 'Receta de temporada', notas: 'Chocolate oscuro, menta', intensidad: 3, cafeina: true },
  canelapanela: { origen: 'Receta de temporada', notas: 'Canela, panela, caramelo', intensidad: 3, cafeina: true },
  chocomarsh: { origen: 'Receta de temporada', notas: 'Cacao, malvavisco tostado', intensidad: 1, cafeina: false },
  coldnaranja: { origen: 'Receta de temporada', notas: 'Naranja, canela, cold brew', intensidad: 3, cafeina: true },
  tostada: { origen: 'Preparada al momento', notas: 'Aguacate, tomate, limón' },
  sandwich: { origen: 'Preparado al momento', notas: 'Pollo, lechuga, mayonesa' }
};

/* ===== Promociones de temporada ===== */
window.TEMPORADA = { nombre: 'Navidad', grupo: 'navidad', hasta: '2027-01-06', fiesta: '2026-12-25', textoHasta: '6 de enero de 2027' };
window.CUPONES = {
  NAVIDAD10: { pct: 0.10, grupo: 'navidad', hasta: '2027-01-06', desc: '10 % de descuento en bebidas navideñas' }
};
/* Calcula el descuento de un cupón sobre el carrito. Devuelve {ok, monto, msg} */
window.calcDescuento = function (carrito, codigo) {
  if (!codigo) return { ok: false, monto: 0, msg: '' };
  var c = CUPONES[String(codigo).trim().toUpperCase()];
  if (!c) return { ok: false, monto: 0, msg: 'Ese cupón no existe.' };
  if (new Date() > new Date(c.hasta + 'T23:59:59')) return { ok: false, monto: 0, msg: 'Ese cupón ya venció.' };
  var base = 0; carrito.forEach(function (l) { if (l.grupo === c.grupo) base += l.unit * l.cant; });
  if (!base) return { ok: false, monto: 0, msg: 'Agrega una bebida navideña para usar este cupón.' };
  return { ok: true, monto: base * c.pct, msg: 'Cupón aplicado: ' + c.desc + '.' };
};
