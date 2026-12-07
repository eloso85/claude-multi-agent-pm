import { createProjectPlan } from "../agents/planner.js";
import { getReadyTasks } from "./scheduler.js";

import { createTaskState } from "./taskState.js";


export async function runProject(projectDescription) {
    console.log("Orchestrator: Starting project...\n");

    const plan = await createProjectPlan(projectDescription)

    console.log(
        `Orchestrator: Received ${plan.tasks.length} tasks from Planner.\n`
    );

    const taskStates = createTaskState(plan.tasks);
    const readyTasks = getReadyTasks(plan.tasks, taskStates);

    console.log(
        `Orchestrator: ${readyTasks.length} task(s) ready to execute.\n`
    )

    return {
        status: "planned",
        plan,
        readyTasks
    }
}