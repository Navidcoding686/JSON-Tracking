import { readFile, writeFile } from "node:fs/promises";

export async function saveTasks(data) {
    const jsonData = JSON.stringify(data, null, 2);

    await writeFile("./tasks.json", jsonData, "utf8");
}

export async function loadTasks() {
    try {
        const jsonData = await readFile("./tasks.json", "utf8");

        const data = JSON.parse(jsonData);

        return data;
    } catch (error) {
        if (error.code === "ENOENT") {
            return { tasks: [] };
        }

        throw error;
    }
}
