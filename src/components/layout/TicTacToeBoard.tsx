import { type TTT } from '@/lib/ttt';

type TicTacToeBoardProps = {
  data: TTT;
  onPlay: (row: number, col: number) => void;
};

const TicTacToeMark = ({ mark }: { mark: 'X' | 'O' }) => (
  <svg
    aria-hidden='true'
    viewBox='0 0 10 10'
    className={
      mark === 'X'
        ? 'size-1/2 text-primary-600 dark:text-coral'
        : 'size-1/2 text-emerald-700 dark:text-emerald-300'
    }
    shapeRendering='crispEdges'
  >
    <path
      fill='currentColor'
      fillRule='evenodd'
      d={
        mark === 'X'
          ? 'M0 0h2v1h1v1h1v1h2V2h1V1h1V0h2v2H9v1H8v1H7v2h1v1h1v1h1v2H8V9H7V8H6V7H4v1H3v1H2v1H0V8h1V7h1V6h1V4H2V3H1V2H0Z'
          : 'M2 0h6v1h1v1h1v6H9v1H8v1H2V9H1V8H0V2h1V1h1ZM3 2v1H2v4h1v1h4V7h1V3H7V2Z'
      }
    />
  </svg>
);

const TicTacToeBoard = ({ data, onPlay }: TicTacToeBoardProps) => (
  <div
    role='group'
    aria-label='Tic-tac-toe board'
    className='mx-auto grid w-full max-w-[20rem] grid-cols-3 gap-2 sm:max-w-[23rem] sm:gap-3'
  >
    {data.board.map((row, rowIndex) =>
      row.map((mark, colIndex) => {
        const winning = data.winningLine?.some(
          ([winningRow, winningCol]) =>
            winningRow === rowIndex && winningCol === colIndex,
        );
        const label = `Row ${rowIndex + 1}, column ${colIndex + 1}${mark ? `, ${mark}` : ', empty'}`;

        return (
          <button
            key={`${rowIndex}-${colIndex}`}
            type='button'
            aria-label={label}
            disabled={Boolean(mark || data.winner || data.draw)}
            onClick={() => onPlay(rowIndex, colIndex)}
            data-winning={winning || undefined}
            className='aspect-square rounded-xl border border-zinc-300 bg-zinc-50 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 enabled:cursor-pointer enabled:hover:border-primary-500 enabled:hover:bg-primary-50 data-winning:border-primary-500 data-winning:bg-primary-50 data-winning:ring-2 data-winning:ring-primary-300/40 motion-safe:transition motion-safe:duration-150 motion-safe:enabled:active:scale-95 dark:border-zinc-600 dark:bg-[#1c1c1e] dark:enabled:hover:border-coral dark:enabled:hover:bg-zinc-800 dark:data-winning:border-coral dark:data-winning:bg-primary-900/30'
          >
            {mark && (
              <span className='ttt-mark flex h-full w-full items-center justify-center'>
                <TicTacToeMark mark={mark} />
              </span>
            )}
          </button>
        );
      }),
    )}
  </div>
);

export default TicTacToeBoard;
