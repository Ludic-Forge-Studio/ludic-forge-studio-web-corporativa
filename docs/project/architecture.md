# Arquitectura

Vue 3, TypeScript, Vite, Pinia y Vue Router. Es una SPA estática. El pago y la API de pruebas son procesos Node aparte, en `server/`.

## Carpetas de `src/`

| Carpeta | Qué hay |
| --- | --- |
| `data/` | Todo el contenido que cambia: catálogo, juegos, fotos, vídeos, dudas, legal, contacto |
| `views/` | Una por página. Se descargan al entrar, menos la home |
| `components/` | Piezas compartidas: mesa cenital, comprobador, carril, tapas, 3D, formularios |
| `composables/` | Scroll, envío de formularios y SEO |
| `stores/` | El carrito, guardado en el navegador |
| `three/` | La mesa en 3D y sus materiales |
| `styles/` | Colores, superficies y piezas básicas |

`data/catalog.ts` lo usa también `server/demo.mjs`, así que no puede importar nada del navegador.

## Un ajuste para abrir la tienda

`VITE_STORE_OPEN=1` cambia toda la web de «Avísame» a vender. Vive en `src/data/site.ts`. Con 0, el carrito es una lista que se manda por formulario.

## Mesa en 3D

`three/tableModel.ts` monta la mesa a partir de largo y ancho: patas, fondo, marco con carril, tapete y tapas. Las piezas y el grabado se ponen encima. Se usa en la ficha (despiece), en los accesorios y en `/monta-tu-mesa`.

- three.js pesa unos 150 kB comprimido y solo se descarga al acercarse a un visor.
- Solo pinta cuando algo cambia y mientras se ve.
- Madera `oak_veneer_01` y luz `photo_studio_loft_hall`, de Poly Haven (CC0).
- Sin WebGL se ve la imagen del producto.

## Mesa vista desde arriba

`TopTable.vue` la dibuja a escala: 1 unidad es 1 cm, con la variable `--u`. La usan la home, el comprobador, a medida, clubes y las landings.

## SEO

Títulos, descripción, canonical y datos estructurados se ponen en el navegador, desde `composables/seo.ts`. Las direcciones antiguas redirigen desde `router.ts`. Falta prerenderizar para que buscadores y redes reciban el HTML completo, y devolver un 404 real desde el servidor.
