# Task Tracker CLI

A simple command-line application built with **Node.js** to manage your daily tasks. Tasks are stored in a JSON file, so your data remains available between executions.

This project is built as part of the [roadmap.sh Task Tracker project](https://roadmap.sh/projects/task-tracker).

## Features

- Add new tasks.
- Update existing task descriptions.
- Delete tasks.
- Mark tasks as `todo`, `in-progress`, or `done`.
- List all tasks.
- Filter tasks by their status.
- Automatically generate unique task IDs.
- Store tasks locally in a JSON file.
- Display help with command usage instructions.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your system.
- npm (comes with Node.js).

## Installation

1. Clone this repository:

   ```bash
   git clone <your-github-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd task-tracker-cli
   ```

3. Link the CLI globally:

   ```bash
   npm link
   ```

Now you can use `task-cli` from your terminal.

## Usage

### 1. Add a task

```bash
task-cli add "Buy groceries"
```

### 2. Update a task

```bash
task-cli update 1 "Buy groceries and cook dinner"
```

### 3. Delete a task

```bash
task-cli delete 1
```

### 4. Mark a task as in progress

```bash
task-cli mark-in-progress 1
```

### 5. Mark a task as done

```bash
task-cli mark-done 1
```

### 6. List all tasks

```bash
task-cli list
```

### 7. List tasks by status

Show pending tasks:

```bash
task-cli list todo
```

Show tasks in progress:

```bash
task-cli list in-progress
```

Show completed tasks:

```bash
task-cli list done
```

### 8. Display help

```bash
task-cli help
```

## Data Storage

Tasks are stored in a `tasks.json` file, which is automatically created when the application first runs.

Each task follows this structure:

```json
{
  "id": 1,
  "description": "Buy groceries",
  "status": "todo",
  "createdAt": "2026-12-25T12:00:00.000Z",
  "updatedAt": "2026-12-25T12:00:00.000Z"
}
```

- `id`: Unique identifier for each task.
- `description`: Description of the task.
- `status`: Current status of the task.
- `createdAt`: Date and time when the task was created.
- `updatedAt`: Date and time when the task was last modified.

## Technologies Used

- JavaScript
- Node.js
- Node.js File System (`fs`) module
- JSON for data persistence

## Project Structure

```text
task-tracker-cli/
│
├── index.js
├── package.json
├── README.md
└── tasks.json
```

## Error Handling

The application handles common errors, including:

- Empty task descriptions.
- Invalid task IDs.
- Tasks that do not exist.
- Invalid task status filters.
- Missing or invalid commands.
- Invalid JSON data.

## Project Reference

[roadmap.sh - Task Tracker](https://roadmap.sh/projects/task-tracker)