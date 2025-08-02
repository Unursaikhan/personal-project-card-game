"use client";
import "./App.css";
import { useEffect, useState } from "react";

const emojis = ["🐶", "🐱", "🦄", "🐼", "🦁", "🐵", "🐻", "🐯"];

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const shuffleCards = () => {
    const shuffledCards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji) => ({
        emoji,
        id: Math.random(),
        flipped: false,
        matched: false,
      }));
    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
  };

  const handleChoice = (card) => {
    if (disabled || card.flipped || card === choiceOne) return;

    if (!choiceOne) {
      setChoiceOne(card);
    } else {
      setChoiceTwo(card);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.emoji === choiceTwo.emoji) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.emoji === choiceOne.emoji ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        setTimeout(() => {
          resetTurn();
        }, 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns((prev) => prev + 1);
    setDisabled(false);
  };

  const isFlipped = (card) => {
    return card === choiceOne || card === choiceTwo || card.matched;
  };

  return (
    <div className="App">
      <h1>Card Match</h1>
      <button onClick={shuffleCards}>New Game</button>
      <p>Turns: {turns}</p>
      <div className="card-grid">
        {cards.map((card) => (
          <div
            className={`card ${isFlipped(card) ? "flipped" : ""}`}
            key={card.id}
            onClick={() => handleChoice(card)}
          >
            <div className="front">{card.emoji}</div>
            <div className="back"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
