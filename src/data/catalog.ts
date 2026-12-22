// Catálogo cerrado de 12 productos. Medidas en centímetros, precios en céntimos.
// Lo usa también el servidor (server/demo.mjs): no importar nada del navegador.

export type ProductCategory = "mesas" | "accesorios" | "mobiliario";
export type Size = readonly [length: number, width: number];

interface Base {
  slug: string;
  name: string;
  /** Una línea para tarjetas y buscadores. */
  description: string;
  image: { src: string; alt: string };
  /** Mínimo y máximo. Si coinciden, el precio está cerrado. */
  rangeCents: readonly [number, number];
  size: string;
}
export interface TableProduct extends Base {
  category: "mesas";
  /** Medida exterior y del hueco. null: todavía sin definir. */
  outer: Size | null;
  inner: Size | null;
  innerNote?: string;
  players: string;
  promise: string;
  fits: string[];
  misses: string[];
  rail: boolean;
  place: "Comedor" | "Salón" | "Sobre tu mesa";
  stage: string;
  gallery?: { src: string; alt: string }[];
  siblings: [string, string][];
}
export interface PieceProduct extends Base {
  category: "accesorios" | "mobiliario";
  solves: string;
  promise: string;
  /** Se engancha al carril del canto. */
  onRail: boolean;
  uses: string[];
  where: string;
  pairs: string[];
}
export type Product = TableProduct | PieceProduct;

const image = (slug: string, alt: string) => ({
  src: `/images/productos/${slug}.webp`,
  alt,
});
const euros = (low: number, high = low) => [low * 100, high * 100] as const;

export const tables: TableProduct[] = [
  {
    slug: "classic",
    name: "Classic",
    category: "mesas",
    description:
      "Mesa de comedor de 160 × 100 cm con hueco de juego bajo las tapas. Para 4 a 6 personas.",
    promise: "La mesa del comedor de casa. Debajo, la partida.",
    image: image(
      "classic",
      "Classic con media mesa tapada y la partida a la vista en la otra media",
    ),
    gallery: [
      {
        src: "/images/comedor.jpg",
        alt: "Classic puesta para comer, con las tapas y cuatro servicios",
      },
      {
        src: "/images/juego.jpg",
        alt: "La misma Classic sin tapas y con una partida montada",
      },
      {
        src: "/images/partida.jpg",
        alt: "Tres personas jugando en Classic, vista desde arriba",
      },
      {
        src: "/images/classic.jpg",
        alt: "Classic abierta, vista desde una esquina",
      },
    ],
    rangeCents: euros(890),
    size: "160 × 100 cm",
    outer: [160, 100],
    inner: [140, 80],
    players: "4–6",
    fits: [
      "Coméis y jugáis en la misma mesa",
      "Sois entre 4 y 6",
      "Jugáis a tablero, cartas, rol o Kill Team",
    ],
    misses: ["Jugáis a Warhammer 40.000 a tamaño completo: eso es Grand"],
    rail: true,
    place: "Comedor",
    stage: "En prototipo. Es la primera que saldrá del taller.",
    siblings: [
      ["compact", "60 cm menos de largo. Para 2 a 4 personas."],
      ["grand", "Hueco de 6 × 4 pies. Pide una habitación grande."],
    ],
  },
  {
    slug: "compact",
    name: "Compact",
    category: "mesas",
    description:
      "Mesa cuadrada de 100 × 100 cm con hueco de juego. Para pisos pequeños y grupos de 2 a 4.",
    promise: "Un metro por un metro. Todos llegáis al centro.",
    image: image(
      "compact",
      "Compact abierta con tapete azul y una partida de cartas",
    ),
    gallery: [
      {
        src: "/images/compact.jpg",
        alt: "Compact con cuatro sillas y tapete azul",
      },
    ],
    rangeCents: euros(349, 449),
    size: "100 × 100 cm",
    outer: [100, 100],
    inner: [80, 80],
    innerNote: "Hueco previsto. Se confirma con el prototipo.",
    players: "2–4",
    fits: [
      "Tenéis un comedor pequeño",
      "Jugáis en pareja o a cuatro",
      "Os van las cartas y los juegos medianos",
    ],
    misses: ["Coméis seis a menudo", "Usáis tableros de más de 80 cm"],
    rail: true,
    place: "Comedor",
    stage: "Va después de Classic. Usa su mismo carril y sus accesorios.",
    siblings: [
      ["classic", "60 cm más de largo. Caben 6."],
      ["topper", "Si ya tienes mesa y no quieres cambiarla."],
    ],
  },
  {
    slug: "grand",
    name: "Grand",
    category: "mesas",
    description:
      "Mesa de 205 × 145 cm con hueco de 6 × 4 pies para wargames y grupos de 6 a 8.",
    promise: "Seis por cuatro pies de batalla, y encima se come.",
    image: image("grand", "Grand con escenografía y miniaturas desplegadas"),
    gallery: [
      {
        src: "/images/grand.jpg",
        alt: "Grand con un campo de batalla montado",
      },
    ],
    rangeCents: euros(799, 1099),
    size: "205 × 145 cm",
    outer: [205, 145],
    inner: [185, 124],
    players: "6–8",
    fits: [
      "Jugáis a Warhammer 40.000 o Age of Sigmar",
      "Sois 6 u 8 con campaña larga",
      "Tenéis una habitación de unos 3,9 × 3,3 m",
    ],
    misses: [
      "El comedor es justo",
      "Jugáis siempre sentados: al centro hay 72 cm",
    ],
    rail: true,
    place: "Comedor",
    stage: "Va después de Classic. Falta probar la rigidez a este tamaño.",
    siblings: [
      [
        "classic",
        "45 cm menos de largo y de ancho. Pide mucha menos habitación.",
      ],
      ["topper", "Más barata, si ya tienes una mesa grande."],
    ],
  },
  {
    slug: "lounge",
    name: "Lounge",
    category: "mesas",
    description:
      "Mesa baja de salón con hueco de juego bajo las tapas, para jugar desde el sofá.",
    promise: "La mesa del sofá, con una partida dentro.",
    image: image("lounge", "Lounge delante del sofá con media tapa abierta"),
    gallery: [
      {
        src: "/images/lounge.jpg",
        alt: "Lounge en un salón, con una partida de cartas a medias",
      },
    ],
    rangeCents: euros(299, 399),
    size: "Mesa baja",
    outer: null,
    inner: null,
    players: "2–4",
    fits: [
      "Jugáis en el sofá",
      "No tenéis sitio para otra mesa de comedor",
      "Partidas tranquilas de cartas o fichas",
    ],
    misses: ["Partidas de cuatro horas: la espalda se queja"],
    rail: true,
    place: "Salón",
    stage: "La última en llegar. Medidas sin cerrar.",
    siblings: [
      ["compact", "A altura de comedor, para estar bien sentados."],
      ["topper", "Se guarda detrás del armario cuando acabas."],
    ],
  },
  {
    slug: "topper",
    name: "Topper",
    category: "mesas",
    description:
      "Superficie de juego plegable que se pone encima de la mesa que ya tienes.",
    promise: "Tu mesa de siempre, con tapete y borde.",
    image: image(
      "topper",
      "Topper con tapete rojo puesto encima de una mesa de comedor",
    ),
    rangeCents: euros(119, 189),
    size: "Plegable",
    outer: null,
    inner: null,
    players: "Las de tu mesa",
    fits: [
      "Te gusta tu mesa y no la vas a cambiar",
      "Vives de alquiler o te mudas a menudo",
      "Quieres empezar por poco dinero",
    ],
    misses: ["Quieres dejar la partida montada y comer encima"],
    rail: false,
    place: "Sobre tu mesa",
    stage: "Va después de Classic. Falta probar el pliegue y el agarre.",
    siblings: [
      ["compact", "Una mesa entera, con tapas para comer encima."],
      ["classic", "La partida se queda montada debajo del comedor."],
    ],
  },
];

