<script setup lang="ts">
import { computed, ref } from "vue";
import { productPath, tables } from "../data/catalog";
import { fitGame, games, type Player } from "../data/games";
import TopTable from "./TopTable.vue";
// Un juego puesto a escala en las tres mesas con medidas.
const props = defineProps<{ player: Player; felt: string }>();
const list = computed(() => games.filter((g) => g.player === props.player));
const id = ref(list.value[list.value.length - 1].id);
const game = computed(() => list.value.find((g) => g.id === id.value)!);
const sized = tables
  .filter((table) => table.inner)
  .sort((a, b) => a.outer![0] - b.outer![0]);
</script>

<template>
  <div class="fit">
    <div class="chips" role="group" aria-label="Elige un juego">
      <button
        v-for="item in list"
        :key="item.id"
        type="button"
        class="chip"
        :aria-pressed="item.id === id"
        @click="id = item.id"
      >
        {{ item.name }}
      </button>
    </div>
    <p aria-live="polite">
      {{ game.name }}: {{ game.size[0] }} × {{ game.size[1] }} cm.
      {{ game.note }}.
    </p>
    <ul>
      <li
        v-for="table in sized"
        :key="table.slug"
        :style="{
          '--w': Math.max(
            table.outer![0],
            fitGame(table.inner!, game.size).size[0],
          ),
          '--h': Math.max(
            table.outer![1],
            fitGame(table.inner!, game.size).size[1],
          ),
        }"
      >
        <div class="box" :style="{ '--t': table.outer![0] }">
          <TopTable :outer="table.outer!" :inner="table.inner!" :felt="felt">
            <div
              class="game"
              :class="{ out: !fitGame(table.inner!, game.size).ok }"
              :style="{
                '--gl': fitGame(table.inner!, game.size).size[0],
                '--gw': fitGame(table.inner!, game.size).size[1],
              }"
            ></div>
          </TopTable>
        </div>
        <h3>
          <RouterLink :to="productPath(table)">{{ table.name }}</RouterLink>
        </h3>
        <p v-if="fitGame(table.inner!, game.size).ok">
          Cabe. Sobran {{ fitGame(table.inner!, game.size).spare[0] }} ×
          {{ fitGame(table.inner!, game.size).spare[1] }} cm.
        </p>
        <p v-else>No cabe en su hueco de {{ table.inner!.join(" × ") }} cm.</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.fit {
  display: grid;
  gap: 1.25rem;
}
ul {
  --u: calc((100cqw - 6rem) / 575);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
  margin-top: 2rem;
}
.fit {
  container-type: inline-size;
}
/* Reserva sitio para lo que ocupe más, la mesa o el juego */
.box {
  display: grid;
  place-content: center start;
  height: calc(var(--h) * var(--u));
  margin-bottom: 1.5rem;
  padding-left: calc((var(--w) - var(--t)) / 2 * var(--u));
}
.game {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--gl) * var(--u));
  height: calc(var(--gw) * var(--u));
  translate: -50% -50%;
  background: rgb(229 222 210 / 0.88);
  outline: 2px solid #241c15;
  outline-offset: -2px;
  &.out {
    background: repeating-linear-gradient(
      45deg,
      rgb(150 63 54 / 0.8) 0 7px,
      rgb(150 63 54 / 0.22) 7px 18px
    );
    outline-color: var(--clay-deep);
  }
}
li {
  width: calc(var(--w) * var(--u));
}
h3 a {
  color: inherit;
  text-decoration-color: var(--amber);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.18em;
}
@media (width <= 760px) {
  ul {
    --u: calc(100cqw / 240);
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
  }
  li {
    width: 100%;
  }
}
</style>
