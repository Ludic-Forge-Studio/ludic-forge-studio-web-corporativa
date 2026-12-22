import { storeOpen } from "./site";

export interface Faq {
  q: string;
  a: string;
  link?: { to: string; text: string };
}
export type FaqTopic =
  "compra" | "envio" | "montaje" | "cuidados" | "devoluciones" | "repuestos";

const when: Faq = {
  q: "¿Ya puedo comprar una mesa?",
  a: "Todavía no. Estamos con los prototipos y no cobramos nada hasta que la mesa pase sus pruebas. Si nos dejas el correo, te escribimos cuando abra.",
  link: { to: "/el-taller#donde-estamos", text: "En qué punto estamos" },
};
const lids: Faq = {
  q: "¿Dónde dejo las tapas mientras juego?",
  a: "De pie contra la pared, o en el guardatapas, que las sujeta y evita que se rocen.",
  link: { to: "/accesorios/guardatapas-vertical", text: "Ver el guardatapas" },
};
const underneath: Faq = {
  q: "¿De verdad puedo comer con la partida debajo?",
  a: "Para eso está hecha. Las tapas apoyan en el marco y no tocan la partida. Lo que tengas montado tiene que ser más bajo que el hueco, así que las torres altas se quitan.",
};
const spill: Faq = {
  q: "¿Y si se vuelca un vaso encima?",
  a: "Entre tapa y tapa hay una junta fina, así que la mesa no es estanca. Si lo limpias en el momento no debería pasar nada. Es una de las pruebas que haremos antes de venderla.",
};
const sizeChange: Faq = {
  q: "¿Me la podéis hacer 10 cm más larga?",
  a: "Las mesas de catálogo tienen medidas fijas. Eso baja el precio y nos deja probarlas bien. Si necesitas otra medida, es un encargo a medida.",
  link: { to: "/a-medida", text: "Cómo van los encargos" },
};
const assembly: Faq = {
  q: "¿Llega montada?",
  a: "No. Llega en bultos que puede mover una persona y la montas tú, con instrucciones en papel y un vídeo. El tiempo de montaje lo pondremos cuando lo hayamos medido con gente que no la ha visto nunca.",
};
const shipping: Faq = {
  q: "¿Cuánto cuesta el envío?",
  a: "Depende de tu provincia y de los bultos. Lo verás antes de pagar, nunca después. Enviamos a la península.",
};
const engraving: Faq = {
  q: "Si la grabo, ¿la puedo devolver?",
  a: "No. Una mesa grabada es solo tuya y la ley no obliga a aceptarla de vuelta. Sin grabado tienes 14 días. La garantía es la misma en los dos casos.",
};
const wood: Faq = {
  q: "¿Por qué solo hay un acabado?",
  a: "Porque así la madera se ve como es, y hacer un solo acabado nos permite hacerlo bien y no subir el precio. Lo que cambia de una mesa a otra es el tapete, las piezas y el grabado.",
};
const compatible: Faq = {
  q: "¿Las piezas sirven para mi mesa de otra marca?",
  a: "Las que van enganchadas, no: están hechas para nuestro carril. La bandeja de dados sí, porque va suelta.",
};

export const homeFaqs = [
  ...(storeOpen ? [] : [when]),
  underneath,
  spill,
  lids,
  assembly,
  shipping,
];
export const tablesFaqs: Faq[] = [
  {
    q: "Dudo entre Compact y Classic",
    a: "Piensa en cuántos coméis. Si casi siempre sois dos o tres y el comedor es justo, Compact. Si vienen amigos a cenar, Classic.",
  },
  {
    q: "¿Hace falta la Grand para jugar a Warhammer?",
    a: "Para 2.000 puntos, sí: la batalla ocupa 152 × 112 cm y el hueco de Classic es de 140 × 80. Para Kill Team y Combat Patrol te sobra con Classic.",
    link: { to: "/wargames", text: "Mesas para wargames" },
  },
  sizeChange,
  wood,
  lids,
];

