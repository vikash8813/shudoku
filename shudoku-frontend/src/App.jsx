import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import SudokuGrid from './components/SudokuGrid';

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>🧠 Smart Sudoku Solver & Validator</h1>
        <p>
          A complete Sudoku solution with intelligent solving algorithms, 
          real-time validation, and multiple difficulty levels.
        </p>
      </header>

      <div className="features-grid">
        <div className="feature-card">
          <h3>🎯 Real-time Validation</h3>
          <p>Instant validation of rows, columns, and 3x3 sub-grids with visual feedback</p>
        </div>
        
        <div className="feature-card">
          <h3>🧩 Multiple Difficulty Levels</h3>
          <p>Choose from Easy, Medium, Hard, and Expert puzzles</p>
        </div>
        
        <div className="feature-card">
          <h3>⚡ Smart Solver</h3>
          <p>Backtracking algorithm to solve any valid Sudoku puzzle instantly</p>
        </div>
        
        <div className="feature-card">
          <h3>📊 Game Statistics</h3>
          <p>Track your moves, time, and progress with detailed stats</p>
        </div>
        
        <div className="feature-card">
          <h3>📚 Puzzle History</h3>
          <p>Save and revisit previously generated puzzles</p>
        </div>
        
        <div className="feature-card">
          <h3>🎨 Visual Feedback</h3>
          <p>Color-coded cells and animations for better user experience</p>
        </div>
      </div>

      <SudokuGrid />
      
      <ToastContainer 
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;