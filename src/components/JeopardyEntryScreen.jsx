import React, { useState } from "react";

function JeopardyEntryScreen({ jeopardyController, onStart }) {
  const [name, setName] = useState("");

  const handleStart = () => {
    jeopardyController.startGame(name);
    onStart();
  };

  return (
    <section className="card">
      <h2>Jeopardy Mode</h2>
      <p>Enter a name for the scoreboard, then play.</p>
      <input
        className="text-input"
        type="text"
        placeholder="Your name (optional)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleStart}>Start Game</button>
    </section>
  );
}

export default JeopardyEntryScreen;
