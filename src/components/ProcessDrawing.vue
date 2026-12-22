<script setup lang="ts">
// Un dibujo por paso, con la misma madera y la misma luz desde arriba.
defineProps<{ step: number }>();
</script>

<template>
  <svg viewBox="0 0 430 290" aria-hidden="true">
    <defs>
      <linearGradient id="ply" x2="0" y2="1">
        <stop stop-color="#dcb07a" />
        <stop offset="1" stop-color="#bd8a54" />
      </linearGradient>
      <pattern id="layers" width="10" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 1h10M0 6h10" stroke="#8a5c30" stroke-width="1.6" />
        <path d="M0 3.5h10" stroke="#e7c595" stroke-width="2" />
      </pattern>
      <filter id="ps" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dy="7" stdDeviation="6" flood-opacity=".6" />
      </filter>
    </defs>

    <g v-if="step === 0" filter="url(#ps)">
      <rect x="42" y="44" width="346" height="196" rx="3" fill="url(#ply)" />
      <path
        d="M60 70c80 10 180-8 310 4M60 200c90-10 200 6 312-4M70 140c60 8 120-6 160 0"
        stroke="#a5743f"
        stroke-width="1.4"
        fill="none"
        opacity=".6"
      />
      <g stroke="#2a1b0e" stroke-width="2" stroke-dasharray="7 5" fill="none">
        <path d="M42 86h346M42 128h346M156 128v112M272 128v112M330 44v84" />
      </g>
      <g transform="rotate(-24 330 190)">
        <path d="M262 184h104v14H262z" fill="#bf8144" />
        <path d="M262 184v14l-19-7z" fill="#efe0c4" />
        <path d="m249 188.5-6 2.5 6 2.500z" fill="#211811" />
        <path d="M366 184h12v14h-12z" fill="#963f36" />
      </g>
    </g>

    <g v-else-if="step === 1" filter="url(#ps)">
      <rect x="34" y="34" width="250" height="34" rx="2" fill="url(#ply)" />
      <rect x="34" y="80" width="250" height="34" rx="2" fill="url(#ply)" />
      <rect x="34" y="132" width="78" height="118" rx="2" fill="url(#ply)" />
      <rect x="122" y="132" width="78" height="118" rx="2" fill="url(#ply)" />
      <rect x="210" y="132" width="74" height="118" rx="2" fill="url(#ply)" />
      <g transform="translate(346 142)">
        <circle r="64" fill="#a7a49d" />
        <circle
          r="64"
          fill="none"
          stroke="#d9d6cf"
          stroke-width="7"
          stroke-dasharray="9 7.75"
        />
        <circle r="46" fill="#8f8c86" />
        <circle r="13" fill="#2a211a" />
        <path
          d="M-30-24a38 38 0 0 1 30-14"
          stroke="#d9d6cf"
          stroke-width="4"
          fill="none"
          stroke-linecap="round"
        />
      </g>
    </g>

    <g v-else-if="step === 2">
      <g filter="url(#ps)">
        <path d="M30 96h370v24H30z" fill="#dcb07a" />
        <path d="M30 120h370v110H30z" fill="url(#layers)" />
        <path d="M30 120h370v110H30z" fill="#c08c55" opacity=".35" />
        <path d="M30 156h226v30H30z" fill="#150d07" />
        <path d="M30 186h226v4H30z" fill="#f0d3a4" />
      </g>
      <g transform="translate(262 170)">
        <path d="M-15-150h30v118h-30z" fill="#6c6a66" />
        <path d="M-20-32h40v50h-40z" fill="#a7a49d" />
        <path
          d="M-20-24 20-8M-20-8 20 8M-20 8l30 11"
          stroke="#5a5854"
          stroke-width="4"
        />
        <path d="M-10-150h7v118h-7z" fill="#a7a49d" />
      </g>
      <g fill="#e2bb86">
        <circle
          v-for="n in 14"
          :key="n"
          :cx="282 + ((n * 37) % 96)"
          :cy="150 + ((n * 23) % 84)"
          :r="1.5 + (n % 3)"
        />
      </g>
    </g>

    <g v-else-if="step === 3" filter="url(#ps)">
      <path d="M92 60h246v34H92zM92 196h246v34H92z" fill="url(#ply)" />
      <path d="M44 88h34v114H44zM352 88h34v114h-34z" fill="url(#ply)" />
      <path d="M112 112h206v66H112z" fill="#a97a47" />
      <g stroke="#e5ded2" stroke-width="2.5" fill="none" stroke-linecap="round">
        <path
          d="M82 104 104 98M82 186l22 6M348 104l-22-6M348 186l-22 6"
          stroke-dasharray="1 7"
        />
      </g>
      <g fill="#8f8c86">
        <circle
          v-for="[x, y] in [
            [104, 77],
            [326, 77],
            [104, 213],
            [326, 213],
          ]"
          :key="x + '-' + y"
          :cx="x"
          :cy="y"
          r="4.5"
        />
      </g>
    </g>

    <g v-else-if="step === 4" filter="url(#ps)">
      <rect x="40" y="62" width="350" height="176" rx="5" fill="#c79762" />
      <path
        d="M40 67a5 5 0 0 1 5-5h206l-38 176H45a5 5 0 0 1-5-5z"
        fill="#a8713a"
      />
      <path
        d="M82 62h44L88 238H44zM150 62h14l-38 176h-14z"
        fill="#ffe6bd"
        opacity=".3"
      />
      <g transform="rotate(12 250 140)">
        <path d="M218 128h72v36h-72z" fill="#e9dcc4" />
        <path d="M214 104h80v28h-80z" fill="#8f8c86" />
        <path d="M243 26h22l6 78h-34z" fill="#963f36" />
      </g>
    </g>

    <g v-else-if="step === 5" filter="url(#ps)">
      <path d="M52 124h326v44H52z" fill="url(#ply)" />
      <path d="M76 142h278v9H76z" fill="#150d07" />
      <path d="M66 168h32v88H66zM332 168h32v88h-32z" fill="#b98650" />
      <path d="M52 124h326v5H52z" fill="#f0d3a4" />
      <path d="M176 60h78l14 64H162z" fill="#4c4a47" />
      <path
        d="M199 60a16 16 0 0 1 32 0"
        stroke="#4c4a47"
        stroke-width="10"
        fill="none"
      />
      <text
        x="215"
        y="106"
        text-anchor="middle"
        font-size="25"
        font-weight="700"
        fill="#e5ded2"
      >
        50 kg
      </text>
    </g>

    <g v-else filter="url(#ps)">
      <path d="M50 190h230v50H50zM74 132h194v54H74z" fill="#b48a5e" />
      <path d="M50 190h230v9H50zM74 132h194v9H74z" fill="#cfa677" />
      <path d="M150 190h26v50h-26zM158 132h24v54h-24z" fill="#8d6640" />
      <path d="M304 84h74v156h-74z" fill="#b48a5e" />
      <path d="M304 84h74v9h-74z" fill="#cfa677" />
      <path d="M331 84h20v156h-20z" fill="#8d6640" />
      <g transform="rotate(-6 210 98)">
        <path d="M172 66h74v54h-74z" fill="#efe6d6" />
        <path
          d="M182 78h34M182 88h52M182 98h44"
          stroke="#69503b"
          stroke-width="3"
        />
      </g>
    </g>
  </svg>
</template>
