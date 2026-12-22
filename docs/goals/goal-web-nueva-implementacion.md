# Goal: web nueva · implementación

Terminado el 22/12/2026. La web se ha rehecho de cero: estructura, textos, diseño e interacción. El porqué de cada página está en el [plan](../project/plan-web.md).

## Qué se ha hecho

- 14 páginas, más 12 fichas de producto y 5 textos legales. Las direcciones antiguas redirigen.
- Dos modos con un ajuste: prelanzamiento (por defecto) y tienda abierta, con `VITE_STORE_OPEN=1`.
- La página es la mesa: cada sección es una superficie (roble, tapete, carbón, papel de plano) y se une a la siguiente con colas de milano.
- Interacciones, cada una con un motivo:

| Dónde | Qué pasa |
| --- | --- |
| Portada | La mesa se abre al bajar |
| Un sábado | La hora, la luz, las tapas y la comida cambian con el scroll |
| Mesas | Tres preguntas apagan las que no encajan |
| ¿Cabe? | Se mueve la mesa por la habitación y avisa si no salen las sillas |
| Carril | Las piezas se arrastran y se empujan entre ellas |
| Ficha | Se quitan las tapas a mano y la mesa se despieza en 3D |
| Monta tu mesa | 3D con tapete, piezas y grabado. Se comparte con un enlace |
| Landings | Tableros a escala, dado de 20 caras y cinta métrica |
| Clubes | Reparte mesas por los metros del local |

- Huecos para fotos y vídeos, con el encargo escrito. Vídeos de YouTube en el taller, las fichas y la ayuda.
- Dudas propias en cada página, venta cruzada en fichas y lista, y datos estructurados.
- Documentación reordenada en `docs/` y resumen en Craft («12. Web»).

## Decisiones y supuestos

- Hueco de Compact de 80 × 80 cm, con el mismo marco que Classic.
- Cuatro colores de tapete, sacados de la paleta de marca.
- Paso libre: 75 cm para sacar la silla y 90 cm para pasar por detrás.
- La historia de cómo empezasteis es un borrador mío.
- Sin reseñas, clientes ni logos inventados.
- Los vídeos no se enlazan: no he encontrado vuestro canal, y @ludicforge es de otra persona.
- El test de la API esperaba el precio antiguo de Classic. Ahora espera 890 €.

## Cómo probarlo

```sh
npm run dev
```

Para ver la tienda abierta, `VITE_STORE_OPEN=1` en `.env.local`. Para ver el pago hace falta el [servidor de pruebas](../guides/checkout-redsys.md).

Comprobado: lint, tipos, build, tests de API y de pago, 21 páginas en escritorio y móvil, interacciones, formularios (con y sin destino), movimiento reducido y accesibilidad con axe.

## Límites

- Una mesa con grabado no se puede pagar todavía: el servidor solo acepta opciones cerradas.
- Los formularios no llegan a ningún sitio hasta poner `VITE_LEADS_URL`. La web lo avisa encima del formulario.
- Los metadatos se ponen en el navegador. Falta prerenderizar.
- Lo que depende de Jordi está en el [TODO](../TODO.md).
