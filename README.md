# TaskFlow – Smart Task Management System

A full-stack task management application built using the MERN stack. TaskFlow helps users organise daily tasks, manage priorities, monitor deadlines and track productivity through an interactive dashboard.

## Features

- **Interactive Dashboard:** Displays total, pending, in-progress and completed tasks.
- **Task Management:** Create, view, edit and delete tasks.
- **Priority Management:** Categorise tasks as High, Medium or Low.
- **Status Tracking:** Manage tasks through To Do, In Progress and Completed.
- **Deadline Monitoring:** Identify overdue tasks and upcoming deadlines.
- **Productivity Analytics:** View task completion rates and priority distribution.
- **Search and Filters:** Search tasks and filter by status and priority.
- **Quick Status Updates:** Change task status directly from the dashboard.
- **Responsive Interface:** Dashboard adapts to different screen sizes.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| Axios | Frontend API communication |
| CSS | Responsive UI styling |
| Git and GitHub | Version control |

## Application Architecture

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## Testing

The application APIs were tested using Thunder Client.

Testing areas include:

- Creating and retrieving tasks.
- Updating and deleting tasks.
- Validating required fields.
- Checking invalid task IDs.
- Testing task status and priority values.
- Verifying data persistence in MongoDB.

## AI Development Experience – Code0

This project uses the Code0 VS Code extension as part of the development and engineering workflow.

**Development activities performed using Code0:**

Document 3–5 genuine activities here, including:

1. Task model and database architecture review.
2. Backend API implementation or review.
3. MongoDB connection troubleshooting.
4. React component development and review.
5. API validation and debugging.

For each activity, document what Code0 helped with, what was independently verified and the final outcome.

Only include activities actually completed with Code0.

## Screenshots and Demonstration

Add screenshots of:

- TaskFlow dashboard.
- Task creation form.
- Task management interface.
- Productivity analytics.

Live demonstration: Add your deployed application URL when available.

## Future Improvements

- User authentication and authorization.
- Individual user task ownership.
- Advanced task analytics.
- Task reminders and notifications.
- Kanban board with drag-and-drop functionality.

- 

## Author

Developed as a practical full-stack development project using the MERN stack.

**TaskFlow – Organise Better. Work Smarter.**


## AI Development Experience – Code0

Used Code0, the Frigga Cloud VS Code extension, to understand and review the TaskFlow application.

### Development Activities

1. **Architecture Analysis:** Analysed the MERN architecture and frontend-backend communication.

2. **Backend Review:** Reviewed REST APIs, CRUD operations, validation and backend security.

3. **Database Review:** Examined MongoDB schema design, Mongoose validation and database connectivity.

4. **Frontend Review:** Analysed React components, state management, Axios integration and responsive design.

5. **Testing Review:** Reviewed API testing scenarios, validation, error handling and data persistence.

### Learning Outcomes

- Improved understanding of full-stack architecture.
- Identified potential security and performance improvements.
- Better understanding of API testing and debugging.
- Independently verified AI-generated recommendations against source code.

Detailed activity documentation: [CODE0_USAGE.md](./CODE0_USAGE.md).

