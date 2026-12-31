# temporada.js — copia central

Efectos de temporada (Navidad, Año Nuevo 2027, San Valentín, Halloween, Madres, Verano) para las webs de clientes.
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
