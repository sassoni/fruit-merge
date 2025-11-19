import React, { useState } from 'react';
import './App.css';

const CHOICES = ['rock', 'paper', 'scissors'];

function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });

  const handlePlayerChoice = (choice) => {
    const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    setPlayerChoice(choice);
    setComputerChoice(computerChoice);
    determineWinner(choice, computerChoice);
  };

  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResult('draw');
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      setResult('win');
      setScore({ ...score, player: score.player + 1 });
    } else {
      setResult('lose');
      setScore({ ...score, computer: score.computer + 1 });
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rock Paper Scissors</h1>
        <div className="score">
          <h2>Player: {score.player}</h2>
          <h2>Computer: {score.computer}</h2>
        </div>
        <div className="choices">
          <button onClick={() => handlePlayerChoice('rock')}>Rock</button>
          <button onClick={() => handlePlayerChoice('paper')}>Paper</button>
          <button onClick={() => handlePlayerChoice('scissors')}>Scissors</button>
        </div>
        {playerChoice && computerChoice && (
          <div className="result">
            <p>Your choice: {playerChoice}</p>
            <p>Computer's choice: {computerChoice}</p>
            {result === 'win' && <h2>You win!</h2>}
            {result === 'lose' && <h2>You lose!</h2>}
            {result === 'draw' && <h2>It's a draw!</h2>}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
