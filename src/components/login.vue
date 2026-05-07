<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

const router = useRouter();

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

const login = async () => {
  error.value = "";

  if (!email.value || !password.value) {
    error.value = "Please fill all fields";
    return;
  }

  loading.value = true;

  try {
    const res = await api.post("/login", {
      email: email.value,
      password: password.value
    });

    localStorage.setItem("token", res.data.token);
    router.push("/");
  } catch {
    error.value = "Invalid login details";
  } finally {
    loading.value = false;
  }
};

const goRegister = () => router.push("/register");
</script>

<template>
  <div class="auth-page">

    <div class="card">

      <h1>Login</h1>
      <p class="subtitle">Welcome back to Skill Arena</p>

      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />

      <button @click="login" :disabled="loading">
        {{ loading ? "Logging in..." : "Login" }}
      </button>

      <p class="switch">
        Don't have an account?
        <span @click="goRegister">Sign up</span>
      </p>

      <p v-if="error" class="error">{{ error }}</p>

    </div>

  </div>
</template>

<style scoped>
.auth-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0b1220;
}

.card {
  width: 360px;
  padding: 30px;
  border-radius: 16px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(15px);
  color: white;
  text-align: center;
}

h1 {
  margin-bottom: 5px;
}

.subtitle {
  opacity: 0.7;
  margin-bottom: 20px;
}

input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 10px;
  border: none;
  outline: none;
}

button {
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  border-radius: 10px;
  border: none;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.switch {
  margin-top: 15px;
  font-size: 14px;
}

.switch span {
  color: #38bdf8;
  cursor: pointer;
  font-weight: bold;
}

.error {
  color: #f87171;
  margin-top: 10px;
}
</style>