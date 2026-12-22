// Fotos que faltan. Cuando tengas una, pon su ruta en `src` (por ejemplo
// "/images/fotos/alex-y-jordi.jpg") y el hueco se cambia solo por la foto.

export interface Photo {
  src?: string;
  /** Texto alternativo de la foto final. */
  alt: string;
  /** Qué hay que fotografiar. Se lee en el hueco mientras falta. */
  brief: string;
}

const list = {
  "alex-y-jordi": {
    alt: "Álex y Jordi en el taller de Benilloba",
    brief: "Álex y Jordi juntos en el taller, con ropa de trabajo",
  },
  alex: {
    alt: "Álex trabajando en el taller",
    brief: "Álex con las manos en una pieza",
  },
  jordi: {
    alt: "Jordi en el taller",
    brief: "Jordi con una mesa o con los planos",
  },
  taller: {
    alt: "El taller de LudicForge en Benilloba",
    brief: "El taller entero, desde la puerta y con luz de día",
  },
  "canto-abedul": {
    alt: "Canto de contrachapado de abedul con las capas a la vista",
    brief: "El canto de abedul de cerca, con sus capas",
  },
  carril: {
    alt: "Ranura del carril en el canto de la mesa",
    brief: "La ranura del carril de cerca, con una pieza a medio poner",
  },
  tapete: {
    alt: "Tapete de neopreno levantado por una esquina",
    brief: "Una esquina del tapete levantada con la mano",
  },
  bultos: {
    alt: "Mesa embalada en bultos",
    brief: "La mesa embalada, con una persona al lado para ver el tamaño",
  },
  montaje: {
    alt: "Una persona montando la mesa en casa",
    brief: "El montaje en casa, atornillando una pata",
  },
  "topper-plegado": {
    alt: "Topper plegado junto a una persona",
    brief: "El Topper plegado, con una persona al lado para ver el tamaño",
  },
  "gente-jugando": {
    alt: "Un grupo jugando en una mesa LudicForge",
    brief: "Un grupo de verdad jugando en Classic",
  },
  "local-con-mesa": {
    alt: "Mesa LudicForge en un club de juegos",
    brief: "Una mesa montada en un club o una tienda",
  },
  encargo: {
    alt: "Una mesa hecha por encargo",
    brief: "El primer encargo a medida terminado",
  },
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof list;
export const photos: Record<PhotoId, Photo> = list;
