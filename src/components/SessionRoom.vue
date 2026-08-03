<template>
  <div class="h-screen flex flex-col">

    <!-- HEADER -->
    <div class="p-4 border-b flex justify-between items-center">
      <div>
        <h1 class="text-xl font-bold">
          {{ session?.title || "Loading..." }}
        </h1>
        <p class="text-sm text-gray-500">
          {{ session?.type }} • Room: {{ session?.code }}
        </p>
      </div>

      <router-link to="/sessions" class="text-blue-600">
        ← Exit
      </router-link>
    </div>

    <!-- MAIN -->
    <div class="flex flex-1 overflow-hidden">

      <!-- CHAT -->
      <div class="flex-1 flex flex-col">

        <!-- messages -->
        <div class="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50">

          <div
            v-for="m in messages"
            :key="m.id || m.message"
            class="bg-white p-2 rounded border"
          >
            <b>{{ m.user?.name || "User" }}:</b>
            <span>{{ m.message }}</span>
          </div>

        </div>

        <!-- input -->
        <div class="p-3 border-t flex gap-2">

          <input
            v-model="newMessage"
            placeholder="Type message..."
            class="flex-1 border p-2 rounded"
            @keyup.enter="sendMessage"
          />

          <button
            @click="sendMessage"
            class="bg-black text-white px-4 rounded"
          >
            Send
          </button>

        </div>

      </div>

      <!-- SIDEBAR -->
      <div class="w-64 border-l p-4">

        <h3 class="font-bold mb-2">Participants</h3>

        <div
          v-for="u in participants"
          :key="u.id"
          class="text-sm mb-1"
        >
          • {{ u.name }}
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute } from "vue-router";
import echo from "../services/echo";

const route = useRoute();
const sessionId = route.params.id;

const session = ref(null);
const messages = ref([]);
const newMessage = ref("");
const participants = ref([]);

const loadSession = async () => {
  try {
    const response = await axios.get(
      `http://127.0.0.1:8000/api/sessions/${sessionId}`
    );

    session.value = response.data;
    messages.value = response.data.messages || [];
  } catch (error) {
    console.error("Load session error:", error);
  }
};

const sendMessage = async () => {
  if (!newMessage.value.trim()) return;

  try {
    await axios.post("http://127.0.0.1:8000/api/messages", {
      session_id: sessionId,
      message: newMessage.value,
    });

    newMessage.value = "";
  } catch (error) {
    console.error("Send message error:", error);
  }
};

onMounted(async () => {
  await loadSession();

  echo.join(`session.${sessionId}`)
    .here((users) => {
      participants.value = users;
    })
    .joining((user) => {
      participants.value.push(user);
    })
    .leaving((user) => {
      participants.value = participants.value.filter(
        (u) => u.id !== user.id
      );
    })
    .listen(".MessageSent", (e) => {
      messages.value.push(e.message);
    });
});
</script>