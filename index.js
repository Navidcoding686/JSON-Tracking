import {
    addTask,
    listTasks,
    completeTask
} from "./src/taskService.js";
const command = process.argv[2];
const argument = process.argv[3];
async function main() {
    try {
        if (command === "add") {
            const task = await addTask(argument);
            console.log("Task added:", task);
        }
        else if (command === "list") {
            const tasks = await listTasks();
            console.log(tasks);
        }
        else if (command === "complete") {
            const task = await completeTask(Number(argument));
            console.log("Task completed:", task);
        }
        else {
            console.log("Unknown command");
        }
    } catch (error) {
        console.log("Error:", error.message);
    }
}

main();