'use client';

import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

import TicTacToeBoard from '@/components/layout/TicTacToeBoard';
import { insertPlay, newTtt } from '@/lib/ttt';

const TicTacToePage = () => {
  const [game, setGame] = useState(newTtt);
  const finished = Boolean(game.winner || game.draw);
  const status = game.winner
    ? `${game.winner} wins!`
    : game.draw
      ? "It's a draw!"
      : `${game.lastPlay === 'X' ? 'O' : 'X'}’s turn`;

  return (
    <section className='site-width flex flex-col items-center gap-6 py-8 text-center tracking-normal sm:gap-7 sm:py-10'>
      <h1 className='text-[clamp(2.5rem,11vw,4rem)] leading-none font-extrabold tracking-[-0.025em]'>
        Tic-tac-toe
        <span className='text-primary-500 dark:text-coral' aria-hidden='true'>
          .
        </span>
      </h1>
      <p
        className='min-h-7 text-xl font-medium'
        role='status'
        aria-live='polite'
        aria-atomic='true'
      >
        {status}
      </p>
      <TicTacToeBoard
        data={game}
        onPlay={(row, col) =>
          setGame((current) => insertPlay(current, [row, col]))
        }
      />
      <button
        type='button'
        onClick={() => setGame(newTtt())}
        className='playground-action mt-1 min-w-40'
      >
        <RotateCcw aria-hidden='true' className='size-5' />
        {finished ? 'Play again' : 'Reset'}
      </button>
    </section>
  );
};

export default TicTacToePage;
