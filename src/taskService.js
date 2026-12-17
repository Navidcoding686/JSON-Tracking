import { loadTasks, saveTasks } from "./storage.js";

export async function addTask(title) {
    if (typeof title !== "string" || title.trim() === "") {
        throw new Error("Task title cannot be empty");
    }

    const data = await loadTasks();

    const newTask = {
        id: data.tasks.length + 1,
        title: title.trim(),
        completed: false
    };

    data.tasks.push(newTask);

    await saveTasks(data);

    return newTask;
}
export async function listTasks() {
    const data = await loadTasks();

    return data.tasks;
}

export async function completeTask(id) {
    const data = await loadTasks();

    const task = data.tasks.find((task) => task.id === id);

    if (!task) {
        throw new Error("Task not found");
    }

    task.completed = true;

    await saveTasks(data);

    return task;
}
