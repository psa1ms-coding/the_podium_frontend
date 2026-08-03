import { createRouter, createWebHistory } from "vue-router";

import Home from "../components/home.vue";
import SessionRoom from "../components/SessionRoom.vue";
import Login from "../components/Login.vue";
import Register from "../components/Register.vue";
import Profile from "../components/Profile.vue";
import SessionCreate from "../components/SessionCreate.vue";       
import api from "../services/api";
import echo from "../services/echo";
import Pusher from "pusher-js";
import Echo from "laravel-echo";
import { createApp } from "vue";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/profile", component: Profile },
  { path: "/sessions/create", component: SessionCreate },

  // main session room
  { path: "/sessions/:id", component: SessionRoom },

  // create session
  {
    path: "/sessions/create",
    name: "SessionCreate",
    component: () => import("../components/SessionCreate.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;