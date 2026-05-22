<script setup>
defineProps({
  task: Object,
});

defineEmits(["toggle-task", "delete-task"]);
</script>

<template>
  <div
    class="task-item"
    :class="{ completed: task.completed }"
  >
    <div>
      <h3>{{ task.title }}</h3>

      <p>
        {{ task.category }} • {{ task.priority }} •
        {{ task.xp }} XP
      </p>
    </div>

    <div class="actions">
      <button @click="$emit('toggle-task', task.id)">
        {{ task.completed ? "Cofnij" : "Ukończ" }}
      </button>

      <button
        class="delete"
        @click="$emit('delete-task', task.id)"
      >
        Usuń
      </button>
    </div>
  </div>
</template>

<style scoped>
.task-item {
  background: white;
  padding: 18px;
  border-radius: 16px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

.task-item.completed {
  opacity: 0.7;
  text-decoration: line-through;
}

h3 {
  margin-bottom: 6px;
}

p {
  color: #666;
}

.actions {
  display: flex;
  gap: 10px;
}

button {
  border: none;
  padding: 10px 14px;
  border-radius: 10px;

  background: #22c55e;
  color: white;
  cursor: pointer;
}

.delete {
  background: #ef4444;
}
</style>