export default function Scores({ score, bestScore }) {
  return (
    <div className="scores">
      <h3 className="score">Score: {score}</h3>
      <h3 className="bestScore">High score: {bestScore}</h3>
    </div>
  );
}
