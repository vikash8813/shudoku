import React, { useMemo } from 'react';
import { FaCheckCircle, FaTimesCircle, FaUndo, FaPlay, FaHistory, FaClock, FaExchangeAlt, FaTrophy } from 'react-icons/fa';
import { useSudoku } from '../hooks/useSudoku';
import '../styles/SudokuGrid.css';

const SudokuGrid = () => {
  const {
    board,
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
  } = useSudoku();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSubGridClass = (row, col) => {
    const subGridRow = Math.floor(row / 3);
    const subGridCol = Math.floor(col / 3);
    return (subGridRow + subGridCol) % 2 === 0 ? 'subgrid-0' : 'subgrid-1';
  };

  const filledCount = useMemo(() => {
    return board.flat().filter(cell => cell !== 0).length;
  }, [board]);

  const errorCount = errors.length;

  const getStatusPanelClass = () => {
    if (isSolved) return 'solved';
    if (errorCount > 0) return 'error';
    return 'info';
  };

  const getStatusTextClass = () => {
    if (isSolved) return 'solved';
    if (errorCount > 0) return 'error';
    return 'info';
  };

  const getStatusMessage = () => {
    if (isSolved) return '🎉 Puzzle Solved! Congratulations!';
    if (errorCount > 0) return `❌ ${errorCount} error${errorCount !== 1 ? 's' : ''} detected`;
    return 'Fill in the numbers following Sudoku rules';
  };

  if (isLoading && !board.some(row => row.some(cell => cell !== 0))) {
    return (
      <div className="loading-overlay">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="sudoku-container">
      <h1 className="sudoku-title">Smart Sudoku Solver</h1>
      <p className="sudoku-subtitle">Complete the puzzle following Sudoku rules</p>
      
      <div className="difficulty-selector">
        {['easy', 'medium', 'hard', 'expert'].map(level => (
          <button
            key={level}
            className={`difficulty-btn ${difficulty === level ? 'active' : ''}`}
            onClick={() => loadNewPuzzle(level)}
            disabled={isLoading}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      <div className="sudoku-grid">
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const cellClasses = [
              'grid-cell',
              getSubGridClass(rowIndex, colIndex),
              isCellOriginal(rowIndex, colIndex) ? 'original' : '',
              isCellInError(rowIndex, colIndex) ? 'error' : ''
            ].filter(Boolean).join(' ');

            return (
              <input
                key={`${rowIndex}-${colIndex}`}
                className={cellClasses}
                type="text"
                value={cell === 0 ? '' : cell}
                onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                disabled={isCellOriginal(rowIndex, colIndex) || isLoading || isSolved}
                maxLength="1"
                inputMode="numeric"
              />
            );
          })
        )}
      </div>

      <div className="controls">
        <button
          className="control-btn validate-btn"
          onClick={validateCurrentBoard}
          disabled={isLoading || isSolved}
        >
          <FaCheckCircle /> Validate
        </button>
        
        <button
          className="control-btn solve-btn"
          onClick={solveCurrentPuzzle}
          disabled={isLoading || isSolved}
        >
          <FaPlay /> Solve Puzzle
        </button>
        
        <button
          className="control-btn reset-btn"
          onClick={resetBoard}
          disabled={isLoading}
        >
          <FaUndo /> Reset Board
        </button>
        
        <button
          className="control-btn new-puzzle-btn"
          onClick={() => loadNewPuzzle(difficulty)}
          disabled={isLoading}
        >
          <FaExchangeAlt /> New Puzzle
        </button>
      </div>

      <div className={`status-panel ${getStatusPanelClass()}`}>
        {isSolved ? (
          <FaCheckCircle color="#155724" size={24} />
        ) : errorCount > 0 ? (
          <FaTimesCircle color="#721c24" size={24} />
        ) : null}
        <p className={`status-text ${getStatusTextClass()}`}>
          {getStatusMessage()}
        </p>
      </div>

      <div className="stats-panel">
        <div className="stat-card">
          <div className="stat-value">{moves}</div>
          <div className="stat-label">
            <FaExchangeAlt /> Moves
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{formatTime(elapsedTime)}</div>
          <div className="stat-label">
            <FaClock /> Time
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{filledCount}/81</div>
          <div className="stat-label">
            <FaTrophy /> Progress
          </div>
        </div>
      </div>

      {history.length > 0 && (
        <div className="history-panel">
          <h3 className="history-title">
            <FaHistory /> Puzzle History
          </h3>
          <div className="history-grid">
            {history.map((item, index) => (
              <div
                key={index}
                className="history-item"
                onClick={() => !isLoading && loadFromHistory(item)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && loadFromHistory(item)}
              >
                <div className="history-difficulty">
                  {item.difficulty.toUpperCase()}
                </div>
                <div className="history-date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
                <div className="history-filled">
                  {item.puzzle.flat().filter(cell => cell !== 0).length}/81 filled
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SudokuGrid;