const BOARD_SIZE = 9;
const SUB_GRID_SIZE = 3;

// Helper function to shuffle an array
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Check if a number can be placed in a specific cell
const isValidPlacement = (board, row, col, num) => {
  // Check row
  for (let x = 0; x < BOARD_SIZE; x++) {
    if (board[row][x] === num) return false;
  }
  
  // Check column
  for (let x = 0; x < BOARD_SIZE; x++) {
    if (board[x][col] === num) return false;
  }
  
  // Check 3x3 sub-grid
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  
  for (let i = 0; i < SUB_GRID_SIZE; i++) {
    for (let j = 0; j < SUB_GRID_SIZE; j++) {
      if (board[startRow + i][startCol + j] === num) {
        return false;
      }
    }
  }
  
  return true;
};

// Find empty cell in the board
const findEmptyCell = (board) => {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] === 0) {
        return [row, col];
      }
    }
  }
  return null;
};

// Solve Sudoku using backtracking
const solveSudoku = (board) => {
  const emptyCell = findEmptyCell(board);
  if (!emptyCell) {
    return board;
  }
  
  const [row, col] = emptyCell;
  
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(board, row, col, num)) {
      board[row][col] = num;
      
      if (solveSudoku(board)) {
        return board;
      }
      
      board[row][col] = 0;
    }
  }
  
  return null;
};

// Fill diagonal sub-grids
const fillDiagonalSubGrid = (board, row, col) => {
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  let index = 0;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      board[row + i][col + j] = numbers[index];
      index++;
    }
  }
};

// Validate if a board is valid according to Sudoku rules
export const validateBoard = (board) => {
  const errors = [];
  
  // Check rows
  for (let row = 0; row < BOARD_SIZE; row++) {
    const rowSet = new Set();
    for (let col = 0; col < BOARD_SIZE; col++) {
      const value = board[row][col];
      if (value !== 0) {
        if (rowSet.has(value)) {
          errors.push({ row, col, message: `Duplicate ${value} in row ${row + 1}` });
        }
        rowSet.add(value);
      }
    }
  }
  
  // Check columns
  for (let col = 0; col < BOARD_SIZE; col++) {
    const colSet = new Set();
    for (let row = 0; row < BOARD_SIZE; row++) {
      const value = board[row][col];
      if (value !== 0) {
        if (colSet.has(value)) {
          errors.push({ row, col, message: `Duplicate ${value} in column ${col + 1}` });
        }
        colSet.add(value);
      }
    }
  }
  
  // Check 3x3 sub-grids
  for (let gridRow = 0; gridRow < SUB_GRID_SIZE; gridRow++) {
    for (let gridCol = 0; gridCol < SUB_GRID_SIZE; gridCol++) {
      const subGridSet = new Set();
      const startRow = gridRow * SUB_GRID_SIZE;
      const startCol = gridCol * SUB_GRID_SIZE;
      
      for (let row = startRow; row < startRow + SUB_GRID_SIZE; row++) {
        for (let col = startCol; col < startCol + SUB_GRID_SIZE; col++) {
          const value = board[row][col];
          if (value !== 0) {
            if (subGridSet.has(value)) {
              errors.push({ 
                row, 
                col, 
                message: `Duplicate ${value} in sub-grid (${gridRow + 1}, ${gridCol + 1})` 
              });
            }
            subGridSet.add(value);
          }
        }
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Check if puzzle is completely solved
export const isBoardSolved = (board) => {
  const validation = validateBoard(board);
  if (!validation.isValid) return false;
  
  // Check if all cells are filled
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] === 0) {
        return false;
      }
    }
  }
  
  return true;
};

// Generate a new Sudoku puzzle
export const generatePuzzle = (difficulty = 'medium') => {
  // Create an empty board
  const board = Array(BOARD_SIZE).fill().map(() => Array(BOARD_SIZE).fill(0));
  
  // Fill diagonal sub-grids (they are independent)
  for (let i = 0; i < BOARD_SIZE; i += 3) {
    fillDiagonalSubGrid(board, i, i);
  }
  
  // Solve the complete board
  solveSudoku(board);
  
  // Create a copy for the puzzle
  const puzzle = board.map(row => [...row]);
  
  // Remove numbers based on difficulty
  const cellsToRemove = {
    easy: 30,
    medium: 40,
    hard: 50,
    expert: 55
  };
  
  const removeCount = cellsToRemove[difficulty] || 40;
  
  for (let i = 0; i < removeCount; i++) {
    let row, col;
    do {
      row = Math.floor(Math.random() * BOARD_SIZE);
      col = Math.floor(Math.random() * BOARD_SIZE);
    } while (puzzle[row][col] === 0);
    
    puzzle[row][col] = 0;
  }
  
  return {
    puzzle,
    solution: board,
    difficulty
  };
};

// Export the solve function
export { solveSudoku };