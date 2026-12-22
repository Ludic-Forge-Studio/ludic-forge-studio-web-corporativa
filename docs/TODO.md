# TODO de Jordi

Solo lo que tienes que hacer o decidir tú. Por orden.

## Para publicar la web nueva

- [ ] Elegir dónde llegan los formularios y ponerlo en `VITE_LEADS_URL`. Tiene que aceptar un POST en JSON. Sin esto, la web avisa de que el mensaje no ha llegado.
- [ ] Pasar WhatsApp, teléfono y correo a `src/data/site.ts`. Mientras estén vacíos, no se enseñan.
- [ ] Pasar los enlaces de Instagram, TikTok y YouTube, en el mismo fichero. No los he encontrado buscando. Ojo: el canal @ludicforge de YouTube es de otra persona (GTA V).
- [ ] Decir qué vídeo va en cada hueco, en `src/data/videos.ts`: el taller, cómo se hace, montaje, tapas, tapete, carril, Topper y estantería.
- [ ] Leer la historia de `/el-taller` y de la home («Nos cansamos de recoger»). La he redactado yo: cambiadla por la vuestra si no fue así.
- [ ] Hacer las fotos. La lista por orden está en el [plan](project/plan-web.md#9-fotos-que-faltan).
- [ ] Registrar o conectar el dominio ludicforgestudio.com. Hoy no existe, y la web lo usa en el canonical, el sitemap y las imágenes para redes.
- [ ] Decidir si el repositorio de GitHub debe seguir siendo público. Se ven los costes y los planes de `docs/`.
- [ ] Dar los datos del titular para los textos legales: nombre o razón social, NIF y dirección.

## Para decidir con Álex

- [ ] Los precios previstos de todo lo que no es Classic, y cuánto cuesta el grabado.
- [ ] Los colores de tapete. He puesto verde, azul acero, arcilla y carbón.
- [ ] El hueco de Compact. He supuesto 80 × 80 cm.
- [ ] Si la mesa de prueba en un club o tienda os interesa, y en qué condiciones.

## Para abrir la tienda

- [ ] Alta fiscal, seguro de responsabilidad civil y las nueve pruebas.
- [ ] Preguntar a la gestoría por los textos legales, el aviso de garantía y el botón de desistimiento.
- [ ] Validar con Redsys y beply y activar el [pago](guides/checkout-redsys.md). Al terminar, `VITE_STORE_OPEN=1`.
