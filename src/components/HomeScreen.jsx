import React from "react";

function HomeScreen({ onStartQuiz, onStartJeopardy, onOpenGlossary }) {
  return (
    <section className="card">
      <h2>Home</h2>
      <p>
        Choose a mode to explore how slang works as a speech act in context.
      </p>
      <div className="button-row">
        <button onClick={onStartQuiz}>Quiz Mode</button>
        <button onClick={onStartJeopardy}>Jeopardy Mode</button>
        <button onClick={onOpenGlossary}>Glossary</button>
      </div>
      <p className="help-text">
        Each question will show a short dialogue with slang. Your job is to
        infer the intended meaning, then see the locution and illocution
        explained.
      </p>
    </section>
  );
}

export default HomeScreen;
