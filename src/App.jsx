import { useEffect, useState } from "react";
import CardGrid from "./compounds/Cards";
import Scores from "./compounds/Scores";
import GameStart from "./compounds/GameStart";
import GameOver from "./compounds/GameOver";
import GameWin from "./compounds/GameWin";
import Rules from "./compounds/Rules";
import "./App.css";

function App() {
  const generateArray = (length) => {
    const ids = new Set();
    while (ids.size < length) {
      const randomNum = Math.floor(Math.random() * 599);
      ids.add(randomNum);
    }
    return Array.from(ids);
  };

  const [score, setScore] = useState(0);
  const [allTimeScore, setAllTimeScore] = useState(score);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState("easy");
  const [apiUrl, setApiUrl] = useState(
    "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(6)
  );

  const [gameStarted, setGameStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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

  const handleGameStart = (selected) => {
    setCards([]);

    if (selected === "medium") {
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(12)
      );
    } else if (selected === "hard") {
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(18)
      );
    } else {
      setApiUrl(
        "https://bobsburgers-api.herokuapp.com/characters/" + generateArray(6)
      );
    }

    setGameStarted(true);
  };

  return (
    <div className="main">
      <div className="header">
        <button onClick={() => setIsOpen(!isOpen)}>Rules</button>
        <h1>Bob's Memory Game</h1>
        <Scores allTimeScore={allTimeScore} bestScore={bestScore} />
      </div>
      <div className="content">
        {isOpen && <Rules onClose={() => setIsOpen(false)} />}
        {!gameStarted && !isGameOver && (
          <GameStart
            selected={selected}
            setSelected={setSelected}
            handleGameStart={handleGameStart}
          />
        )}

        {gameStarted && !isGameOver && !isGameWon && (
          <>
            <CardGrid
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
          </>
        )}

        {isGameOver && (
          <GameOver
            allTimeScore={allTimeScore}
            bestScore={bestScore}
            onRestart={() => {
              setIsGameOver(false);
              setGameStarted(false);
              setScore(0);
              setAllTimeScore(0);
              setCards([]);
            }}
          />
        )}
        {isGameWon && (
          <GameWin
            allTimeScore={allTimeScore}
            bestScore={bestScore}
            onQuit={() => {
              setIsGameWon(false);
              setGameStarted(false);
              setScore(0);
              setCards([]);
              setSelected("easy");
            }}
            onNextLevel={() => {
              setIsGameWon(false);
              setScore(0);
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
      </div>
    </div>
  );
}

export default App;