const strikeForce: Faq = {
  q: "¿Cabe una partida de 2.000 puntos?",
  a: "En esta no. La batalla ocupa 152 × 112 cm. Para eso está Grand.",
  link: { to: "/mesas/grand", text: "Ver Grand" },
};
export const tableFaqs: Record<string, Faq[]> = {
  classic: [underneath, spill, strikeForce, lids, assembly, engraving],
  compact: [
    {
      q: "¿Caben cuatro comiendo?",
      a: "Sí, una persona por lado. A cuatro con fuentes en medio irás justo.",
    },
    {
      q: "¿Qué juegos no caben?",
      a: "Los que tengan un tablero de más de 80 cm por algún lado. El hueco previsto es de 80 × 80 cm.",
    },
    underneath,
    lids,
    assembly,
    engraving,
  ],
  grand: [
    {
      q: "¿Qué habitación necesito?",
      a: "Unos 3,9 × 3,3 m para pasar por detrás de las sillas. Puedes ponerla más justa si un lado va contra la pared.",
    },
    {
      q: "¿Llego al centro?",
      a: "Desde el lado largo hay unos 72 cm hasta el centro. De pie se llega bien. Sentado, tendrás que estirarte.",
    },
    {
      q: "¿Pasa por la puerta?",
      a: "Va desmontada, así que lo que tiene que pasar son los bultos. Las medidas de cada uno estarán en esta ficha cuando la embalemos por primera vez.",
    },
    underneath,
    lids,
    engraving,
  ],
  lounge: [
    {
      q: "¿Qué medidas tendrá?",
      a: "No están cerradas. Falta probar la altura desde varios sofás. Las publicaremos aquí en cuanto las tengamos.",
    },
    {
      q: "¿Caben las piernas debajo?",
      a: "Es la prueba que nos falta. Una mesa baja con hueco deja menos sitio que una normal, y hay que encontrar el equilibrio.",
    },
    underneath,
    engraving,
  ],
  topper: [
    {
      q: "¿Resbala?",
      a: "Lleva una base antideslizante. Tiene su propia prueba en el taller: se empuja sobre una mesa lisa y no se tiene que mover.",
    },
    {
      q: "¿Puedo comer encima?",
      a: "No. El Topper no lleva tapas: es una superficie de juego que pones y quitas. Si quieres comer con la partida debajo, mira Classic o Compact.",
      link: { to: "/mesas/classic", text: "Ver Classic" },
    },
    {
      q: "¿Sirve para cualquier mesa?",
      a: "Tu mesa tiene que ser igual o más grande que el Topper. Las medidas finales saldrán del prototipo.",
    },
    {
      q: "¿Lleva carril para las piezas?",
      a: "No. La bandeja de dados funciona igual, porque va suelta.",
    },
  ],
};
export const railFaq: Faq = {
  q: "¿Cuánto peso aguanta el carril?",
  a: "Lo probaremos con una jarra llena, enganchando y soltando 50 veces. Cuando acabe la prueba pondremos la cifra.",
  link: { to: "/el-taller#pruebas", text: "Ver las pruebas" },
};
export const pieceFaqs: Record<string, Faq[]> = {
  posavasos: [
    railFaq,
    {
      q: "¿Caben jarras?",
      a: "Las normales de cerveza, esa es la idea. El diámetro exacto saldrá del prototipo.",
    },
    compatible,
  ],
  bandejas: [
    railFaq,
    {
      q: "¿Una por jugador?",
      a: "Es lo más cómodo. En una Classic caben cuatro o seis sin estorbar, repartidas por los lados.",
    },
    compatible,
  ],
  "bandeja-de-dados": [
    compatible,
    {
      q: "¿De qué color es el tapete?",
      a: "Lo eliges tú, entre los mismos colores que el de la mesa.",
    },
  ],
  portacartas: [
    {
      q: "¿Caben cartas con funda?",
      a: "Es la prueba que nos falta. La ranura se hará para que entren enfundadas.",
    },
    compatible,
  ],
  "tablero-de-jugador": [
    railFaq,
    {
      q: "¿Me puedo apoyar?",
      a: "Para escribir, sí. No es para descargar el peso del cuerpo.",
    },
    compatible,
  ],
  "guardatapas-vertical": [
    {
      q: "¿Cuántas tapas caben?",
      a: "Todas las de tu mesa. Va con un separador por tapa.",
    },
    {
      q: "¿Hace falta?",
      a: "No es obligatorio. Puedes dejar las tapas contra la pared si tienes un sitio donde no se caigan ni se rayen.",
    },
  ],
  estanterias: [
    {
      q: "¿Hay que fijarla a la pared?",
      a: "Sí. Una estantería llena de cajas pesa mucho, y más si hay niños en casa.",
    },
    {
      q: "¿Cuánto peso aguanta cada balda?",
      a: "Pondremos la cifra cuando esté probada. Hasta entonces no la vendemos.",
    },
  ],
};
export const piecesFaqs = [
  compatible,
  railFaq,
  {
    q: "¿Puedo comprar las piezas más adelante?",
    a: "Sí. Todas las mesas con carril salen con la ranura hecha, así que puedes empezar sin nada y añadir.",
  },
  {
    q: "¿De qué están hechas?",
    a: "Del mismo abedul que las mesas. Muchas salen de los recortes, y así se tira menos madera.",
  },
] satisfies Faq[];

