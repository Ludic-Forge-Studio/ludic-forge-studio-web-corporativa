// Genera las imágenes de la web con Gemini en el estilo "Forja".
// A cada imagen se le pasan las referencias de estilo (docs/design/referencias)
// más sus propias referencias de producto o composición.
//
// Uso: node scripts/generar-imagenes.mjs <archivo-con-api-key> <carpeta-salida> [id1,id2] [modelo]
// Salida: PNG/JPG a 2K en <carpeta-salida>; después se optimizan a public/.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [keyFile, outDir, only, model = "gemini-3-pro-image"] =
  process.argv.slice(2);
const key = readFileSync(keyFile, "utf8").trim();
mkdirSync(outDir, { recursive: true });

const style = [1, 2].map(
  (n) => `docs/design/referencias/estilo-forja-${n}.jpg`,
);
const product = (slug) => `public/images/productos/${slug}.webp`;
const scene = (name) => `public/images/${name}.jpg`;

const STYLE = `ART DIRECTION (the first two images are the style reference, match their look closely):
cosy, lived-in board-game room at evening golden hour; charcoal / slate-grey walls; low warm golden sunlight from a side window plus warm amber lamplight from small lanterns; wooden bookshelves packed with board-game boxes; a few green plants; woven jute rug on a warm wooden floor; beige boucle curved chairs with oak frames.
All furniture and accessories are solid natural OAK with clearly visible grain and small knots and natural imperfections (never walnut), crisp modern joinery: modern but handcrafted, made by gamers for gamers.
Warm, contrasted, photorealistic lighting. Believable home, accessible quality, not luxury.
AVOID: neon, RGB, gamer LEDs other than a subtle warm glow, medieval or castle props, luxury look, toy-shop look, cream Mediterranean plaster walls, arched windows, any readable text, letters, logos, watermark, frame or border.`;

const CLASSIC = `The "Classic" table: a 160 x 100 cm rectangular solid-oak dining table with four chunky square legs exactly at the corners and a medium-thick oak rim; inside the rim a recessed deep FOREST-GREEN felt playing well with a subtle warm glow along the inner edge; it is covered for dining by flush solid-oak leaves that sit perfectly inside the rim. Match the table shown in the product reference image.`;

const CLOSEUP = `Macro / close-up product shot with shallow depth of field; the background is the warm dark game room softly out of focus (bookshelf of game boxes, lanterns bokeh).`;

