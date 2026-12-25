#!/usr/bin/env node
import fs from "node:fs";

const STATUS = {
    todo: "todo",
    "in-progress": "in-progress",
    done: "done"
};

const args = process.argv;
const command = args[2];

//getting started
function showHelp() {
    console.log(`
================================
       TASK TRACKER CLI
================================

How to use Task Tracker:

1. Add a task:
   task-cli add "Buy groceries"

2. Update a task:
   task-cli update 1 "Buy groceries and cook dinner"

3. Delete a task:
   task-cli delete 1

4. Mark task as in progress:
   task-cli mark-in-progress 1

5. Mark task as done:
   task-cli mark-done 1

6. List all tasks:
   task-cli list

7. List tasks by status:
   task-cli list todo
   task-cli list in-progress
   task-cli list done

8. Show this help:
   task-cli help

================================
`);
}

// Read tasks from file
function readTasks() {
    if (!fs.existsSync("tasks.json")) {
        fs.writeFileSync("tasks.json", "[]");
    }

    try {
        return JSON.parse(fs.readFileSync("tasks.json", "utf-8"));
    } catch (error) {
        throw new Error("Unable to read tasks.json. File may contain invalid JSON.");
    }
}

// Save tasks to file
function saveTasks(tasks) {
    fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
}

// Find task using ID
function findTask(tasks, id) {
    return tasks.find(task => task.id === id);
}

// Update task description or status
function updateTask(id, changes, successMessage) {
    const tasks = readTasks();
    const task = findTask(tasks, id);

    if (!task) {
        console.log(`Task not found (ID: ${id})`);
        return;
    }

    Object.assign(task, changes);
    task.updatedAt = new Date().toISOString();

    saveTasks(tasks);
    console.log(successMessage);
}

// Validate task ID
function getId(rawId) {
    const id = Number(rawId);

    if (!rawId || !Number.isInteger(id) || id <= 0) {
        throw new Error("Please provide a valid task ID.");
    }

    return id;
}

try {
    if (command === "help") {
        showHelp();
    }
    else if (command === "add") {
        const description = args.slice(3).join(" ").trim();

        if (!description) {
            throw new Error("Task description cannot be empty.");
        }

        const tasks = readTasks();

        let newId = 1;
        tasks.forEach(task => {
            newId = Math.max(newId, task.id + 1);
        });

        const currentTime = new Date().toISOString();

        const task = {
            id: newId,
            description,
            status: STATUS.todo,
            createdAt: currentTime,
            updatedAt: currentTime
        };

        tasks.push(task);
        saveTasks(tasks);

        console.log(`Task added successfully (ID: ${newId})`);
    }

    else if (command === "update") {
        const id = getId(args[3]);
        const description = args.slice(4).join(" ").trim();

        if (!description) {
            throw new Error("Task description cannot be empty.");
        }

        updateTask(
            id,
            { description },
            `Task updated successfully (ID: ${id})`
        );
    }

    else if (command === "delete") {
        const id = getId(args[3]);
        const tasks = readTasks();

        const newTasks = tasks.filter(task => task.id !== id);

        if (newTasks.length === tasks.length) {
            console.log(`Task not found (ID: ${id})`);
        } else {
            saveTasks(newTasks);
            console.log(`Task deleted successfully (ID: ${id})`);
        }
    }

    else if (command === "mark-in-progress") {
        const id = getId(args[3]);

        updateTask(
            id,
            { status: STATUS["in-progress"] },
            `Task marked as in progress (ID: ${id})`
        );
    }

    else if (command === "mark-done") {
        const id = getId(args[3]);

        updateTask(
            id,
            { status: STATUS.done },
            `Task marked as done (ID: ${id})`
        );
    }

    else if (command === "list") {
        const specification = args[3];

        if (specification && !Object.values(STATUS).includes(specification)) {
            throw new Error("Invalid status. Use todo, in-progress, or done.");
        }

        const tasks = readTasks();

        const filteredTasks = specification
            ? tasks.filter(task => task.status === specification)
            : tasks;

        if (filteredTasks.length === 0) {
            console.log("No tasks found.");
        } else {
            console.table(filteredTasks);
        }
    }


    else {
        throw new Error("Invalid command. Use add, update, delete, mark-in-progress, mark-done, or list.");
    }
}
catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
}
