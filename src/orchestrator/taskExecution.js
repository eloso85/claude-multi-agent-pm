import { getReadyTasks } from "./scheduler.js";
import { updateTaskState } from "./taskState.js";

export function claimTask(tasks, taskStates, taskId) {
    const readyTasks = getReadyTasks(tasks, taskStates)

    const task = readyTasks.find(
        (task) => task.id === taskId
    )

    if (!task) {
        throw new Error(`Task ${taskId} is not ready to execute`)
    }

    updateTaskState(taskStates, taskId, "running")

    return task

}

export function completeTask(taskStates, taskId) {
    updateTaskState(taskStates, taskId, "completed")
}

export function failTask(taskStates, taskId) {
    updateTaskState(taskStates, taskId, "failed")
}