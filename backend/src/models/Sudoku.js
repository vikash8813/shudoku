import mongoose from 'mongoose';

const sudokuSchema = new mongoose.Schema({
  puzzle: {
    type: [[Number]],
    required: true,
    validate: {
      validator: function(arr) {
        return arr.length === 9 && arr.every(row => row.length === 9);
      },
      message: 'Puzzle must be a 9x9 grid'
    }
  },
  solution: {
    type: [[Number]],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard', 'expert'],
    default: 'medium'
  },
  isSolved: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Option 1: Using async/await (no next parameter needed)
sudokuSchema.pre('save', async function() {
  this.updatedAt = Date.now();
});

// Option 2: Using callback (make sure next is defined)
sudokuSchema.pre('save', function(next) {
  if (typeof next === 'function') {
    this.updatedAt = Date.now();
    next();
  }
});

export const Sudoku = mongoose.model('Sudoku', sudokuSchema);