<template>
  <div class="max-w-2xl mx-auto p-6">

    <h1 class="text-2xl font-bold mb-6">Create Session</h1>

    <div class="space-y-4">

      <input
        v-model="title"
        type="text"
        placeholder="Session title"
        class="border p-3 w-full rounded"
      />

      <select
        v-model="type"
        class="border p-3 w-full rounded"
      >
        <option value="debate">Debate</option>
        <option value="interview">Interview</option>
      </select>

      <button
        @click="createSession"
        class="bg-black text-white px-4 py-2 rounded w-full"
        :disabled="loading"
      >
        {{ loading ? "Creating..." : "Create Session" }}
      </button>

      <p v-if="error" class="text-red-500 text-sm">
        {{ error }}
      </p>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../services/api";
import echo from "../services/echo";

const router = useRouter();

const title = ref("");
const type = ref("debate");
const loading = ref(false);
const error = ref("");

const createSession = async () => {
  error.value = "";

  if (!title.value) {
    error.value = "Title is required";
    return;
  }

  loading.value = true;

  try {
    const res = await api.post("/sessions", {
      title: title.value,
      type: type.value,
    });

    // redirect to session page
    router.push(`/sessions/${res.data.id}`);

  } catch (err) {
    console.error(err);
    error.value = "Failed to create session";
  } finally {
    loading.value = false;
  }
};
</script>