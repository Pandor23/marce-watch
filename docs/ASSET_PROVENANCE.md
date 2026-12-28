# Recursos originales

Fecha de creación: 28 diciembre 2026. Proyecto: MARCE WATCH Alpha 0.2.

- `public/art/sakura-night.svg`: paisaje vectorial original generado por `scripts/generate-art.mjs`, con estrellas, montañas, luna, torii, lago y cerezos. Sin referencias visuales externas ni material de anime.
- `public/favicon.svg` y `src/components/Brand.tsx`: símbolo floral y logotipo originales, construidos con SVG. No son una marca de terceros.
- `public/media/sakura-demo.webm`: clip original de unos ocho segundos, 960×540, sin pista de audio, renderizado a partir del SVG y pétalos procedurales por `scripts/generate-demo.mjs`. Autorizado para esta demo; no proviene de otra transmisión.
- Tipografías: pila del sistema; no hay fuentes o licencias descargadas.
- Iconos: trazados SVG sencillos creados para la interfaz; sin paquetes externos de iconos.

Las dependencias React/Vite/TypeScript/Playwright/axe-core mantienen sus propias licencias, disponibles en sus paquetes. No se incorpora audio o música, contenido audiovisual ajeno, fotografías de Marce o imágenes de anime.

Regeneración opcional: `node scripts/generate-art.mjs` y `npm run media:generate`. No hace falta regenerar para revisar la aplicación.
