import { useState } from "react";
import { categories } from "../data/slangData.js";

// Jeopardy values (5 questions per category)
const CELL_VALUES = [100, 200, 300, 400, 500];

export function useJeopardyController() {
  const [playerName, setPlayerName] = useState("");
  const [score, setScore] = useState(0);
  const [activeCell, setActiveCell] = useState(null); // {categoryId, value, question}
  const [usedCells, setUsedCells] = useState({}); // key: categoryId-value

  // BUILD 5-CELL BOARD FOR EACH CATEGORY
  const boardColumns = categories.map((cat) => {
    // Shuffle questions so each game is different
    const shuffled = [...cat.questions].sort(() => Math.random() - 0.5);

    return {
      id: cat.id,
      name: cat.name,
      cells: CELL_VALUES.map((value, idx) => ({
        value,
        question: shuffled[idx % shuffled.length], // safely pull first 5
      })),
    };
  });

  const startGame = (name) => {
    setPlayerName(name || "Guest");
    setScore(0);
    setUsedCells({});
    setActiveCell(null);
  };

  const openCell = (categoryId, value, question) => {
    const key = `${categoryId}-${value}`;
    if (usedCells[key]) return; // already played
    setActiveCell({ categoryId, value, question, key });
  };

  const answerJeopardy = (optionId) => {
    if (!activeCell) return { correct: false };

    const isCorrect = optionId === activeCell.question.correctOptionId;

    setUsedCells((prev) => ({ ...prev, [activeCell.key]: true }));
    setScore((s) => s + (isCorrect ? activeCell.value : -activeCell.value));

    return { correct: isCorrect, question: activeCell.question };
  };

  const closeActiveCell = () => setActiveCell(null);

  const remainingCells = Object.keys(usedCells).length;

  return {
    playerName,
    score,
    boardColumns,
    activeCell,
    startGame,
    openCell,
    answerJeopardy,
    closeActiveCell,
    usedCells,
    remainingCells,
  };
}
