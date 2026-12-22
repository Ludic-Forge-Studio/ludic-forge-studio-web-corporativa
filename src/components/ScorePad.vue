<script setup lang="ts">
// Bloc de puntuación en blanco: lo que se preguntará a quien compre una mesa.
const asks = [
  "¿Baila?",
  "¿Las tapas van suaves?",
  "¿Fue fácil montarla?",
  "¿Contestamos rápido?",
  "Total",
];
</script>

<template>
  <table class="pad">
    <caption class="sr">
      Lo que preguntaremos a quien compre una mesa
    </caption>
    <thead>
      <tr>
        <td></td>
        <th scope="col">Tú</th>
        <th scope="col">Otro</th>
        <th scope="col">Otra</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in asks" :key="row">
        <th scope="row">{{ row }}</th>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
/* Bloc de puntuación, como el que viene en la caja del juego */
.pad {
  width: 100%;
  border-collapse: collapse;
  background: #ece5d9;
  color: #241c15;
  box-shadow:
    0 0 0 14px #ece5d9,
    0 0 0 15px rgb(60 40 20 / 0.25),
    7px 9px 0 14px #d6ccba,
    0 34px 50px -10px rgb(0 0 0 / 0.6);
  rotate: 2deg;
  & :is(th, td) {
    height: 3.3rem;
    padding: 0 0.7rem;
    border: 1.5px solid rgb(52 91 120 / 0.5);
  }
  & th {
    font-weight: 620;
    line-height: 1.2;
    text-align: left;
  }
  & thead :is(th, td) {
    height: 2.8rem;
    font-family: var(--display);
    font-size: 1.3rem;
    text-align: center;
  }
  & thead td {
    border-color: transparent;
  }
  & tbody tr:last-child {
    background: rgb(52 91 120 / 0.14);
  }
  & tbody td {
    width: 17%;
  }
}
@media (width <= 900px) {
  .pad {
    width: calc(100% - 34px);
    margin: 1rem auto;
    font-size: 0.95rem;
  }
}
</style>
