export function calculateXP(tasks) {
  return tasks
    .filter((task) => task.completed)
    .reduce((total, task) => total + task.xp, 0);
}

export function calculateLevel(xp) {
  return Math.floor(xp / 100) + 1;
}

export function completionPercentage(tasks) {
  if (tasks.length === 0) {
    return 0;
  }

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  return Math.round(
    (completed / tasks.length) * 100
  );
}

export function filterTasks(tasks, filter) {
  if (filter === "all") {
    return tasks;
  }

  if (filter === "completed") {
    return tasks.filter(
      (task) => task.completed
    );
  }

  if (filter === "active") {
    return tasks.filter(
      (task) => !task.completed
    );
  }

  return tasks;
}