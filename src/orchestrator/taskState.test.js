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

// Every task starts as pending.
assert.equal(taskStates.get(1), "pending");
assert.equal(taskStates.get(2), "pending");
assert.equal(taskStates.get(3), "pending");

// Valid lifecycle: pending -> running -> completed.
updateTaskState(taskStates, 1, "running");
assert.equal(taskStates.get(1), "running");

updateTaskState(taskStates, 1, "completed");
assert.equal(taskStates.get(1), "completed");

// Valid lifecycle: pending -> running -> failed.
updateTaskState(taskStates, 2, "running");
updateTaskState(taskStates, 2, "failed");
assert.equal(taskStates.get(2), "failed");

// Cannot skip directly from pending to completed.
assert.throws(() => {
    updateTaskState(taskStates, 3, "completed");
}, /Invalid transition/);

// Cannot restart completed tasks.
assert.throws(() => {
    updateTaskState(taskStates, 1, "running");
}, /Invalid transition/);

// Cannot restart failed tasks.
assert.throws(() => {
    updateTaskState(taskStates, 2, "running");
}, /Invalid transition/);

// Cannot use an invalid status.
assert.throws(() => {
    updateTaskState(taskStates, 3, "unknown");
}, /Invalid transition/);

// Cannot update a nonexistent task.
assert.throws(() => {
    updateTaskState(taskStates, 999, "running");
}, /Unknown task ID/);

// Rejected transitions must not change existing state.
assert.equal(taskStates.get(1), "completed");
assert.equal(taskStates.get(2), "failed");
assert.equal(taskStates.get(3), "pending");

console.log("All task state transition tests passed!");