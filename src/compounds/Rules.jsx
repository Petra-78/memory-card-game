import "../styles/Rules.css";

export default function Rules({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="rulesContainer" onClick={(e) => e.stopPropagation()}>
        <h2>Game rules</h2>
        <p>Don't click the same cards twice!</p>
        <p>Each time you click a new card, you get a point.</p>
        <p>If you click a card twice, you lose the game.</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
