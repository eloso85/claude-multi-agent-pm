export function createTaskState(tasks) {
    const taskStates = new Map()

    for (const task of tasks) {
        taskStates.set(task.id, "pending")
    }

    return taskStates;

}

const allowedTransitions = {
    pending: ["running"],
    running: ["completed", "failed"],
    completed: [],
    failed: []
}

export function updateTaskState(taskStates, taskId, newStatus) {

    if (!taskStates.has(taskId)) {
        throw new Error(`Unknown task ID: ${taskId}`)
    }

    const currentStatus = taskStates.get(taskId);
    const allowed = allowedTransitions[currentStatus];

    if (!allowed || !allowed.includes(newStatus)) {
        throw new Error(
            `Invalid transition: ${currentStatus} -> ${newStatus}`
        )
    }

    taskStates.set(taskId, newStatus)

}