import React from "react";

function QuizCategoryScreen({ quizController, onSelectCategory }) {
  const { categories, selectCategory } = quizController;

  const handleClick = (id) => {
    selectCategory(id);
    onSelectCategory();
  };

  return (
    <section className="card">
      <h2>Select a category</h2>
      <div className="button-grid">
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => handleClick(cat.id)}>
            {cat.name}
          </button>
        ))}
      </div>
      <p className="help-text">
        After you answer, a dialog will explain the locution, illocution, and
        how context shapes the speech act.
      </p>
    </section>
  );
}

export default QuizCategoryScreen;
