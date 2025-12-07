import React, { useState } from "react";
import ExplanationDialog from "./ExplanationDialog.jsx";

function QuizQuestionScreen({ quizController, onQuizFinished }) {
  const { currentCategory, currentQuestion, currentIndex, answerQuestion, nextQuestion,totalQuestions,  } =
    quizController;
  const [dialogInfo, setDialogInfo] = useState(null);

  if (!currentCategory || !currentQuestion) {
    return (
      <section className="card">
        <h2>No category selected</h2>
        <button onClick={onQuizFinished}>Back to Home</button>
      </section>
    );
  }

  const handleAnswer = (optionId) => {
    const result = answerQuestion(optionId);
    setDialogInfo({ wasCorrect: result.correct, question: result.question });
  };

  const handleNext = () => {
    setDialogInfo(null);
    const isLast =
      currentIndex + 1 >= currentCategory.questions.length;
    if (isLast) {
      onQuizFinished();
    } else {
      nextQuestion();
    }
  };

  return (
    <section className="card">
      <h2>
        {currentCategory.name} – Question {currentIndex + 1}
      </h2>
      <p className="quiz-progress">
      Question {currentIndex + 1} of {totalQuestions}
      </p>

      <p>
        <strong>Read the dialogue and choose the best interpretation of the slang.</strong>
      </p>
      <pre className="utterance-block">{currentQuestion.utterance}</pre>

      <div className="button-grid">
        {currentQuestion.options.map((opt) => (
          <button key={opt.id} onClick={() => handleAnswer(opt.id)}>
            {opt.id}. {opt.text}
          </button>
        ))}
      </div>

      {dialogInfo && (
        <ExplanationDialog
          question={dialogInfo.question}
          wasCorrect={dialogInfo.wasCorrect}
          onNext={handleNext}
        />
      )}
    </section>
  );
}

export default QuizQuestionScreen;
