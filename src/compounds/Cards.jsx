function Card({ card, setCards }) {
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

export default function CardGrid({ cards, setCards }) {
  return (
    <div className="cardGrid">
      {cards.map((card) => {
        return <Card key={card.id} card={card} setCards={setCards} />;
      })}
    </div>
  );
}
