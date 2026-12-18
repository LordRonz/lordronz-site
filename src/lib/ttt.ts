export type XO = 'X' | 'O' | '';
export type Board = [[XO, XO, XO], [XO, XO, XO], [XO, XO, XO]];
export type Coordinate = readonly [number, number];

export type TTT = {
  board: Board;
  lastPlay?: Exclude<XO, ''>;
  winner?: Exclude<XO, ''>;
  winningLine?: Coordinate[];
  draw?: boolean;
};

const lines: Coordinate[][] = [
  [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [2, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
  ],
  [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
];

export const isBoardFull = (board: Board) =>
  board.every((row) => row.every(Boolean));

export const newBoard = (): Board =>
  Array.from({ length: 3 }, () => Array<XO>(3).fill('')) as Board;

export const newTtt = (): TTT => ({ board: newBoard() });

export const getWinningLine = (board: Board): Coordinate[] | undefined =>
  lines.find(([first, ...rest]) => {
    const mark = board[first[0]][first[1]];
    return (
      Boolean(mark) && rest.every(([row, col]) => board[row][col] === mark)
    );
  });

export const getWinner = (board: Board) => {
  const line = getWinningLine(board);
  return line
    ? board[line[0][0]][line[0][1]]
    : isBoardFull(board)
      ? 'DRAW'
      : 'INCOMPLETE';
};

export const insertPlay = (game: TTT, [row, col]: Coordinate): TTT => {
  if (
    row < 0 ||
    row > 2 ||
    col < 0 ||
    col > 2 ||
    game.board[row][col] ||
    game.winner ||
    game.draw
  )
    return game;

  const player = game.lastPlay === 'X' ? 'O' : 'X';
  const board = game.board.map((cells) => [...cells]) as Board;
  board[row][col] = player;
  const winningLine = getWinningLine(board);

  return {
    board,
    lastPlay: player,
    ...(winningLine ? { winner: player, winningLine } : {}),
    ...(!winningLine && isBoardFull(board) ? { draw: true } : {}),
  };
};
