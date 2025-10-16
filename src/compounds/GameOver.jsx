export default function GameOver({ onRestart }) {
  return (
    <div className="gameOverContainer">
      <h2>You lost the game!</h2>
      <button onClick={onRestart}>Play again</button>
    </div>
  );
}
