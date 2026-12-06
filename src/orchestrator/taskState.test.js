import assert from "node:assert/strict";

import {
    createTaskState,
    updateTaskState
} from "./taskState.js";

const tasks = [
    { id: 1, dependencies: [] },
    { id: 2, dependencies: [1] },
    { id: 3, dependencies: [1] }
];

const taskStates = createTaskState(tasks);

// All tasks should start as pending.
assert.equal(taskStates.get(1), "pending");
assert.equal(taskStates.get(2), "pending");
assert.equal(taskStates.get(3), "pending");

// Move task 1 into running state.
updateTaskState(taskStates, 1, "running");
assert.equal(taskStates.get(1), "running");

// Mark task 1 as completed.
updateTaskState(taskStates, 1, "completed");
assert.equal(taskStates.get(1), "completed");

// Mark task 2 as failed.
updateTaskState(taskStates, 2, "failed");
assert.equal(taskStates.get(2), "failed");

// Reject invalid statuses.
assert.throws(() => {
    updateTaskState(taskStates, 3, "unknown");
});

// Reject unknown task IDs.
assert.throws(() => {
    updateTaskState(taskStates, 999, "running");
});

console.log("All task state tests passed!");