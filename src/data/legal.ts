import { contact } from "./site";

export interface LegalPage {
  title: string;
  intro: string;
  /** Falta algo por rellenar antes de abrir. */
  draft: boolean;
  blocks: { title: string; text: string[] }[];
}
const pending =
  "Este dato se publicará al dar de alta la actividad, antes de vender nada.";

export const legalPages: Record<string, LegalPage> = {
  "aviso-legal": {
    title: "Aviso legal",
    intro: "Quién está detrás de esta web.",
    draft: true,
    blocks: [
      {
        title: "Titular",
        text: [
          `LudicForge Studio, taller en ${contact.place}.`,
          `Nombre o razón social, NIF, domicilio y correo del titular: ${pending.toLowerCase()}`,
        ],
      },
      {
        title: "Qué es esta web",
        text: [
          "Aquí enseñamos las mesas y accesorios que estamos desarrollando. Mientras la tienda no esté abierta, nada de lo que hagas aquí es una compra ni una reserva.",
          "Las imágenes marcadas como «Imagen de diseño» son ilustraciones, no fotos de un producto terminado. Los precios previstos pueden cambiar.",
        ],
      },
      {
        title: "Contenido",
        text: [
          "Los textos, imágenes y diseños son nuestros o tenemos permiso para usarlos. La textura de madera y la luz de estudio del visor 3D son de Poly Haven, con licencia CC0.",
          "Warhammer, Age of Sigmar, Kill Team y Combat Patrol son marcas de Games Workshop. Las nombramos solo para decir qué medidas caben. No tenemos relación con ellos.",
        ],
      },
    ],
  },
  privacidad: {
    title: "Privacidad",
    intro: "Qué datos pedimos, para qué y cómo borrarlos.",
    draft: true,
    blocks: [
      {
        title: "Quién los guarda",
        text: [
          `Responsable, NIF y correo de contacto: ${pending.toLowerCase()}`,
        ],
      },
      {
        title: "Qué pedimos y para qué",
        text: [
          "Tu correo, si quieres que te avisemos cuando salga una mesa. Lo usamos para eso.",
          "Tu nombre, tu correo y lo que escribas, si nos haces una consulta. Los usamos para contestarte.",
          "Tu dirección, cuando la tienda abra y hagas un pedido. La necesitamos para enviártelo y para la factura.",
        ],
      },
      {
        title: "Por qué podemos usarlos",
        text: [
          "Por tu permiso, en los avisos y consultas. Por el contrato, en los pedidos. Lo puedes retirar cuando quieras.",
        ],
      },
      {
        title: "Con quién los compartimos",
        text: [
          "Con quien haga falta para darte el servicio: la empresa que guarda los formularios, el banco y el transportista. No los vendemos. La lista de empresas estará aquí antes de conectar los formularios.",
        ],
      },
      {
        title: "Tus derechos",
        text: [
          "Puedes pedir ver tus datos, corregirlos, borrarlos, llevártelos o limitar su uso. Si crees que lo hacemos mal, puedes reclamar ante la Agencia Española de Protección de Datos.",
        ],
      },
      {
        title: "Tu lista de mesas",
        text: [
          "Se guarda en tu navegador, no en nuestros servidores. Si borras los datos del navegador, desaparece.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookies",
    intro: "No usamos cookies de publicidad ni de seguimiento.",
    draft: false,
    blocks: [
      {
        title: "Qué guardamos en tu navegador",
        text: [
          "La lista de mesas y accesorios que vas guardando, y el estado de un pago mientras se confirma. Son necesarios para que la web funcione y no salen de tu navegador.",
        ],
      },
      {
        title: "Vídeos de YouTube",
        text: [
          "La portada de cada vídeo se pide a YouTube. El reproductor solo se carga cuando pulsas para verlo y va en su versión con privacidad mejorada. A partir de ahí, YouTube puede guardar sus propios datos.",
        ],
      },
    ],
  },
  condiciones: {
    title: "Condiciones de compra",
    intro:
      "La tienda no está abierta. Esto es lo que ya hemos decidido y estará cerrado antes de vender.",
    draft: true,
    blocks: [
      {
        title: "Precio y pago",
        text: [
          "Los precios llevan IVA. El envío va aparte, según destino y bultos, y lo ves antes de pagar.",
          "Se paga con tarjeta al hacer el pedido. Las mesas se fabrican después.",
        ],
      },
      {
        title: "Plazo",
        text: [
          "El plazo de cada mesa estará escrito en su ficha. Si se alarga, te avisaremos y podrás cancelar.",
        ],
      },
      {
        title: "Entrega",
        text: [
          "Enviamos a la península. La mesa llega desmontada, en bultos, y la montas tú con las instrucciones.",
          "Si un bulto llega golpeado, haz fotos y escríbenos.",
        ],
      },
      {
        title: "Garantía",
        text: ["Tres años, como marca la ley para productos nuevos."],
      },
    ],
  },
  desistimiento: {
    title: "Devolver un pedido",
    intro: "14 días para cambiar de idea, sin dar explicaciones.",
    draft: true,
    blocks: [
      {
        title: "Qué se puede devolver",
        text: [
          "Las mesas, accesorios y muebles de catálogo, en los 14 días siguientes a recibirlos.",
          "No se pueden devolver las piezas con grabado ni las hechas a medida, porque son solo para ti. La garantía la tienes igual.",
        ],
      },
      {
        title: "Cómo se pide",
        text: [
          "Escríbenos desde la página de contacto, elige «Es sobre un pedido» y di qué quieres devolver. No hace falta que cuentes por qué.",
          "Cuando la tienda abra habrá un botón aquí para hacerlo directamente. Los gastos de devolución y el plazo para recuperar el dinero estarán escritos antes de la primera venta.",
        ],
      },
    ],
  },
};
