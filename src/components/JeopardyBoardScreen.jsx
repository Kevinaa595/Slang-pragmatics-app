import React from "react";

function JeopardyBoardScreen({ jeopardyController, onOpenQuestion }) {
  const { boardColumns, openCell, usedCells, playerName, score } =
    jeopardyController;

  const handleClick = (colId, value, question) => {
    openCell(colId, value, question);
    onOpenQuestion();
  };

  return (
    <section className="card">
      <h2>Jeopardy Board</h2>
      <p>
        Player: <strong>{playerName || "Guest"}</strong> | Score:{" "}
        <strong>{score}</strong>
      </p>
      <div className="jeopardy-grid">
        {boardColumns.map((col) => (
          <div key={col.id} className="jeopardy-column">
            <div className="jeopardy-column-title">{col.name}</div>
            {col.cells.map((cell) => {
              const key = `${col.id}-${cell.value}`;
              const used = usedCells[key];
              return (
                <button
                  key={key}
                  className={`jeopardy-cell ${used ? "used" : ""}`}
                  disabled={used}
                  onClick={() =>
                    handleClick(col.id, cell.value, cell.question)
                  }
                >
                  {used ? "✓" : cell.value}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

export default JeopardyBoardScreen;
