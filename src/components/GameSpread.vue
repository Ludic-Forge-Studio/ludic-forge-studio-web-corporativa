<script setup lang="ts">
// Una partida cualquiera sobre el tapete de Classic (140 × 80 cm).
const palette = [
  "#42664d",
  "#c98f45",
  "#963f36",
  "#7d8b73",
  "#d8b56e",
  "#56728a",
];
const layout = [3, 4, 5, 4, 3];
const r = 7.4;
const hexes = layout.flatMap((count, row) =>
  Array.from({ length: count }, (_, i) => ({
    x: 70 + (i - (count - 1) / 2) * r * 1.76,
    y: 40 + (row - 2) * r * 1.53,
    color: palette[(row * 3 + i * 2 + (row % 2)) % palette.length],
    pips: ((row * 5 + i * 3) % 5) + 1,
  })),
);
const hex = Array.from({ length: 6 }, (_, i) => {
  const angle = (Math.PI / 3) * i + Math.PI / 6;
  return `${(Math.cos(angle) * r).toFixed(2)},${(Math.sin(angle) * r).toFixed(2)}`;
}).join(" ");
const hands = [
  { x: 30, y: 71, turn: 0, count: 5, c: "#963f36" },
  { x: 104, y: 71, turn: 0, count: 4, c: "#345b78" },
  { x: 36, y: 9, turn: 180, count: 4, c: "#bf8144" },
  { x: 108, y: 9, turn: 180, count: 5, c: "#e5ded2" },
];
const meeples = [
  [55, 33, "#963f36"],
  [62, 49, "#963f36"],
  [83, 30, "#345b78"],
  [90, 44, "#345b78"],
  [70, 24, "#bf8144"],
  [76, 53, "#e5ded2"],
  [49, 44, "#e5ded2"],
] as const;
const cubes = [
  [15, 64, "#963f36"],
  [18.5, 66, "#963f36"],
  [16, 68, "#963f36"],
  [124, 64, "#345b78"],
  [127.5, 67, "#345b78"],
  [20, 14, "#bf8144"],
  [23, 11, "#bf8144"],
  [126, 14, "#e5ded2"],
  [122.5, 11, "#e5ded2"],
] as const;
</script>

<template>
  <svg viewBox="0 0 140 80" aria-hidden="true">
    <defs>
      <filter id="gs" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx=".3" dy=".8" stdDeviation=".6" flood-opacity=".55" />
      </filter>
    </defs>
    <g filter="url(#gs)">
      <g
        v-for="(h, i) in hexes"
        :key="i"
        :transform="`translate(${h.x} ${h.y})`"
      >
        <polygon
          :points="hex"
          :fill="h.color"
          stroke="#e8d5b0"
          stroke-width=".7"
        />
        <circle r="2.3" fill="#efe3cb" />
        <circle
          v-for="n in h.pips"
          :key="n"
          :cx="(n - (h.pips + 1) / 2) * 0.72"
          cy=".1"
          r=".28"
          fill="#3a2a1c"
        />
      </g>
    </g>
    <g
      v-for="(hand, i) in hands"
      :key="i"
      :transform="`translate(${hand.x} ${hand.y}) rotate(${hand.turn})`"
      filter="url(#gs)"
    >
      <g
        v-for="n in hand.count"
        :key="n"
        :transform="`rotate(${(n - (hand.count + 1) / 2) * 9} 0 26)`"
      >
        <rect
          x="-3.1"
          y="-4.4"
          width="6.2"
          height="8.8"
          rx=".6"
          fill="#efe6d6"
        />
        <rect
          x="-2.5"
          y="-3.8"
          width="5"
          height="7.6"
          rx=".35"
          :fill="hand.c"
        />
        <path d="M0-1.8 1.5 0 0 1.8-1.5 0z" fill="#efe6d6" opacity=".8" />
      </g>
    </g>
    <g filter="url(#gs)">
      <g transform="translate(16 38)">
        <rect
          v-for="n in 4"
          :key="n"
          :x="-3.4 - n * 0.25"
          :y="-4.6 - n * 0.35"
          width="6.4"
          height="9"
          rx=".6"
          fill="#efe6d6"
          stroke="#8d7a62"
          stroke-width=".12"
        />
        <rect
          x="-3.8"
          y="-5.4"
          width="5.2"
          height="7.8"
          rx=".4"
          fill="#302720"
        />
        <path d="M-1.2-4 .6-1.5-1.2 1-3-1.5z" fill="#c5a47d" />
      </g>
      <g transform="translate(122 40) rotate(14)">
        <rect x="-2" y="-2" width="4" height="4" rx=".7" fill="#f3ecdf" />
        <circle
          v-for="[x, y] in [
            [-1, -1],
            [1, 1],
            [0, 0],
          ]"
          :key="x"
          :cx="x"
          :cy="y"
          r=".36"
          fill="#211811"
        />
      </g>
      <g transform="translate(128 36) rotate(-22)">
        <rect x="-2" y="-2" width="4" height="4" rx=".7" fill="#f3ecdf" />
        <circle
          v-for="([x, y], n) in [
            [-1, -1],
            [1, 1],
            [-1, 1],
            [1, -1],
          ]"
          :key="n"
          :cx="x"
          :cy="y"
          r=".36"
          fill="#211811"
        />
      </g>
      <rect
        v-for="([x, y, c], n) in cubes"
        :key="'c' + n"
        :x="x"
        :y="y"
        width="2"
        height="2"
        rx=".25"
        :fill="c"
      />
      <path
        v-for="([x, y, c], n) in meeples"
        :key="'m' + n"
        :transform="`translate(${x} ${y})`"
        d="M0-2.3c.8 0 1.1.7.9 1.3 1 .2 2 .7 2 1.2 0 .4-.6.6-1.2.5L2.1 2.6H.6L0 1.4-.6 2.6h-1.500L-1.7.7c-.6.1-1.2-.1-1.2-.5 0-.5 1-1 2-1.200C-1.1-1.6-.8-2.3 0-2.300z"
        :fill="c"
        stroke="#1b1410"
        stroke-width=".18"
      />
    </g>
  </svg>
</template>
