/*!
 * temporada.js — Detalles de temporada para cualquier página web.
 * JavaScript puro, sin librerías. Un solo archivo: inyecta su propio CSS.
 *
 * USO RÁPIDO (pegar antes de </body>):
 *   <script src="temporada.js" data-tema="auto" defer></script>
 *
 * Marca los elementos que quieres decorar:
 *   data-temporada="lazo"     → lazo/adorno en la esquina superior derecha
 *   data-temporada="mascota"  → personaje sentado encima del elemento
 *   data-temporada="borde"    → capa arriba del elemento (nieve, goteo, encaje…)
 *   data-temporada="luces"    → hilera de luces arriba del elemento
 *   data-temporada="sello"    → convierte el elemento en un sello redondo de oferta
 *   data-temporada="nieve"    → nieve acumulada en el borde de abajo
 *   data-temporada="corona"   → corona navideña en la esquina (otros temas: su adorno)
 *   Con imágenes de cada tema (carpeta temporada-img/). Cada tema pone su propio personaje:
 *   "personaje" (sentado arriba: elfo, cupido, calabaza, sol)   alias: "elfo"
 *   "grupo"     (de pie arriba: elfos, globos, fantasma, tabla)  alias: "elfos"
 *   "asoma"     (se asoma por arriba y se esconde)              alias: "elfo-asoma"
 *   "guirnalda" (arriba), "izquierda" / "derecha" / "abajo" (decoración abajo)
 *               alias: "palmera" = izquierda, "arbol" = derecha, "regalos" = abajo
 *   (se pueden combinar: data-temporada="lazo borde")
 *
 * Opciones en la etiqueta <script>:
 *   data-tema="auto|navidad|sanvalentin|halloween|madres|verano|anonuevo|ninguno"
 *   data-particulas="40"      → cantidad máxima en escritorio (móvil usa la mitad)
 *   data-boton="si|no"        → botón flotante para apagar los efectos
 *   data-desde="2026-11-25"   → (opcional) no empieza antes de este día
 *   data-hasta="2027-01-06"   → (opcional) se apaga solo después de este día, aunque el tema sea fijo
 *   data-santa="18"           → segundos entre cada vuelo (Santa, cupido, murciélagos o fuegos artificiales). "0" lo apaga
 *   data-recursos="/img/temporada/" → carpeta de las imágenes (por defecto, temporada-img/ junto al script)
 *   data-duracion="20"        → (opcional) segundos de animación por visita; luego la nieve se desvanece
 *                               y los adornos se quedan quietos
 *
 * Probar un tema sin esperar la fecha: añade ?temporada=halloween a la URL.
 * API: Temporada.iniciar({tema}), Temporada.apagar(), Temporada.encender(), Temporada.temaActual
 */
