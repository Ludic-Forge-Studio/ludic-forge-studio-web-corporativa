<script setup lang="ts">
// La mesa puesta, vista desde arriba (140 × 80 cm).
defineProps<{ night?: boolean }>();
const plates = [
  { x: 28, y: 63, turn: 0 },
  { x: 70, y: 63, turn: 0 },
  { x: 112, y: 63, turn: 0 },
  { x: 28, y: 17, turn: 180 },
  { x: 70, y: 17, turn: 180 },
  { x: 112, y: 17, turn: 180 },
];
</script>

<template>
  <svg viewBox="0 0 140 80" aria-hidden="true">
    <defs>
      <filter id="ds" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx=".4" dy="1.1" stdDeviation=".9" flood-opacity=".5" />
      </filter>
      <radialGradient id="flame">
        <stop offset="0" stop-color="#ffe2a8" />
        <stop offset=".25" stop-color="#ffb552" stop-opacity=".65" />
        <stop offset="1" stop-color="#ff9a3c" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g
      v-for="(p, i) in plates"
      :key="i"
      :transform="`translate(${p.x} ${p.y}) rotate(${p.turn})`"
      filter="url(#ds)"
    >
      <circle r="11" fill="#e9e0d2" />
      <circle r="10.3" fill="none" stroke="#7a6a58" stroke-width=".35" />
      <circle r="7" fill="#dcd1bf" />
      <g v-if="!night">
        <path d="M-4.5 1c1-4 4-5 6-3.500S5 1 3 3s-7 2-7.5-2z" fill="#c98f45" />
        <circle cx="-1" cy="-1" r="1.4" fill="#963f36" />
        <circle cx="2" cy="1" r="1.2" fill="#963f36" />
        <path
          d="M-3 3c1-1 2-1 3 0M1-3c1 .5 1.5 1 1.5 2"
          stroke="#42664d"
          stroke-width=".9"
          fill="none"
        />
      </g>
      <g v-else>
        <path d="M0-5.5 5 4.500A8 8 0 0 1-5 4.500z" fill="#d8a24e" />
        <circle cx="0" cy="-1" r="1" fill="#963f36" />
        <circle cx="-2" cy="2.5" r="1.1" fill="#963f36" />
        <circle cx="2" cy="3" r="1" fill="#963f36" />
      </g>
      <path
        d="M-14.5-6v12M-13-6v3M-16-6v3M-14.5-3"
        stroke="#b9b2a6"
        stroke-width=".9"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M14.5-6v12"
        stroke="#b9b2a6"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <circle cx="15" cy="-12" r="3.7" fill="#c9d3cf" opacity=".5" />
      <circle
        cx="15"
        cy="-12"
        r="2.9"
        :fill="night ? '#6f2c25' : '#a9bdb6'"
        opacity=".85"
      />
    </g>
    <g filter="url(#ds)">
      <rect x="40" y="34" width="34" height="12" rx="5" fill="#8a5a31" />
      <ellipse
        v-for="n in 4"
        :key="n"
        :cx="43 + n * 6"
        cy="40"
        rx="3"
        ry="4.5"
        fill="#dcae6b"
        stroke="#a87036"
        stroke-width=".6"
        :transform="`rotate(12 ${43 + n * 6} 40)`"
      />
      <circle cx="93" cy="40" r="7.5" fill="#345b78" />
      <circle cx="93" cy="40" r="6.2" fill="#28475e" />
      <path d="M89 40c0-3 3-4 5-3s4 2 3 5-8 2-8-2z" fill="#5d8262" />
      <circle cx="92" cy="39" r="1.2" fill="#963f36" />
      <circle cx="95" cy="42" r="1.2" fill="#963f36" />
    </g>
    <g v-if="night">
      <g v-for="x in [34, 104]" :key="x">
        <circle :cx="x" cy="40" r="2.2" fill="#efe3cb" />
        <circle :cx="x" cy="40" r="17" fill="url(#flame)" />
      </g>
    </g>
  </svg>
</template>
