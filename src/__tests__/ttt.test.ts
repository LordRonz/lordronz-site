import { describe, expect, it } from 'vitest';

import { insertPlay, newTtt } from '@/lib/ttt';

describe('tic-tac-toe game', () => {
  it('alternates players and leaves the prior state unchanged', () => {
    const initial = newTtt();
    const afterFirst = insertPlay(initial, [0, 0]);
    const afterSecond = insertPlay(afterFirst, [1, 0]);

    expect(afterFirst.board[0][0]).toBe('X');
    expect(afterSecond.board[1][0]).toBe('O');
    expect(initial.board.flat().every((cell) => cell === '')).toBe(true);
  });

  it('detects a win and prevents further moves', () => {
    let game = newTtt();
    for (const [row, col] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
      [0, 2],
    ] as const) {
      game = insertPlay(game, [row, col]);
    }

    expect(game.winner).toBe('X');
    expect(game.winningLine).toEqual([
      [0, 0],
      [0, 1],
      [0, 2],
    ]);
    expect(insertPlay(game, [2, 2])).toBe(game);
  });

  it('detects a draw', () => {
    let game = newTtt();
    for (const [row, col] of [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 1],
      [1, 0],
      [1, 2],
      [2, 1],
      [2, 0],
      [2, 2],
    ] as const) {
      game = insertPlay(game, [row, col]);
    }

    expect(game.draw).toBe(true);
    expect(game.winner).toBeUndefined();
  });
});
