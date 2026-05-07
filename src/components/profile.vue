<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const user = ref({
  name: "Guest User",
  email: "guest@example.com"
});

// fake stats (you’ll replace later from backend)
const stats = ref({
  debates: 0,
  interviews: 0
});

onMounted(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    router.push("/login");
  }

  // later: fetch real user from API
});

const logout = () => {
  localStorage.removeItem("token");
  router.push("/login");
};
</script>

<template>
  <div class="profile">

    <!-- BACKGROUND GLOW -->
    <div class="blob blob1"></div>
    <div class="blob blob2"></div>

    <!-- PROFILE CARD -->
    <div class="card">

      <!-- AVATAR -->
      <div class="avatar">
        <v-icon size="70" color="white">
          mdi-account-circle
        </v-icon>
      </div>

      <!-- USER INFO -->
      <h1 class="name">{{ user.name }}</h1>
      <p class="email">{{ user.email }}</p>

      <!-- STATS -->
      <div class="stats">
        <div class="stat">
          <h2>{{ stats.debates }}</h2>
          <p>Debates</p>
        </div>

        <div class="stat">
          <h2>{{ stats.interviews }}</h2>
          <p>Interviews</p>
        </div>
      </div>

      <!-- ACTIONS -->
      <button class="btn logout" @click="logout">
        Logout
      </button>

    </div>

  </div>
</template>

<style scoped>
.profile {
  height: 100vh;
  background: #0b1220;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  color: white;
}

/* BACKGROUND */
.blob {
  position: absolute;
  width: 500px;
  height: 500px;
  filter: blur(140px);
  opacity: 0.5;
}

.blob1 {
  background: #3b82f6;
  top: -150px;
  left: -150px;
}

.blob2 {
  background: #10b981;
  bottom: -150px;
  right: -150px;
}

/* CARD */
.card {
  width: 400px;
  padding: 40px;
  border-radius: 20px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

/* AVATAR */
.avatar {
  margin-bottom: 10px;
}

/* TEXT */
.name {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.email {
  opacity: 0.7;
  margin-bottom: 25px;
}

/* STATS */
.stats {
  display: flex;
  justify-content: space-around;
  margin: 25px 0;
}

.stat h2 {
  font-size: 1.6rem;
}

.stat p {
  opacity: 0.7;
  font-size: 0.9rem;
}

/* BUTTON */
.btn {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}

.logout {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
}
</style>