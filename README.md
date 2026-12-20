# temporada.js — copia central

Efectos de temporada (Navidad, San Valentín, Halloween, Madres, Verano) para las webs de clientes.
Todas las webs cargan este mismo archivo, así que un cambio aquí llega a todas.

## Instalar en una web

Pegar antes de `</body>` (y borrar la copia local de `temporada.js` y `temporada-img/` si la había):

```html
<script src="https://riveraalex686-eng.github.io/temporada/temporada.js" data-tema="auto" defer></script>
```

Las imágenes se cargan solas desde `temporada-img/` junto al script; no hay que copiarlas al sitio.
Las demás opciones (`data-santa`, `data-desde`, `data-hasta`, `data-duracion`, etc.) funcionan igual.

## Publicar un cambio

1. Edita `temporada.js` o cambia imágenes en `temporada-img/` (en github.com: botón del lápiz, o "Add file → Upload files").
2. Haz commit en la rama `main`.
3. GitHub Pages lo publica en 1–2 minutos. Los navegadores guardan el archivo como máximo 10 minutos,
   así que en unos 10 minutos todas las webs tienen la versión nueva.

Si un cambio rompe algo: en GitHub abre el historial del archivo y revierte el commit; vuelve igual de rápido.

## Probar

La demo está en https://riveraalex686-eng.github.io/temporada/ — añade `?temporada=halloween` (u otro tema) a la URL de cualquier web para ver un tema fuera de fecha.

## Iconos de la barra de navegación

En Navidad, los iconos de la barra (inicio, cuenta, carrito, menú, buscar, favoritos, avisos) se cambian por dibujos navideños
originales: casita nevada, reno, carrito con regalos, bastones de caramelo, lupa con copo de nieve, bola del árbol y campana.
Se ponen del mismo tamaño que el icono original, el texto y el globito del carrito no se tocan, y al terminar la temporada
(o al apagar los efectos) vuelve el icono de siempre.

Marca cada icono (el `svg`, `img` o `<i>`, o el `span` que lo envuelve):

```html
<a href="/"><svg data-temporada-icono="inicio">…</svg>Inicio</a>
<a href="/cuenta"><svg data-temporada-icono="cuenta">…</svg>Cuenta</a>
<a href="/carrito"><svg data-temporada-icono="carrito">…</svg><span class="badge">1</span>Carrito</a>
```

Nombres: `inicio`, `cuenta`, `carrito`, `menu`, `buscar`, `favoritos`, `avisos` (también sirven `home`, `user`, `cart`, `browse`, `search`, `wishlist`, `bell`).
Los demás temas todavía no traen iconos: ahí el icono original se queda igual.
