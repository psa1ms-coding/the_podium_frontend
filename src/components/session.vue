<template>
  <div class="p-8 max-w-5xl mx-auto">

    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Sessions</h1>

      <router-link
        to="/sessions/create"
        class="bg-black text-white px-4 py-2 rounded"
      >
        + Create Session
      </router-link>
    </div>

    <div v-if="!sessions || sessions.length === 0"> 
      No sessions available yet.
    </div>

    <div class="grid gap-4">

      <div
        v-for="s in sessions"
        :key="s.id"
        class="border rounded-lg p-4 hover:shadow-md transition"
      >

        <div class="flex justify-between">
          <h2 class="text-xl font-semibold">
            {{ s.title }}
          </h2>

          <span
            class="text-xs px-2 py-1 bg-gray-100 rounded"
          >
            {{ s.type }}
          </span>
        </div>

        <p class="text-sm text-gray-500 mt-1">
          Code: <b>{{ s.code }}</b>
        </p>

        <router-link
          :to="`/sessions/${s.id}`"
          class="inline-block mt-3 text-blue-600"
        >
          Enter Session →
        </router-link>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";

const sessions = ref([]);

const fetchSessions = async () => {
  try {
    const res = await api.get("/sessions");
    sessions.value = res.data;
  } catch (err) {
    console.error(err);
    sessions.value = [];
  }
};

onMounted(fetchSessions);
</script>

<style scoped>
.session {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #0b1220;
  color: white;
}

/* NAVBAR */
.navbar {
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.logo {
  font-weight: bold;
  cursor: pointer;
}

.mode {
  opacity: 0.7;
}

/* CHAT AREA */
.chat-box {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

/* MESSAGES */
z.message {
  max-width: 60%;
  padding: 12px 16px;
  margin-bottom: 12px;
  border-radius: 12px;
}

.user {
  background: #2563eb;
  align-self: flex-end;
  margin-left: auto;
}

.ai {
  background: rgba(255,255,255,0.1);
}

/* INPUT */
.input-area {
  display: flex;
  padding: 15px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

input {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  border: none;
  outline: none;
}

button {
  margin-left: 10px;
  padding: 12px 20px;
  border-radius: 10px;
  border: none;
  background: #10b981;
  color: white;
  cursor: pointer;
}
</style>