import React from "react";

function ExplanationDialog({ question, wasCorrect, onNext }) {
  if (!question) return null;

  return (
    <div className="dialog-backdrop">
      <div className="dialog">
        <h3>{wasCorrect ? "Correct! 🎉" : "Not quite…"}</h3>
        <p>
          <strong>Term:</strong> {question.term}
        </p>
        <p>
          <strong>Utterance:</strong>
        </p>
        <pre className="utterance-block">{question.utterance}</pre>

        <p>
          <strong>Locution:</strong> {question.locution}
        </p>
        <p>
          <strong>Illocutionary force:</strong> {question.illocution}
        </p>
        <p>
          <strong>Speech act type:</strong> {question.speechActType}
        </p>
        <p>
          <strong>Pragmatic notes:</strong> {question.contextNotes}
        </p>

        <button onClick={onNext}>Next</button>
      </div>
    </div>
  );
}

export default ExplanationDialog;
