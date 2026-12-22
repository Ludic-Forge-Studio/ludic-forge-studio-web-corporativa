import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type RouteRecordRaw,
} from "vue-router";
import { productMeta, setPageMeta, type PageMeta } from "./composables/seo";
import { catalogRepository, type ProductCategory } from "./data/catalog";
import type { Player } from "./data/games";
import { legalPages } from "./data/legal";
import Home from "./views/HomeView.vue";

declare module "vue-router" {
  interface RouteMeta {
    page?: PageMeta;
    category?: ProductCategory;
    player?: Player;
  }
}

const product = (
  category: ProductCategory,
  component: RouteRecordRaw["component"],
): RouteRecordRaw =>
  ({
    path: `/${category}/:slug`,
    component,
    meta: { category },
    // Un producto que no existe es una página que no existe.
    beforeEnter: (to: RouteLocationNormalized) =>
      catalogRepository.find(category, String(to.params.slug))
        ? true
        : { name: "missing", params: { path: to.path.slice(1).split("/") } },
  }) as RouteRecordRaw;

const player = (path: Player, url: string, page: PageMeta) => ({
  path: url,
  component: () => import("./views/PlayerView.vue"),
  meta: { player: path, page },
});

// Direcciones de la web anterior.
const moved: Record<string, string> = {
  "/comparar": "/mesas",
  "/configurador": "/monta-tu-mesa",
  "/mobiliario": "/accesorios",
  "/profesionales": "/clubes-y-tiendas",
  "/profesionales/consulta": "/clubes-y-tiendas",
  "/nuestra-marca": "/el-taller",
  "/fabricacion": "/el-taller",
  "/materiales": "/el-taller",
  "/plan-de-fabricacion": "/el-taller",
  "/preguntas-frecuentes": "/ayuda",
  "/buscar": "/mesas",
  "/cuenta": "/carrito",
  "/cuenta/pedidos": "/carrito",
  "/en": "/",
  // Redsys vuelve aquí con ?pago=…, y la redirección lo conserva.
  "/checkout": "/pago",
};

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.hash)
      return new Promise((resolve) =>
        setTimeout(
          () => resolve({ el: to.hash, top: 80 }),
          to.path === from.path ? 0 : 350,
        ),
      );
    if (to.path !== from.path) return { top: 0, behavior: "instant" };
  },
  routes: [
    {
      path: "/",
      component: Home,
      meta: {
        page: {
          title: "Mesas de comedor convertibles en mesa de juego",
          description:
            "Quitas las tapas y debajo está la partida. Mesas de abedul para comer y jugar, hechas en Alicante. Classic, 160 × 100 cm, 890 €.",
        },
      },
    },
    {
      path: "/mesas",
      component: () => import("./views/TablesView.vue"),
      meta: {
        page: {
          title: "Mesas de juego: compara medidas y precio",
          description:
            "Cinco mesas de juego para comedor, salón o sobre la que ya tienes. Responde tres preguntas y mira cuál te va, con medidas, hueco y precio.",
          image: "/images/juego.jpg",
        },
      },
    },
    product("mesas", () => import("./views/TableView.vue")),
    {
      path: "/accesorios",
      component: () => import("./views/PiecesView.vue"),
      meta: {
        page: {
          title: "Accesorios para mesa de juego",
          description:
            "Posavasos, portacartas, bandejas y tableros que se enganchan al canto de la mesa. Y una bandeja de dados que sirve en cualquiera.",
          image: "/images/modular.jpg",
        },
      },
    },
    product("accesorios", () => import("./views/PieceView.vue")),
    product("mobiliario", () => import("./views/PieceView.vue")),
    {
      path: "/monta-tu-mesa",
      component: () => import("./views/BuilderView.vue"),
      meta: {
        page: {
          title: "Monta tu mesa de juego en 3D",
          description:
            "Elige mesa, tapete, piezas y grabado. Míralo en 3D, con el precio a la vista, y compártelo con un enlace.",
        },
      },
    },
    {
      path: "/cabe-en-casa",
      component: () => import("./views/FitView.vue"),
      meta: {
        page: {
          title: "¿Qué mesa cabe en tu comedor? Compruébalo",
          description:
            "Pon las medidas de tu habitación, mueve la mesa y mira si se sacan las sillas. Y si tu juego entra en el hueco.",
        },
      },
    },
    player("tablero", "/juegos-de-mesa", {
      title: "Mesa para juegos de mesa que también es comedor",
      description:
        "Deja la partida montada, pon las tapas y cena encima. Hueco de 140 × 80 cm, carril para vasos y cartas, y seis sitios.",
      image: "/images/partida.jpg",
    }),
    player("rol", "/rol", {
      title: "Mesa para jugar a rol",
      description:
        "Mapa, minis y dados en su sitio de una sesión a otra. Mesa de comedor con hueco para el mapa y sitio para las hojas de personaje.",
      image: "/images/productos/bandeja-de-dados.webp",
    }),
    player("wargames", "/wargames", {
      title: "Mesa para wargames de 6 × 4 pies",
      description:
        "Hueco de 185 × 124 cm medido por dentro. Caben 2.000 puntos de Warhammer 40.000 o Age of Sigmar, y encima se come.",
      image: "/images/grand.jpg",
    }),
    {
      path: "/para-el-comedor",
      component: () => import("./views/DiningView.vue"),
      meta: {
        page: {
          title: "Una mesa de comedor que no parece de juego",
          description:
            "Para quien no juega pero va a vivir con la mesa. Cómo se ve tapada, cuántos caben y qué se limpia.",
          image: "/images/comedor.jpg",
        },
      },
    },
    {
      path: "/a-medida",
      component: () => import("./views/CustomView.vue"),
      meta: {
        page: {
          title: "Mesa de juego a medida",
          description:
            "Mueve el largo y el ancho, mira cuántos caben y pide precio. Encargos de 690 a 1.750 €, con dibujo antes de cortar.",
        },
      },
    },
    {
      path: "/clubes-y-tiendas",
      component: () => import("./views/ClubsView.vue"),
      meta: {
        page: {
          title: "Mesas de juego para clubes, tiendas y ludotecas",
          description:
            "Pon los metros de tu local y mira cuántas mesas y jugadores caben, con pasillo y presupuesto.",
          image: "/images/grand.jpg",
        },
      },
    },
    {
      path: "/el-taller",
      component: () => import("./views/WorkshopStoryView.vue"),
      meta: {
        page: {
          title: "El taller: quiénes somos y cómo se hace una mesa",
          description:
            "Álex y Jordi, dos hermanos en Benilloba. Los siete pasos, la madera y las nueve pruebas que pasa cada mesa.",
          image: "/images/taller.jpg",
        },
      },
    },
    {
      path: "/ayuda",
      component: () => import("./views/HelpView.vue"),
      meta: {
        page: {
          title: "Ayuda: envío, montaje, cuidados y devoluciones",
          description:
            "Lo que hay que saber antes y después de comprar una mesa. Con vídeos de montaje y uso.",
        },
      },
    },
    {
      path: "/contacto",
      component: () => import("./views/ContactView.vue"),
      meta: {
        page: {
          title: "Contacto",
          description:
            "Dudas entre mesas, encargos, clubes o un pedido. Contesta una persona del taller.",
        },
      },
    },
    {
      path: "/carrito",
      component: () => import("./views/CartView.vue"),
      meta: {
        page: {
          title: "Tu lista",
          description: "Las mesas y piezas que has guardado.",
          noindex: true,
        },
      },
    },
    {
      path: "/pago",
      component: () => import("./views/CheckoutView.vue"),
      meta: {
        page: { title: "Pago", description: "Envío y pago.", noindex: true },
      },
    },
    {
      path: "/legal/:slug",
      component: () => import("./views/LegalView.vue"),
      beforeEnter: (to) =>
        String(to.params.slug) in legalPages
          ? true
          : { name: "missing", params: { path: to.path.slice(1).split("/") } },
    },
    ...(import.meta.env.DEV
      ? [
          {
            path: "/taller-local",
            component: () => import("./views/WorkshopView.vue"),
            meta: {
              page: { title: "Taller local", description: "", noindex: true },
            },
          },
        ]
      : []),
    ...Object.entries(moved).map(([path, redirect]) => ({ path, redirect })),
    {
      path: "/:path(.*)*",
      name: "missing",
      component: () => import("./views/MissingView.vue"),
      meta: {
        page: {
          title: "Página no encontrada",
          description: "Esta página no existe.",
          noindex: true,
        },
      },
    },
  ],
});

router.afterEach((to) => {
  const item = to.meta.category
    ? catalogRepository.find(to.meta.category, String(to.params.slug))
    : undefined;
  const legal = to.path.startsWith("/legal/")
    ? legalPages[String(to.params.slug)]
    : undefined;
  const page =
    to.meta.page ??
    (item && productMeta(item)) ??
    (legal && { title: legal.title, description: legal.intro });
  if (page) setPageMeta(to.path, page);
});
