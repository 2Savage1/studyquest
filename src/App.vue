<script setup>
import { computed, ref, watch } from "vue";

import FilterPanel from "./components/FilterPanel.vue";
import StatsPanel from "./components/StatsPanel.vue";
import TaskForm from "./components/TaskForm.vue";
import TaskList from "./components/TaskList.vue";

import {
  calculateLevel,
  calculateXP,
  completionPercentage,
  filterTasks,
} from "./utils/taskUtils";

const savedTasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

const tasks = ref(savedTasks);

const currentFilter = ref("all");

function addTask(task) {
  tasks.value.unshift(task);
}

function toggleTask(id) {
  const task = tasks.value.find(
    (task) => task.id === id
  );

  task.completed = !task.completed;
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(
    (task) => task.id !== id
  );
}

const filteredTasks = computed(() => {
  return filterTasks(
    tasks.value,
    currentFilter.value
  );
});

const xp = computed(() => {
  return calculateXP(tasks.value);
});

const level = computed(() => {
  return calculateLevel(xp.value);
});

const completion = computed(() => {
  return completionPercentage(tasks.value);
});

watch(
  tasks,
  () => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks.value)
    );
  },
  { deep: true }
);
</script>

<template>
  <div class="app">
    <header>
      <h1>StudyQuest 🚀</h1>

      <p>
        Gamifikowany planer nauki z systemem XP
      </p>
    </header>

    <StatsPanel
      :xp="xp"
      :level="level"
      :completion="completion"
      :total-tasks="tasks.length"
    />

    <div class="grid">
      <TaskForm @add-task="addTask" />

      <div class="right-column">
        <FilterPanel
          :current-filter="currentFilter"
          @change-filter="
            currentFilter = $event
          "
        />

        <TaskList
          :tasks="filteredTasks"
          @toggle-task="toggleTask"
          @delete-task="deleteTask"
        />
      </div>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #f3f4f6;
  font-family: Arial, sans-serif;
}

.app {
  max-width: 1300px;
  margin: auto;
  padding: 40px 20px;
}

header {
  margin-bottom: 30px;
}

header h1 {
  font-size: 42px;
  margin-bottom: 10px;
}

header p {
  color: #666;
  font-size: 18px;
}

.grid {
  margin-top: 30px;

  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 24px;
}

.right-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>