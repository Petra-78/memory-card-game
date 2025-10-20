import "../styles/Popups.css";
import "../styles/GameWin.css";

export default function GameWin({
  allTimeScore,
  bestScore,
  onQuit,
  onNextLevel,
}) {
  return (
    <div className="gameWinContainer">
      <h2>You Won!</h2>
      <h3>Score: {allTimeScore}</h3>
      <h3>High score: {bestScore}</h3>
      <div className="buttons">
        <button onClick={onQuit}>Quit</button>
        <button onClick={onNextLevel}>Keep Playing</button>
      </div>
    </div>
  );
}
