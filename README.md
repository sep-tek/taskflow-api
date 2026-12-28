# TaskFlow API

A beginner-friendly backend development project built with Node.js. This project introduces fundamental backend concepts, including HTTP servers, API endpoints, JSON responses, and communication with external APIs.

## Project Overview

TaskFlow API is a basic HTTP server developed using Node.js's built-in `http` module.

The project is part of Week 01 of the Backend Development and APIs learning assignment.

The main objective is to understand how a client communicates with a server, how HTTP requests are handled, and how servers return structured JSON responses.

## Technologies Used

- **Node.js v26.15.0** – JavaScript runtime.
- **npm 11.21.3** – Package manager.
- **JavaScript ES Modules** – Module system using `import` and `export`.
- **Node.js HTTP module** – Creating the HTTP server.
- **Fetch API** – Communicating with external APIs.
- **Git 2.52.0** – Version control.

## Project Structure

```text
taskflow-api/
│
├── src/
│   └── server.js
│
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
│
├── package.json
└── README.md
```

## Prerequisites

Before running this project, make sure you have:

- Node.js installed.
- npm installed.
- Git installed.
- A code editor such as Visual Studio Code.

## Installation

Clone the repository:

```bash
git clone https://github.com/sep-tek/taskflow-api.git
```

Navigate into the project:

```bash
cd taskflow-api
```

Install dependencies if needed:

```bash
npm install
```

No additional external dependencies are required.

## Running the Server

### Development Mode

Start the server with automatic restarting when source files change:

```bash
npm run dev
```

### Normal Mode

Start the server normally:

```bash
npm start
```

The server listens on:

```text
http://localhost:3000
```

## API Endpoints

The server currently provides the following endpoints:

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Returns a welcome message and running status. | 200 |
| GET | `/health` | Checks whether the server is running. | 200 |
| GET | Any unknown route | Returns a route-not-found response. | 404 |

### 1. Welcome Endpoint

**Request:**

```http
GET /
```

**Response:**

```json
{
  "message": "Welcome to TaskFlow API!",
  "status": "running"
}
```

### 2. Health Check Endpoint

**Request:**

```http
GET /health
```

**Response:**

```json
{
  "status": "ok"
}
```

### 3. Invalid Route

**Request:**

```http
GET /unknown
```

**Response:**

```json
{
  "message": "Route not found",
  "status": "error"
}
```

## Fetch Todos Lab

The project includes an additional exercise demonstrating how Node.js communicates with an external API.

File:

```text
week1/labs/fetch-todos.js
```

The script uses the built-in Fetch API to retrieve five sample todo records from JSONPlaceholder.

Execute it using:

```bash
node week1/labs/fetch-todos.js
```

External API:

https://jsonplaceholder.typicode.com/todos?_limit=5

The script demonstrates asynchronous JavaScript, HTTP requests, JSON parsing, response validation, and error handling.

## Network Investigation

The network investigation is available at:

```text
week1/labs/week1-network.md
```

It covers:

- Client-server communication.
- DNS and localhost.
- TCP connections.
- HTTP requests and responses.
- HTTP methods and status codes.
- HTTP headers and JSON.
- HTTP versus HTTPS and TLS.

## Testing

The API can be tested using a web browser or Postman.

Test the following URLs while the server is running:

| URL | Expected Result |
|---|---|
| `http://localhost:3000/` | HTTP 200 |
| `http://localhost:3000/health` | HTTP 200 |
| `http://localhost:3000/unknown` | HTTP 404 |

The external API script can be tested separately using:

```bash
node week1/labs/fetch-todos.js
```

## Current Project Scope

This project focuses on the fundamentals of backend development using raw Node.js.

Currently implemented:

- Basic HTTP server.
- GET request handling.
- JSON responses.
- Welcome and health-check endpoints.
- 404 handling for unknown routes.
- External API communication using Fetch.
- Basic networking documentation.

**Not included in this stage:**

- Express.js.
- Database integration.
- Authentication and authorization.
- CRUD operations.
- User management.

These features are outside the scope of this Week 01 assignment.

## Environment Versions

| Environment | Version |
|---|---|
| Node.js | v26.15.0 |
| npm | 11.21.3 |
| Git | 2.52.0.windows.1 |
| Operating System | Windows 11 |

## Author

**Teklehaymanot Gashaw**

