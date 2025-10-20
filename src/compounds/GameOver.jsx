import "../styles/Popups.css";
import "../styles/GameOver.css";

export default function GameOver({ allTimeScore, bestScore, onRestart }) {
  return (
    <div className="gameOverContainer">
      <h2>You lost the game!</h2>
      <h3>Score: {allTimeScore}</h3>
      <h3>High score: {bestScore}</h3>
      <button onClick={onRestart}>Play again</button>
    </div>
  );
}