/** @type {Record<string, {refs: string[], aspect: string, prompt: string, out: string}>} */
const items = {
  // ── Escenas ──
  hero: {
    out: scene("hero"),
    aspect: "3:2",
    refs: [product("classic"), scene("hero")],
    prompt: `${CLASSIC}
SCENE: wide shot of the Classic table in the game room, partly converted: the oak leaf still covers one end while the rest shows the green felt with a fantasy map board game in progress (map board, meeples, cards, dice). Four to six curved boucle chairs. The table is the clear hero, centered, whole table visible, room for text on the left side. Landscape 3:2.`,
  },
  juego: {
    out: scene("juego"),
    aspect: "1:1",
    refs: [product("classic"), scene("juego")],
    prompt: `${CLASSIC}
SCENE: frontal, slightly elevated, symmetrical view of the Classic table seen from one short end (like the composition reference, the last image), ALL leaves removed: the whole forest-green felt well is visible with a fantasy board game in progress (map board, meeples, cards, dice). Chairs on both long sides. Whole table visible and centered, square 1:1.`,
  },
  classic: {
    out: scene("classic"),
    aspect: "1:1",
    refs: [product("classic")],
    prompt: `${CLASSIC}
SCENE: the Classic table fully open for game night seen from an elevated three-quarter angle: green felt well with a cooperative adventure board game set up, card holders and a dice tray clipped to the oak rail, a dark mug in a rail cup holder. Whole table visible, centered with margin left and right (the image is also cropped to a wide 2:1 banner, so keep the table in the middle band). Square 1:1.`,
  },
  compact: {
    out: scene("compact"),
    aspect: "1:1",
    refs: [product("compact"), scene("compact")],
    prompt: `The "Compact" table, exactly as in the product reference: a 100 x 100 cm square solid-oak game table, four square legs at the corners, recessed STEEL-BLUE felt well.
SCENE: a small apartment corner of the warm game room, front-ish elevated view, four chairs, a two-player card game on the blue felt, a lantern on the bookshelf. Whole table visible and centered, square 1:1.`,
  },
  grand: {
    out: scene("grand"),
    aspect: "1:1",
    refs: [product("grand"), scene("grand")],
    prompt: `The "Grand" table, exactly as in the product reference: a long 205 x 145 cm solid-oak game table, forest-green felt well with a tabletop wargame (painted miniatures, terrain hills, ruins, trees).
SCENE: long perspective view down the table from one short end, eight curved boucle chairs, long bookshelf of board games and lanterns along the wall. Whole table visible and centered, square 1:1.`,
  },
  lounge: {
    out: scene("lounge"),
    aspect: "1:1",
    refs: [product("lounge"), scene("lounge")],
    prompt: `The "Lounge" table, exactly as in the product reference: a low solid-oak coffee table with a STEEL-BLUE felt well, one half covered by an oak leaf.
SCENE: cosy living room with a deep warm-grey sofa, rust and olive cushions, knitted throw, a floor lamp; friends' party card game on the blue felt. Whole coffee table visible and centered, square 1:1.`,
  },
  modular: {
    out: scene("modular"),
    aspect: "1:1",
    refs: [scene("modular")],
    prompt: `${CLOSEUP}
SUBJECT (copy the composition and the accessory design of the last reference image, only restyle it to oak and the warm dark room): close-up of the thick STRAIGHT oak rim of a RECTANGULAR game table (straight edges, square corner visible, never round). Clipped onto the outside of the rim by one shared oak bracket with a small brass thumb screw: a shallow ROUND oak ring cup holder (an open ring, not a box or drawer) holding a ceramic mug, and right next to it a shallow open oak tray holding a deck of illustrated cards. Both accessories are clearly visible and large in frame. Behind, out of focus, the forest-green felt with a board game in progress. Square 1:1.`,
  },
  interior: {
    out: scene("interior"),
    aspect: "1:1",
    refs: [product("estanterias"), scene("interior")],
    prompt: `SUBJECT: complementary furniture for gamers: a modern solid-oak low sideboard and open oak shelving storing board-game boxes, card decks and miniatures cases, against a charcoal wall in the warm game room; a lantern and a plant on top; part of an oak game table with green felt at the edge of the frame. Square 1:1, furniture centered.`,
  },
  taller: {
    out: scene("taller"),
    aspect: "1:1",
    refs: [scene("taller")],
    prompt: `SUBJECT (keep the composition of the last reference image): a craftsman's hands comparing solid-oak wood samples on a worn workbench in a small modern woodworking workshop at golden hour; a hand plane, a few wood shavings, a square, and small felt swatches in forest green, steel blue and clay red on the bench; warm workshop lamp light, dark background with tools on a pegboard softly out of focus. Photorealistic, square 1:1.`,
  },
  partida: {
    out: scene("partida"),
    aspect: "1:1",
    refs: [scene("partida")],
    prompt: `SUBJECT (keep the composition of the last reference image): top-down close view of a board game in progress on a forest-green felt playing well framed by an oak rim: hexagon-tile map board, wooden resource cubes in small oak bowls, cards held in players' hands, dice; players' hands and sleeves entering the frame; warm amber lamplight from above. Photorealistic, square 1:1.`,
  },
  // Generar después de "juego" y de convertirla a public/images/juego.jpg:
  // misma foto con las tapas puestas, para el barrido comedor → partida.
  comedor: {
    out: scene("comedor"),
    aspect: "1:1",
    refs: [product("classic"), scene("juego")],
    prompt: `${CLASSIC}
EDIT the last reference image: keep EXACTLY the same camera, framing, room, chairs, lighting and table position and size. Only change the table top: the flush solid-oak leaves are now in place, so the whole top is a flat closed oak dining table with no felt visible. Replace the board game with a simple dinner for two to four (ceramic plates, glasses, a bread board, a small lantern in the middle). Square 1:1.`,
  },
  // ── Productos ──
  posavasos: {
    out: product("posavasos"),
    aspect: "1:1",
    refs: [product("posavasos")],
    prompt: `${CLOSEUP}
PRODUCT (keep the design of the last reference image): two solid-oak cup holders clipped to the oak rim of a game table, one holding a short glass, the other a ceramic mug; forest-green felt visible over the rim. Square 1:1.`,
  },
  bandejas: {
    out: product("bandejas"),
    aspect: "1:1",
    refs: [product("bandejas")],
    prompt: `${CLOSEUP}
PRODUCT (keep the design of the last reference image): a solid-oak resource tray clipped to the oak rim of a game table, holding wooden cubes and coins; forest-green felt visible beyond the rim. Square 1:1.`,
  },
  "bandeja-de-dados": {
    out: product("bandeja-de-dados"),
    aspect: "1:1",
    refs: [product("bandeja-de-dados")],
    prompt: `${CLOSEUP}
PRODUCT (keep the design of the last reference image): an octagonal solid-oak dice tray lined with CLAY-RED felt, with three polyhedral dice (d20, d12, d8) resting in it, on an oak table surface. Square 1:1.`,
  },
  portacartas: {
    out: product("portacartas"),
    aspect: "1:1",
    refs: [product("portacartas")],
    prompt: `${CLOSEUP}
PRODUCT (keep the design of the last reference image): a slim solid-oak card holder clipped to the oak rim of a game table, holding four illustrated game cards upright (simple illustrations, no readable text); forest-green felt behind. The card holder and cards are the hero and fill about 60% of the frame width, shot close and slightly from the front at eye level with the rim. Square 1:1.`,
  },
  "tablero-de-jugador": {
    out: product("tablero-de-jugador"),
    aspect: "1:1",
    refs: [product("tablero-de-jugador")],
    prompt: `${CLOSEUP}
PRODUCT (keep the design of the last reference image): a fold-out solid-oak player board shelf clipped to the rim of a game table, holding a character sheet (no readable text) and a pencil; forest-green felt of the table visible. Square 1:1.`,
  },
  "guardatapas-vertical": {
    out: product("guardatapas-vertical"),
    aspect: "1:1",
    refs: [product("guardatapas-vertical")],
    prompt: `PRODUCT (keep the design of the last reference image): a vertical solid-oak rack storing three oak table leaves upright, standing next to an oak game table (green felt visible) in the warm dark game room with bookshelf of board games behind. Product centered, whole rack visible, square 1:1.`,
  },
  estanterias: {
    out: product("estanterias"),
    aspect: "1:1",
    refs: [product("estanterias")],
    prompt: `PRODUCT (keep the design of the last reference image): a modular solid-oak bookshelf filled with board-game boxes of different sizes and colors, a lantern and a small plant, against a charcoal wall in the warm game room at golden hour. Whole shelf visible and centered, square 1:1.`,
  },
};

