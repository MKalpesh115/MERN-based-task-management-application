# TaskFlow – MERN Task Management System

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). TaskFlow helps users organize their daily activities, manage priorities, track task progress, and monitor productivity through an interactive dashboard.

## 🚀 Features

- **Dashboard Overview:** View total, pending, in-progress, and completed tasks.
- **Task Management:** Create, view, edit, and delete tasks.
- **Task Status Tracking:** Manage tasks through Pending, In Progress, and Completed statuses.
- **Priority Management:** Assign Low, Medium, or High priority to tasks.
- **Due Dates:** Set deadlines and track upcoming tasks.
- **Search Functionality:** Search tasks using their title or description.
- **Filtering:** Filter tasks by status and priority.
- **Sorting:** Organize tasks by creation date and due date.
- **Pagination:** Navigate through tasks efficiently.
- **Responsive UI:** Access the dashboard across desktop and mobile screen sizes.
- **Input Validation:** Validate user inputs on the backend.
- **Error Handling:** Handle invalid requests, missing records, and server errors.
- **Persistent Storage:** Store task information in MongoDB.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript (ES6+)
- Axios
- React Router DOM
- Lucide React
- CSS3

### Backend
- Node.js
- Express.js
- Mongoose
- express-validator
- dotenv
- CORS

### Database
- MongoDB
- MongoDB Compass

### Development Tools
- Visual Studio Code
- CodeZero (Code0) VS Code Extension
- GitHub Copilot
- Git and GitHub
- MongoDB Compass

## 🏗️ Application Architecture

TaskFlow follows a client-server architecture.

1. **React Frontend:** Provides the user interface and handles user interactions.
2. **Axios API Service:** Sends HTTP requests from the frontend to the backend.
3. **Express.js Backend:** Handles API requests, routing, validation, and business logic.
4. **Mongoose:** Manages communication between the backend and MongoDB.
5. **MongoDB:** Stores task information persistently.

### Architecture Flow

```text
          USER
           |
           v
    REACT FRONTEND
           |
           v
      AXIOS API
           |
           v
    EXPRESS SERVER
           |
           v
      API ROUTES
           |
           v
     CONTROLLERS
           |
           v
        MONGOOSE
           |
           v
       MONGODB
```

## 📁 Project Structure

```text
TaskFlow/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   ├── middleware/
│   │   │   ├── validate.js
│   │   │   ├── errorHandler.js
│   │   │   └── notFound.js
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🗄️ Database Schema

TaskFlow uses a MongoDB collection named `tasks`.

| Field | Type | Description |
|---|---|---|
| title | String | Task title (required, max 100 characters) |
| description | String | Task description |
| status | String | PENDING, IN_PROGRESS, COMPLETED |
| priority | String | LOW, MEDIUM, HIGH |
| dueDate | Date | Task deadline |
| createdAt | Date | Automatically generated creation timestamp |
| updatedAt | Date | Automatically generated update timestamp |

Mongoose timestamps are enabled to maintain creation and update information automatically.

## 🔗 API Documentation

The backend exposes the following REST API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server health |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Retrieve dashboard statistics |

The task listing endpoint supports query parameters for search, filtering, sorting, and pagination.

Example:

```text
GET /api/tasks?page=1&limit=8&sort=-createdAt
```

## ⚙️ Setup and Installation

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass (optional, for database visualization)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MKalpesh115/MERN-based-task-management-application.git
```

### 2. Navigate to the Project

```bash
cd MERN-based-task-management-application
```

### 3. Install Dependencies

Install root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
npm --prefix server install
```

Install frontend dependencies:

```bash
npm --prefix client install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

The MongoDB server must be running before starting the application.

For the frontend, refer to `client/.env.example` if a custom API URL is required.

**Important:** Never commit your actual `.env` file or database credentials to GitHub.

## ▶️ Running the Application

Start both the frontend and backend together from the project root:

```bash
npm run dev
```

The application will be available at:

| Service | URL |
|---|---|
| React Frontend | http://localhost:5173 |
| Express Backend | http://localhost:5000 |
| Backend Health Check | http://localhost:5000/api/health |

### Build Frontend for Production

```bash
npm --prefix client run build
```

### Run Frontend Linting

```bash
npm --prefix client run lint
```

## 🧪 Testing and Verification

The following checks were performed during development:

- Frontend production build.
- ESLint verification.
- Backend JavaScript syntax checks.
- API route and request validation checks.
- Invalid MongoDB ID handling.
- Missing task and unknown route handling.
- MongoDB connection and task persistence.
- Create, read, update, and delete operations.
- Search, filtering, sorting, and pagination.
- Dashboard statistics.
- Frontend-backend integration.
- Browser interaction and responsive layout checks.

The frontend build and lint checks completed successfully. Backend checks and local MongoDB API workflows were also executed successfully during development.

No separate automated test suite is currently included.

## 🤖 AI-Assisted Development Experience

AI-assisted development tools were used during the development of TaskFlow to improve development efficiency, generate initial implementations, debug issues, and accelerate repetitive coding tasks.

**CodeZero (Code0)** was used as part of the development workflow through the VS Code extension.

GitHub Copilot was subsequently used to continue implementation after the free-model request limit in CodeZero was reached.

The AI-generated code was reviewed and the application was run and tested locally to verify functionality.

### Specific CodeZero Development Activities

The following activities describe the actual CodeZero-assisted work during the project:

**1. Project Scaffolding**
- Used CodeZero to establish the initial MERN project structure.
- Created the React frontend using Vite and initialized the Express backend.
- Configured project dependencies, package scripts, and development tooling.

**2. Backend Architecture and API Development**
- Used CodeZero to begin implementing backend modules.
- Generated initial Express route and request-validation code.
- Worked with the MVC structure for organizing controllers, routes, models, and middleware.

**3. Frontend and Full-Stack Implementation**
- Used CodeZero during the initial implementation of the application.
- Continued the full-stack implementation using GitHub Copilot after reaching the CodeZero free-model request limit.
- Developed task management functionality and connected the frontend to backend APIs.

**4. Debugging and API Integration**
- Used AI assistance to identify and resolve frontend-backend integration issues.
- Fixed an issue involving empty filter parameters that caused API validation errors.
- Verified the corrected API communication locally.

**5. Testing and Verification**
- Used AI assistance to review implementation and identify potential issues.
- Independently ran the application and verified task creation, editing, status updates, search, deletion, and database persistence.

### Key Learnings

- Understanding how to structure a full-stack MERN application.
- Implementing REST APIs using Express.js.
- Managing MongoDB data through Mongoose.
- Integrating React with backend services using Axios.
- Handling request validation and centralized error handling.
- Using AI coding assistants effectively while reviewing and testing generated code.

## 🔮 Future Improvements

- User authentication and authorization.
- User-specific task management.
- Task reminders and notifications.
- Advanced dashboard analytics.
- Automated backend testing.
- Deployment to cloud hosting platforms.

## 👨‍💻 Author

**Kalpesh Mahadik**

- GitHub: [MKalpesh115](https://github.com/MKalpesh115)
- LinkedIn: [Kalpesh Mahadik](https://www.linkedin.com/in/kalpesh-mahadik-9b99532b2/)

---

If you find this project useful, feel free to explore the repository and its implementation.