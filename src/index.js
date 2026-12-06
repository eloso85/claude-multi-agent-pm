import { runProject } from "./orchestrator/orchestrator.js"


async function startApplication() {
    console.log("Claude Multi-Agent Project Manager\n");

    const projectDescription =
        "Build an employee management system with authentication, departments, and employee records.";

    try {
        const project = await runProject(projectDescription);

        console.log("PROJECT STATUS", project.status);
        console.log("\nPROJECT PLAN")
        console.log("============");

        console.log(JSON.stringify(project.plan, null, 2));

        console.log("\n Ready Tasks");
        console.log("==========")

        project.readyTasks.forEach((task) => {
            console.log(`[${task.id}] ${task.title}`)
        })

    } catch (error) {
        console.error("Planner execution failed:", error.message)
        process.exitCode = 1
    }
}

startApplication();