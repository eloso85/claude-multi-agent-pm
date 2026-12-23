import assert from "node:assert/strict";

import { getReadyTasks } from "./scheduler.js";
import { createTaskState, updateTaskState } from "./taskState.js";

const tasks = [
    { id: 1, dependencies: [] },
    { id: 2, dependencies: [1] },
    { id: 3, dependencies: [1] },
    { id: 4, dependencies: [2, 3] }
];

const taskStates = createTaskState(tasks);

// Initially, only task 1 is ready.
assert.deepEqual(
    getReadyTasks(tasks, taskStates).map((task) => task.id),
    [1]
);

// Running tasks must not be scheduled again.
updateTaskState(taskStates, 1, "running");

assert.deepEqual(
    getReadyTasks(tasks, taskStates),
    []
);

// Completing task 1 unlocks tasks 2 and 3.
updateTaskState(taskStates, 1, "completed");

assert.deepEqual(
    getReadyTasks(tasks, taskStates).map((task) => task.id),
    [2, 3]
);

// Failed tasks must not be scheduled again.
// Failed tasks must not be scheduled again.
updateTaskState(taskStates, 2, "running");
updateTaskState(taskStates, 2, "failed");

assert.deepEqual(
    getReadyTasks(tasks, taskStates).map((task) => task.id),
    [3]
);

// Task 4 remains blocked because task 2 failed.
updateTaskState(taskStates, 3, "running");
updateTaskState(taskStates, 3, "completed");

assert.deepEqual(
    getReadyTasks(tasks, taskStates),
    []
);

// Use a fresh state map to test successful completion.
const successfulStates = createTaskState(tasks);

for (const taskId of [1, 2, 3]) {
    updateTaskState(successfulStates, taskId, "running");
    updateTaskState(successfulStates, taskId, "completed");
}

// With dependencies 2 and 3 completed, task 4 is ready.
assert.deepEqual(
    getReadyTasks(tasks, successfulStates).map((task) => task.id),
    [4]
);

console.log("All state-aware scheduler tests passed!");