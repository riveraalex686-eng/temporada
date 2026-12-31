/*!
 * anonuevo-puente.js — Año Nuevo 2027 para webs con copia local de temporada.js.
 * Una redirección temporal de Cloudflare (31 dic 2026 al 3 ene 2027) sirve este archivo en
 * lugar de su temporada.js. Carga la copia central con las mismas opciones de la etiqueta y
 * el tema anonuevo. Al caducar la redirección, la web vuelve sola a su versión de siempre.
 */
(function () {
  'use strict';
  var yo = document.currentScript;
  if (!yo) return;
  // merkmedicalservices.com: el 2027 es más ancho que el elfo; que quepa en el hueco junto a "Tu salud"
  var css = document.createElement('style');
  css.textContent = 'html[data-tema-temporada="anonuevo"] .elfo-ancla .tmp-elfo img{width:.9em;height:auto}' +
    '@media(max-width:620px){html[data-tema-temporada="anonuevo"] #preguntas>.tmp-arbol{height:56px}}';
  document.head.appendChild(css);
  var s = document.createElement('script');
  for (var k in yo.dataset) s.dataset[k] = yo.dataset[k];
  s.dataset.tema = 'anonuevo';
  s.dataset.hasta = '2027-01-03';
  delete s.dataset.recursos; // las imágenes están en la copia central
  delete s.dataset.santa;    // era el ritmo (o el apagado) de Santa; los fuegos usan el suyo
  s.src = 'https://riveraalex686-eng.github.io/temporada/temporada.js';
  document.body.appendChild(s);
})();
