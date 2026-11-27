// Logique métier pure, sans DOM, donc testable avec Node

function createTask(title) {
  return { title: title.trim(), done: false };
}

function addTask(tasks, title) {
  const cleanTitle = title.trim();
  if (cleanTitle === "") return tasks;
  return [...tasks, createTask(cleanTitle)];
}

function toggleTask(tasks, index) {
  return tasks.map((task, i) =>
    i === index ? { ...task, done: !task.done } : task
  );
}

function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length;
}

module.exports = { createTask, addTask, toggleTask, countRemaining };