(function () {
  'use strict';

  /* ---------- 1. TEMAS: fechas, colores y dibujos ---------- */
  // Fechas en formato [mes, día]. Si "desde" es mayor que "hasta", cruza el año (Navidad).
  var TEMAS = {
    navidad: {
      nombre: 'Navidad', desde: [11, 20], hasta: [1, 7],
      particula: 'nieve', colores: ['#ffffff', '#e8f4ff', '#cfe6ff'],
      luces: ['#e63946', '#ffd166', '#06d6a0', '#4cc9f0'],
      acento: '#c1121f', borde: '#ffffff', icono: '❄',
      lazo: '<svg viewBox="0 0 64 64"><path d="M32 30 C18 12 4 16 8 28 C11 37 24 36 32 30Z" fill="#d62839"/><path d="M32 30 C46 12 60 16 56 28 C53 37 40 36 32 30Z" fill="#d62839"/><path d="M30 31 L20 58 L26 54 L30 60 L33 33Z" fill="#a4161a"/><path d="M34 31 L44 56 L38 53 L35 60 L31 33Z" fill="#a4161a"/><circle cx="32" cy="30" r="6" fill="#ba181b"/><path d="M14 22 C18 20 24 22 28 27" stroke="#ff8a8a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
      mascota: '<svg viewBox="0 0 64 80"><g class="tmp-pierna"><rect x="20" y="50" width="7" height="20" rx="3" fill="#2d6a4f"/><path d="M17 68 h11 v6 h-9 c-4 0 -6 -3 -2 -6z" fill="#7f4f24"/></g><g class="tmp-pierna tmp-d2"><rect x="37" y="50" width="7" height="20" rx="3" fill="#c1121f"/><path d="M36 68 h11 c4 3 2 6 -2 6 h-9z" fill="#7f4f24"/></g><path d="M18 54 C18 40 46 40 46 54Z" fill="#2d6a4f"/><path d="M20 46 C22 56 42 56 44 46 C40 50 24 50 20 46Z" fill="#fff"/><path d="M21 40 C21 50 43 50 43 40 C43 44 21 44 21 40Z" fill="#fff"/><ellipse cx="32" cy="41" rx="4" ry="3.2" fill="#f4a3a3"/><path d="M14 38 L34 4 L50 38Z" fill="#d62839"/><rect x="12" y="34" width="40" height="7" rx="3.5" fill="#fff"/><circle cx="34" cy="5" r="4" fill="#fff"/><g class="tmp-brazo"><path d="M44 46 L54 34" stroke="#2d6a4f" stroke-width="6" stroke-linecap="round"/><circle cx="55" cy="32" r="4.5" fill="#c1121f"/></g></svg>',
      sello: 'linear-gradient(135deg,#f6d77a,#c99a2e)', selloTinta: '#5a3d00',
      corona: true,
      // Si hay varias imágenes para un mismo papel, cada elemento marcado recibe la siguiente
      imagenes: { personaje: ['elfo.webp', 'elfo-saluda.webp', 'elfa.webp', 'elfo-saco.webp'], grupo: ['elfos.webp'],
                  asoma: ['elfo-saluda.webp', 'elfa.webp'], izquierda: ['palmera.webp'], derecha: ['arbol.webp'],
                  abajo: ['regalos2.webp', 'regalos.webp'], guirnalda: 'guirnalda.webp', luces: 'luces.webp' },
      mov: { personaje: 'hola', grupo: 'baile', izquierda: 'brisa', derecha: 'centelleo', abajo: 'salto' },
      vuelo: { imgs: [{ src: 'santa.webp', ancho: 520, alto: 258, w: 280 }, { src: 'santa2.webp', ancho: 560, alto: 265, w: 300 }],
               soltar: 'regalos', chispas: ['#fff3c4', '#ffd166', '#ffe08a', '#ffffff'] }
    },
    // Los diseños dicen 2027: "soloFechas" lo limita a ese año, no se repite como los demás.
    anonuevo: {
      nombre: 'Año Nuevo 2027', desde: [12, 31], hasta: [1, 3], soloFechas: ['2026-12-31', '2027-01-03'],
      particula: 'confeti', colores: ['#f1c453', '#d4a017', '#e8b4a8', '#3a6ff0', '#dfe5ee'],
      luces: ['#ffd166', '#ffffff', '#e8a598', '#4c7dff'],
      acento: '#b8860b', borde: '#f1d483', icono: '🎆',
      lazo: '<svg viewBox="0 0 64 64"><path d="M32 30 C18 12 4 16 8 28 C11 37 24 36 32 30Z" fill="#e0ac2b"/><path d="M32 30 C46 12 60 16 56 28 C53 37 40 36 32 30Z" fill="#e0ac2b"/><path d="M30 31 L20 58 L26 54 L30 60 L33 33Z" fill="#b07d12"/><path d="M34 31 L44 56 L38 53 L35 60 L31 33Z" fill="#b07d12"/><circle cx="32" cy="30" r="6" fill="#c8921a"/><path d="M14 22 C18 20 24 22 28 27" stroke="#fff0bd" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
      mascota: '<svg viewBox="0 0 64 80"><ellipse cx="32" cy="53" rx="21" ry="3.5" fill="rgba(0,0,0,.18)"/><g transform="rotate(-10 24 36)"><path d="M17 14 H31 L29 30 C28 36 20 36 19 30Z" fill="#fff" fill-opacity=".55" stroke="#c9d3e0"/><path d="M18 20 H30 L29 30 C28 35 20 35 19 30Z" fill="#f6c945"/><path d="M24 35 V50 M18 51 H30" stroke="#c9d3e0" stroke-width="2.5" stroke-linecap="round"/></g><g transform="rotate(10 40 36)"><path d="M33 14 H47 L45 30 C44 36 36 36 35 30Z" fill="#fff" fill-opacity=".55" stroke="#c9d3e0"/><path d="M34 20 H46 L45 30 C44 35 36 35 35 30Z" fill="#f6c945"/><path d="M40 35 V50 M34 51 H46" stroke="#c9d3e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="tmp-ojos"><path d="M32 1 L34 7 L40 9 L34 11 L32 17 L30 11 L24 9 L30 7Z" fill="#ffd166"/></g></svg>',
      sello: 'linear-gradient(135deg,#ffe9a8,#c8921a)', selloTinta: '#3d2b00',
      imagenes: { personaje: ['ano-2027.webp'], grupo: ['letrero-dorado.webp', 'letrero-plata.webp', 'letrero-rosa.webp'],
                  asoma: ['fuego-dorado.webp', 'fuego-azul.webp', 'fuego-rosa.webp'],
                  izquierda: ['fuego-azul.webp'], derecha: ['fuego-rosa.webp'], abajo: ['ano-2027.webp'] },
      mov: { personaje: 'centelleo', grupo: 'centelleo', izquierda: 'estalla', derecha: 'estalla', abajo: 'centelleo' },
      // fuegos: en vez de cruzar la pantalla, suben cohetes y estallan. "cada" = segundos si la web no pone data-santa
      // letreros: "Feliz Año Nuevo" en grande sobre la página con la primera tanda y luego cada tres
      vuelo: { fuegos: true, cada: 9, letreros: ['letrero-dorado-grande.webp', 'letrero-plata-grande.webp', 'letrero-rosa-grande.webp'], imgs: [{ src: 'fuego-dorado.webp' }, { src: 'fuego-azul.webp' }, { src: 'fuego-rosa.webp' }],
               chispas: ['#fff3c4', '#ffd166', '#ffe08a', '#ffffff'] }
    },
    sanvalentin: {
      nombre: 'San Valentín', desde: [2, 1], hasta: [2, 15],
      particula: 'corazon', colores: ['#ff4d6d', '#ff8fa3', '#ffccd5'],
      luces: ['#ff4d6d', '#ffffff', '#ff8fa3'],
      acento: '#c9184a', borde: '#ffccd5', icono: '♥',
      lazo: '<svg viewBox="0 0 64 64"><path d="M32 54 C10 38 6 26 12 18 C18 10 28 12 32 22 C36 12 46 10 52 18 C58 26 54 38 32 54Z" fill="#ff4d6d"/><path d="M18 20 C20 17 24 17 26 19" stroke="#ffd6de" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 50 L58 12" stroke="#7a4b2a" stroke-width="3"/><path d="M58 12 L50 12 L54 18Z" fill="#7a4b2a"/><path d="M6 50 L4 56 M6 50 L12 52" stroke="#ff8fa3" stroke-width="3"/></svg>',
      mascota: '<svg viewBox="0 0 64 80"><ellipse cx="32" cy="53" rx="20" ry="4" fill="rgba(0,0,0,.15)"/><path class="tmp-late" d="M22 46 C8 36 6 28 10 22 C14 16 20 18 22 24 C24 18 30 16 34 22 C38 28 36 36 22 46Z" fill="#ff8fa3"/><path class="tmp-late tmp-d2" d="M42 48 C28 38 26 28 30 22 C34 16 40 18 42 24 C44 18 50 16 54 22 C58 28 56 38 42 48Z" fill="#ff4d6d"/></svg>',
      sello: 'linear-gradient(135deg,#ff8fa3,#c9184a)', selloTinta: '#fff',
      imagenes: { personaje: ['cupido.webp'], grupo: ['globos.webp'], asoma: ['cupido.webp'], derecha: ['globos.webp'],
                  guirnalda: 'rosas.webp' },
      mov: { personaje: 'flota', grupo: 'flota', derecha: 'flota' },
      vuelo: { imgs: [{ src: 'cupido.webp', ancho: 323, alto: 300, w: 140 }], soltar: 'corazones', chispas: ['#ffd6de', '#ff8fa3', '#ffffff'] }
    },
    halloween: {
      nombre: 'Halloween', desde: [10, 15], hasta: [10, 31],
      particula: 'hoja', colores: ['#d35400', '#e67e22', '#a04000', '#f0a500'],
      luces: ['#ff7b00', '#9d4edd', '#ffba08'],
      acento: '#ff7b00', borde: '#7b2cbf', icono: '🎃',
      lazo: '<svg viewBox="0 0 64 64" fill="none" stroke="#cfcfcf" stroke-width="1.4"><path d="M64 0 L8 56 M64 0 L30 62 M64 0 L2 30 M64 0 L4 8"/><path d="M50 2 C50 10 56 14 62 14 M36 4 C36 18 46 26 62 26 M22 6 C22 24 38 38 62 40 M10 10 C12 30 32 50 60 54"/><circle cx="40" cy="20" r="3.5" fill="#222" stroke="none"/><path d="M40 0 V17" stroke="#999"/></svg>',
      mascota: '<svg viewBox="0 0 64 80"><ellipse cx="32" cy="53" rx="22" ry="3.5" fill="rgba(0,0,0,.2)"/><ellipse cx="32" cy="34" rx="24" ry="19" fill="#ff7b00"/><path d="M20 18 C16 30 16 42 22 52 M44 18 C48 30 48 42 42 52 M32 15 V53" stroke="#d65f00" stroke-width="2" fill="none"/><path d="M30 16 C30 8 34 4 38 4" stroke="#386641" stroke-width="4" fill="none" stroke-linecap="round"/><g class="tmp-ojos"><path d="M21 28 L27 32 L21 34Z M43 28 L37 32 L43 34Z" fill="#ffd60a"/><path d="M20 40 C26 46 38 46 44 40 L40 42 L36 40 L32 43 L28 40 L24 42Z" fill="#ffd60a"/></g></svg>',
      sello: 'linear-gradient(135deg,#ffba08,#ff7b00)', selloTinta: '#2b2d42',
      imagenes: { personaje: ['calabaza.webp'], grupo: ['fantasma.webp'], asoma: ['fantasma.webp'],
                  izquierda: ['calabaza.webp'], derecha: ['fantasma.webp'] },
      mov: { personaje: 'tiembla', grupo: 'flota', izquierda: 'tiembla', derecha: 'flota' },
      // bandada: los tres murciélagos cruzan juntos, aleteando
      vuelo: { imgs: [{ src: 'murcielago1.webp', ancho: 300, alto: 148, w: 170 }, { src: 'murcielago2.webp', ancho: 200, alto: 87, w: 115 },
                      { src: 'murcielago3.webp', ancho: 170, alto: 79, w: 100 }], bandada: true, aleteo: true, soltar: null, chispas: null }
    },
    madres: {
      nombre: 'Día de las Madres', desde: [5, 1], hasta: [5, 15],
      particula: 'petalo', colores: ['#ffafcc', '#ffc8dd', '#cdb4db'],
      luces: ['#ffafcc', '#cdb4db', '#bde0fe'],
      acento: '#b5179e', borde: '#ffc8dd', icono: '✿',
      lazo: '<svg viewBox="0 0 64 64"><g transform="translate(34 28)"><circle r="9" cx="0" cy="-12" fill="#ffafcc"/><circle r="9" cx="11" cy="-4" fill="#ffafcc"/><circle r="9" cx="7" cy="10" fill="#ffafcc"/><circle r="9" cx="-7" cy="10" fill="#ffafcc"/><circle r="9" cx="-11" cy="-4" fill="#ffafcc"/><circle r="6" fill="#ffd166"/></g><path d="M34 46 C32 54 26 58 20 60" stroke="#52b788" stroke-width="3" fill="none"/><path d="M28 54 C22 50 16 52 14 56 C20 58 24 58 28 54Z" fill="#52b788"/></svg>',
      mascota: '<svg viewBox="0 0 64 80"><ellipse cx="32" cy="53" rx="20" ry="3.5" fill="rgba(0,0,0,.15)"/><g class="tmp-flor"><path d="M22 52 V30" stroke="#52b788" stroke-width="3"/><path d="M16 30 C16 20 22 18 22 18 C22 18 28 20 28 30 C28 34 16 34 16 30Z" fill="#ff8fab"/></g><g class="tmp-flor tmp-d2"><path d="M32 52 V24" stroke="#52b788" stroke-width="3"/><path d="M26 24 C26 14 32 12 32 12 C32 12 38 14 38 24 C38 28 26 28 26 24Z" fill="#c77dff"/></g><g class="tmp-flor tmp-d3"><path d="M42 52 V30" stroke="#52b788" stroke-width="3"/><path d="M36 30 C36 20 42 18 42 18 C42 18 48 20 48 30 C48 34 36 34 36 30Z" fill="#ffafcc"/></g></svg>',
      sello: 'linear-gradient(135deg,#ffc8dd,#cdb4db)', selloTinta: '#5a189a'
    },
    verano: {
      nombre: 'Verano', desde: [6, 1], hasta: [8, 31],
      particula: 'burbuja', colores: ['#ffffff', '#caf0f8', '#90e0ef'],
      luces: ['#ff6b6b', '#ffd166', '#06d6a0', '#4cc9f0'],
      acento: '#0077b6', borde: '#fff3d6', icono: '☀',
      lazo: '<svg viewBox="0 0 64 64"><g transform="translate(32 30)"><g fill="#e63946"><ellipse rx="10" ry="14" cy="-13"/><ellipse rx="10" ry="14" cy="-13" transform="rotate(72)"/><ellipse rx="10" ry="14" cy="-13" transform="rotate(144)"/><ellipse rx="10" ry="14" cy="-13" transform="rotate(216)"/><ellipse rx="10" ry="14" cy="-13" transform="rotate(288)"/></g><circle r="6" fill="#9d0208"/><path d="M0 0 L14 18" stroke="#ffd166" stroke-width="2.5"/><circle cx="14" cy="18" r="2.5" fill="#ffd166"/></g></svg>',
      mascota: '<svg viewBox="0 0 64 80"><ellipse cx="32" cy="53" rx="18" ry="3.5" fill="rgba(0,0,0,.18)"/><g class="tmp-gira"><circle cx="32" cy="34" r="18" fill="#fff"/><path d="M32 16 A18 18 0 0 1 49 28 L32 34Z" fill="#e63946"/><path d="M49 40 A18 18 0 0 1 32 52 L32 34Z" fill="#06d6a0"/><path d="M20 47 A18 18 0 0 1 15 26 L32 34Z" fill="#ffd166"/><circle cx="32" cy="34" r="4" fill="#fff"/></g></svg>',
      sello: 'linear-gradient(135deg,#ffd166,#06d6a0)', selloTinta: '#03396c',
      imagenes: { personaje: ['sol.webp'], grupo: ['tabla.webp'], asoma: ['sol.webp'], izquierda: ['palmera-hamaca.webp'],
                  derecha: ['tabla.webp'], abajo: ['ola.webp'], guirnalda: 'guirnalda-tropical.webp' },
      mov: { personaje: 'gira', grupo: 'ola', izquierda: 'brisa', derecha: 'ola', abajo: 'ola' }
    }
  };

  /* ---------- 2. Utilidades ---------- */
  var script = document.currentScript || {};
  var ds = (script && script.dataset) || {};
  var CLAVE = 'temporada-apagada';
  var BASE = ds.recursos || ((script.src || '').replace(/[^\/?#]*([?#].*)?$/, '') + 'temporada-img/');
  var reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');

  function guardado(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  function enRango(t, hoy) {
    if (t.soloFechas) { // tema de un año concreto: fechas completas, con el último día incluido
      var dia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
      return dia >= leerFecha(t.soloFechas[0]) && dia <= leerFecha(t.soloFechas[1]);
    }
    var n = (hoy.getMonth() + 1) * 100 + hoy.getDate();
    var a = t.desde[0] * 100 + t.desde[1], b = t.hasta[0] * 100 + t.hasta[1];
    return a <= b ? (n >= a && n <= b) : (n >= a || n <= b);
  }

  function largo(t) { // días aproximados que dura la temporada
    var a = t.desde[0] * 31 + t.desde[1], b = t.hasta[0] * 31 + t.hasta[1];
    return a <= b ? b - a : 372 - a + b;
  }
  function temaPorFecha(hoy) { // si dos temas se cruzan, gana el más corto (más específico)
    var mejor = null;
    for (var k in TEMAS) if (enRango(TEMAS[k], hoy) && (!mejor || largo(TEMAS[k]) < largo(TEMAS[mejor]))) mejor = k;
    return mejor;
  }

  // "2027-01-06" → fecha local (no UTC, para que no se corra un día en Puerto Rico)
  function leerFecha(txt) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(txt || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function fueraDeRango(op) {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var desde = leerFecha(op.desde || ds.desde), hasta = leerFecha(op.hasta || ds.hasta);
    return (desde && hoy < desde) || (hasta && hoy > hasta);
  }

  function elegirTema(pedido, op) {
    var q = /[?&]temporada=([a-z]+)/.exec(location.search);
    if (q) return TEMAS[q[1]] ? q[1] : null;      // vista previa: ignora las fechas
    if (fueraDeRango(op || {})) return null;       // data-desde / data-hasta
    if (!pedido || pedido === 'auto') return temaPorFecha(new Date());
    return TEMAS[pedido] ? pedido : null;
  }

  /* Fin por duración: la nieve se desvanece y los adornos se quedan quietos */
  var relojFin = 0;
  function programarFin(seg) {
    clearTimeout(relojFin);
    if (!(seg > 0)) return;
    relojFin = setTimeout(function () {
      document.documentElement.classList.add('tmp-quieto');
      clearTimeout(relojSanta); vuelan.forEach(function (v) { v.el.style.transition = 'opacity 1.2s'; v.el.style.opacity = '0'; });
      if (capa) { capa.style.transition = 'opacity 1.5s'; capa.style.opacity = '0'; }
      var esta = capa;
      setTimeout(function () { if (capa && capa === esta) { parar(); capa.remove(); capa = null; quitarSanta(); } }, 1600);
    }, seg * 1000);
  }

  /* ---------- 3. CSS (se inyecta una sola vez) ---------- */
  var CSS = [
    '.tmp-capa{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9990}',
    '.tmp-pos{position:relative}',
    '.tmp-lazo{position:absolute;top:-20px;right:-16px;width:clamp(42px,8vw,60px);aspect-ratio:1;pointer-events:none;z-index:3;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25));transform-origin:55% 45%;animation:tmp-mecer 2.6s ease-in-out infinite}',
    '.tmp-mascota{position:absolute;top:0;left:18px;width:clamp(52px,10vw,74px);aspect-ratio:64/80;transform:translateY(-65%);pointer-events:none;z-index:3}',
    '.tmp-mascota svg{transform-origin:50% 65%;animation:tmp-balanceo 3s ease-in-out infinite}',
    '.tmp-mascota svg *{transform-box:fill-box}',
    '.tmp-pierna{transform-origin:50% 0;animation:tmp-pierna .9s ease-in-out infinite alternate}',
    '.tmp-brazo{transform-origin:0 100%;animation:tmp-saludo 2.4s ease-in-out infinite}',
    '.tmp-late{transform-origin:50% 60%;animation:tmp-late 1.1s ease-in-out infinite}',
    '.tmp-flor{transform-origin:50% 100%;animation:tmp-flor 2.2s ease-in-out infinite alternate}',
    '.tmp-ojos{animation:tmp-vela 1.8s steps(1) infinite}',
    '.tmp-d2{animation-delay:-.45s}.tmp-d3{animation-delay:-1.1s}.tmp-pierna.tmp-d2{animation-delay:-.9s}',
    '.tmp-lazo svg,.tmp-mascota svg{width:100%;height:100%;display:block}',
    '.tmp-borde{position:absolute;left:0;right:0;top:-3px;height:18px;pointer-events:none;z-index:2;background:var(--tmp-borde);border-top-left-radius:inherit;border-top-right-radius:inherit;filter:drop-shadow(0 2px 2px rgba(0,0,0,.12));',
    '-webkit-mask:var(--tmp-mascara) repeat-x top/48px 18px;mask:var(--tmp-mascara) repeat-x top/48px 18px}',
    '.tmp-luces{position:absolute;left:8px;right:8px;top:-2px;height:22px;display:flex;justify-content:space-around;pointer-events:none;z-index:3;border-top:2px solid rgba(30,30,30,.55)}',
    '.tmp-luces i{transform-origin:50% 0;width:8px;height:12px;margin-top:3px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:tmp-brillo 1.6s ease-in-out infinite;animation-delay:var(--d)}',
    '[data-temporada~="sello"].tmp-on{overflow:hidden;animation:tmp-pulso 2.4s ease-in-out infinite;background:var(--tmp-sello)!important;color:var(--tmp-sello-tinta)!important;border-radius:50%!important;box-shadow:0 6px 18px rgba(0,0,0,.25),inset 0 0 0 3px rgba(255,255,255,.35)!important}',
    '.tmp-brillo-sello{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.75) 50%,transparent 65%);transform:translateX(-120%);animation:tmp-destello 3.5s ease-in-out infinite}',
    '.tmp-nieve{position:absolute;left:-1px;right:-1px;bottom:-2px;height:clamp(16px,3vw,26px);pointer-events:none;z-index:2;background:linear-gradient(#fff,#e6eef8);border-bottom-left-radius:inherit;border-bottom-right-radius:inherit;filter:drop-shadow(0 -2px 3px rgba(0,0,0,.1));',
    '-webkit-mask:var(--tmp-mascara-nieve) repeat-x bottom/60px 100%;mask:var(--tmp-mascara-nieve) repeat-x bottom/60px 100%}',
    '.tmp-corona{position:absolute;top:8px;right:8px;width:clamp(34px,6vw,52px);aspect-ratio:1;pointer-events:none;z-index:3;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));animation:tmp-corona 4s ease-in-out infinite}',
    '.tmp-corona svg{width:100%;height:100%;display:block}',
    '.tmp-img{position:absolute;pointer-events:none;z-index:4}',
    '.tmp-img img{display:block;width:100%;height:auto}',
    '.tmp-elfo{top:0;left:10%;transform:translateY(-88%)}',
    '.tmp-elfos{top:0;right:16%;transform:translateY(-94%)}',
    '.tmp-elfo img{height:clamp(56px,9vw,96px);width:auto}.tmp-elfos img{height:clamp(62px,10vw,112px);width:auto}',
    '.tmp-asoma{bottom:100%;left:46%;width:clamp(46px,7vw,66px);height:clamp(32px,5vw,48px);overflow:hidden}',
    '.tmp-asoma img{transform:translateY(100%);animation:tmp-asomar 7s ease-in-out infinite}',
    '.tmp-guirnalda,.tmp-luces-img{left:-4px;right:-4px;top:-12px;height:clamp(30px,5vw,54px);background-repeat:repeat-x;background-position:center top;background-size:auto 100%;animation:tmp-centelleo 2.2s ease-in-out infinite}',
    '.tmp-luces-img{top:-6px;height:clamp(20px,3.4vw,36px);animation-duration:1.3s}',
    '.tmp-arbol,.tmp-palmera,.tmp-regalos{bottom:0;height:clamp(84px,15vw,170px)}',
    '.tmp-arbol{right:8px}.tmp-palmera{left:8px}.tmp-regalos{left:50%;transform:translateX(-50%);bottom:-4px;height:clamp(40px,7vw,78px)}',
    '.tmp-arbol img,.tmp-palmera img,.tmp-regalos img{height:100%;width:auto}',
    // Movimiento de cada personaje (el tema dice cuál usa en "mov")
    '.tmp-a-hola{transform-origin:40% 100%;animation:tmp-hola 2.8s ease-in-out infinite}',
    '.tmp-a-baile{transform-origin:50% 100%;animation:tmp-baile 1.6s ease-in-out infinite alternate}',
    '.tmp-a-brisa{transform-origin:50% 100%;animation:tmp-brisa 4s ease-in-out infinite}',
    '.tmp-a-centelleo{animation:tmp-centelleo 2.6s ease-in-out infinite}',
    '.tmp-a-salto{transform-origin:50% 100%;animation:tmp-salto 3s ease-in-out infinite}',
    '.tmp-a-flota{animation:tmp-flota 3.4s ease-in-out infinite}',
    '.tmp-a-tiembla{transform-origin:50% 100%;animation:tmp-tiembla 2.4s ease-in-out infinite}',
    '.tmp-a-gira{animation:tmp-sol 6s ease-in-out infinite}',
    '.tmp-a-ola{transform-origin:50% 100%;animation:tmp-ola 3s ease-in-out infinite}',
    '.tmp-a-estalla{animation:tmp-estalla 4.4s ease-out infinite}.tmp-arbol .tmp-a-estalla{animation-delay:-2.2s}',
    // Año Nuevo: el 2027 es ancho, así que va más bajito que un personaje
    '[data-tema-temporada="anonuevo"] .tmp-elfo img{height:clamp(26px,3.6vw,42px)}',
    '.tmp-fuego{position:fixed;z-index:9991;pointer-events:none;animation:tmp-fuego 2.3s ease-out both}',
    '.tmp-saludo{position:fixed;z-index:9992;pointer-events:none;box-sizing:border-box;left:50%;top:44%;width:min(92vw,820px);padding:clamp(34px,7vw,80px) clamp(16px,5vw,70px);height:auto;max-width:none;background:radial-gradient(closest-side,rgba(8,12,30,.82),rgba(8,12,30,.6) 55%,rgba(8,12,30,0));animation:tmp-letrero 5.2s ease-out both}',
    '@keyframes tmp-letrero{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}12%{transform:translate(-50%,-50%) scale(1.06);opacity:1}18%,84%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(-50%,-50%) scale(1.04);opacity:0}}',
    '@keyframes tmp-fuego{0%{transform:scale(.06);opacity:0}10%{opacity:1}45%{transform:scale(1);opacity:.95}100%{transform:scale(1.06) translateY(5%);opacity:0}}',
    '@keyframes tmp-estalla{0%{transform:scale(.08);opacity:0}8%{opacity:1}35%,70%{transform:scale(1);opacity:1}92%,100%{transform:scale(1.04) translateY(4%);opacity:0}}',
    '.tmp-aleteo{animation:tmp-aleteo .26s ease-in-out infinite alternate}',
    '.tmp-gira{transform-origin:50% 50%;animation:tmp-rueda 3s linear infinite}',
    '@keyframes tmp-salto{0%,70%,100%{transform:translateY(0)}78%{transform:translateY(-12%) rotate(-2deg)}86%{transform:translateY(0)}92%{transform:translateY(-5%)}}',
    '@keyframes tmp-flota{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-12%) rotate(3deg)}}',
    '@keyframes tmp-tiembla{0%,50%,100%{transform:rotate(0);filter:brightness(1)}55%{transform:rotate(-5deg)}60%{transform:rotate(5deg);filter:brightness(1.3)}65%{transform:rotate(-3deg)}70%{transform:rotate(2deg);filter:brightness(1)}}',
    '@keyframes tmp-sol{0%,100%{transform:rotate(-10deg) scale(1)}50%{transform:rotate(10deg) scale(1.08)}}',
    '@keyframes tmp-ola{0%,100%{transform:translateX(0) rotate(-2deg)}50%{transform:translateX(4%) rotate(2deg)}}',
    '@keyframes tmp-aleteo{from{scale:1 1}to{scale:1 .55}}',
    '@keyframes tmp-rueda{to{transform:rotate(360deg)}}',
    '.tmp-santa{position:fixed;left:0;top:0;z-index:9991;pointer-events:none;will-change:transform;filter:drop-shadow(0 6px 8px rgba(0,0,0,.25))}',
    '@keyframes tmp-corona{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}',
    '@keyframes tmp-hola{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-6deg) translateY(-6%)}80%{transform:rotate(4deg)}90%{transform:rotate(-3deg) translateY(-3%)}}',
    '@keyframes tmp-baile{from{transform:rotate(-4deg)}to{transform:rotate(4deg) translateY(-4%)}}',
    '@keyframes tmp-asomar{0%,18%{transform:translateY(100%)}30%,48%{transform:translateY(6%)}54%{transform:translateY(14%) rotate(-6deg)}60%{transform:translateY(6%) rotate(5deg)}66%{transform:translateY(6%)}80%,100%{transform:translateY(100%)}}',
    '@keyframes tmp-centelleo{0%,100%{filter:brightness(1) saturate(1)}50%{filter:brightness(1.25) saturate(1.3)}}',
    '@keyframes tmp-brisa{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}',
    '.tmp-boton{position:fixed;left:14px;bottom:14px;z-index:9991;min-width:44px;height:44px;padding:0 14px;border:0;border-radius:22px;background:rgba(20,20,28,.78);color:#fff;font:600 14px/1 system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 4px 14px rgba(0,0,0,.25)}',
    '.tmp-boton:focus-visible{outline:3px solid #fff;outline-offset:2px}',
    '@keyframes tmp-mecer{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg) scale(1.06)}}',
    '@keyframes tmp-balanceo{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) translateY(-3%)}}',
    '@keyframes tmp-pierna{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}',
    '@keyframes tmp-saludo{0%,45%,100%{transform:rotate(0)}55%,75%{transform:rotate(-35deg)}65%,85%{transform:rotate(15deg)}}',
    '@keyframes tmp-late{0%,40%,100%{transform:scale(1)}20%{transform:scale(1.18)}30%{transform:scale(.95)}}',
    '@keyframes tmp-flor{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}',
    '@keyframes tmp-vela{0%,100%{opacity:1}45%{opacity:.55}50%{opacity:1}80%{opacity:.75}}',
    '@keyframes tmp-pulso{0%,100%{transform:scale(1)}50%{transform:scale(1.07) rotate(-3deg)}}',
    '@keyframes tmp-destello{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}',
    '@keyframes tmp-brillo{0%,100%{opacity:1;transform:rotate(-8deg)}50%{opacity:.3;box-shadow:none;transform:rotate(8deg)}}',
    '@media (prefers-reduced-motion:reduce){.tmp-lazo,.tmp-mascota svg,.tmp-mascota svg *,.tmp-luces i,.tmp-on[data-temporada~="sello"],.tmp-corona,.tmp-img img,.tmp-guirnalda,.tmp-luces-img{animation:none!important}.tmp-brillo-sello{display:none}.tmp-asoma img{transform:translateY(8%)}}',
    '.tmp-quieto .tmp-corona,.tmp-quieto .tmp-img img,.tmp-quieto .tmp-guirnalda,.tmp-quieto .tmp-luces-img,.tmp-quieto .tmp-lazo,.tmp-quieto .tmp-mascota svg,.tmp-quieto .tmp-mascota svg *,.tmp-quieto .tmp-luces i,.tmp-quieto .tmp-on[data-temporada~="sello"],.tmp-quieto .tmp-brillo-sello{animation-play-state:paused!important}',
    '@media print{.tmp-capa,.tmp-img,.tmp-santa,.tmp-fuego,.tmp-saludo,.tmp-corona,.tmp-nieve,.tmp-lazo,.tmp-mascota,.tmp-borde,.tmp-luces,.tmp-boton{display:none!important}}'
  ].join('\n');

  // Forma del borde superior (capa de nieve / goteo). SVG como máscara: el color lo pone --tmp-borde.
  var MASCARA = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 16'%3E%3Cpath d='M0 0H48V6C44 6 43 14 39 14S35 7 30 7 26 11 22 11 19 5 14 5 11 15 6 15 3 6 0 6Z'/%3E%3C/svg%3E\")";

  // Nieve acumulada (abajo): bultos redondos
  var MASCARA_NIEVE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 20' preserveAspectRatio='none'%3E%3Cpath d='M0 20V10C5 2 12 2 16 8C20 0 30 0 33 7C37 2 46 2 49 9C53 4 58 5 60 10V20Z'/%3E%3C/svg%3E\")";

  // Corona navideña dibujada en SVG (hojas en círculo, bayas y lazo)
  function coronaSVG() {
    var h = '<svg viewBox="0 0 64 64">', verdes = ['#1b5e20', '#2e7d32', '#388e3c'];
    for (var i = 0; i < 20; i++) {
      var a = i * 18, x = 32 + Math.cos(a * Math.PI / 180) * 21, y = 32 + Math.sin(a * Math.PI / 180) * 21;
      h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="8" ry="4.2" fill="' + verdes[i % 3] + '" transform="rotate(' + (a + 60) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    for (var j = 0; j < 8; j++) {
      var b = j * 45 + 20, bx = 32 + Math.cos(b * Math.PI / 180) * 22, by = 32 + Math.sin(b * Math.PI / 180) * 22;
      h += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="2.8" fill="' + (j % 2 ? '#ffd166' : '#d62839') + '"/>';
    }
    return h + '<path d="M32 50 C24 42 16 46 20 53 C23 57 29 54 32 50Z M32 50 C40 42 48 46 44 53 C41 57 35 54 32 50Z" fill="#d62839"/><path d="M30 51 L25 63 L29 61 L31 64 L33 52Z M34 51 L39 63 L35 61 L33 64 L31 52Z" fill="#a4161a"/><circle cx="32" cy="50" r="3.5" fill="#ba181b"/></svg>';
  }

  function ponerCSS() {
    if (document.getElementById('tmp-css')) return;
    var s = document.createElement('style'); s.id = 'tmp-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------- 4. Partículas en canvas ---------- */
  var capa = null, ctx = null, piezas = [], rafId = 0, T = null, W = 0, H = 0, dpr = 1;

  function dibujar(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    var s = p.s;
    switch (T.particula) {
      case 'nieve':
        if (p.estrella) { // copo de 6 brazos
          ctx.strokeStyle = p.c; ctx.lineWidth = 1.4; ctx.shadowColor = 'rgba(40,70,110,.45)'; ctx.shadowBlur = 2; ctx.beginPath();
          for (var i = 0; i < 6; i++) { var an = i * Math.PI / 3; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * s * 1.6, Math.sin(an) * s * 1.6); }
          ctx.stroke();
        } else { ctx.beginPath(); ctx.arc(0, 0, s * 0.7, 0, 6.283); ctx.fill(); ctx.strokeStyle = 'rgba(40,70,110,.25)'; ctx.lineWidth = 0.8; ctx.stroke(); }
        break;
      case 'corazon':
        ctx.beginPath(); ctx.moveTo(0, s * 0.4);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.5, -s * 0.5, -s * 1.4, 0, -s * 0.5);
        ctx.bezierCurveTo(s * 0.5, -s * 1.4, s * 1.4, -s * 0.5, 0, s * 0.4); ctx.fill();
        break;
      case 'murcielago':
        var aleteo = Math.sin(p.t * 0.25) * 0.5 + 0.5;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-s, -s * (0.2 + aleteo), -s * 2, -s * 0.2 * aleteo);
        ctx.quadraticCurveTo(-s, s * 0.3, 0, s * 0.4);
        ctx.quadraticCurveTo(s, s * 0.3, s * 2, -s * 0.2 * aleteo);
        ctx.quadraticCurveTo(s, -s * (0.2 + aleteo), 0, 0); ctx.fill();
        break;
      case 'burbuja':
        ctx.globalAlpha = p.a * 0.8; ctx.strokeStyle = p.c; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, s * 1.6, 0, 6.283); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(-s * 0.6, -s * 0.6, s * 0.4, 0, 6.283); ctx.fill();
        break;
      case 'hoja':
        ctx.beginPath(); ctx.moveTo(0, -s * 1.6); ctx.quadraticCurveTo(s * 1.2, 0, 0, s * 1.6); ctx.quadraticCurveTo(-s * 1.2, 0, 0, -s * 1.6); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(0, -s * 1.5); ctx.lineTo(0, s * 1.9); ctx.stroke();
        break;
      case 'confeti': // papelito que gira: el ancho se encoge y se estira
        ctx.scale(Math.cos(p.t * 0.06), 1); ctx.fillRect(-s * 0.9, -s * 0.55, s * 1.8, s * 1.1);
        break;
      default: // pétalo
        ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.55, 0, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }

  function nueva(arriba) {
    var murc = T.particula === 'murcielago', sube = T.particula === 'burbuja';
    return {
      x: Math.random() * W, y: arriba ? (sube ? H + 20 : -20) : Math.random() * H,
      s: (murc ? 5 : 2) + Math.random() * (murc ? 5 : 4),
      vy: murc ? -(0.2 + Math.random() * 0.4) : sube ? -(0.3 + Math.random() * 0.7) : 0.4 + Math.random() * 1.1,
      vx: murc ? 0.6 + Math.random() * 0.9 : 0,
      osc: Math.random() * 6.283, r: Math.random() * 6.283, vr: (Math.random() - 0.5) * 0.03,
      a: 0.55 + Math.random() * 0.45, c: T.colores[Math.random() * T.colores.length | 0],
      estrella: Math.random() < 0.25, t: Math.random() * 100
    };
  }

  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    capa.width = W * dpr; capa.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function cuadro() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < piezas.length; i++) {
      var p = piezas[i]; p.t++;
      p.osc += 0.02; p.r += p.vr;
      p.x += p.vx + Math.sin(p.osc) * 0.5; p.y += p.vy;
      if (T.particula === 'murcielago') { if (p.x > W + 30 || p.y < -30) { piezas[i] = nueva(false); piezas[i].x = -30; } p.r = Math.sin(p.osc) * 0.2; }
      else if (p.y > H + 20 || p.y < -30) piezas[i] = nueva(true);
      dibujar(p);
    }
    if (vuelan.length) moverSanta();
    if (cohetes.length) moverCohetes();
    if (chispas.length || caen.length) dibujarExtras();
    rafId = requestAnimationFrame(cuadro);
  }

  /* ---------- 4b. Vuelos: Santa (Navidad), cupido (San Valentín), murciélagos (Halloween) ---------- */
  var vuelan = [], relojSanta = 0, santaDir = -1, cuentaVuelo = 0, chispas = [], caen = [], dibSoltar = {};
  function svgImg(svg) { var im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return im; }
  function regaloSVG(caja, tapa, cinta) {
    return svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="4" y="12" width="24" height="18" rx="2" fill="' + caja + '"/><rect x="2" y="8" width="28" height="7" rx="2" fill="' + tapa + '"/><rect x="14" y="8" width="4" height="22" fill="' + cinta + '"/><path d="M16 8C10 0 4 4 9 8ZM16 8C22 0 28 4 23 8Z" fill="' + cinta + '"/></svg>');
  }
  function corazonSVG(c) {
    return svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M16 29C4 20 1 13 4 8C7 3 13 4 16 10C19 4 25 3 28 8C31 13 28 20 16 29Z" fill="' + c + '"/><path d="M8 9C9 7 11 7 12 8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></svg>');
  }
  function dibujosParaSoltar(tipo) {
    if (!dibSoltar[tipo]) dibSoltar[tipo] = tipo === 'corazones'
      ? [corazonSVG('#e5383b'), corazonSVG('#ff4d6d'), corazonSVG('#ff8fa3')]
      : [regaloSVG('#c1121f', '#e5383b', '#ffd166'), regaloSVG('#1b5e20', '#2e7d32', '#e63946'), regaloSVG('#f1c453', '#ffd166', '#c1121f')];
    return dibSoltar[tipo];
  }
  function programarSanta(primera) {
    clearTimeout(relojSanta);
    var cada = parseFloat(ds.santa == null ? (T && T.vuelo && T.vuelo.cada || '18') : ds.santa);
    if (!T || !T.vuelo || !capa || !(cada > 0)) return;
    relojSanta = setTimeout(lanzarSanta, primera ? 2500 : cada * 1000);
  }
  function lanzarSanta() {
    if (!capa || vuelan.length || !T.vuelo) return;
    var V = T.vuelo, movil = innerWidth < 768;
    if (V.fuegos) { lanzarFuegos(V, movil); return; }
    var lista = V.bandada ? V.imgs : [V.imgs[cuentaVuelo++ % V.imgs.length]]; // bandada: todos juntos; si no, uno distinto cada vez
    santaDir = -santaDir; // alterna: una vez de izquierda a derecha, la próxima al revés
    var y0 = H * (0.1 + Math.random() * 0.28);
    lista.forEach(function (im, i) {
      var w = Math.min(im.w || 280, innerWidth * 0.26) * (movil ? 0.6 : 1), h = w * im.alto / im.ancho;
      var el = new Image(); el.src = BASE + im.src; el.alt = ''; el.decoding = 'async'; el.setAttribute('aria-hidden', 'true');
      el.className = 'tmp-santa' + (V.aleteo ? ' tmp-aleteo' : ''); el.style.width = w + 'px';
      if (V.aleteo) el.style.animationDelay = (-i * 0.13) + 's';
      var atraso = i * w * 0.9; // la bandada viene un poco escalonada
      vuelan.push({ el: el, w: w, h: h, dir: santaDir, x: santaDir > 0 ? -w - atraso : W + atraso, y0: y0 + i * (movil ? 26 : 44) * (i % 2 ? 1 : -1) + (i ? 30 : 0),
        t: i * 17, v: (W + w) / (movil ? 380 : 520) * (1 + i * 0.08), movil: movil });
      document.body.appendChild(el);
    });
  }
  function quitarSanta() {
    vuelan.forEach(function (s) { s.el.remove(); }); vuelan = [];
    fuegos.forEach(function (f) { f.remove(); }); fuegos = []; cohetes = []; clearTimeout(relojLetrero);
  }

  /* Fuegos artificiales (Año Nuevo): tandas de cohetes que suben con estela y abren la imagen al llegar */
  var cohetes = [], fuegos = [], relojLetrero = 0;
  function lanzarFuegos(V, movil) {
    var n = movil ? 2 : 3, giro = cuentaVuelo++;
    for (var i = 0; i < n; i++) {
      var w = Math.min(movil ? 190 : 330, W * 0.45), im = V.imgs[(giro + i) % V.imgs.length];
      new Image().src = BASE + im.src; // precarga mientras sube el cohete
      // cada cohete en su franja, para que no estallen uno encima de otro
      cohetes.push({ x: W * (i + 0.25 + Math.random() * 0.5) / n, y: H + 10, meta: H * (0.16 + Math.random() * 0.24), espera: i * 42, w: w, src: im.src });
    }
    // va con reloj y no con los cuadros, para que salga también en equipos lentos
    if (V.letreros && giro % 3 === 0) {
      var letrero = V.letreros[(giro / 3) % V.letreros.length]; new Image().src = BASE + letrero;
      relojLetrero = setTimeout(function () { if (capa) ponerEfecto('tmp-saludo', letrero); }, 900);
    }
    programarSanta(false);
  }
  function moverCohetes() {
    for (var i = cohetes.length - 1; i >= 0; i--) {
      var c = cohetes[i];
      if (c.espera-- > 0) continue;
      c.y -= Math.max(2.5, (c.y - c.meta) * 0.045);
      if (chispas.length < 140) chispas.push({ x: c.x + (Math.random() - 0.5) * 3, y: c.y, vx: (Math.random() - 0.5) * 0.4, vy: 0.4 + Math.random() * 0.5,
        l: 0, L: 22 + Math.random() * 18, r: 1 + Math.random() * 1.2, c: T.vuelo.chispas[Math.random() * T.vuelo.chispas.length | 0] });
      if (c.y <= c.meta) { cohetes.splice(i, 1); estallar(c); }
    }
  }
  function estallar(c) {
    var el = ponerEfecto('tmp-fuego', c.src);
    el.style.width = c.w + 'px'; el.style.left = Math.max(0, Math.min(W - c.w, c.x - c.w / 2)) + 'px'; el.style.top = (c.y - c.w / 2) + 'px';
  }
  function ponerEfecto(clase, src) { // imagen fija que se anima una vez y se quita sola
    var el = new Image(); el.alt = ''; el.className = clase; el.setAttribute('aria-hidden', 'true');
    el.addEventListener('animationend', function () { el.remove(); fuegos = fuegos.filter(function (f) { return f !== el; }); });
    el.src = BASE + src; fuegos.push(el); document.body.appendChild(el);
    return el;
  }
  function moverSanta() {
    var V = T.vuelo, fuera = 0;
    for (var n = 0; n < vuelan.length; n++) {
      var s = vuelan[n]; s.t++; s.x += s.v * s.dir;
      var y = s.y0 + Math.sin(s.t / 22) * (V.aleteo ? 18 : 10);
      s.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scaleX(' + s.dir + ')';
      if (V.chispas) { // estela desde la parte de atrás
        var atrasX = s.x + (s.dir > 0 ? s.w * 0.06 : s.w * 0.94), atrasY = y + s.h * 0.72;
        for (var k = 0; k < (s.movil ? 1 : 2); k++) {
          if (chispas.length < 140) chispas.push({ x: atrasX + (Math.random() - 0.5) * 10, y: atrasY + (Math.random() - 0.5) * s.h * 0.25,
            vx: -s.dir * Math.random() * 0.7, vy: (Math.random() - 0.3) * 0.6, l: 0, L: 40 + Math.random() * 45,
            r: 0.8 + Math.random() * 1.8, c: V.chispas[Math.random() * V.chispas.length | 0] });
        }
      }
      if (V.soltar && s.t % 55 === 20 && caen.length < 12) {
        var dib = dibujosParaSoltar(V.soltar);
        caen.push({ x: s.x + s.w * (s.dir > 0 ? 0.3 : 0.7), y: y + s.h * 0.55, vx: s.dir * (0.4 + Math.random() * 0.6), vy: -1.2,
          r: 0, vr: (Math.random() - 0.5) * 0.12, s: (s.movil ? 16 : 20) + Math.random() * 8, im: dib[Math.random() * dib.length | 0],
          flota: V.soltar === 'corazones' });
      }
      if ((s.dir > 0 && s.x > W + 20) || (s.dir < 0 && s.x < -s.w - 20)) fuera++;
    }
    if (fuera === vuelan.length) { quitarSanta(); programarSanta(false); }
  }
  function dibujarExtras() {
    var i, c;
    for (i = chispas.length - 1; i >= 0; i--) {
      c = chispas[i]; c.l++; c.x += c.vx; c.y += c.vy; c.vy += 0.01;
      if (c.l > c.L) { chispas.splice(i, 1); continue; }
      var a = 1 - c.l / c.L;
      ctx.globalAlpha = a * 0.35; ctx.fillStyle = c.c; ctx.beginPath(); ctx.arc(c.x, c.y, c.r * 2.6, 0, 6.283); ctx.fill();
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.283); ctx.fill();
    }
    for (i = caen.length - 1; i >= 0; i--) {
      c = caen[i]; c.vy += c.flota ? 0.03 : 0.12; c.x += c.vx + (c.flota ? Math.sin(c.y / 30) * 0.6 : 0); c.y += c.vy; c.r += c.vr;
      if (c.y > H + 40) { caen.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = 1; ctx.translate(c.x, c.y); ctx.rotate(c.flota ? Math.sin(c.r) * 0.3 : c.r);
      if (c.im.complete) ctx.drawImage(c.im, -c.s / 2, -c.s / 2, c.s, c.s);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function parar() { cancelAnimationFrame(rafId); rafId = 0; }
  function seguir() { if (!rafId && capa && !document.hidden) rafId = requestAnimationFrame(cuadro); }
  function alCambiarVisibilidad() { document.hidden ? parar() : seguir(); }

  function iniciarParticulas() {
    if (reducido && reducido.matches) return; // respeta "reducir movimiento"
    var max = parseInt(ds.particulas || '40', 10);
    if (T.particula === 'murcielago') max = Math.ceil(max / 4); // los murciélagos son grandes: pocos
    if (innerWidth < 768) max = Math.ceil(max / 2);
    if (max <= 0) return;
    capa = document.createElement('canvas'); capa.className = 'tmp-capa'; capa.setAttribute('aria-hidden', 'true');
    document.body.appendChild(capa); ctx = capa.getContext('2d'); medir();
    piezas = []; for (var i = 0; i < max; i++) piezas.push(nueva(false));
    addEventListener('resize', medir); document.addEventListener('visibilitychange', alCambiarVisibilidad);
    seguir(); programarSanta(true);
  }

  /* ---------- 5. Decoraciones en elementos marcados ---------- */
  // Nombre en data-temporada → papel de la imagen en el tema (los nombres viejos siguen sirviendo)
  var PAPELES = { personaje: 'personaje', elfo: 'personaje', grupo: 'grupo', elfos: 'grupo', asoma: 'asoma', 'elfo-asoma': 'asoma',
                  izquierda: 'izquierda', palmera: 'izquierda', derecha: 'derecha', arbol: 'derecha', abajo: 'abajo', regalos: 'abajo' };
  var CLASE_PAPEL = { personaje: 'tmp-elfo', grupo: 'tmp-elfos', asoma: 'tmp-asoma', izquierda: 'tmp-palmera', derecha: 'tmp-arbol', abajo: 'tmp-regalos' };
  var turno = {};
  function decorar() {
    turno = {};
    var root = document.documentElement.style;
    root.setProperty('--tmp-acento', T.acento); root.setProperty('--tmp-borde', T.borde);
    root.setProperty('--tmp-mascara', MASCARA); root.setProperty('--tmp-mascara-nieve', MASCARA_NIEVE); root.setProperty('--tmp-sello', T.sello); root.setProperty('--tmp-sello-tinta', T.selloTinta);

    document.querySelectorAll('[data-temporada]').forEach(function (el) {
      var tipos = el.getAttribute('data-temporada').split(/\s+/);
      el.classList.add('tmp-on');
      if (getComputedStyle(el).position === 'static') el.classList.add('tmp-pos');
      function poner(clase, html) {
        var d = document.createElement('span'); d.className = clase + ' tmp-extra'; d.setAttribute('aria-hidden', 'true');
        if (html) d.innerHTML = html; el.appendChild(d); return d;
      }
      if (tipos.indexOf('lazo') > -1) poner('tmp-lazo', T.lazo);
      if (tipos.indexOf('mascota') > -1) poner('tmp-mascota', T.mascota);
      if (tipos.indexOf('borde') > -1) poner('tmp-borde');
      if (tipos.indexOf('sello') > -1) poner('tmp-brillo-sello');
      if (tipos.indexOf('nieve') > -1) poner('tmp-nieve');
      if (tipos.indexOf('corona') > -1) poner('tmp-corona', T.corona ? coronaSVG() : T.lazo);
      var IMG = T.imagenes || {};
      var MOV = T.mov || {}, hechos = {};
      tipos.forEach(function (tipo) {
        var papel = PAPELES[tipo], lista = papel && IMG[papel];
        if (!lista || hechos[papel]) return; hechos[papel] = 1;
        turno[papel] = (turno[papel] || 0) + 1;
        var src = lista[(turno[papel] - 1) % lista.length];
        var anim = papel !== 'asoma' && MOV[papel] ? ' class="tmp-a-' + MOV[papel] + '"' : '';
        poner('tmp-img ' + CLASE_PAPEL[papel], '<img src="' + BASE + src + '" alt="" decoding="async" loading="lazy"' + anim + '>');
      });
      if (tipos.indexOf('guirnalda') > -1 && IMG.guirnalda) poner('tmp-img tmp-guirnalda').style.backgroundImage = 'url("' + BASE + IMG.guirnalda + '")';
      if (tipos.indexOf('luces') > -1 && IMG.luces) {
        poner('tmp-img tmp-luces-img').style.backgroundImage = 'url("' + BASE + IMG.luces + '")';
      } else if (tipos.indexOf('luces') > -1) {
        var n = Math.max(6, Math.round(el.offsetWidth / 48)), html = '';
        for (var i = 0; i < n; i++) html += '<i style="--c:' + T.luces[i % T.luces.length] + ';--d:-' + (i * 0.37 % 1.6).toFixed(2) + 's"></i>';
        poner('tmp-luces', html);
      }
    });
    document.documentElement.setAttribute('data-tema-temporada', Temporada.temaActual);
  }

  function limpiar() {
    parar();
    if (capa) { capa.remove(); capa = null; }
    clearTimeout(relojSanta); quitarSanta(); chispas = []; caen = [];
    removeEventListener('resize', medir); document.removeEventListener('visibilitychange', alCambiarVisibilidad);
    document.querySelectorAll('.tmp-extra').forEach(function (n) { n.remove(); });
    document.querySelectorAll('.tmp-on').forEach(function (n) { n.classList.remove('tmp-on', 'tmp-pos'); });
    document.documentElement.removeAttribute('data-tema-temporada');
    document.documentElement.classList.remove('tmp-quieto'); clearTimeout(relojFin);
  }

  /* ---------- 6. Botón para apagar / encender ---------- */
  var boton = null;
  function pintarBoton(apagado) {
    if (ds.boton === 'no' || !Temporada.temaActual) return;
    if (!boton) {
      boton = document.createElement('button'); boton.type = 'button'; boton.className = 'tmp-boton';
      boton.addEventListener('click', function () { apagadoPorUsuario() ? Temporada.encender() : Temporada.apagar(); });
      document.body.appendChild(boton);
    }
    var ic = TEMAS[Temporada.temaActual].icono;
    boton.textContent = apagado ? ic + ' Encender' : ic + ' Apagar efectos';
    boton.setAttribute('aria-pressed', apagado ? 'true' : 'false');
  }
  function apagadoPorUsuario() { return guardado(CLAVE) === '1'; }

  /* ---------- 7. API pública ---------- */
  var Temporada = window.Temporada = {
    temas: TEMAS,
    temaActual: null,
    iniciar: function (op) {
      op = op || {};
      limpiar();
      this.temaActual = elegirTema(op.tema || ds.tema || 'auto', op);
      if (!this.temaActual) { if (boton) { boton.remove(); boton = null; } return; }
      T = TEMAS[this.temaActual];
      ponerCSS();
      if (!apagadoPorUsuario()) { decorar(); iniciarParticulas(); programarFin(parseFloat(op.duracion != null ? op.duracion : ds.duracion)); }
      pintarBoton(apagadoPorUsuario());
    },
    apagar: function () { guardado(CLAVE, '1'); limpiar(); pintarBoton(true); },
    encender: function () { guardado(CLAVE, null); this.iniciar({ tema: this.temaActual }); },
    porFecha: temaPorFecha,
    volar: function () { if (capa && T && T.vuelo) { clearTimeout(relojSanta); quitarSanta(); lanzarSanta(); return true; } return false; },
    santa: function () { return this.volar(); }
  };

  // Si el usuario cambia "reducir movimiento" con la página abierta, se respeta al momento.
  if (reducido && reducido.addEventListener) reducido.addEventListener('change', function () { if (Temporada.temaActual && !apagadoPorUsuario()) Temporada.iniciar({ tema: Temporada.temaActual }); });

  if (ds.tema !== 'manual') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { Temporada.iniciar(); });
    else Temporada.iniciar();
  }
})();
