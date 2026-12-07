export function getReadyTasks(tasks, tasksStates) {
    return tasks.filter((task) => {

        const isPending = tasksStates.get(task.id) === "pending"

        const dependenciesCompleted = task.dependencies.every(
            (dependency) => tasksStates.get(dependency) === "completed"
        );

        return isPending && dependenciesCompleted;

    })
}