function Card({
  card,
  cards,
  setCards,
  score,
  setScore,
  bestScore,
  setBestScore,
  shuffleArray,
}) {
  const handleClick = () => {
    if (card.clicked) {
      if (score > bestScore) setBestScore(score);
      setScore(0);
      return console.log("this card has already been clicked");
    }
    setCards((prevCards) =>
      prevCards.map((c) => (c.id === card.id ? { ...c, clicked: true } : c))
    );
    setScore(score + 1);
    shuffleArray(cards);
  };
  return (
    <div className="card" onClick={handleClick}>
      {card.id}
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
}) {
  const shuffleArray = (cards) => {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setCards(shuffled);
  };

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
            shuffleArray={() => shuffleArray(cards)}
          />
        );
      })}
    </div>
  );
}
