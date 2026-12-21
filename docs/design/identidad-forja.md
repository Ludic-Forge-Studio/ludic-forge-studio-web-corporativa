# Identidad "Forja"

Concepto: una forja donde nacen las próximas aventuras. Es una forja contemporánea con alma de taberna, hecha por jugadores para jugadores.

Estado: aplicada en toda la web.

## Dónde vive

- `src/forge/forge.css`: tokens (`--lf-*`), la base bajo `:where(.forge)` y las piezas (`.lf-btn`/`.button`, `.lf-link`/`.text-link`, `.lf-kicker`/`.eyebrow`, `.lf-wrap`, `.lf-section`, `.lf-parchment`).
- `src/style.css` y `src/views.css`: componentes compartidos de las páginas interiores (cabeceras, tarjetas, paneles, formularios, filtros, ficha técnica, carrito). Mantienen las variables antiguas como alias de los tokens.
- `src/forge/ForgeHeader.vue` y `ForgeFooter.vue`: header y footer nuevos.
- `src/forge/ForgeMark.vue`: marca provisional. Es un bloque de madera en isométrico que también es un dado, con una chispa ámbar.
- `src/forge/DieFace.vue`: cara de dado del 1 al 6, para marcar las secciones.
- `src/App.vue`: la carcasa `.forge` con el header y el footer.

## Reglas

- Color: dominan el carbón y los marrones, con grano sutil. El pergamino se usa para el texto y para una sección clara con curvas de nivel, como un mapa. El ámbar es la acción principal (el hierro al rojo). La arcilla es la acción en fondo claro. El verde tapete solo aparece donde se juega (modo partida, cierre). El azul acero queda de reserva.
- Tipografía: Big Shoulders Display (800–900, mayúsculas) para los titulares. Archivo variable para el texto. Los rótulos van con `font-stretch: 115%`.
- Botones: placa con esquinas biseladas (`corner-shape: bevel`; si el navegador no lo soporta, radio de 3px). Llevan un bisel forjado con sombra interior. Al pasar el ratón se "calientan" con un brillo ámbar desplazado.
- Bordes: líneas de hierro de 1px y radios pequeños (2–6px). Los marcos de madera usan `--lf-earth` con relieve interior.
- Hero: vídeo a pantalla completa (`100svh` menos el header) que se queda fijo mientras el scroll lo mueve adelante y atrás (`public/video/hero-transformacion.mp4`, sin audio y con keyframe cada 4 fotogramas para que rebobinar sea fluido; se carga como blob). El texto y la sombra se retiran al abrirse la mesa. Con "reducir movimiento" no se fija y se ve el fotograma final.
- Movimiento: el titular sale de la forja al cargar y "La partida sigue." se calienta. La transformación comedor → partida se hace con un barrido (`clip-path`), ligado al scroll o a los botones. Se respeta `prefers-reduced-motion`.
- Fuera: neón, RGB, medievalismo, adornos, degradados llamativos. Solo hay un degradado, para que se lea el texto del hero, y una luz cálida sobre el tapete del cierre.

## Pendiente

- La marca es provisional. Falta un logotipo definitivo.
- Las imágenes siguen siendo las de antes. Si se rehacen, hay que seguir la guía de fotografía del brief: madera con vetas, luz cálida y contrastada, tapetes de color.
