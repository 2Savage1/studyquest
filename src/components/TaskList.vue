<script setup>
import TaskItem from "./TaskItem.vue";

defineProps({
  tasks: Array,
});

defineEmits(["toggle-task", "delete-task"]);
</script>

<template>
  <div class="task-list">
    <h2>Lista zadań</h2>

    <div v-if="tasks.length === 0" class="empty">
      Brak zadań 😴
    </div>

    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle-task="$emit('toggle-task', task.id)"
      @delete-task="$emit('delete-task', task.id)"
    />
  </div>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.empty {
  background: white;
  padding: 20px;
  border-radius: 16px;
  text-align: center;
  color: #666;

  box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}
</style>