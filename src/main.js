import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

import "@mdi/font/css/materialdesignicons.css";

import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;


const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: "mdi",
  },
});


window.Echo = new Echo({
  broadcaster: "reverb",

  key: import.meta.env.VITE_REVERB_APP_KEY,

  wsHost: import.meta.env.VITE_REVERB_HOST || "127.0.0.1",
  wsPort: import.meta.env.VITE_REVERB_PORT || 8080,

  forceTLS: false,
  enabledTransports: ["ws", "wss"],

  authEndpoint: "http://127.0.0.1:8000/broadcasting/auth",
});


createApp(App)
  .use(router)
  .use(vuetify)
  .mount("#app");