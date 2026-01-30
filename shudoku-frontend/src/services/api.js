import axios from 'axios';

const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPuzzle = (difficulty = 'medium') => 
  api.get(`/sudoku/puzzle?difficulty=${difficulty}`);

export const validateBoard = (board) => 
  api.post('/sudoku/validate', { board });

export const solvePuzzle = (board) => 
  api.post('/sudoku/solve', { board });

export const getHistory = () => 
  api.get('/sudoku/history');