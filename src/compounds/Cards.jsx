function Card({
  card,
  cards,
  setCards,
  score,
  setScore,
  bestScore,
  setBestScore,
  setIsGameOver,
  setIsGameWon,
}) {
  const handleClick = () => {
    if (card.clicked) {
      if (score > bestScore) setBestScore(score);
      setScore(0);
      setIsGameOver(true);
      return;
    }

    const newScore = score + 1;
    setScore(newScore);

    if (newScore === cards.length) {
      setIsGameWon(true);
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
