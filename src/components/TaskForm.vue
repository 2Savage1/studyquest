<script setup>
import { ref } from "vue";

const emit = defineEmits(["add-task"]);

const title = ref("");
const category = ref("");
const priority = ref("medium");

function submitTask() {
  if (!title.value || !category.value) {
    return;
  }

  let xp = 50;

  if (priority.value === "high") {
    xp = 100;
  }

  if (priority.value === "low") {
    xp = 25;
  }

  emit("add-task", {
    id: Date.now(),
    title: title.value,
    category: category.value,
    priority: priority.value,
    xp,
    completed: false,
  });

  title.value = "";
  category.value = "";
  priority.value = "medium";
}
</script>

<template>
  <div class="task-form">
    <h2>Dodaj zadanie</h2>

    <input
      v-model="title"
      type="text"
      placeholder="Nazwa zadania"
    />

    <input
      v-model="category"
      type="text"
      placeholder="Kategoria"
    />

    <select v-model="priority">
      <option value="low">Niski priorytet</option>
      <option value="medium">
        Średni priorytet
      </option>
      <option value="high">Wysoki priorytet</option>
    </select>

    <button @click="submitTask">
      Dodaj zadanie
    </button>
  </div>
</template>

<style scoped>
.task-form {
  background: white;
  padding: 24px;
  border-radius: 18px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);

  display: flex;
  flex-direction: column;
  gap: 14px;
}

h2 {
  margin-bottom: 8px;
}

input,
select {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  font-size: 15px;
}

button {
  background: #6366f1;
  color: white;

  border: none;
  padding: 14px;

  border-radius: 12px;
  cursor: pointer;

  transition: 0.3s;
}

button:hover {
  background: #4f46e5;
}
</style>