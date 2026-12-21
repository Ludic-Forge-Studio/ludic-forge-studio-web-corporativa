# Configurador

La vista conceptual permite elegir modelo, acabado y tapete. Muestra la imagen del modelo, las muestras, el resumen y el rango orientativo del modelo base.

La fase comercial incorporará dimensiones, patas, tapas, iluminación, accesorios, cantidades y servicios. El servidor validará disponibilidad, reglas de compatibilidad, precios y referencias. El área de previsualización podrá pasar de imágenes por variante a 3D.

La configuración se puede compartir por URL. El rango orientativo se recalcula según unidades. Los extras quedan pendientes de validar. El modelo portátil excluye iluminación y accesorios de borde en la demostración.

## Prueba 3D de la Classic

Con la Classic elegida, el configurador muestra un visor 3D en tiempo real (`src/ClassicViewer3D.vue`) en lugar de la imagen. Si el navegador no tiene WebGL, vuelve a la imagen y al esquema de siempre.

- **Modelo por código, no modelado.** `src/three/classicTable.ts` monta la mesa a partir de largo y ancho: marco, patas, fondo, tapete, listones de apoyo y tapas de unos 50 cm. Cambiar una medida reconstruye la mesa al momento.
- **Modo comedor / modo juego.** Las tapas salen una a una y se apilan junto a la mesa. Si el usuario tiene activado "reducir movimiento", el cambio es instantáneo.
- **Materiales.** Madera con texturas PBR escaneadas de Poly Haven (CC0): `oak_veneer_01` (roble natural), `walnut_veneer` (nogal) y `black_oak_veneer` (roble oscuro), en `public/textures/wood/`. El tapete es un material de paño con relieve generado en canvas.
- **Fondo.** El lienzo es transparente y el suelo solo recoge sombras: la mesa flota sobre el fondo de la web, sin marco.
- **Luz.** Entorno HDR real (`photo_studio_loft_hall`, Poly Haven, CC0, reducido a 512 × 256) en `public/hdri/estudio.hdr`, una luz principal con sombra suave y oclusión horneada en canvas (contacto bajo patas y mesa, y bordes del foso).
- **Peso.** three.js va en un chunk aparte (~150 kB gzip) que solo se descarga al abrir la Classic en el configurador. Además: unos 600 kB de texturas por acabado (solo el elegido) y 512 kB del HDR. Solo se renderiza cuando algo cambia.

Pendiente: las medidas del visor todavía no pasan al resumen, a la URL compartida ni al guardado. Tampoco están las opciones de iluminación y accesorios en 3D.
