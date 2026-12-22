<script setup lang="ts">
import { Share2 } from "lucide-vue-next";
import { ref } from "vue";
import Btn from "../components/LidButton.vue";
import CloseBand from "../components/CloseBand.vue";
import FaqList from "../components/FaqList.vue";
import JointEdge from "../components/JointEdge.vue";
import LidReveal from "../components/LidReveal.vue";
import PhotoSlot from "../components/PhotoSlot.vue";
import ShotImg from "../components/ShotImg.vue";
import { faqLd, useJsonLd } from "../composables/seo";
import type { Faq } from "../data/faqs";

// Para quien no juega pero va a vivir con la mesa. Suele tener el último voto.
const faqs: Faq[] = [
  {
    q: "¿Se nota que es una mesa de juego?",
    a: "Con las tapas puestas, casi nada. Verás unas juntas finas en el tablero y una ranura en el canto.",
  },
  {
    q: "¿Caben las visitas?",
    a: "En Classic coméis seis. En Compact, cuatro. En Grand, ocho.",
    link: { to: "/mesas", text: "Comparar las mesas" },
  },
  {
    q: "¿Es un rollo de limpiar?",
    a: "Se le pasa un paño húmedo y ya. Las migas que caigan por la junta se quitan al levantar la tapa.",
  },
  {
    q: "¿Y si dejamos de jugar?",
    a: "Te queda una mesa de comedor de madera. Y un sitio secreto para guardar puzles a medias.",
  },
  {
    q: "¿Cuánto ocupa de más?",
    a: "Nada. Es una mesa en vez de dos.",
    link: { to: "/cabe-en-casa", text: "Probarla en mi comedor" },
  },
];
const shared = ref(false);
async function share() {
  const url = location.origin + "/para-el-comedor";
  try {
    if (navigator.share)
      await navigator.share({ title: "La mesa de la que te hablé", url });
    else {
      await navigator.clipboard.writeText(url);
      shared.value = true;
    }
  } catch {
    // Se ha cerrado el panel de compartir: no hay nada que hacer.
  }
}
useJsonLd(() => faqLd(faqs));
</script>

<template>
  <section class="intro on-wood">
    <div class="wrap grid">
      <div class="stack">
        <h1>No juegas. Pero la mesa la ves tú cada día</h1>
        <p class="lead">
          Alguien en casa quiere una mesa de juego y tú quieres un comedor
          bonito. Es la misma mesa. Te enseñamos primero tu parte.
        </p>
        <Btn to="/mesas/classic">Ver Classic</Btn>
      </div>
      <ShotImg
        src="/images/comedor.jpg"
        alt="Classic tapada y puesta para cenar seis personas"
        eager
      />
    </div>
  </section>

  <section class="section on-brown week">
    <div class="wrap">
      <h2>Tu semana con ella</h2>
      <ul>
        <li><b>Lunes</b> Mesa de comedor</li>
        <li><b>Martes</b> Mesa de comedor</li>
        <li><b>Miércoles</b> Deberes, portátil y comedor</li>
        <li><b>Jueves</b> Mesa de comedor</li>
        <li class="play"><b>Viernes</b> Vienen a jugar</li>
        <li class="play"><b>Sábado</b> Siguen jugando</li>
        <li><b>Domingo</b> Paella. La partida está debajo y no molesta</li>
      </ul>
    </div>
  </section>

  <section class="section on-felt">
    <div class="wrap">
      <div class="head split">
        <h2>Y esto es lo que esconde</h2>
        <p class="lead">Coge una tapa y arrástrala.</p>
      </div>
      <LidReveal />
    </div>
  </section>

  <section class="section on-carbon">
    <div class="wrap duo">
      <div class="stack sticky">
        <h2>Lo que preguntarías tú</h2>
        <p>
          Lo hemos escrito pensando en quien va a poner el mantel, no en quien
          va a tirar los dados.
        </p>
      </div>
      <FaqList :items="faqs" />
    </div>
  </section>

  <section class="section on-felt send" style="--felt: var(--clay)">
    <JointEdge from="var(--carbon)" />
    <div class="wrap duo even">
      <div class="stack">
        <h2>¿Eres quien sí juega?</h2>
        <p class="lead">
          Entonces esta página es para mandarla. Suerte en la negociación.
        </p>
        <Btn variant="quiet" @click="share"
          ><Share2 :size="19" aria-hidden="true" />{{
            shared ? "Enlace copiado" : "Mandársela"
          }}</Btn
        >
      </div>
      <PhotoSlot id="gente-jugando" ratio="16 / 10" />
    </div>
  </section>

  <CloseBand
    title="¿Os ha convencido a los dos?"
    text="Un correo, el día que se pueda comprar. Nada más."
    from="var(--clay)"
    felt="var(--forest)"
  />
</template>

<style scoped>
.intro {
  padding: clamp(2rem, 5vw, 4.5rem) 0;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.75rem, 5vw, 5rem);
  align-items: center;
  & .stack {
    gap: 1.5rem;
  }
  & h1 {
    font-size: clamp(2.8rem, 6vw, 5.2rem);
  }
  & .shot {
    box-shadow: 0 30px 40px -18px rgb(40 20 5 / 0.75);
  }
}
.week {
  & h2 {
    margin-bottom: 2.5rem;
  }
  & ul {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.5rem;
  }
  & li {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 250px;
    padding: 1rem;
    border-radius: 6px;
    background: #c49564 var(--plank) 0 0 / 900px;
    color: #211811;
    line-height: 1.35;
    box-shadow:
      inset 0 2px 0 rgb(255 240 215 / 0.5),
      0 12px 18px -8px rgb(0 0 0 / 0.65);
    &:nth-child(2) {
      background-position: -160px 0;
    }
    &:nth-child(3) {
      background-position: -320px -60px;
    }
    &:nth-child(4) {
      background-position: -480px 0;
    }
    &:nth-child(7) {
      background-position: -60px -180px;
    }
  }
  /* Dos tapas quitadas: se ve el tapete */
  & .play {
    background: var(--forest) var(--felt-noise);
    color: #f6efe2;
    box-shadow: inset 0 7px 16px rgb(0 0 0 / 0.65);
  }
  & b {
    font-family: var(--display);
    font-size: 1.6rem;
    line-height: 1.1;
  }
}
.split {
  grid-template-columns: 7fr 5fr;
  align-items: end;
}
@media (width <= 900px) {
  .grid,
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
  .week ul {
    grid-template-columns: 1fr;
  }
  .week li {
    display: grid;
    grid-template-columns: 7rem 1fr;
    align-items: baseline;
    min-height: 0;
  }
}
</style>
