import "../styles/Popups.css";

export default function GameStart({ selected, setSelected, handleGameStart }) {
  return (
    <div className="gameStartContainer">
      <div className="selectDifficulty">
        <label>
          <input
            type="radio"
            name="choice"
            value="easy"
            checked={selected === "easy"}
            onChange={() => setSelected("easy")}
          />
          Easy
        </label>

        <label>
          <input
            type="radio"
            name="choice"
            value="medium"
            checked={selected === "medium"}
            onChange={() => setSelected("medium")}
          />
          Medium
        </label>
        <label>
          <input
            type="radio"
            name="choice"
            value="hard"
            checked={selected === "hard"}
            onChange={() => setSelected("hard")}
          />
          Hard
        </label>
      </div>
      <button type="button" onClick={() => handleGameStart(selected)}>
        Start game
      </button>
    </div>
  );
}
