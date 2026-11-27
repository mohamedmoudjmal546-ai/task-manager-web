const { test } = require('node:test');
const assert = require('node:assert');
const { createTask, addTask, toggleTask, countRemaining } = require('./tasks.js');

test('createTask crée une tâche non faite', () => {
  assert.deepEqual(createTask('Apprendre Git'), { title: 'Apprendre Git', done: false });
});

test('addTask ajoute une tâche et ignore le titre vide', () => {
  let tasks = [];
  tasks = addTask(tasks, '  Corriger les TP  ');
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].title, 'Corriger les TP');
  tasks = addTask(tasks, '   ');
  assert.equal(tasks.length, 1);
});

test('toggleTask inverse done', () => {
  const tasks = [{ title: 'A', done: false }];
  assert.equal(toggleTask(tasks, 0)[0].done, true);
});

test('countRemaining compte les non faites', () => {
  const tasks = [
    { title: 'A', done: true },
    { title: 'B', done: false },
    { title: 'C', done: false },
  ];
  assert.equal(countRemaining(tasks), 2);
});