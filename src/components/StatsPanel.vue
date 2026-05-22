<script setup>
defineProps({
  xp: Number,
  level: Number,
  completion: Number,
  totalTasks: Number,
});
</script>

<template>
  <div class="stats-panel">
    <div class="stat-card">
      <h3>XP</h3>
      <p>{{ xp }}</p>
    </div>

    <div class="stat-card">
      <h3>Poziom</h3>
      <p>{{ level }}</p>
    </div>

    <div class="stat-card">
      <h3>Postęp</h3>
      <p>{{ completion }}%</p>
    </div>

    <div class="stat-card">
      <h3>Zadania</h3>
      <p>{{ totalTasks }}</p>
    </div>
  </div>
</template>

<style scoped>
.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.stat-card {
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );

  color: white;
  padding: 24px;

  border-radius: 18px;

  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.25);
}

h3 {
  margin-bottom: 10px;
  font-size: 18px;
}

p {
  font-size: 32px;
  font-weight: bold;
}
</style>