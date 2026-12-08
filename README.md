# Task Management System

A beginner-friendly task manager with a Node.js, Express and MongoDB REST API, plus a simple HTML/CSS/JavaScript frontend.

## Features
- Create, view, update and delete tasks
- Filter by status and priority
- Search by task title
- Sort by newest, oldest or due date
- Dashboard summary counts
- Mongoose schema validation and JSON error responses
- Responsive frontend served by Express

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, HTML, CSS, JavaScript.

## Setup
1. Install Node.js (LTS) and MongoDB, or create a free MongoDB Atlas database.
2. Extract this ZIP and open the project folder in VS Code.
3. Open a terminal in this folder and run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` in `.env` to your local MongoDB URL or Atlas connection string.
6. Run `npm run dev`.
7. Open `http://localhost:5000` in your browser.

Do not upload `.env` to GitHub. `.gitignore` already excludes it.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api` | API status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Task counts |

### Query parameters
- `status=Pending` or `In Progress` or `Completed`
- `priority=Low` or `Medium` or `High`
- `search=assignment`
- `sort=latest` or `oldest` or `dueDate`

Example: `/api/tasks?status=Pending&priority=High&search=assignment&sort=latest`

### Example POST body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

## Postman testing
Set the base URL to `http://localhost:5000`.
- Create: POST `/api/tasks` with the example JSON body
- Read all: GET `/api/tasks`
- Read one: GET `/api/tasks/<id>` (copy an ID from the GET response)
- Update: PATCH `/api/tasks/<id>` with fields to change
- Delete: DELETE `/api/tasks/<id>`
- Filters: GET `/api/tasks?status=Pending`
- Summary: GET `/api/tasks/stats`

Successful create returns 201. Successful reads/updates/deletes return 200. Invalid input/ID returns 400, missing task returns 404, and unexpected errors return 500.

## GitHub and deployment checklist
- Create a public GitHub repository and push the project (never commit `.env` or `node_modules`).
- Create a MongoDB Atlas database and allow your deployment host to connect.
- Deploy to Render, Railway or another Node.js host; add `MONGODB_URI` and `PORT` environment variables in its dashboard.
- Use the deployed base URL for Postman and update this README with your live API URL.
- Export your Postman collection and add screenshots of successful CRUD requests and error responses.
- Make at least 12 meaningful commits, for example: project setup, DB connection, model, routes, create, read, update, delete, validation, filters, stats, frontend and documentation.

## AI usage note
AI assistance was used to help draft and debug parts of the project structure, code and documentation. Review and understand every file before submission, and make sure you can explain the code in your own words.

## Important
This ZIP provides the project source. You still need to connect your own MongoDB database, test every endpoint in Postman, create your GitHub repository, and deploy the API to receive a live URL.
