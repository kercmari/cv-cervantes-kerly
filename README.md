# Portafolio de Kerly Cervantes

Sitio estático, sin compilación: https://kercmari.github.io/cv-cervantes-kerly/

- `assets/js/data.js`: todos los textos y proyectos, en español e inglés. Para agregar un proyecto, copia un bloque de `PROJECTS`.
- `assets/js/main.js`: escena inicial, habilidades, anillo 3D, tarjetas de proyectos, videos e idioma.
- `assets/css/style.css`: estilos.

- `assets/cv/`: un PDF por idioma (`_ES` y `_EN`). El botón elige el archivo según el idioma activo.
- El botón ámbar se usa solo para demos. El estado de cada proyecto está en `state`.

Verlo en local: `python3 -m http.server 8790` y abrir http://127.0.0.1:8790
