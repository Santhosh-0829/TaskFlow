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
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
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
git clone https://github.com/Santhosh-0829/TaskFlow.git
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

Code0, the Frigga Cloud VS Code extension, was used during TaskFlow development to understand the project architecture, review backend APIs, analyse MongoDB integration, review React components and examine testing strategies.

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

Detailed activity documentation: [CODE0_USAGE.md](CODE0_USAGE.md).

## Screenshots and Demonstration

**Live Application:** https://task-flow-indol-sigma.vercel.app

Add screenshots of the following application views:

- TaskFlow dashboard.
- Task creation form.
- Task management interface.
- Productivity analytics.

## Future Improvements

- User authentication and authorization.
- Individual user task ownership.
- Advanced task analytics.
- Task reminders and notifications.
- Kanban board with drag-and-drop functionality.

## Author

Developed as a practical full-stack development project using the MERN stack.

**TaskFlow – Organise Better. Work Smarter.**
