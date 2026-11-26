import Tile from './Tile';
import { WORD_LENGTH } from '../utils/wordle';

export default function Row({ guess = '', statuses = [] }) {
  return (
    <div className="row">
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile
          key={i}
          letter={guess[i] || ''}
          status={statuses[i] || ''}
        />
      ))}
    </div>
  );
}
