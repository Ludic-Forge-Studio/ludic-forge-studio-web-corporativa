// Vídeos de vuestro canal. Pega en `youtube` el enlace o el código del vídeo y
// el hueco se convierte en el reproductor. `on` dice en qué fichas sale.

export interface Video {
  youtube: string;
  title: string;
  /** Qué tiene que contar. Se lee en el hueco mientras falta. */
  brief: string;
  on: string[];
}
const allTables = ["classic", "compact", "grand", "lounge"];

const list = {
  taller: {
    youtube: "",
    title: "Un día en el taller",
    brief: "Quiénes sois y cómo es un día de trabajo",
    on: [],
  },
  "asi-se-hace": {
    youtube: "",
    title: "Cómo se hace una mesa",
    brief: "De la primera pieza a la mesa montada",
    on: [],
  },
  montaje: {
    youtube: "",
    title: "Montar la mesa, paso a paso",
    brief: "El montaje entero, sin cortes y con el reloj a la vista",
    on: allTables,
  },
  tapas: {
    youtube: "",
    title: "Quitar y poner las tapas",
    brief: "Cómo se cogen las tapas para no pillarse los dedos",
    on: allTables,
  },
  tapete: {
    youtube: "",
    title: "Sacar y limpiar el tapete",
    brief: "Sacarlo, limpiarlo y volverlo a poner",
    on: allTables,
  },
  carril: {
    youtube: "",
    title: "Enganchar una pieza al carril",
    brief: "Poner, mover y quitar una pieza con una mano",
    on: ["posavasos", "bandejas", "portacartas", "tablero-de-jugador"],
  },
  topper: {
    youtube: "",
    title: "Desplegar y guardar el Topper",
    brief: "Abrirlo, ponerlo encima de la mesa y guardarlo",
    on: ["topper"],
  },
  estanteria: {
    youtube: "",
    title: "Apilar y fijar la estantería",
    brief: "Unir dos módulos y fijarlos a la pared",
    on: ["estanterias"],
  },
} satisfies Record<string, Video>;

export type VideoId = keyof typeof list;
export const videos: Record<VideoId, Video> = list;
export const videosFor = (slug: string) =>
  (Object.keys(videos) as VideoId[]).filter((id) =>
    videos[id].on.includes(slug),
  );
/** Acepta el código o cualquier enlace de YouTube. */
export const youtubeId = (value: string) =>
  value.match(
    /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|^)([\w-]{11})(?:[?&#/]|$)/,
  )?.[1] ?? "";
