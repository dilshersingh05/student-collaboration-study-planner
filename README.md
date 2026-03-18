# Student Collaboration & Study Planner Web Application

A full-stack MERN application that enables students to create study tasks, form study groups, and track progress together.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)
- **Containerization**: Docker & Docker Compose

## Features
- User Authentication (JWT)
- **Task Management Strategy**: A built-in priority algorithm that sorts tasks by deadline urgency, user-defined priority, and completion status.
- **Study Groups**: Users can create study groups and join existing ones.
- **Shared Resources**: Within study groups, members can share notes, links, and text resources.
- Interactive Dashboard showcasing progress and upcoming deadlines.

## How to Run

### Method 1: Using Docker (Recommended)
Make sure you have Docker Desktop installed and running.

1. Clone/download the project: `git clone <your-repo> student-collab-app`
2. Navigate to the root directory: `cd student-collab-app`
3. Start the containers: `docker-compose up --build`
4. The backend API is now running on `http://localhost:5000`. We have successfully containerized the DB and Backend.
5. In a separate terminal, navigate to the frontend: `cd client`
6. Install frontend dependencies: `npm install`
7. Start the frontend: `npm run dev`
8. Access the web app at `http://localhost:5173`.

### Method 2: Running Locally (Without Docker)
Make sure you have MongoDB running locally on `mongodb://localhost:27017/`

1. Open a terminal and navigate to the backend:
```bash
cd server
npm install
npm run dev
```

2. Open another terminal and navigate to the frontend:
```bash
cd client
npm install
npm run dev
```
3. Access the web app at `http://localhost:5173`.

## File Structure Highlights
- `/server/controllers/taskController.js`: Contains the task priority algorithm logic.
- `/server`: Node/Express APIs.
- `/client`: React Application using Vite.
- `docker-compose.yml`: MongoDB and Backend container orchestration.

## Testing
- Ensure MongoDB is running (locally or via docker).
- Navigate to the frontend UI, register a fake account.
- Add tasks, set deadlines to see priority sorting in action.
- Join a group, add shared notes.
