import { createProjectPlan } from "../agents/planner.js";

export async function runProject(projectDescription) {
    console.log("Orchestrator: Starting project...\n");

    const plan = await createProjectPlan(projectDescription)

    console.log(
        `Orchestrator: Received ${plan.tasks.length} tasks from Planner.\n`
    );

    return {
        status: "planned",
        plan
    }
}