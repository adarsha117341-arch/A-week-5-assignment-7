const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
];

export default function Keyboard({ keyStatuses, onKeyPress, disabled }) {
  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, i) => (
        <div className="keyboard-row" key={i}>
          {row.map((key) => {
            const status = keyStatuses[key];
            const className = [
              'key',
              key === 'ENTER' || key === 'BACKSPACE' ? 'key-wide' : '',
              status ? `key--${status}` : ''
            ].filter(Boolean).join(' ');

            return (
              <button
                className={className}
                key={key}
                onClick={() => onKeyPress(key)}
                disabled={disabled}
                type="button"
              >
                {key === 'BACKSPACE' ? '⌫' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
