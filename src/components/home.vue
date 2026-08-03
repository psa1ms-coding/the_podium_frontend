<template>
  <div class="home">

    <!-- BACKGROUND -->
    <div class="blob blob1"></div>
    <div class="blob blob2"></div>

    <!-- NAVBAR -->
    <div class="navbar">

      <div class="nav-left" @click="goHome">
        <v-icon size="40">mdi-account-tie</v-icon>
        <span class="logo">THE PODIUM</span>
      </div>

      <div class="nav-right">
        <button class="nav-btn" @click="goProfile">Profile</button>
        <button class="nav-btn" @click="goLogin">Login</button>
        <button class="nav-btn signup" @click="goSignup">Sign Up</button>
      </div>

    </div>

    <!-- her o section -->
    <div class="hero-card">

      <h1 class="title">THE PODIUM</h1>

      <p class="subtitle">
        Master communication through real debate and interview simulations
      </p>

      <!-- ACTION CARDS -->
      <div class="main-actions">

        <div class="action-card debate" @click="goDebate">
          <v-icon size="30">mdi-account-voice</v-icon>
          <h3>Debate Mode</h3>
          <p>Practice arguments and sharpen thinking</p>
        </div>

        <div class="action-card interview" @click="goInterview">
          <v-icon size="30">mdi-microphone</v-icon>
          <h3>Interview Mode</h3>
          <p>Simulate real job interviews</p>
        </div>

      </div>

    </div>

    <!-- HOW IT WORKS -->
    <div class="section">

      <h2>How it works</h2>

      <div class="steps">

        <div class="step">
          <h3>1. Choose Mode</h3>
          <p>Pick debate or interview</p>
        </div>

        <div class="step">
          <h3>2. Practice</h3>
          <p>Engage in real-time simulation</p>
        </div>

        <div class="step">
          <h3>3. Improve</h3>
          <p>Get better with feedback</p>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import Pusher from "pusher-js";
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "@/services/api";
import echo from "@/services/echo";

const router = useRouter();

onMounted(async () => {
  try {
    const res = await api.get("/user");
    console.log("User:", res.data);
  } catch (err) {
    console.log("Not logged in");
  }
});

const createSession = async (type) => {
  try {
    
    await api.get("/sanctum/csrf-cookie");
const createSession = async (type) => {
  try {
    await api.get("/sanctum/csrf-cookie");


    const res = await api.post("/api/sessions", {
      type: type,
      title: type === "debate" ? "Debate Session" : "Interview Session",
    });

    router.push(`/sessions/${res.data.id}`);

  } catch (err) {
    console.error("Session creation failed:", err);
  }
};
    const res = await api.post("/api/sessions", {
      type: type,
      title: type === "debate"
        ? "Debate Session"
        : "Interview Session",
    });

    console.log("Session created:", res.data);

  } catch (err) {
    console.error("Session creation failed:", err);
  }
};
  
// buttons
const goDebate = () => createSession("debate");
const goInterview = () => createSession("interview");

const goLogin = () => router.push("/login");
const goSignup = () => router.push("/register");
const goProfile = () => router.push("/profile");
const goHome = () => router.push("/");


</script>

<style scoped>
.home {
  min-height: 100vh;
  background: #0b1220;
  color: white;
  padding-top: 80px;
  position: relative;
  overflow-x: hidden;
}

/* BACKGROUND BLOBS */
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

/* NAVBAR */
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
  background: rgba(11,18,32,0.7);
  backdrop-filter: blur(10px);
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: bold;
  cursor: pointer;
}

.logo {
  font-size: 1.1rem;
}

.nav-right {
  display: flex;
  gap: 12px;
}

.nav-btn {
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.05);
  color: white;
  cursor: pointer;
}

.signup {
  background: linear-gradient(135deg, #3b82f6, #10b981);
  border: none;
}

/* HERO */
.hero-card {
  max-width: 700px;
  margin: 80px auto 40px;
  padding: 40px;
  border-radius: 20px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

/* TEXT */
.title {
  font-size: 2.8rem;
  font-weight: 800;
}

.subtitle {
  opacity: 0.7;
  margin-top: 10px;
}

/* ACTION CARDS */
.main-actions {
  display: flex;
  gap: 20px;
  margin-top: 30px;
}

.action-card {
  flex: 1;
  padding: 25px;
  border-radius: 16px;
  cursor: pointer;
  text-align: center;
  transition: 0.25s;
  background: rgba(255,255,255,0.05);
}

.action-card:hover {
  transform: translateY(-6px);
  background: rgba(255,255,255,0.08);
}

.action-card h3 {
  margin-top: 10px;
}

.action-card p {
  font-size: 0.9rem;
  opacity: 0.7;
}

.debate {
  border: 1px solid rgba(59,130,246,0.4);
}

.interview {
  border: 1px solid rgba(16,185,129,0.4);
}

 /* HOW IT WORKS */
.section {
  text-align: center;
  margin-top: 60px;
}

.steps {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 20px;
}

.step {
  max-width: 200px;
  opacity: 0.8;
}
</style>