export const builderNote =
  "El color de la madera en pantalla no es exacto. Es una imagen de diseño.";

export const customFaqs: Faq[] = [
  {
    q: "¿Cuánto cuesta?",
    a: "Entre 690 y 1.750 €, según tamaño y horas. Te damos un precio cerrado antes de empezar.",
  },
  {
    q: "¿La puedo devolver si no me convence?",
    a: "No. Un mueble hecho a tu medida no admite devolución. Por eso no cortamos nada hasta que apruebas el dibujo por escrito.",
  },
  {
    q: "¿Hacéis muebles que no sean de juego?",
    a: "Si lleva hueco de juego o es para guardar juegos, sí. Cocinas y armarios, no.",
  },
];
export const clubFaqs: Faq[] = [
  {
    q: "¿Hay descuento por cantidad?",
    a: "No. El precio es el mismo para todos. Lo que sí hacemos es ayudarte a repartir el local y fabricar por tandas.",
  },
  {
    q: "¿Aguantan el uso de un club?",
    a: "Es la pregunta correcta, y no la vamos a contestar hasta acabar las pruebas. Queremos poner la primera mesa en un club para verlo de verdad.",
    link: { to: "/el-taller#pruebas", text: "Qué vamos a probar" },
  },
  {
    q: "¿Vendéis tapetes y tapas sueltas?",
    a: "Sí, como repuesto. En un local es lo primero que se gasta.",
  },
  {
    q: "¿Hacéis factura?",
    a: "Sí, siempre, con el IVA desglosado.",
  },
];
export const playerFaqs: Record<"tablero" | "rol" | "wargames", Faq[]> = {
  tablero: [
    {
      q: "¿Caben los tableros de cada jugador?",
      a: "En Classic, un tablero grande deja unos 30 cm a cada lado. Si tus juegos llevan muchos tableros personales, el tablero de jugador te da sitio fuera.",
      link: {
        to: "/accesorios/tablero-de-jugador",
        text: "Ver el tablero de jugador",
      },
    },
    underneath,
    lids,
  ],
  rol: [
    {
      q: "¿Y la pantalla del director?",
      a: "Se queda dentro del hueco, así que tapa menos la vista. Si es muy alta, se quita antes de poner las tapas.",
    },
    {
      q: "Somos seis. ¿Classic o Grand?",
      a: "Classic si coméis en ella: caben seis y todo el mundo llega al mapa. Grand si montáis escenografía grande o jugáis con dos mapas juntos.",
    },
    underneath,
  ],
  wargames: [
    {
      q: "¿El hueco es de 6 × 4 pies de verdad?",
      a: "Sí. El de Grand mide 185 × 124 cm y el tapete de 6 × 4 pies, 183 × 122. Entra con un centímetro por lado.",
    },
    {
      q: "¿Puedo dejar la escenografía montada?",
      a: "Lo que sea más bajo que el hueco, sí. Los edificios altos hay que quitarlos para poner las tapas. La altura exacta la publicaremos con el prototipo.",
    },
    {
      q: "¿Llego al centro de la Grand?",
      a: "Desde el lado largo hay unos 72 cm. De pie, como se juega casi siempre, llegas bien.",
    },
  ],
};

