import type { Size } from "./catalog";

export type Player = "tablero" | "rol" | "wargames";

export interface Game {
  id: string;
  name: string;
  size: Size;
  player: Player;
  /** De dónde sale la medida. */
  note: string;
}

// Lo que ocupa el tablero, el mapa o la zona de batalla. Lo de cada jugador
// va alrededor o en el carril.
export const games: Game[] = [
  {
    id: "tablero-mediano",
    name: "Tablero mediano",
    size: [50, 50],
    player: "tablero",
    note: "Un tablero cuadrado de los de siempre",
  },
  {
    id: "tablero-grande",
    name: "Tablero grande",
    size: [80, 55],
    player: "tablero",
    note: "Los de mapa, de cuatro o seis paneles",
  },
  {
    id: "cartas",
    name: "Duelo de cartas",
    size: [70, 61],
    player: "tablero",
    note: "Dos tapetes de 61 × 35 cm, uno frente a otro",
  },
  {
    id: "mapa-rol",
    name: "Mapa de rol",
    size: [91, 61],
    player: "rol",
    note: "Mapa de batalla de 36 × 24 pulgadas",
  },
  {
    id: "mapa-doble",
    name: "Dos mapas juntos",
    size: [122, 91],
    player: "rol",
    note: "Dos mapas de 36 × 24 pulgadas por el lado largo",
  },
  {
    id: "kill-team",
    name: "Kill Team",
    size: [76, 56],
    player: "wargames",
    note: "30 × 22 pulgadas",
  },
  {
    id: "combat-patrol",
    name: "Combat Patrol",
    size: [112, 76],
    player: "wargames",
    note: "44 × 30 pulgadas",
  },
  {
    id: "strike-force",
    name: "Warhammer 40.000 y Age of Sigmar",
    size: [152, 112],
    player: "wargames",
    note: "60 × 44 pulgadas, 2.000 puntos",
  },
  {
    id: "seis-por-cuatro",
    name: "6 × 4 pies",
    size: [183, 122],
    player: "wargames",
    note: "El tamaño clásico de wargame, 72 × 48 pulgadas",
  },
];
export const findGame = (id: string) => games.find((game) => game.id === id);

export interface Fit {
  ok: boolean;
  /** Lo que sobra o falta por cada lado, en cm. Negativo: falta. */
  spare: Size;
  size: Size;
}
/** Prueba el juego en las dos orientaciones y se queda con la mejor. */
export function fitGame(inner: Size, [a, b]: Size): Fit {
  const options = (
    [
      [a, b],
      [b, a],
    ] as const
  ).map((size) => ({
    size,
    spare: [inner[0] - size[0], inner[1] - size[1]] as const,
  }));
  const best = options.sort(
    (x, y) => Math.min(...y.spare) - Math.min(...x.spare),
  )[0];
  return { ...best, ok: Math.min(...best.spare) >= 0 };
}
