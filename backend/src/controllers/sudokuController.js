import { Sudoku } from '../models/Sudoku.js';
import { generatePuzzle, validateBoard, isBoardSolved, solveSudoku } from '../services/sudokuService.js';

// Get a new puzzle
export const getPuzzle = async (req, res) => {
  try {
    const { difficulty = 'medium' } = req.query;
    
    const generated = generatePuzzle(difficulty);
    
    const sudoku = new Sudoku({
      puzzle: generated.puzzle,
      solution: generated.solution,
      difficulty
    });
    
    await sudoku.save();
    
    res.json({
      success: true,
      data: {
        id: sudoku._id,
        puzzle: generated.puzzle,
        difficulty,
        createdAt: sudoku.createdAt
      }
    });
  } catch (error) {
    console.error('Error generating puzzle:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate puzzle'
    });
  }
};

// Validate a board
export const validateBoardController = async (req, res) => {
  try {
    const { board } = req.body;
    
    if (!board || !Array.isArray(board) || board.length !== 9) {
      return res.status(400).json({
        success: false,
        message: 'Invalid board format'
      });
    }
    
    const validation = validateBoard(board);
    const solved = isBoardSolved(board);
    
    res.json({
      success: true,
      data: {
        isValid: validation.isValid,
        isSolved: solved,
        errors: validation.errors
      }
    });
  } catch (error) {
    console.error('Error validating board:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to validate board'
    });
  }
};

// Solve a puzzle
export const solvePuzzle = async (req, res) => {
  try {
    const { board } = req.body;
    
    if (!board || !Array.isArray(board) || board.length !== 9) {
      return res.status(400).json({
        success: false,
        message: 'Invalid board format'
      });
    }
    
    // Create a deep copy of the board
    const boardCopy = board.map(row => [...row]);
    const solution = solveSudoku(boardCopy);
    
    if (!solution) {
      return res.status(400).json({
        success: false,
        message: 'No solution exists for this puzzle'
      });
    }
    
    res.json({
      success: true,
      data: {
        solution
      }
    });
  } catch (error) {
    console.error('Error solving puzzle:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to solve puzzle'
    });
  }
};

// Get puzzle history
export const getHistory = async (req, res) => {
  try {
    const puzzles = await Sudoku.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('puzzle difficulty isSolved createdAt');
    
    res.json({
      success: true,
      data: puzzles
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch puzzle history'
    });
  }
};