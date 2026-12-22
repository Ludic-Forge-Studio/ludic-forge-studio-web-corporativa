<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import Btn from "../components/LidButton.vue";
import { money, priceText } from "../data/catalog";
import { useCart } from "../stores/cart";

const route = useRoute();
const cart = useCart();
const postcode = ref("");
const name = ref("");
const email = ref("");
const address = ref("");
const city = ref("");
const busy = ref(false);
const error = ref("");
const storageKey = "ludicforge.checkout.pending";
const token = ref(sessionStorage.getItem(storageKey) ?? "");
const cartKey = computed(() =>
  JSON.stringify(cart.lines.map(({ id, quantity }) => ({ id, quantity }))),
);
const status = ref("");
const quote = ref<{
  totalCents: number;
  shippingCents: number;
  mode: string;
}>();
const selection = computed(() => ({
  postcode: postcode.value,
  lines: cart.lines.map(({ category, slug, options, quantity }) => ({
    category,
    slug,
    options,
    quantity,
  })),
}));
const selectionKey = computed(() => JSON.stringify(selection.value));
const operation = ref<{ id: string; payload: string }>();
watch(selectionKey, () => {
  quote.value = undefined;
});

async function checkStatus() {
  try {
    error.value = "";
    busy.value = true;
    const response = await fetch(`/api/checkout/status/${token.value}`);
    if (!response.ok) throw new Error();
    status.value = (await response.json()).status;
    if (
      status.value === "paid" &&
      sessionStorage.getItem(storageKey) === token.value &&
      sessionStorage.getItem(storageKey + ".cart") === cartKey.value
    ) {
      for (const line of cart.lines) cart.remove(line.id);
    }
    if (status.value === "declined" || status.value === "paid") {
      sessionStorage.removeItem(storageKey);
      sessionStorage.removeItem(storageKey + ".cart");
    }
  } catch {
    error.value = "No se pudo consultar el estado del pago.";
  } finally {
    busy.value = false;
  }
}
watch(
  () => route.query.pago,
  (value) => {
    if (typeof value === "string" && /^[0-9a-f]{64}$/.test(value))
      token.value = value;
    if (token.value) void checkStatus();
  },
  { immediate: true },
);

