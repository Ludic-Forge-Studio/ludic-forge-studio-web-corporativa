import type { Player } from "./games";

interface PlayerPage {
  title: string;
  lead: string;
  felt: string;
  image: { src: string; alt: string; shows?: string };
  problemsTitle: string;
  problems: { before: string; after: string }[];
  fitTitle: string;
  table: string;
  why: string;
  other: string;
  otherText: string;
  pieces: string[];
  close: string;
}

export const playerPages: Record<Player, PlayerPage> = {
  tablero: {
    title: "Que cenar no acabe con la partida",
    lead: "Una mesa de comedor con el tablero debajo. Pones las tapas, cenáis, y el domingo sigue todo en su sitio.",
    felt: "var(--forest)",
    image: {
      src: "/images/partida.jpg",
      alt: "Tres personas jugando a un juego de losetas sobre tapete verde",
    },
    problemsTitle: "Tres cosas que pasan en todas las casas",
    problems: [
      {
        before: "«Recoged, que hay que poner la mesa»",
        after:
          "Las tapas van encima del marco. La partida no se toca y los platos caen sobre madera.",
      },
      {
        before: "Un dado se lleva por delante medio tablero",
        after:
          "El tapete está más bajo que el canto. Lo que rueda, se queda dentro. Y si tiras muy fuerte, hay bandeja.",
      },
      {
        before: "No cabe el tablero, las cartas y los vasos",
        after:
          "Vasos, fichas y cartas se cuelgan del canto. En el centro queda solo el juego.",
      },
    ],
    fitTitle: "Tu tablero, a escala",
    table: "classic",
    why: "Con 140 × 80 cm de hueco entra un tablero grande y sobra sitio alrededor. Y por fuera es una mesa de comedor normal, para seis.",
    other: "compact",
    otherText: "Somos dos o el piso es pequeño",
    pieces: ["portacartas", "bandejas", "posavasos"],
    close: "La próxima partida, sin prisa",
  },
  rol: {
    title: "Cinco horas de sesión, y el mapa no se mueve",
    lead: "Mapa, minis, dados y hojas en su sitio de una semana a otra. La mesa que quiere quien dirige.",
    felt: "var(--clay)",
    image: {
      src: "/images/productos/topper.webp",
      alt: "Tapete arcilla con una mazmorra montada, miniaturas y dados",
      shows: "Topper",
    },
    problemsTitle: "Lo que se lleva por delante una sesión",
    problems: [
      {
        before: "Lo dejamos en mitad del combate",
        after:
          "Tapas encima y a dormir. La semana que viene, cada mini está en su casilla.",
      },
      {
        before: "Seis hojas de personaje y ningún sitio para escribir",
        after:
          "El tablero de jugador se engancha al canto. Escribes en plano y no tapas el mapa.",
      },
      {
        before: "El d20 acaba debajo del sofá",
        after:
          "El canto hace de barrera y la bandeja de dados pasa de mano en mano.",
      },
    ],
    fitTitle: "El mapa, a escala",
    table: "classic",
    why: "Un mapa de batalla de 91 × 61 cm entra en el hueco y queda sitio para los dados. Seis alrededor, y todo el mundo llega.",
    other: "grand",
    otherText: "Jugamos con dos mapas o con escenografía",
    pieces: ["tablero-de-jugador", "bandeja-de-dados", "posavasos"],
    close: "Que la campaña dure años",
  },
  wargames: {
    title: "Seis por cuatro. Medido por dentro",
    lead: "El hueco de Grand es de 185 × 124 cm. Un tapete de 6 × 4 pies entra entero, y encima se come.",
    felt: "var(--steel)",
    image: {
      src: "/images/grand.jpg",
      alt: "Grand con ruinas, bosque y dos ejércitos desplegados",
    },
    problemsTitle: "Lo que no te cuentan de una mesa de juego",
    problems: [
      {
        before: "«Válida para wargames», y no dicen la medida",
        after:
          "Aquí va: 185 × 124 cm de hueco. Una batalla de 2.000 puntos ocupa 152 × 112 y sobran 33 cm a lo largo para reservas.",
      },
      {
        before: "Montar la escenografía te cuesta una hora",
        after:
          "Déjala puesta. Lo que sea más bajo que el hueco se queda debajo de las tapas hasta el próximo día.",
      },
      {
        before: "Bajas, reglas y dados encima del campo",
        after:
          "Las bandejas y el tablero de jugador van por fuera. En el tapete, solo los ejércitos.",
      },
    ],
    fitTitle: "Tu batalla, a escala",
    table: "grand",
    why: "Es la única que admite 40.000, Age of Sigmar y el 6 × 4 clásico. Pide una habitación de unos 3,9 × 3,3 m.",
    other: "classic",
    otherText: "Yo juego a Kill Team o Combat Patrol",
    pieces: ["bandejas", "tablero-de-jugador", "bandeja-de-dados"],
    close: "Despliega y no recojas",
  },
};