export const helpTopics: { id: FaqTopic; name: string; items: Faq[] }[] = [
  {
    id: "compra",
    name: "Comprar",
    items: [
      ...(storeOpen ? [] : [when]),
      {
        q: "¿Tengo que crear una cuenta?",
        a: "No. Ni para preguntar ni para comprar.",
      },
      {
        q: "¿Cómo se paga?",
        a: "Con tarjeta, al hacer el pedido. Los accesorios que haya en el taller salen enseguida. Las mesas se fabrican después de pagarlas.",
      },
      {
        q: "¿El precio lleva IVA?",
        a: "Sí, siempre. El envío va aparte y lo ves antes de pagar.",
      },
      {
        q: "¿Qué significa «precio previsto»?",
        a: "Que esa mesa aún no está probada y el precio puede cambiar. El de Classic está cerrado: 890 €.",
      },
      sizeChange,
      wood,
    ],
  },
  {
    id: "envio",
    name: "Envío",
    items: [
      shipping,
      {
        q: "¿Cuánto tarda?",
        a: "Cada mesa se hace cuando se pide. El plazo estará escrito en su ficha antes de que pagues, y si se alarga te avisamos.",
      },
      {
        q: "¿Enviáis a Canarias, Baleares, Ceuta o Melilla?",
        a: "De momento no. Escríbenos y miramos si se puede hacer.",
      },
      {
        q: "¿Puedo ir a recogerla?",
        a: "Sí. Estamos en Benilloba, Alicante. Si vives cerca, también podemos llevártela.",
      },
    ],
  },
  {
    id: "montaje",
    name: "Montaje",
    items: [
      assembly,
      {
        q: "¿Qué herramientas necesito?",
        a: "Irán en la caja. Las uniones usan roscas de metal metidas en la madera, para poder montar y desmontar sin que se pase.",
      },
      {
        q: "¿La puedo desmontar si me mudo?",
        a: "Sí, por eso lleva roscas y no va encolada.",
      },
    ],
  },
  {
    id: "cuidados",
    name: "Uso y cuidados",
    items: [
      underneath,
      spill,
      {
        q: "¿Cómo se limpia?",
        a: "La madera, con un paño húmedo y luego uno seco. El tapete se saca y se limpia con agua y jabón neutro. Sin lejía ni disolventes.",
      },
      {
        q: "¿Puedo poner algo caliente?",
        a: "Usa salvamanteles. El barniz al agua aguanta el día a día, pero una olla recién sacada del fuego deja marca en casi cualquier mesa.",
      },
    ],
  },
  {
    id: "devoluciones",
    name: "Devoluciones y garantía",
    items: [
      {
        q: "¿Puedo devolver una mesa?",
        a: "Sí, en los 14 días siguientes a recibirla, si es de catálogo y no lleva grabado. Los gastos y los pasos estarán en las condiciones antes de abrir la venta.",
        link: { to: "/legal/desistimiento", text: "Cómo devolver" },
      },
      engraving,
      {
        q: "¿Qué garantía tiene?",
        a: "Tres años, la que marca la ley. Si algo sale mal, escríbenos con una foto.",
      },
    ],
  },
  {
    id: "repuestos",
    name: "Repuestos",
    items: [
      {
        q: "¿Vendéis piezas sueltas?",
        a: "Sí: tapete, herrajes y tapas. Se piden por correo, diciendo qué mesa tienes.",
      },
      {
        q: "¿Puedo cambiar el color del tapete?",
        a: "Sí. Se saca, y entra otro de la misma medida.",
      },
      compatible,
    ],
  },
];
