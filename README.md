# Smart Sudoku Solver & Validator

A full-stack Sudoku application with real-time validation, solving algorithms, and multiple difficulty levels.

## Features

### Frontend (React.js)

- Interactive 9x9 Sudoku grid with visual feedback
- Real-time validation of rows, columns, and 3x3 sub-grids
- Multiple difficulty levels (Easy, Medium, Hard, Expert)
- Smart solver using backtracking algorithm
- Puzzle history and statistics
- Responsive design with CSS animations
- Visual error highlighting

### Backend (Express.js + MongoDB)

- RESTful API for puzzle generation and validation
- Sudoku solving algorithm service
- MongoDB database for storing puzzles and history
- Difficulty-based puzzle generation

## Tech Stack

**Frontend:**

- React.js 18
- CSS3 with modern features
- Axios for API calls
- React Icons
- React Toastify for notifications

**Backend:**

- Express.js
- MongoDB with Mongoose
- Node.js
- CORS & Helmet for security

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Backend Setup

1. Navigate to backend folder:
   ```bashs
   cd backend
   Install dependencies:
   ```

bash
npm install
Create .env file:

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sudoku_solver
NODE_ENV=development
Start MongoDB:

bash

# If using local MongoDB

mongod
Run the backend:

bash
npm run dev
Frontend Setup
Navigate to frontend folder:

bash
cd shudoku-frontend
Install dependencies:

bash
npm install
Run the frontend:

bash
npm start
Open browser:

text
http://localhost:5173