const b64 = (p) => readFileSync(resolve(root, p)).toString("base64");
const mime = (p) =>
  p.endsWith(".png")
    ? "image/png"
    : p.endsWith(".webp")
      ? "image/webp"
      : "image/jpeg";

export async function generate(id, extraRefs = [], extraPrompt = "") {
  const item = items[id];
  const refs = [...style, ...item.refs, ...extraRefs];
  const parts = [
    ...refs.map((p) => ({ inlineData: { mimeType: mime(p), data: b64(p) } })),
    {
      text: `Create a new photorealistic photograph for the LudicForge Studio website.\n\n${STYLE}\n\n${item.prompt}${extraPrompt}`,
    },
  ];
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "x-goog-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: {
          responseModalities: ["IMAGE"],
          imageConfig: { aspectRatio: item.aspect, imageSize: "2K" },
        },
      }),
    },
  );
  const json = await response.json();
  const image = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!image) {
    console.log(
      id,
      "ERROR",
      response.status,
      JSON.stringify(json).slice(0, 300),
    );
    return;
  }
  const ext = image.inlineData.mimeType.includes("png") ? "png" : "jpg";
  writeFileSync(
    `${outDir}/${id}.${ext}`,
    Buffer.from(image.inlineData.data, "base64"),
  );
  console.log(id, "ok");
}

const ids = only ? only.split(",") : Object.keys(items);
for (let i = 0; i < ids.length; i += 6)
  await Promise.all(ids.slice(i, i + 6).map((id) => generate(id)));