async function submit() {
  try {
    error.value = "";
    busy.value = true;
    const current = selectionKey.value;
    const currentCart = cartKey.value;
    const confirmed = quote.value;
    const input = confirmed
      ? {
          ...selection.value,
          totalCents: confirmed.totalCents,
          mode: confirmed.mode,
          name: name.value,
          email: email.value,
          address: address.value,
          city: city.value,
        }
      : selection.value;
    const payload = JSON.stringify(input);
    if (confirmed && operation.value?.payload !== payload)
      operation.value = { id: crypto.randomUUID(), payload };
    const response = await fetch(
      confirmed ? "/api/checkout/start" : "/api/checkout/quote",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input,
          requestId: confirmed && operation.value?.id,
        }),
      },
    );
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 409) quote.value = undefined;
      throw new Error(data.error);
    }
    if (!confirmed) {
      if (current === selectionKey.value) quote.value = data;
      return;
    }
    sessionStorage.setItem(storageKey, data.token);
    sessionStorage.setItem(storageKey + ".cart", currentCart);
    token.value = data.token;
    const form = document.createElement("form");
    form.method = "POST";
    form.action = data.action;
    for (const [key, value] of Object.entries(data.fields)) {
      const field = document.createElement("input");
      field.type = "hidden";
      field.name = key;
      field.value = String(value);
      form.append(field);
    }
    document.body.append(form);
    form.submit();
  } catch (failure) {
    error.value =
      failure instanceof Error
        ? failure.message
        : "No se pudo preparar el pago.";
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <section class="pay on-carbon">
    <div class="wrap">
      <div v-if="token" class="status">
        <h1>
          {{
            status === "paid"
              ? "Pagado. Nos ponemos con ello"
              : status === "declined"
                ? "El pago no ha salido"
                : "Estamos esperando al banco"
          }}
        </h1>
        <p class="lead">
          {{
            status === "paid"
              ? "Te llegará un correo con el pedido y el plazo."
              : status === "declined"
                ? "No se ha cobrado nada. Tu lista sigue guardada."
                : "Puede tardar unos segundos."
          }}
        </p>
        <Btn v-if="status === 'declined'" to="/carrito">Volver al carrito</Btn>
        <Btn v-else-if="status !== 'paid'" :busy="busy" @click="checkStatus"
          >Mirar otra vez</Btn
        >
        <p v-if="error" role="alert" class="alert">{{ error }}</p>
      </div>
      <div v-else-if="!cart.lines.length" class="status">
        <h1>No hay nada que pagar</h1>
        <Btn to="/mesas">Ver las mesas</Btn>
      </div>
      <form v-else class="grid" @submit.prevent="submit">
        <fieldset :disabled="busy">
          <h1>{{ quote ? "¿Dónde la llevamos?" : "Primero, el envío" }}</h1>
          <label class="field"
            ><span>Código postal</span
            ><input
              v-model="postcode"
              autocomplete="postal-code"
              inputmode="numeric"
              required
              pattern="[0-9]{5}"
              maxlength="5"
              placeholder="03810"
          /></label>
          <template v-if="quote">
            <label class="field"
              ><span>Nombre y apellidos</span
              ><input
                v-model="name"
                autocomplete="name"
                required
                maxlength="200"
            /></label>
            <label class="field"
              ><span>Correo</span
              ><input
                v-model="email"
                autocomplete="email"
                required
                type="email"
                maxlength="200"
            /></label>
            <label class="field"
              ><span>Dirección</span
              ><input
                v-model="address"
                autocomplete="street-address"
                required
                maxlength="200"
            /></label>
            <label class="field"
              ><span>Localidad</span
              ><input
                v-model="city"
                autocomplete="address-level2"
                required
                maxlength="200"
            /></label>
            <div class="consent">
              <input id="terms" type="checkbox" required />
              <label for="terms"
                >Acepto las
                <RouterLink to="/legal/condiciones" target="_blank"
                  >condiciones de compra</RouterLink
                >.</label
              >
            </div>
          </template>
          <Btn type="submit" :busy="busy">{{
            quote ? `Pagar ${money(quote.totalCents)}` : "Calcular el envío"
          }}</Btn>
          <p v-if="error" role="alert" class="alert">{{ error }}</p>
        </fieldset>
        <aside>
          <h2>Tu pedido</h2>
          <ul>
            <li v-for="line in cart.lines" :key="line.id">
              <span
                >{{ line.quantity }} × {{ line.product.name
                }}<small v-for="option in line.options" :key="option">{{
                  option
                }}</small></span
              >
              <b class="num">{{
                priceText([
                  line.product.rangeCents[0] * line.quantity,
                  line.product.rangeCents[1] * line.quantity,
                ])
              }}</b>
            </li>
            <li v-if="quote">
              <span>Envío</span>
              <b class="num">{{ money(quote.shippingCents) }}</b>
            </li>
            <li v-if="quote" class="total">
              <span>Total con IVA</span>
              <b class="num">{{ money(quote.totalCents) }}</b>
            </li>
          </ul>
          <p v-if="quote?.mode === 'test'">
            Pago de prueba. Usa datos ficticios.
          </p>
          <p class="small">
            Se paga en la página segura de Redsys. No vemos ni guardamos tu
            tarjeta.
          </p>
        </aside>
      </form>
    </div>
  </section>
</template>

<style scoped>
.pay {
  min-height: 70svh;
  padding: clamp(2rem, 5vw, 4rem) 0 var(--section);
  & h1 {
    font-size: clamp(2.6rem, 5.5vw, 4.4rem);
  }
}
.status,
fieldset {
  display: grid;
  gap: 1.35rem;
  justify-items: start;
}
.grid {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}
aside {
  display: grid;
  gap: 1rem;
  padding: 1.75rem;
  border-radius: 8px;
  background: var(--brown) var(--grain);
  & h2 {
    font-size: 1.9rem;
  }
  & li {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--line);
  }
  & small {
    display: block;
    color: var(--ink-2);
  }
  & .total {
    font-size: 1.3rem;
  }
}
.consent {
  display: flex;
  gap: 0.75rem;
  & input {
    width: 24px;
    height: 24px;
    margin: 0;
    accent-color: var(--amber);
  }
}
.alert {
  padding: 1rem 1.2rem;
  border-radius: 5px;
  background: #14110f;
  color: #f3ddd2;
}
@media (width <= 900px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
