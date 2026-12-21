# Sistema de diseño

Identidad "Forja". El detalle completo está en [design/identidad-forja.md](design/identidad-forja.md).

- Tipografías servidas en local con Fontsource: Big Shoulders Display para los titulares y Archivo variable para la navegación, el cuerpo y los controles.
- Los tokens `--lf-*` (color, tipografía, espaciado, bordes, sombras, movimiento y texturas) están en `src/forge/forge.css`. `style.css` y `views.css` los consumen. Las variables antiguas (`--paper`, `--olive`…) se mantienen como alias.
- Botones, enlaces, paneles, tarjetas, filtros, muestras y acordeones comparten estados de foco, hover y disabled. Las muestras son radios nativos y las preguntas frecuentes usan `details`.
- Se respeta `prefers-reduced-motion`. La navegación, las tarjetas y los bloques se reorganizan según el ancho.
