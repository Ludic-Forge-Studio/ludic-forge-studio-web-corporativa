import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import {
  catalogRepository,
  type Product,
  type ProductCategory,
} from "../data/catalog";

interface Line {
  id: string;
  category: ProductCategory;
  slug: string;
  quantity: number;
  options: string[];
}
const key = "ludicforge.selection.v1";
export const maxUnits = 20;

function isLine(value: unknown): value is Line {
  const line = value as Line;
  return (
    !!line &&
    typeof line.id === "string" &&
    Number.isInteger(line.quantity) &&
    line.quantity >= 1 &&
    line.quantity <= maxUnits &&
    Array.isArray(line.options) &&
    line.options.every((option) => typeof option === "string") &&
    !!catalogRepository.find(line.category, line.slug)
  );
}
function read(): Line[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "[]");
    const rows = Array.isArray(data) ? data : data?.items;
    return Array.isArray(rows) ? rows.filter(isLine) : [];
  } catch {
    return [];
  }
}

export const useCart = defineStore("cart", () => {
  const items = ref(read());
  const lines = computed(() =>
    items.value.flatMap((item) => {
      const product = catalogRepository.find(item.category, item.slug);
      return product ? [{ ...item, product }] : [];
    }),
  );
  const count = computed(() =>
    items.value.reduce((total, { quantity }) => total + quantity, 0),
  );
  const total = computed(() =>
    lines.value.reduce<[number, number]>(
      ([low, high], { product, quantity }) => [
        low + product.rangeCents[0] * quantity,
        high + product.rangeCents[1] * quantity,
      ],
      [0, 0],
    ),
  );
  watch(
    items,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Sin almacenamiento, la lista vive hasta que se recarga la página.
      }
    },
    { deep: true, flush: "sync" },
  );
  function add(product: Product, options: string[] = [], quantity = 1) {
    const id = JSON.stringify([product.category, product.slug, options]);
    const line = items.value.find((item) => item.id === id);
    if (line) line.quantity = Math.min(maxUnits, line.quantity + quantity);
    else
      items.value.push({
        id,
        category: product.category,
        slug: product.slug,
        quantity,
        options,
      });
  }
  function setQuantity(id: string, quantity: number) {
    const line = items.value.find((item) => item.id === id);
    if (line && Number.isInteger(quantity))
      line.quantity = Math.min(maxUnits, Math.max(1, quantity));
  }
  function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id);
  }
  function clear() {
    items.value = [];
  }
  const has = (slug: string) => items.value.some((item) => item.slug === slug);
  /** La lista en texto, para mandarla por WhatsApp, correo o formulario. */
  const asText = computed(() =>
    lines.value
      .map(
        ({ quantity, product, options }) =>
          `${quantity} × ${product.name}${options.length ? ` (${options.join(", ")})` : ""}`,
      )
      .join("\n"),
  );
  return {
    lines,
    count,
    total,
    asText,
    add,
    setQuantity,
    remove,
    clear,
    has,
  };
});
