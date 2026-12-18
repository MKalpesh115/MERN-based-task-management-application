# TaskFlow

TaskFlow is a personal task management dashboard for capturing work, keeping priorities visible, and tracking progress. It is a single-user application with a React/Vite frontend and an Express/Mongoose API backed by MongoDB.

## Features

- Create, view, edit, and delete tasks.
- Track status (`PENDING`, `IN_PROGRESS`, `COMPLETED`) and priority (`LOW`, `MEDIUM`, `HIGH`).
- Optional descriptions and due dates.
- Search task titles and descriptions; filter by status and priority.
- Sort by creation date or due date, with paginated results.
- Dashboard totals for all, pending, in-progress, and completed tasks.
- Responsive dashboard with loading, empty, error, and mutation feedback states.
- API health endpoint and centralized request validation/error handling.

## Technologies

- MongoDB and Mongoose
- Node.js and Express
- React and JSX, Vite
- Axios, express-validator, CORS
- JavaScript (CommonJS on the server and ES modules on the client)

## Architecture

The backend follows MVC separation: Express routes validate incoming requests, controllers implement task and statistics operations, and the Mongoose model defines persistence and schema validation. The app registers the stats and health endpoints separately from the tasks router, followed by not-found and centralized error handling.

The frontend is a Vite React application. `client/src/services/taskService.js` owns the Axios client and API calls, `client/src/hooks/useTasks.js` loads and mutates paginated task data, and the dashboard composes the task controls and summary.

## Folder structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── middleware/
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
├── .env.example
└── package.json
```

## Database schema

The `Task` collection uses Mongoose timestamps, which create `createdAt` and `updatedAt` automatically.

| Field | Type | Rules |
| --- | --- | --- |
| `title` | String | Required, trimmed, maximum 100 characters |
| `description` | String | Optional, trimmed |
| `status` | String | `PENDING`, `IN_PROGRESS`, or `COMPLETED`; defaults to `PENDING` |
| `priority` | String | `LOW`, `MEDIUM`, or `HIGH`; defaults to `MEDIUM` |
| `dueDate` | Date | Optional |
| `createdAt` | Date | Automatic timestamp |
| `updatedAt` | Date | Automatic timestamp |

## API

The default API base is `http://localhost:5000/api`. Successful task and statistics responses use a `data` property. The task collection response also has pagination metadata; validation errors return HTTP 400 with an `error` and `details`, and missing records return HTTP 404.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | API health and current timestamp |
| `GET` | `/api/stats` | Total, per-status, high-priority, and overdue counts |
| `GET` | `/api/tasks` | List tasks with optional query parameters |
| `GET` | `/api/tasks/:id` | Get one task |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update task fields |
| `PATCH` | `/api/tasks/:id/status` | Update only the status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

`GET /api/tasks` accepts `page` (default `1`), `limit` (default `10`, max `100`), `search`, `status`, `priority`, and `sort`. Search matches title and description without treating query text as a regular expression. `sort` accepts `createdAt`, `-createdAt`, `dueDate`, or `-dueDate`; the default is newest-created first.

Example create request:

```json
{
  "title": "Prepare assessment",
  "description": "Review the project requirements",
  "status": "PENDING",
  "priority": "HIGH",
  "dueDate": "2026-12-20"
}
```

## Installation

Requirements: a supported Node.js/npm installation and a reachable MongoDB instance.

```bash
npm install
npm --prefix server install
npm --prefix client install
```

Copy the root `.env.example` to `.env` and set `MONGO_URI` to the MongoDB connection string you intend to use. The example points to a local database at `mongodb://127.0.0.1:27017/taskflow`. The server reads the root `.env`; it does not overwrite existing environment variables or require a committed credential file.

The optional frontend configuration is in `client/.env.example`. Copy it to `client/.env` to set `VITE_API_URL`; if it is omitted, the development client calls `/api` through Vite's proxy to `http://localhost:5000`.

## Running

Start both development servers from the repository root:

```bash
npm run dev
```

The client is served by Vite (normally `http://localhost:5173`) and the API listens on port `5000` by default. To run either service separately:

```bash
npm run start:client
npm run start:server
```

Backend commands, from the repository root:

```bash
npm --prefix server run dev
npm --prefix server start
```

Frontend commands:

```bash
npm --prefix client run dev
npm --prefix client run build
```

## Testing and verification

There is not currently an automated application test suite. Available checks include:

```bash
npm --prefix client run build
node --check server/src/index.js
node --check server/src/app.js
node --check server/src/controllers/taskController.js
node --check server/src/routes/taskRoutes.js
```

With MongoDB and the API running, check `http://localhost:5000/api/health`, then exercise the task and stats endpoints using an API client or the dashboard. These manual checks require a reachable MongoDB database.

## Known limitations

- The application has no authentication or user separation; it is intended for one personal workspace.
- MongoDB must be available for the API to start and for task operations to work.
- There is no automated backend/API test suite yet.
- The frontend and API are intended to be run as separate development services; production hosting/reverse-proxy configuration is not included.

## AI-Assisted Development Using CodeZero and GitHub Copilot

The project was initially developed using CodeZero. The continuation work in this repository was implemented with GitHub Copilot in VS Code, building on the existing files and dependencies rather than generating a separate project. The resulting build and syntax-check outcomes are reported separately from this documentation; API behavior still depends on a running MongoDB instance.
