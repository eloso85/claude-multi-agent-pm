import assert from "node:assert/strict";

import { claimTask } from "./taskExecution.js";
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

// Test 1: Successfully claim a ready task.
const claimedTask = claimTask(tasks, taskStates, 1);

assert.equal(claimedTask.id, 1);
assert.equal(taskStates.get(1), "running");

// Test 2: Prevent duplicate claims.
assert.throws(() => {
    claimTask(tasks, taskStates, 1);
}, /not ready to execute/);

// Test 3: Reject tasks with unfinished dependencies.
assert.throws(() => {
    claimTask(tasks, taskStates, 2);
}, /not ready to execute/);

assert.equal(taskStates.get(2), "pending");

// Test 4: Completing task 1 unlocks task 2.
updateTaskState(taskStates, 1, "completed");

const secondTask = claimTask(tasks, taskStates, 2);

assert.equal(secondTask.id, 2);
assert.equal(taskStates.get(2), "running");

// Test 5: Reject nonexistent tasks.
assert.throws(() => {
    claimTask(tasks, taskStates, 999);
}, /not ready to execute/);

// Test 6: Reject completed tasks.
assert.throws(() => {
    claimTask(tasks, taskStates, 1);
}, /not ready to execute/);

console.log("All task execution tests passed!");