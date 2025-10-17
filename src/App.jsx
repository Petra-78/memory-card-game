import { useEffect, useState } from "react";
import CardGrid from "./compounds/Cards";
import Scores from "./compounds/Scores";
import GameStart from "./compounds/GameStart";
import GameOver from "./compounds/GameOver";
import GameWin from "./compounds/GameWin";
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
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);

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

  const handleGameStart = (level = selected) => {
    setCards([]);
    let url;
    if (level === "medium") {
      url =
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(12);
    } else if (level === "hard") {
      url =
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(18);
    } else {
      url =
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(6);
    }

    setApiUrl(url);
    setGameStarted(true);
  };

  return (
    <>
      {!gameStarted && !isGameOver && (
        <GameStart
          selected={selected}
          setSelected={setSelected}
          handleGameStart={handleGameStart}
        />
      )}

      {gameStarted && !isGameOver && !isGameWon && (
        <>
          <Scores score={score} bestScore={bestScore} />
          <CardGrid
            cards={cards}
            setCards={setCards}
            score={score}
            setScore={setScore}
            bestScore={bestScore}
            setBestScore={setBestScore}
            setIsGameOver={setIsGameOver}
            setIsGameWon={setIsGameWon}
          />
        </>
      )}

      {isGameOver && (
        <GameOver
          onRestart={() => {
            setIsGameOver(false);
            setGameStarted(false);
            setScore(0);
            setCards([]);
          }}
        />
      )}
      {isGameWon && (
        <GameWin
          onQuit={() => {
            setIsGameWon(false);
            setGameStarted(false);
            setScore(0);
            setCards([]);
            setSelected("easy");
          }}
          onNextLevel={() => {
            setIsGameWon(false);
            const nextLevel =
              selected === "easy"
                ? "medium"
                : selected === "medium"
                ? "hard"
                : "hard";
            setSelected(nextLevel);
            handleGameStart(nextLevel);
          }}
        />
      )}
    </>
  );
}

export default App;
