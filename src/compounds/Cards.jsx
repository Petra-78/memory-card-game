function Card({ card, setCards, score, setScore }) {
  const handleClick = () => {
    if (card.clicked) return console.log("this card has already been clicked");
    setCards((prevCards) =>
      prevCards.map((c) => (c.id === card.id ? { ...c, clicked: true } : c))
    );
    setScore(score + 1);
  };
  return (
    <div className="card" onClick={handleClick}>
      Meow
    </div>
  );
}

export default function CardGrid({ cards, setCards, score, setScore }) {
  return (
    <div className="cardGrid">
      {cards.map((card) => {
        return (
          <Card
            key={card.id}
            card={card}
            setCards={setCards}
            score={score}
            setScore={setScore}
          />
        );
      })}
    </div>
  );
}
