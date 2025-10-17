import "../styles/Cards.css";

function Card({
  card,
  cards,
  setCards,
  score,
  setScore,
  allTimeScore,
  setAllTimeScore,
  bestScore,
  setBestScore,
  setIsGameOver,
  setIsGameWon,
}) {
  const handleClick = () => {
    if (card.clicked) {
      if (allTimeScore > bestScore) setBestScore(allTimeScore);
      setScore(0);
      setIsGameOver(true);
      return;
    }

    const newScore = score + 1;
    setScore(newScore);
    setAllTimeScore((prev) => prev + 1);

    if (newScore === cards.length) {
      if (allTimeScore > bestScore) setBestScore(allTimeScore + 1);
      setIsGameWon(true);
      return;
    }

    setCards((prev) => {
      const updated = prev.map((c) =>
        c.id === card.id ? { ...c, clicked: true } : c
      );

      const shuffled = [...updated];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      return shuffled;
    });
  };

  return (
    <div className="card" onClick={handleClick}>
      <img src={card.image} alt={card.name} />
      <p>{card.name}</p>
    </div>
  );
}

export default function CardGrid({
  cards,
  setCards,
  score,
  setScore,
  allTimeScore,
  setAllTimeScore,
  bestScore,
  setBestScore,
  setIsGameOver,
  setIsGameWon,
}) {
  return (
    <div className="cardGrid">
      {cards.map((card) => {
        return (
          <Card
            key={card.id}
            card={card}
            cards={cards}
            setCards={setCards}
            score={score}
            setScore={setScore}
            allTimeScore={allTimeScore}
            setAllTimeScore={setAllTimeScore}
            bestScore={bestScore}
            setBestScore={setBestScore}
            setIsGameOver={setIsGameOver}
            setIsGameWon={setIsGameWon}
          />
        );
      })}
    </div>
  );
}
