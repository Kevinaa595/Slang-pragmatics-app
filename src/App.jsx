import React, { useState } from "react";
import HomeScreen from "./components/HomeScreen.jsx";
import QuizCategoryScreen from "./components/QuizCategoryScreen.jsx";
import QuizQuestionScreen from "./components/QuizQuestionScreen.jsx";
import JeopardyEntryScreen from "./components/JeopardyEntryScreen.jsx";
import JeopardyBoardScreen from "./components/JeopardyBoardScreen.jsx";
import JeopardyQuestionScreen from "./components/JeopardyQuestionScreen.jsx";
import GlossaryScreen from "./components/GlossaryScreen.jsx";
import { useQuizController } from "./controllers/useQuizController.js";
import { useJeopardyController } from "./controllers/useJeopardyController.js";

export const SCREENS = {
  HOME: "HOME",
  QUIZ_CATEGORY: "QUIZ_CATEGORY",
  QUIZ_QUESTION: "QUIZ_QUESTION",
  JEOPARDY_ENTRY: "JEOPARDY_ENTRY",
  JEOPARDY_BOARD: "JEOPARDY_BOARD",
  JEOPARDY_QUESTION: "JEOPARDY_QUESTION",
  GLOSSARY: "GLOSSARY",
};

function App() {
  const [activeScreen, setActiveScreen] = useState(SCREENS.HOME);

  const quizController = useQuizController(() =>
    setActiveScreen(SCREENS.QUIZ_CATEGORY)
  );
  const jeopardyController = useJeopardyController();

  const goHome = () => setActiveScreen(SCREENS.HOME);

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>The Pragmatics of Gen Z Slang</h1>
        <p className="subtitle">
          A game about locution, illocution, and slang in context.
        </p>
        <button className="link-button" onClick={goHome}>
          ⟵ Home
        </button>
      </header>

      <main className="app-main">
        {activeScreen === SCREENS.HOME && (
          <HomeScreen
            onStartQuiz={() => setActiveScreen(SCREENS.QUIZ_CATEGORY)}
            onStartJeopardy={() => setActiveScreen(SCREENS.JEOPARDY_ENTRY)}
            onOpenGlossary={() => setActiveScreen(SCREENS.GLOSSARY)}
          />
        )}

        {activeScreen === SCREENS.QUIZ_CATEGORY && (
          <QuizCategoryScreen
            quizController={quizController}
            onSelectCategory={() => setActiveScreen(SCREENS.QUIZ_QUESTION)}
          />
        )}

        {activeScreen === SCREENS.QUIZ_QUESTION && (
          <QuizQuestionScreen
            quizController={quizController}
            onQuizFinished={goHome}
          />
        )}

        {activeScreen === SCREENS.JEOPARDY_ENTRY && (
          <JeopardyEntryScreen
            jeopardyController={jeopardyController}
            onStart={() => setActiveScreen(SCREENS.JEOPARDY_BOARD)}
          />
        )}

        {activeScreen === SCREENS.JEOPARDY_BOARD && (
          <JeopardyBoardScreen
            jeopardyController={jeopardyController}
            onOpenQuestion={() => setActiveScreen(SCREENS.JEOPARDY_QUESTION)}
          />
        )}

        {activeScreen === SCREENS.JEOPARDY_QUESTION && (
          <JeopardyQuestionScreen
            jeopardyController={jeopardyController}
            onClose={() => setActiveScreen(SCREENS.JEOPARDY_BOARD)}
          />
        )}

        {activeScreen === SCREENS.GLOSSARY && <GlossaryScreen />}
      </main>

      <footer className="app-footer">
        <small>
          LING 230 Final Project – Pragmatics & Speech Acts – Built with React
        </small>
      </footer>
    </div>
  );
}

export default App;
