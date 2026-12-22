export type TestState = "pendiente" | "en curso" | "superada";
export interface WorkshopTest {
  name: string;
  how: string;
  pass: string;
  state: TestState;
}
// Las 9 pruebas que pasa cada modelo antes de venderse. Al completar una,
// cambia `state` a "superada".
export const tests: WorkshopTest[] = [
  {
    name: "Peso encima",
    how: "50 kg en el centro de las tapas durante 24 horas.",
    pass: "No se comba ni cruje.",
    state: "pendiente",
  },
  {
    name: "Apoyarse",
    how: "Una persona se apoya en el borde para levantarse, por cada lado.",
    pass: "La mesa no levanta las patas.",
    state: "pendiente",
  },
  {
    name: "Estructura",
    how: "Se empuja, se arrastra y se levanta por un lado.",
    pass: "No baila ni se aflojan las uniones.",
    state: "pendiente",
  },
  {
    name: "Tapas",
    how: "Se quitan y se ponen 50 veces.",
    pass: "Siguen entrando suaves y enrasadas.",
    state: "pendiente",
  },
  {
    name: "Carril",
    how: "Una jarra llena en el posavasos. Se engancha y se quita 50 veces.",
    pass: "No se suelta ni marca la madera.",
    state: "pendiente",
  },
  {
    name: "Dedos",
    how: "Se mete la mano en todos los huecos, con las tapas a medio poner.",
    pass: "Nadie se pilla un dedo.",
    state: "pendiente",
  },
  {
    name: "Cantos",
    how: "Se pasa la mano y un paño por todas las aristas.",
    pass: "Ni astillas ni enganchones.",
    state: "pendiente",
  },
  {
    name: "Acabado",
    how: "Agua, vino, una taza caliente y una tarde de dados.",
    pass: "Se limpia y no queda marca.",
    state: "pendiente",
  },
  {
    name: "Topper",
    how: "Se pliega, se despliega y se empuja sobre una mesa lisa.",
    pass: "No resbala ni pellizca.",
    state: "pendiente",
  },
];

export const steps = [
  {
    name: "Plano y despiece",
    text: "Se dibuja la mesa y se reparten las piezas en el tablero para tirar lo menos posible.",
  },
  {
    name: "Cortar",
    text: "La sierra de mesa saca marco, fondo y tapas del abedul de 18 mm. Las patas son macizas.",
  },
  {
    name: "Fresar el carril",
    text: "La tupí abre la ranura en el canto y redondea todo lo que se toca con la mano.",
  },
  {
    name: "Montar en seco",
    text: "Se monta sin cola para ver si encaja. Si algo baila, se corrige aquí.",
  },
  {
    name: "Lijar y barnizar",
    text: "Lijado fino y barniz al agua. Entre mano y mano, se vuelve a lijar.",
  },
  {
    name: "Montar y probar",
    text: "Se monta entera, se pone el tapete y empiezan las nueve pruebas.",
  },
  {
    name: "Desmontar y embalar",
    text: "Se desmonta y va en bultos que puede cargar una persona, con sus instrucciones.",
  },
];

export const materials = [
  {
    name: "Contrachapado de abedul, 18 mm",
    text: "Capas cruzadas y finas. Se mueve menos que un tablón macizo cuando cambia la humedad de casa. El canto se deja a la vista, con sus rayas.",
    photo: "canto-abedul",
  },
  {
    name: "Tapete de neopreno",
    text: "Blando para coger cartas y dados, y se puede quitar para limpiarlo o cambiarlo por otro color.",
    photo: "tapete",
  },
  {
    name: "Un carril hecho en la propia madera",
    text: "Es una ranura en el canto. Sin guías de metal ni imanes. La idea es que cualquier pieza nueva entre en el mismo carril.",
    photo: "carril",
  },
] as const;
