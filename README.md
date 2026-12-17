# Task Manager

A full-stack Task Management System built with React and a Node.js/Express backend. Users can add new tasks, view their task list with timestamps and total count, and delete tasks.

## Live Demo

🚀 **Live Project:** (https://mern-project-a2kz.vercel.app/)

🚀 **Backend Live:** (https://mern-project-56d1.onrender.com/api/tasks)

🚀 **Repository:** (https://github.com/Ankit-Shiyal/MERN-Project)


## Screenshot

<img width="900" height="427" alt="image" src="https://github.com/user-attachments/assets/11b8e474-da3a-41e5-ba97-3740a3203ad6" />

## Features

- Single-Page Layout (Add Task & Task List on One Page)
- Add New Tasks with Inline Form Validation
- View All Tasks in a Clean Table with Serial Numbers & Timestamps
- Live Task Count Badge
- Delete Tasks from Database
- Loading & Error States with "Try Again" Button
- Responsive User Interface
- API Integration using Axios

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- Bootstrap
- React Bootstrap

### Backend
- Node.js
- Express.js (ES Modules)
- MongoDB
- Mongoose
- REST API

## Project Structure

    TODO-Practical/
    ├── TODO-backend/
    │   ├── config/
    │   │   └── db.js
    │   ├── controller/
    │   │   └── taskController.js
    │   ├── middleware/
    │   │   └── HttpError.js
    │   ├── models/
    │   │   └── TaskModel.js
    │   ├── router/
    │   │   └── taskRouter.js
    │   ├── .env
    │   ├── package-lock.json
    │   ├── package.json
    │   └── server.js
    │
    ├── TODO-frontend/
    │   ├── src/
    │   │   ├── API/
    │   │   │   └── taskApi.js
    │   │   │
    │   │   ├── components/
    │   │   │   ├── AddTask.jsx
    │   │   │   └── TaskList.jsx
    │   │   │
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   │
    │   └── .env
    │
    ├── .gitignore
    └── README.md

### Task Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get All Tasks |
| POST | /api/tasks | Add New Task |
| DELETE | /api/tasks/:id | Delete Task |

## Task Management

Users can perform the following operations:

- Add new tasks with non-empty title validation.
- View all saved tasks in real time.
- See the exact date and time each task was created.
- Track the total number of tasks via the badge counter.
- Delete tasks permanently from MongoDB.
- Retry failed API requests directly from the UI.
## Available Scripts (Frontend)

| Command | Description |
|---|---|
| npm run dev | Start development server |
| npm run build | Create production build |
| npm run preview | Preview production build |
| npm run lint | Run ESLint |

## Security Notes

- Never commit `.env` files to GitHub.
- Never expose MongoDB credentials or connection strings in frontend code.
- Keep `node_modules/` and `dist/` listed in `.gitignore`.

## Future Improvements

- Edit / Update Task Functionality.
- Mark Task as Completed (Checkbox Toggle).
- Task Filtering (All / Completed / Pending).
- Search Tasks by Title.
- Due Dates & Priority Levels.

## Author

**Ankit Shiyal**
