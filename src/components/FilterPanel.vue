<script setup>
defineProps({
  currentFilter: String,
});

defineEmits(["change-filter"]);
</script>

<template>
  <div class="filters">
    <button
      :class="{ active: currentFilter === 'all' }"
      @click="$emit('change-filter', 'all')"
    >
      Wszystkie
    </button>

    <button
      :class="{ active: currentFilter === 'active' }"
      @click="$emit('change-filter', 'active')"
    >
      Aktywne
    </button>

    <button
      :class="{ active: currentFilter === 'completed' }"
      @click="$emit('change-filter', 'completed')"
    >
      Ukończone
    </button>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

button {
  border: none;
  padding: 12px 18px;

  border-radius: 12px;

  background: white;
  cursor: pointer;

  box-shadow: 0 4px 15px rgba(0,0,0,0.06);

  transition: 0.3s;
}

button.active {
  background: #6366f1;
  color: white;
}
</style>