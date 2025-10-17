export default function GameWin({ onQuit, onNextLevel }) {
  return (
    <div className="game-win">
      <h2>You Won!</h2>
      <div className="buttons">
        <button onClick={onQuit}>Quit</button>
        <button onClick={onNextLevel}>Keep Playing</button>
      </div>
    </div>
  );
}
