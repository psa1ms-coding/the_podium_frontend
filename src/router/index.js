import { createRouter, createWebHistory } from "vue-router";

import Home from "../components/Home.vue";
import Session from "../components/Session.vue";
import Login from "../components/Login.vue";
import Register from "../components/Register.vue";
import profile from "../components/profile.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/session/:id", component: Session },
  { path: "/login", component: Login },
  { path: "/profile", component: profile },
  { path: "/register", component: Register }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;