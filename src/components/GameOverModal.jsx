export default function GameOverModal({
  gameStatus,
  solutionWord,
  guessCount,
  onReset
}) {
  if (gameStatus === 'IN_PROGRESS') return null;

  const won = gameStatus === 'WON';

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{won ? 'You Win!' : 'Game Over'}</h2>
        <p>
          {won
            ? `You guessed the word in ${guessCount} ${guessCount === 1 ? 'try' : 'tries'}.`
            : 'You used all 6 guesses.'}
        </p>
        <p>The word was:</p>
        <div className="solution">{solutionWord}</div>
        <button className="play-button" onClick={onReset} type="button">
          Play Again
        </button>
      </div>
    </div>
  );
}
