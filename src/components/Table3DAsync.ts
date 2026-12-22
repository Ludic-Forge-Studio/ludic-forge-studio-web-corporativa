import { defineAsyncComponent } from "vue";
// three pesa: se descarga solo en las páginas que enseñan la mesa en 3D.
export default defineAsyncComponent(() => import("./Table3D.vue"));
