# Code0 Development Experience – TaskFlow

## Project Overview

**Project Name:** TaskFlow – Smart Task Management System

**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

**AI Development Tool:** Code0 – Frigga Cloud VS Code Extension

Code0 was used during the development process to understand the application architecture, review backend implementation, analyse database design, evaluate frontend functionality and review testing strategies.

The recommendations were independently reviewed against the project source code.

---

## Activity 1 – Project Architecture Analysis

**Task Performed:**

Analysed the overall architecture of the TaskFlow MERN application.

**How Code0 Helped:**

- Explained the React frontend structure and its components.
- Identified the responsibilities of backend folders.
- Explained communication between React and Express using Axios.
- Explained how Express controllers interact with MongoDB through Mongoose.
- Described the complete CRUD operation flow.

**Independent Verification:**

- Examined the project folder structure.
- Checked frontend and backend package.json files.
- Verified API endpoints and Axios service functions.
- Confirmed that the application uses regular CSS and state-based navigation.

**Final Outcome:**

Improved understanding of full-stack application architecture and how the frontend, backend and database work together.

---

## Activity 2 – Backend Code Review

**Task Performed:**

Reviewed the backend implementation and REST API architecture.

**Files Analysed:**

- backend/server.js
- backend/config/db.js
- backend/models/Task.js
- backend/controllers/taskController.js
- backend/routes/taskRoutes.js

**How Code0 Helped:**

- Reviewed the five CRUD controller functions.
- Analysed Mongoose validation.
- Evaluated API response handling.
- Identified potential backend security weaknesses.
- Suggested improvements to error handling and API structure.

**Issues Identified:**

- Authentication is not implemented.
- CORS configuration needs to be restricted for production.
- Security headers and rate limiting can be added.
- MongoDB task IDs need explicit validation.
- API pagination and sorting can improve scalability.
- Internal error messages should be handled carefully.

**Independent Verification:**

Reviewed the Express server, route definitions, controller functions and Mongoose model.

**Final Outcome:**

Improved understanding of REST API development, backend architecture, security practices and maintainable code organisation.

---

## Activity 3 – MongoDB Model and Database Review

**Task Performed:**

Reviewed MongoDB database integration and Mongoose schema design.

**Files Analysed:**

- backend/models/Task.js
- backend/config/db.js

**How Code0 Helped:**

- Explained Mongoose schema structure.
- Reviewed required fields and enum validation.
- Examined default values and timestamps.
- Analysed due-date handling.
- Reviewed MongoDB connection management.
- Suggested improvements to data integrity and database security.

**Issues Identified:**

- Due-date validation can be strengthened.
- Indexes can improve filtering performance as data grows.
- Database connection retry handling can be improved.
- Diagnostic information should not be exposed in production logs.
- Database access should follow the principle of least privilege.

**Independent Verification:**

- Checked the Task schema and its validation rules.
- Verified MongoDB Atlas connectivity.
- Created and retrieved task records through the backend API.
- Reviewed the database connection configuration.

**Final Outcome:**

Improved understanding of MongoDB integration, Mongoose validation, database permissions and data management.

---

## Activity 4 – React Frontend Code Review

**Task Performed:**

Reviewed the React frontend implementation and dashboard functionality.

**Files Analysed:**

- frontend/src/App.jsx
- frontend/src/App.css
- frontend/src/index.css
- frontend/src/main.jsx
- frontend/src/services/taskService.js

**How Code0 Helped:**

- Analysed React component structure.
- Explained useState and useEffect.
- Reviewed Axios API integration.
- Evaluated task creation, editing and deletion.
- Reviewed dashboard analytics, search and filtering.
- Suggested responsive design and accessibility improvements.

**Issues Identified:**

- The main App component contains many responsibilities and could be divided into reusable components.
- useMemo and useCallback could improve performance where appropriate.
- Axios request timeouts and centralised error handling can be added.
- Search functionality can be optimised using debouncing.
- Loading indicators and retry options can be improved.
- Accessibility can be improved through better labels and keyboard navigation.

**Independent Verification:**

- Checked React component files and imports.
- Verified that the application uses React 19.
- Confirmed that regular CSS is used instead of CSS Modules.
- Confirmed that navigation uses React state rather than React Router.
- Verified frontend API endpoint mappings.

**Final Outcome:**

Improved understanding of React state management, frontend-backend integration, responsive UI development and frontend performance optimisation.

---

## Activity 5 – Testing and Debugging Review

**Task Performed:**

Reviewed the TaskFlow application's API functionality, validation, error handling and testing strategy.

**How Code0 Helped:**

- Analysed POST, GET, PUT and DELETE operations.
- Reviewed task title validation.
- Examined priority and status enum restrictions.
- Reviewed invalid MongoDB ID handling.
- Analysed database connection failure handling.
- Reviewed React loading and error states.
- Evaluated search, filters, sorting and data persistence.

**Test Scenarios Reviewed:**

| Test Scenario | Expected Result |
|---|---|
| Create a valid task | Task successfully created |
| Retrieve all tasks | Task list returned |
| Retrieve a task by ID | Correct task returned |
| Update a task | Task details updated |
| Delete a task | Task removed |
| Missing task title | Validation error |
| Invalid priority | Validation error |
| Invalid status | Validation error |
| Invalid task ID | Appropriate error response |
| Task not found | 404 response |
| MongoDB connection failure | Connection error handled |
| Browser refresh | Previously saved tasks remain available |

**Independent Verification:**

- Used Thunder Client for API testing.
- Verified successful GET API responses.
- Created and retrieved task records.
- Checked task data in the React dashboard.
- Reviewed the API controller and validation logic.

**Improvements Identified:**

- Automated unit and integration testing can be introduced.
- API timeout handling can be improved.
- More detailed validation messages can improve user experience.
- Pagination can support larger datasets.
- Database connection retry handling can improve reliability.

**Final Outcome:**

Improved understanding of API testing, debugging, validation, error handling and application reliability.

---

## Overall Code0 Experience

Using Code0 helped me understand the structure and implementation of my TaskFlow application beyond simply generating code.

The main benefits were:

1. Better understanding of MERN stack architecture.
2. Improved knowledge of REST API development.
3. Better understanding of MongoDB and Mongoose.
4. Identification of potential backend and frontend improvements.
5. Improved awareness of software testing and debugging.
6. Better understanding of application security and maintainability.

## Conclusion

Code0 was used as an AI-assisted development and code-review tool throughout the TaskFlow project.

Its recommendations were reviewed against the actual source code, and important findings were independently checked.

This experience helped me improve my practical understanding of full-stack development and professional software engineering practices.

**Project:** TaskFlow – Smart Task Management System

**Technologies:** MongoDB, Express.js, React.js, Node.js, Mongoose and Axios.

**Development Tool:** Code0 – Frigga Cloud Labs