export const pieces: PieceProduct[] = [
  {
    slug: "posavasos",
    name: "Posavasos",
    category: "accesorios",
    description:
      "Soporte de abedul para vaso o taza. Se engancha al canto, fuera del tapete.",
    solves: "La bebida, lejos de las cartas",
    promise: "La cerveza, fuera del tablero.",
    image: image("posavasos", "Vaso y taza colgados del canto de la mesa"),
    rangeCents: euros(15, 25),
    size: "Dos piezas: vaso y taza",
    onRail: true,
    uses: [
      "Un aro para vasos y otro abierto, para que pase el asa",
      "Si se vuelca, cae al suelo y no al tapete",
      "Se quita de un tirón cuando toca cenar",
    ],
    where: "En el carril de Classic, Compact, Grand y Lounge.",
    pairs: ["bandejas", "portacartas"],
  },
  {
    slug: "bandejas",
    name: "Bandeja de recursos",
    category: "accesorios",
    description:
      "Bandeja de abedul para fichas, monedas y cubos. Va enganchada al canto.",
    solves: "Fichas y monedas a mano",
    promise: "Tus recursos, contigo. Y el tablero, despejado.",
    image: image("bandejas", "Bandeja con cubos y monedas en el canto"),
    rangeCents: euros(22, 35),
    size: "Para un jugador",
    onRail: true,
    uses: [
      "Fondo redondeado para sacar fichas con un dedo",
      "Una por jugador, y nadie confunde lo suyo",
      "Se levanta con todo dentro para dejar sitio",
    ],
    where: "En el carril de Classic, Compact, Grand y Lounge.",
    pairs: ["portacartas", "posavasos"],
  },
  {
    slug: "bandeja-de-dados",
    name: "Bandeja de dados",
    category: "accesorios",
    description:
      "Octógono de abedul con fondo de tapete. Los dados ruedan sin tirar nada.",
    solves: "Tirar sin barrer las miniaturas",
    promise: "Tira fuerte. No pasa nada.",
    image: image(
      "bandeja-de-dados",
      "Bandeja octogonal con tapete rojo y tres dados",
    ),
    rangeCents: euros(22, 39),
    size: "Octogonal, suelta",
    onRail: false,
    uses: [
      "El borde alto para los dados",
      "El fondo de tapete quita ruido",
      "Va suelta: se pasa de mano en mano",
    ],
    where: "En cualquier mesa. No necesita carril.",
    pairs: ["tablero-de-jugador", "bandejas"],
  },
  {
    slug: "portacartas",
    name: "Portacartas",
    category: "accesorios",
    description:
      "Listón de abedul con ranura inclinada para dejar tu mano de cartas a la vista.",
    solves: "Las manos libres",
    promise: "Suelta las cartas. Coge las patatas.",
    image: image("portacartas", "Cuatro cartas de pie en el canto de la mesa"),
    rangeCents: euros(12, 22),
    size: "Para una mano de cartas",
    onRail: true,
    uses: [
      "Ves tu mano sin sujetarla",
      "Muy útil para peques y para manos cansadas",
      "También guarda las cartas de referencia",
    ],
    where: "En el carril de Classic, Compact, Grand y Lounge.",
    pairs: ["bandejas", "posavasos"],
  },
  {
    slug: "tablero-de-jugador",
    name: "Tablero de jugador",
    category: "accesorios",
    description:
      "Repisa de abedul para la hoja de personaje, el reglamento o tu tablero personal.",
    solves: "Sitio para tu hoja de personaje",
    promise: "Tu trozo de mesa.",
    image: image(
      "tablero-de-jugador",
      "Repisa con una hoja de papel y un lápiz junto a la mesa",
    ),
    rangeCents: euros(39, 65),
    size: "Para una hoja A4",
    onRail: true,
    uses: [
      "Escribes en plano, sin apoyarte en el tapete",
      "Saca tu tablero personal del centro",
      "Para quien dirige: notas a un lado, mapa en medio",
    ],
    where: "En el carril de Classic, Compact y Grand.",
    pairs: ["bandeja-de-dados", "bandejas"],
  },
  {
    slug: "guardatapas-vertical",
    name: "Guardatapas",
    category: "accesorios",
    description:
      "Soporte de suelo para dejar las tapas de pie mientras juegas, con separadores blandos.",
    solves: "¿Y dónde dejo las tapas?",
    promise: "Las tapas, de pie y sin rayarse.",
    image: image(
      "guardatapas-vertical",
      "Cuatro tapas de pie en su soporte, junto a la mesa",
    ),
    rangeCents: euros(69, 109),
    size: "De suelo",
    onRail: false,
    uses: [
      "Las tapas no acaban apoyadas en la pared",
      "Los separadores evitan que se rocen",
      "Se queda junto a la mesa y ocupa poco",
    ],
    where: "En el suelo. Para las tapas de Classic, Compact y Grand.",
    pairs: ["posavasos", "bandejas"],
  },
  {
    slug: "estanterias",
    name: "Estantería modular",
    category: "mobiliario",
    description:
      "Módulos apilables de abedul, con huecos pensados para cajas de juegos.",
    solves: "La montaña de cajas",
    promise: "Para que la ludoteca deje de vivir en el suelo.",
    image: image(
      "estanterias",
      "Dos módulos apilados y llenos de cajas de juegos",
    ),
    rangeCents: euros(179, 349),
    size: "Por módulos",
    onRail: false,
    uses: [
      "Huecos para cajas cuadradas grandes y para las altas",
      "Empiezas con un módulo y sumas más",
      "La misma madera que la mesa",
    ],
    where: "En la pared, fijada. Va a juego con cualquier mesa.",
    pairs: ["guardatapas-vertical", "bandeja-de-dados"],
  },
];

const catalog: Product[] = [...tables, ...pieces];

export const catalogRepository = {
  list: (category?: ProductCategory) =>
    catalog.filter((product) => !category || product.category === category),
  find: (category: string, slug: string) =>
    catalog.find(
      (product) => product.category === category && product.slug === slug,
    ),
};

export const findTable = (slug: string) =>
  tables.find((table) => table.slug === slug);
export const findPiece = (slug: string) =>
  pieces.find((piece) => piece.slug === slug);
export const productPath = ({ category, slug }: Product) =>
  `/${category}/${slug}`;

export const mats = [
  { id: "verde", name: "Verde bosque", color: "#42664d" },
  { id: "azul", name: "Azul acero", color: "#345b78" },
  { id: "arcilla", name: "Arcilla", color: "#963f36" },
  { id: "carbon", name: "Carbón", color: "#33302d" },
] as const;
export type Mat = (typeof mats)[number];

const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: true,
});
export const money = (cents: number) => euro.format(cents / 100);
export const isFixedPrice = ([low, high]: Product["rangeCents"]) =>
  low === high;
export function priceText([low, high]: Product["rangeCents"]) {
  return low === high
    ? money(low)
    : `${(low / 100).toLocaleString("es-ES")}–${money(high)}`;
}
