export default function Scores({ allTimeScore, bestScore }) {
  return (
    <div className="scores">
      <h3 className="score">Score: {allTimeScore}</h3>
      <h3 className="bestScore">High score: {bestScore}</h3>
    </div>
  );
}
