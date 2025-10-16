import { useEffect, useState } from "react";
import CardGrid from "./compounds/Cards";
import Scores from "./compounds/Scores";
import GameStart from "./compounds/GameStart";
import "./App.css";

function App() {
  const generateArray = (length) => {
    const cards = [];
    for (let i = 0; i < length; i++) {
      const randomNum = Math.floor(Math.random() * 599);
      cards.push(randomNum);
    }
    return cards;
  };

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState("easy");
  const [apiUrl, setApiUrl] = useState(
    "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(4)
  );

  const [gameStarted, setGameStarted] = useState(false);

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
  }, [apiUrl, gameStarted]);

  const handleGameStart = () => {
    setCards([]);
    if (selected === "medium") {
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(12)
      );
    } else if (selected === "hard") {
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(18)
      );
    } else
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(4)
      );

    setGameStarted(true);
  };

  return (
    <>
      {!gameStarted ? (
        <GameStart
          selected={selected}
          setSelected={setSelected}
          handleGameStart={handleGameStart}
        />
      ) : (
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
      )}
    </>
  );
}

export default App;
