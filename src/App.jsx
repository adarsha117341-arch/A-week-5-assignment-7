import { useEffect, useState } from 'react';
import GameBoard from './components/GameBoard';
import GameOverModal from './components/GameOverModal';
import Keyboard from './components/Keyboard';
import {
  MAX_GUESSES,
  SOLUTION_WORD,
  WORD_LENGTH,
  getKeyboardStatuses
} from './utils/wordle';
import './App.css';

export default function App() {
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  function handleKeyInput(key) {
    if (gameStatus !== 'IN_PROGRESS') return;

    setMessage('');

    if (key === 'BACKSPACE') {
      setCurrentGuess(currentGuess.slice(0, -1));
      return;
    }

    if (key === 'ENTER') {
      if (currentGuess.length !== WORD_LENGTH) {
        setMessage('Enter 5 letters');
        return;
      }

      const guesses = [...pastGuesses, currentGuess];
      setPastGuesses(guesses);
      setCurrentGuess('');

      if (currentGuess === SOLUTION_WORD) {
        setGameStatus('WON');
      } else if (guesses.length === MAX_GUESSES) {
        setGameStatus('LOST');
      }
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess(currentGuess + key);
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === 'Enter') {
        event.preventDefault();
        handleKeyInput('ENTER');
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleKeyInput('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyInput(event.key.toUpperCase());
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, pastGuesses, gameStatus]);

  function resetGame() {
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  }

  const keyStatuses = getKeyboardStatuses(pastGuesses, SOLUTION_WORD);

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <button className="reset-button" onClick={resetGame}>New Game</button>
      </header>

      <main className="main">
        <p className="message">{message}</p>
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={SOLUTION_WORD}
        />
        <Keyboard
          keyStatuses={keyStatuses}
          onKeyPress={handleKeyInput}
          disabled={gameStatus !== 'IN_PROGRESS'}
        />
      </main>

      <GameOverModal
        gameStatus={gameStatus}
        solutionWord={SOLUTION_WORD}
        guessCount={pastGuesses.length}
        onReset={resetGame}
      />
    </div>
  );
}
