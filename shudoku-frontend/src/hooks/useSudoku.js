import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { getPuzzle, validateBoard, solvePuzzle, getHistory } from '../services/api';

export const useSudoku = () => {
  const [board, setBoard] = useState(() => 
    Array(9).fill().map(() => Array(9).fill(0))
  );
  const [originalBoard, setOriginalBoard] = useState(null);
  const [errors, setErrors] = useState([]);
  const [isSolved, setIsSolved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [history, setHistory] = useState([]);
  const [moves, setMoves] = useState(0);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);

  const loadHistory = useCallback(async () => {
    try {
      const response = await getHistory();
      setHistory(response.data.data);
    } catch (error) {
      console.error('Error loading history:', error);
      toast.error('Failed to load history');
    }
  }, []);

  const loadNewPuzzle = useCallback(async (selectedDifficulty) => {
    try {
      setIsLoading(true);
      const response = await getPuzzle(selectedDifficulty);
      const { puzzle } = response.data.data;
      
      setBoard(puzzle);
      setOriginalBoard(puzzle.map(row => [...row]));
      setErrors([]);
      setIsSolved(false);
      setMoves(0);
      setDifficulty(selectedDifficulty);
      
      toast.success(`New ${selectedDifficulty} puzzle loaded!`);
      await loadHistory();
    } catch (error) {
      console.error('Error loading puzzle:', error);
      toast.error('Failed to load puzzle');
    } finally {
      setIsLoading(false);
    }
  }, [loadHistory]);

  const validateCurrentBoard = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await validateBoard(board);
      const { isValid, isSolved: solved, errors: validationErrors } = response.data.data;
      
      setErrors(validationErrors);
      setIsSolved(solved);
      
      if (solved) {
        toast.success('🎉 Congratulations! Puzzle solved correctly!');
      } else if (!isValid) {
        toast.error('❌ Invalid placement detected');
      } else {
        toast.info('✓ Board is valid so far');
      }
    } catch (error) {
      console.error('Error validating board:', error);
      toast.error('Failed to validate board');
    } finally {
      setIsLoading(false);
    }
  }, [board]);

  const solveCurrentPuzzle = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await solvePuzzle(board);
      const { solution } = response.data.data;
      
      setBoard(solution);
      setIsSolved(true);
      setErrors([]);
      toast.success('Puzzle solved!');
    } catch (error) {
      console.error('Error solving puzzle:', error);
      toast.error('Failed to solve puzzle');
    } finally {
      setIsLoading(false);
    }
  }, [board]);

  const resetBoard = useCallback(() => {
    if (originalBoard) {
      setBoard(originalBoard.map(row => [...row]));
      setErrors([]);
      setIsSolved(false);
      setMoves(0);
      toast.info('Board reset to original');
    }
  }, [originalBoard]);

  const handleCellChange = useCallback((row, col, value) => {
    if (originalBoard && originalBoard[row][col] !== 0) {
      toast.warning('Cannot modify original puzzle numbers');
      return;
    }

    const num = parseInt(value);
    if (isNaN(num) || num < 1 || num > 9) {
      if (value === '') {
        const newBoard = [...board];
        newBoard[row][col] = 0;
        setBoard(newBoard);
        setMoves(prev => prev + 1);
      }
      return;
    }

    const newBoard = [...board];
    newBoard[row][col] = num;
    setBoard(newBoard);
    setMoves(prev => prev + 1);
    
    setErrors(prev => prev.filter(error => 
      !(error.row === row && error.col === col)
    ));
  }, [board, originalBoard]);

  const isCellOriginal = useCallback((row, col) => {
    return originalBoard && originalBoard[row][col] !== 0;
  }, [originalBoard]);

  const isCellInError = useCallback((row, col) => {
    return errors.some(error => error.row === row && error.col === col);
  }, [errors]);

  const loadFromHistory = useCallback((puzzle) => {
    setBoard(puzzle.puzzle);
    setOriginalBoard(puzzle.puzzle.map(row => [...row]));
    setErrors([]);
    setIsSolved(puzzle.isSolved);
    setDifficulty(puzzle.difficulty);
    setMoves(0);
    toast.info('Loaded from history');
  }, []);

  useEffect(() => {
    loadNewPuzzle('medium');
  }, [loadNewPuzzle]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isSolved) {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [isSolved, startTime]);

  return {
    board,
    originalBoard,
    errors,
    isSolved,
    isLoading,
    difficulty,
    history,
    moves,
    elapsedTime,
    loadNewPuzzle,
    validateCurrentBoard,
    solveCurrentPuzzle,
    resetBoard,
    handleCellChange,
    isCellOriginal,
    isCellInError,
    loadFromHistory
  };
};