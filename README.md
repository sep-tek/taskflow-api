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