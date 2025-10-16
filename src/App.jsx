import { useEffect, useState } from "react";
import CardGrid from "./compounds/Cards";
import Scores from "./compounds/Scores";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);

  const apiUrl = "https://bobsburgers-api.herokuapp.com/characters/[1,2,3,4]";

  useEffect(() => {
    async function getData() {
      try {
        const responde = await fetch(apiUrl);
        const characters = await responde.json();

        const cardsWithImages = characters.map((char) => ({
          id: char.id,
          name: char.name,
          image: char.image,
          clicked: false,
        }));

        setCards(cardsWithImages);
      } catch (err) {
        console.log(err);
      }
    }
    getData();
  }, []);

  return (
    <>
      <Scores score={score} bestScore={bestScore} />
      <CardGrid
        cards={cards}
        setCards={setCards}
        score={score}
        setScore={setScore}
        bestScore={bestScore}
        setBestScore={setBestScore}
      />
    </>
  );
}

export default App;
