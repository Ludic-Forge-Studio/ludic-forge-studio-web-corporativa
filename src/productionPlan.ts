import type { ProductCategory } from "./catalog";

interface Proposal {
  category: ProductCategory;
  name: string;
  description: string;
  slug: string;
  format?: "Comedor" | "Salón" | "Portátil";
}

interface Phase {
  id: string;
  sequence: string;
  title: string;
  reason: string;
  check: string;
  products: Proposal[];
}

export const productGroups = [
  ["mesas", "Mesas y superficies"],
  ["accesorios", "Accesorios"],
  ["mobiliario", "Mobiliario"],
] as const;

export const phases: Phase[] = [
  {
    id: "primera-serie",
    sequence: "Fase 1",
    title: "Primer prototipo",
    reason:
      "Classic valida el uso diario como comedor y el carril común. Los accesorios pequeños permiten probar el sistema con pocas piezas y el guardatapas resuelve dónde dejar la cubierta al jugar.",
    check:
      "Probar estabilidad, comodidad de piernas, colocación de tapas, derrames, resistencia del carril, montaje y embalaje.",
    products: [
      {
        category: "mesas",
        slug: "classic",
        format: "Comedor",
        name: "Classic",
        description:
          "Mesa convertible de 160 × 100 cm con foso de juego, tapas desmontables, tapete sustituible y carril común.",
      },
      {
        category: "accesorios",
        slug: "posavasos",
        name: "Posavasos y posatazas",
        description:
          "Dos insertos para un mismo soporte exterior, uno para vasos y otro con espacio para el asa.",
      },
      {
        category: "accesorios",
        slug: "portacartas",
        name: "Portacartas",
        description:
          "Ranura inclinada para cartas que se acopla al carril de cualquier mesa.",
      },
      {
        category: "accesorios",
        slug: "bandejas",
        name: "Bandeja de recursos",
        description:
          "Bandeja extraíble para fichas, monedas y componentes de uso frecuente.",
      },
      {
        category: "accesorios",
        slug: "bandeja-de-dados",
        name: "Bandeja de dados",
        description:
          "Superficie acolchada y borde elevado para contener los dados y amortiguar el ruido.",
      },
      {
        category: "accesorios",
        slug: "guardatapas-vertical",
        name: "Guardatapas vertical",
        description:
          "Soporte con separadores blandos para guardar las tapas junto a la mesa.",
      },
    ],
  },
  {
    id: "mas-formatos",
    sequence: "Fase 2",
    title: "Más formatos",
    reason:
      "Compact y Grand reutilizan el carril y los accesorios de Classic. Grand cubre el formato de wargame y Topper da un precio de entrada a hogares que ya tienen mesa.",
    check:
      "Validar alcance y rigidez en Grand, el pliegue y el agarre del Topper, y la compatibilidad del carril entre formatos.",
    products: [
      {
        category: "mesas",
        slug: "compact",
        format: "Comedor",
        name: "Compact",
        description:
          "Mesa cuadrada de 100 × 100 cm para dos a cuatro personas y espacios pequeños.",
      },
      {
        category: "mesas",
        slug: "topper",
        format: "Portátil",
        name: "Topper",
        description:
          "Superficie plegable con base antideslizante y tapete para convertir la mesa que ya tienes.",
      },
      {
        category: "mesas",
        slug: "grand",
        format: "Comedor",
        name: "Grand",
        description:
          "Mesa de 205 × 145 cm con foso de 6 × 4 pies para wargames y juegos grandes.",
      },
      {
        category: "accesorios",
        slug: "tablero-de-jugador",
        name: "Tablero de jugador",
        description:
          "Superficie acoplable para hojas de personaje, reglas y lápices.",
      },
      {
        category: "mobiliario",
        slug: "estanterias",
        name: "Estantería modular",
        description:
          "Huecos para cajas de distintos formatos y módulos apilables con fijación.",
      },
    ],
  },
  {
    id: "salon",
    sequence: "Fase 3",
    title: "Salón",
    reason:
      "Lounge lleva el sistema a la mesa baja del salón. Necesita comprobar una nueva altura y la postura desde el sofá.",
    check: "Probar la ergonomía desde el sofá y la estabilidad a baja altura.",
    products: [
      {
        category: "mesas",
        slug: "lounge",
        format: "Salón",
        name: "Lounge",
        description:
          "Mesa baja convertible para jugar desde el sofá, con tapas y carril adaptado a esa altura.",
      },
    ],
  },
];
