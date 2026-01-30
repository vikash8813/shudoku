import express from 'express';
import { 
  getPuzzle, 
  validateBoardController, 
  solvePuzzle, 
  getHistory 
} from '../controllers/sudokuController.js';

const router = express.Router();

// Get a new puzzle
router.get('/puzzle', getPuzzle);

// Validate current board
router.post('/validate', validateBoardController);

// Solve a puzzle
router.post('/solve', solvePuzzle);

// Get puzzle history
router.get('/history', getHistory);

export default router;