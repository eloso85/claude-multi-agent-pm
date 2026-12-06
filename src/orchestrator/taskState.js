export function createTaskState(tasks) {
    const taskStates = new Map()

    for (const task of tasks) {
        taskStates.set(task.id, "pending")
    }

    return taskStates;

}

export function updateTaskState(taskStates, taskId, status) {
    const validStatuses = [
        "pending",
        "running",
        "completed",
        "failed"
    ]

    if (!taskStates.has(taskId)) {
        throw new Error(`Unkown task ID: ${taskId}`);
    }

    if (!validStatuses.includes(status)) {
        throw new Error(`Invalid task status: ${status}`)
    }

    taskStates.set(taskId, status)

}