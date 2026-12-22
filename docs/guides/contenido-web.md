# Cambiar contenido

Todo está en `src/data/`. No hace falta tocar las páginas.

| Quiero cambiar | Fichero | Cómo |
| --- | --- | --- |
| Una foto que falta | `photos.ts` | Guarda la foto en `public/images/fotos/` y pon su ruta en `src` |
| Un vídeo | `videos.ts` | Pega el enlace de YouTube en `youtube`. Se carga solo al darle al play |
| WhatsApp, teléfono, correo y redes | `site.ts` | Rellena `contact`. Lo vacío no sale |
| Una reseña | `social-proof.ts` | Añádela a `reviews`. Solo de compras reales |
| Un club o tienda con mesa | `social-proof.ts` | Añádelo a `partners` con `demo: true` |
| Precios y medidas | `catalog.ts` | `rangeCents` va en céntimos. Dos números iguales son precio fijo |
| El estado de una prueba | `workshop.ts` | Cambia `state` a «en curso» o «superada» |
| Una duda | `faqs.ts` | Cada página tiene su lista |
| Textos legales | `legal.ts` | Provisionales, los revisa la gestoría |

## Formularios

Se mandan por POST en JSON a `VITE_LEADS_URL`. Llegan con `tipo` (aviso, consulta, pedido, a-medida, club o lista), `pagina` y los campos rellenos.
