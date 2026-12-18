'use client';

import { useEffect, useState } from 'react';

import Button, { type ButtonProps } from '@/components/buttons/Button';

const ComponentDemo = ({ variant }: Pick<ButtonProps, 'variant'>) => {
  const [state, setState] = useState<'ready' | 'loading' | 'done'>('ready');

  useEffect(() => {
    if (state === 'ready') return;
    const timer = setTimeout(
      () => setState(state === 'loading' ? 'done' : 'ready'),
      state === 'loading' ? 600 : 1600,
    );
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <Button
      variant={variant}
      className='min-h-11 w-36 justify-center rounded-lg'
      aria-live='polite'
      isLoading={state === 'loading'}
      onClick={() => setState('loading')}
    >
      {state === 'ready' ? 'Button' : state === 'loading' ? 'Loading' : 'Done'}
    </Button>
  );
};

export default ComponentDemo;
