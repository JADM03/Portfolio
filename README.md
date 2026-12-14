# Portfolio — Joaquín Duboscq

Portfolio personal con temática original de **creación de personaje de un RPG de fantasía oscura**. Hecho a mano con HTML, CSS y JavaScript, sin frameworks ni herramientas de build.

🔗 **https://jadm03.github.io/portfolio/**

## Qué tiene

- Intro en la que el nombre aparece poco a poco sobre una franja oscura; se salta con clic, cualquier tecla o «Saltar» y solo sale una vez por sesión.
- Brasas dibujadas en `<canvas>`, secciones que aparecen al hacer scroll y menú que marca la sección actual.
- Tecnologías como «piezas de equipo» con descripción al pasar el ratón o enfocar con el teclado.
- Respeta `prefers-reduced-motion`: sin animaciones si el sistema las tiene desactivadas.
- Responsive, con menú plegable en móvil.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | Estructura de la página |
| `data.js` | **Todo el contenido** (textos, tecnologías, proyecto, trayectoria, contacto) |
| `main.js` | Pinta las secciones a partir de `data.js` |
| `effects.js` | Intro, brasas, apariciones y menú |
| `styles.css` | Estilos |
| `check.mjs` | Comprobación automática del contenido y de la página |

## Cambiar contenido

Edita `data.js`. Para añadir capturas de GameFeed, súbelas a una carpeta `capturas/` y añádelas en `project.media`:

```js
media: [
  { src: 'capturas/feed.jpg', alt: 'Feed de tráilers' },
],
```

## Comprobar

Con Node.js y Chrome instalados:

```bash
node check.mjs
```

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**. En un par de minutos está en la dirección de arriba.
