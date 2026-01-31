# AI_PROMPTS.md

This file documents the AI prompts used during development of the **Smart Sudoku Solver & Validator** assignment.

---

## 1. Planning & Architecture

- Design a high-level architecture for a Smart Sudoku Solver using React, Node.js, Express, and MongoDB, focusing on validation logic and state management.
- Suggest a clean folder structure and core data models/state variables required for a Sudoku solver.

---

## 2. Problem Solving & Algorithm Design

- Break down the Sudoku problem into smaller logical steps suitable for implementation.
- Explain the core constraints of Sudoku and how they translate into algorithmic validation rules.
- Design an efficient approach to validate rows, columns, and 3×3 sub-grids.
- Explain how to detect an invalid move in constant or near-constant time.
- Describe how to determine when a Sudoku puzzle is fully and correctly solved.

---

## 3. Backend – Sudoku Puzzle API

- Create an Express.js API that generates and returns a valid 9×9 Sudoku puzzle.
- Extend the Sudoku API to support difficulty levels (easy, medium, hard) and explain the logic behind them.

---

## 4. Frontend – Sudoku Grid UI

- Build a React component that renders a 9×9 Sudoku grid with pre-filled read-only cells and editable empty cells.
- Restrict input to numbers 1–9 and visually distinguish fixed cells from user-input cells.

---

## 5. State Management & Reset

- Implement React state to track both the original Sudoku board and the current board, including reset functionality.
- Explain best practices for managing and updating a 2D grid state efficiently in React.

---

## 6. Sudoku Validation Engine

- Implement Sudoku validation logic to detect duplicates in rows, columns, and 3×3 sub-grids.
- Combine all validation checks into a single reusable validation engine using clean code principles.

---

## 7. Visual Feedback & Completion Detection

- Highlight invalid Sudoku cells in real time using conditional styling in React.
- Detect when the Sudoku puzzle is fully and correctly solved and display a success state.

---

## 8. Optimization & Final Polish

- Optimize Sudoku validation to avoid unnecessary re-computation and re-renders.
- Suggest UI and UX improvements to make the Sudoku assignment interview-ready.
