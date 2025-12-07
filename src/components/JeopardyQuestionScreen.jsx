import React, { useState } from "react";
import ExplanationDialog from "./ExplanationDialog.jsx";

function JeopardyQuestionScreen({ jeopardyController, onClose }) {
  const { activeCell, answerJeopardy, closeActiveCell, score } =
    jeopardyController;
  const [dialogInfo, setDialogInfo] = useState(null);

  if (!activeCell) {
    return (
      <section className="card">
        <h2>No question selected</h2>
        <button onClick={onClose}>Back to Board</button>
      </section>
    );
  }

  const { question, value } = activeCell;

  const handleAnswer = (optionId) => {
    const result = answerJeopardy(optionId);
    setDialogInfo({ wasCorrect: result.correct, question: result.question });
  };

  const handleNext = () => {
    setDialogInfo(null);
    closeActiveCell();
    onClose();
  };

  return (
    <section className="card">
      <h2>
        For {value} points – interpret the slang
      </h2>
      <p>Current score: {score}</p>
      <pre className="utterance-block">{question.utterance}</pre>

      <div className="button-grid">
        {question.options.map((opt) => (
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

export default JeopardyQuestionScreen;