GitHub: [@sep-tek](https://github.com/sep-tek)

---

*TaskFlow API – Week 01 Backend Development Assignment.*

## Week 02 CLI Task Manager

Week 02 adds a command-line task manager (CLI) to the project. The CLI is a separate feature: it does not create HTTP endpoints and does not use Express or a database. Task data is stored in a local JSON file.

### Available Commands

| Command | Description |
|---|---|
| `npm run cli -- add "Write report"` | Add a new task |
| `npm run cli -- list` | List saved tasks |
| `npm run cli -- done <id>` | Mark a task as done |
| `npm run cli -- delete <id>` | Delete a task by id |

Run the commands from the project root using npm:

```bash
npm run cli -- add "Write report"
npm run cli -- list
npm run cli -- done <id>
npm run cli -- delete <id>
```

`list` also accepts an optional status filter:

```bash
npm run cli -- list --status done
```

### How to Run Each Command

#### Add

```bash
npm run cli -- add "Write report"
```

Expected behavior: a new task is created and printed, including its id, title, status, priority, and creation date.

#### List

```bash
npm run cli -- list
```

Expected behavior: all saved tasks are shown, including id, title, status, priority, and creation date. Passing `--status <status>` shows only tasks with that status. When `list --status <status>` is used, `Total tasks:` represents the number of displayed (filtered) tasks, while the status breakdown always shows counts across all saved tasks.

#### Done

```bash
npm run cli -- done <id>
```

Expected behavior: the task with the given id has its status changed to `done`.

#### Delete

```bash
npm run cli -- delete <id>
```

Expected behavior: the task with the given id is removed.

Invalid commands print usage instructions. An empty task title, a missing task id, or an unknown task id exits with code 1 and prints an `Error: ...` message (no stack trace).

### Task Structure

Every task is a JSON object with exactly these fields:

```json
{
  "id": "b9d4c1a2-6f3e-4a5b-9c8d-1e2f3a4b5c6d",
  "title": "Write report",
  "status": "todo",
  "priority": "medium",
  "createdAt": "2026-12-28T10:00:00.000Z"
}
```

- `id`: generated with `crypto.randomUUID()` (unique).
- `title`: the task title (required, cannot be empty or whitespace-only).
- `status`: one of `todo`, `in-progress`, `done` (default: `todo`).
- `priority`: one of `low`, `medium`, `high` (default: `medium`).
- `createdAt`: a valid ISO date string.

### Where Task Data Is Stored

Task data is stored in:

```text
data/tasks.json
```

The file is created automatically when the first task is added. When the file does not exist yet, the CLI initializes an empty task list.

### Why Asynchronous File Operations Are Used

Node.js file operations are asynchronous (promises). The CLI uses `async/await` with the built-in `node:fs/promises` module. This keeps the CLI responsive, avoids blocking the event loop, and matches how Node.js servers and scripts typically handle I/O. No external dependencies are required.

### How Atomic Writes Work

`src/utils/jsonFile.js` provides `readJson(path, fallback)` and `writeJson(path, data)`:

- `readJson` returns the supplied fallback when the file is missing. If the file exists but contains invalid JSON, it throws a clear human-readable error (corrupt data is never silently replaced with an empty array).
- `writeJson` writes the JSON to a temporary file in the same directory, then renames (moves) the temporary file over the destination file. Because the rename happens in a single atomic operation on the same filesystem, readers never see a partially written file. Missing parent directories are created automatically.

### Example Commands and Expected Behavior

```bash
npm run cli -- add "Write report"
```

Expected:

```text
Task added: b9d4c1a2-6f3e-4a5b-9c8d-1e2f3a4b5c6d
  Title: Write report
  Status: todo
  Priority: medium
  Created: 2026-12-28T10:00:00.000Z
```

```bash
npm run cli -- add "   "
```

Expected: exits with code 1 and prints an error because the title is empty or whitespace-only.

```bash
npm run cli -- list
```

Expected output (after adding one task):

```text
Task list
Total tasks: 1
todo: 1, in-progress: 0, done: 0
- [b9d4c1a2-6f3e-4a5b-9c8d-1e2f3a4b5c6d] Write report
    status: todo
    priority: medium
    created: 2026-12-28T10:00:00.000Z
```

```bash
npm run cli -- done <id>
```

Expected: `Task marked as done: <id> - <title>`.

```bash
npm run cli -- delete <id>
```

Expected: `Task deleted: <id> - <title>`.

```bash
npm run cli -- list --status done
```

Expected: only tasks whose status is `done` are shown.

```bash
npm run cli -- done 00000000-0000-0000-0000-000000000000
```

Expected: exits with code 1 and prints `Error: Task with id "00000000-0000-0000-0000-000000000000" was not found`.
