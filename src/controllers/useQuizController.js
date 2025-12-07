import { useState } from "react";
import { categories } from "../data/slangData.js";

export function useQuizController(onResetToCategories) {
  const [currentCategoryId, setCurrentCategoryId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const currentCategory = categories.find(
    (c) => c.id === currentCategoryId
  );
  const currentQuestion =
    currentCategory?.questions[currentIndex] ?? null;

  const selectCategory = (categoryId) => {
    setCurrentCategoryId(categoryId);
    setCurrentIndex(0);
    setScore(0);
  };

  const answerQuestion = (optionId) => {
    if (!currentQuestion) return { correct: false };
    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    return { correct: isCorrect, question: currentQuestion };
  };

  const nextQuestion = () => {
    if (!currentCategory) return;
    const next = currentIndex + 1;
    if (next >= currentCategory.questions.length) {
      // Finished category
      onResetToCategories?.();
      setCurrentCategoryId(null);
      setCurrentIndex(0);
    } else {
      setCurrentIndex(next);
    }
  };

  return {
    categories,
    currentCategory,
    currentQuestion,
    currentIndex,
    score,
    totalQuestions: currentCategory?.questions.length ?? 0,
    selectCategory,
    answerQuestion,
    nextQuestion,
  };
}
