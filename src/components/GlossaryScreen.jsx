import React from "react";
import { allQuestions } from "../data/slangData.js";

function GlossaryScreen() {
  return (
    <section className="card">
      <h2>Slang Glossary</h2>
      <p>
        Quick reference for the terms used in the game. Meanings here are
        simplified; the game dialog shows richer pragmatic context.
      </p>
      <div className="glossary-list">
        {allQuestions.map((q) => (
          <div key={`${q.categoryId}-${q.id}`} className="glossary-item">
            <div className="glossary-term">
              <strong>{q.term}</strong>{" "}
              <span className="glossary-category">({q.categoryName})</span>
            </div>
            <div className="glossary-definition">{q.shortDefinition}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GlossaryScreen;
