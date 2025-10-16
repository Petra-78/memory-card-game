function Card({ card, setCards }) {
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
