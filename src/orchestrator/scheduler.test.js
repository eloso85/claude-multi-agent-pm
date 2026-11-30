import assert from "node:assert/strict";
import { getReadyTasks } from "./scheduler.js";

const tasks = [
    { id: 1, title: "Design database", dependencies: [] },
    { id: 2, title: "Build authentication", dependencies: [1] },
    { id: 3, title: "Build frontend", dependencies: [1] },
    { id: 4, title: "Integration Testing", dependencies: [2, 3] },
];

const first = getReadyTasks(tasks, new Set());

assert.deepEqual(first.map((task) => task.id), [1]);

const second = getReadyTasks(tasks, new Set([1]));

assert.deepEqual(second.map((task) => task.id), [2, 3]);

const third = getReadyTasks(tasks, new Set([1, 2, 3]));

assert.deepEqual(third.map((task) => task.id), [4]);

const fourth = getReadyTasks(tasks, new Set([1, 2, 3, 4]));

assert.deepEqual(fourth, []);

console.log("All scheduler test passed!")
