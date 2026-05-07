<template>
  <div class="session">

    <!-- NAVBAR -->
    <div class="navbar">
      <span class="logo" @click="goHome">THE PODIUM</span>
      <span class="mode">{{ mode.toUpperCase() }} MODE</span>
    </div>

    <!-- CHAT AREA -->
    <div class="chat-box" ref="chatBox">

      <div
        v-for="(msg, index) in messages"
        :key="index"
        :class="['message', msg.sender]"
      >
        {{ msg.text }}
      </div>

    </div>

    <!-- INPUT -->
    <div class="input-area">

      <input
        v-model="input"
        placeholder="Type your response..."
        @keyup.enter="sendMessage"
      />

      <button @click="sendMessage">Send</button>

    </div>

  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const mode = route.params.id; // debate or interview

const messages = ref([]);
const input = ref("");
const chatBox = ref(null);

// initial message
onMounted(() => {
  if (mode === "debate") {
    messages.value.push({
      sender: "ai",
      text: "Welcome to debate mode. State your argument."
    });
  } else {
    messages.value.push({
      sender: "ai",
      text: "Welcome to interview mode. Tell me about yourself."
    });
  }
});

// send message
const sendMessage = async () => {
  if (!input.value.trim()) return;

  // user message
  messages.value.push({
    sender: "user",
    text: input.value
  });

  const userText = input.value;
  input.value = "";

  await scrollToBottom();

  // fake AI response (you'll replace with backend later)
  setTimeout(async () => {
    messages.value.push({
      sender: "ai",
      text: generateResponse(userText)
    });

    await scrollToBottom();
  }, 600);
};

// fake logic (temporary)
const generateResponse = (text) => {
  if (mode === "debate") {
    return "Interesting point. Can you support that with stronger reasoning?";
  } else {
    return "That's good. Can you elaborate more on your experience?";
  }
};

// scroll
const scrollToBottom = async () => {
  await nextTick();
  chatBox.value.scrollTop = chatBox.value.scrollHeight;
};

const goHome = () => router.push("/");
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