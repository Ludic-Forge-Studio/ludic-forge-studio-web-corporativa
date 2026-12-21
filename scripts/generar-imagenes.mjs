// Genera imágenes de producto con Gemini (estilo "Forja"): referencias de estilo + foto actual del producto.
// Uso: node scripts/generar-imagenes.mjs <archivo-con-api-key> <raiz-proyecto> <carpeta-salida> [modelo] [slug1,slug2]
// Las imágenes salen a 2048 px; luego se convierten a WebP 960×960 en public/images/productos/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const [keyFile, project, outDir, model = "gemini-3-pro-image", only] =
  process.argv.slice(2);
const key = readFileSync(keyFile, "utf8").trim();
mkdirSync(outDir, { recursive: true });

const refs = [
  "docs/design/referencias/estilo-forja-1.jpg",
  "docs/design/referencias/estilo-forja-2.jpg",
].map((p) => `${project}/${p}`);

const STYLE = `ART DIRECTION (images 1 and 2 are the style reference, match them closely):
cosy, lived-in board-game room at evening golden hour; charcoal / slate-grey walls; low warm golden sunlight raking in from a side window plus warm amber lamplight from small lanterns; tall wooden bookshelf packed with board-game boxes; a few green plants; woven jute rug on a warm wooden floor; beige boucle curved chairs with oak frames.
The furniture is solid natural OAK with clearly visible grain and small natural knots and imperfections (not walnut), chunky square legs, crisp modern joinery: modern but handcrafted, "made by gamers for gamers".
Warm, contrasted, cinematic but photorealistic lighting. Believable home, accessible quality, not luxury.
AVOID: neon, RGB, gamer lights, medieval or castle props, luxury mansion look, toy-shop look, cream Mediterranean plaster walls, arched windows, any text, letters, logos, watermark, frame or border.`;

const items = {
  classic: `PRODUCT (image 3 shows the product's shape: keep its proportions and how the removable leaf sits):
"Classic", a 160 x 100 cm rectangular oak dining table that converts into a game table. The table outline is one clean rectangle with four square legs exactly at the four corners. One removable solid oak cover leaf sits FLUSH inside the rim over the left third of the table, perfectly aligned with the table edges, with NO overhang and nothing sticking out beyond the table outline; the remaining two thirds are uncovered, revealing a recessed deep FOREST-GREEN wool felt playing well with a subtle warm LED glow along the inner rim. A fantasy map board game in progress on the felt: map board, painted meeples, a few cards and two dice. Oak accessory rail on the long side with a dice tray and a cup holder holding a dark mug. Four to six chairs around it.
CAMERA: elevated three-quarter view from above, whole table visible, centered, generous margin, square 1:1 composition.`,
  compact: `PRODUCT (image 3 shows the product's shape: keep its square proportions and the small removable leaf):
"Compact", a 100 x 100 cm SQUARE oak game/dining table for two to four players. Clean square outline with four square legs exactly at the four corners, nothing overhanging. The playing well is fully uncovered (the removed oak cover leaf leans upright against the bookshelf in the background), showing a recessed STEEL-BLUE felt playing well (muted blue, #345B78-ish) with a two-player card game in progress (cards, tokens, a pair of dice). Thin warm LED glow inside the rim. Two or three chairs around it, compact corner of a dark game room with the bookshelf of board games behind.
CAMERA: elevated three-quarter view, whole table visible, centered, generous margin, square 1:1 composition.`,
  grand: `PRODUCT (image 3 shows the product's shape: keep its long proportions):
"Grand", a large 205 x 145 cm oak game table for six to eight players with a 6 x 4 ft recessed playing well in deep FOREST-GREEN felt, used for a tabletop wargame: painted miniatures, modular terrain hills, ruined walls, small trees, measuring tape and dice. Warm LED glow along the inner rim. Oak accessory rail with dice trays and cup holders. Six to eight curved boucle chairs. Spacious dark game room with long bookshelf of board games and warm lanterns.
CAMERA: elevated three-quarter view from above, whole table visible, centered, generous margin, square 1:1 composition.`,
  lounge: `PRODUCT (image 3 shows the product's shape: keep it a LOW coffee-table format with a sliding top half):
"Lounge", a low solid-oak coffee table to play from the sofa, with thick round-edged legs. One half is covered by a solid oak leaf, the other half is open revealing a recessed STEEL-BLUE felt playing well with a light party card game in progress (cards, dice, a few tokens). In front of a deep warm-grey fabric sofa with a knitted throw and cushions in rust and olive. Dark charcoal living room wall, board-game bookshelf, warm table lamp and window golden-hour light.
CAMERA: elevated three-quarter view, whole coffee table visible, centered, generous margin, square 1:1 composition.`,
  topper: `PRODUCT (image 3 shows the product: a raised-edge felt tray placed ON TOP of an ordinary table):
"Topper", a foldable solid-oak game topper: a thin oak frame with raised edges and a CLAY-RED felt surface (muted terracotta red, #963F36-ish), visibly hinged in the middle, laid on top of an ordinary existing kitchen/dining table. A dungeon-crawl board game in progress on it: tiles, miniatures, cards, dice. Chairs around, dark warm game room, bookshelf of board games, warm lanterns and golden window light.
CAMERA: elevated three-quarter view, the whole topper clearly visible and centered, generous margin, square 1:1 composition.`,
};

const b64 = (p) => readFileSync(p).toString("base64");
const mime = (p) =>
  p.endsWith(".png")
    ? "image/png"
    : p.endsWith(".webp")
      ? "image/webp"
      : "image/jpeg";

async function run(slug) {
  const productImage = `${project}/public/images/productos/${slug}.webp`;
  const parts = [
    ...refs.map((p) => ({ inlineData: { mimeType: mime(p), data: b64(p) } })),
    { inlineData: { mimeType: mime(productImage), data: b64(productImage) } },
    {
      text: `Create a new photorealistic product photograph for the LudicForge Studio catalogue.\n\n${STYLE}\n\n${items[slug]}`,
    },
  ];
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "x-goog-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: {
          responseModalities: ["IMAGE"],
          imageConfig: { aspectRatio: "1:1", imageSize: "2K" },
        },
      }),
    },
  );
  const json = await res.json();
  const img = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!img) {
    console.log(slug, "ERROR", res.status, JSON.stringify(json).slice(0, 400));
    return;
  }
  const ext = img.inlineData.mimeType.includes("png") ? "png" : "jpg";
  writeFileSync(
    `${outDir}/${slug}.${ext}`,
    Buffer.from(img.inlineData.data, "base64"),
  );
  console.log(slug, "ok", ext);
}

const slugs = only ? only.split(",") : Object.keys(items);
await Promise.all(slugs.map(run));
