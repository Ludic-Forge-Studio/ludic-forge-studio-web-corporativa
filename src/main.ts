import "@fontsource/grenze/latin-700.css";
import "@fontsource-variable/archivo/wdth.css";
import "./styles/base.css";
import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";

createApp(App).use(createPinia()).use(router).mount("#app");
