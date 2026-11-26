import Row from './Row';
import { MAX_GUESSES, evaluateGuess } from '../utils/wordle';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const rows = [];

  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      const guess = pastGuesses[i];
      rows.push(
        <Row key={i} guess={guess} statuses={evaluateGuess(guess, solutionWord)} />
      );
    } else if (i === pastGuesses.length) {
      rows.push(<Row key={i} guess={currentGuess} />);
    } else {
      rows.push(<Row key={i} />);
    }
  }

  return <div className="game-board">{rows}</div>;
}
