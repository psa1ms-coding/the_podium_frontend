<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";

const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

const handleRegister = async () => {
  error.value = "";

  if (!name.value || !email.value || !password.value) {
    error.value = "Please fill all fields";
    return;
  }

  loading.value = true;

  try {
    const res = await api.post("/register", {
      name: name.value,
      email: email.value,
      password: password.value
    });

    // store auth data properly
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    router.push("/sessions");

  } catch (err) {
    error.value =
      err?.response?.data?.message || "Could not create account";
  } finally {
    loading.value = false;
  }
};

const goLogin = () => router.push("/login");
</script>

<template>
  <div class="auth-page">

    <div class="card">

      <h1>Create Account</h1>
      <p class="subtitle">Join Skill Arena today</p>

      <input v-model="name" type="text" placeholder="Full Name" />
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />

      <button @click="handleRegister" :disabled="loading">
        {{ loading ? "Creating..." : "Sign Up" }}
      </button>

      <p class="switch">
        Already have an account?
        <span @click="goLogin">Login</span>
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
  background: #10b981;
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