'use client';

import { Moon, Sun } from 'lucide-react';

import useColorMode from '@/hooks/useColorMode';

type Props = {
  value?: string;
  onChange?: (v: string) => void;
};

const ColorModeToggle = ({ value, onChange }: Props) => {
  const { theme, setTheme } = useColorMode();
  const currentValue = value ?? theme;
  const changeValue = onChange ?? setTheme;

  return (
    <button
      type='button'
      aria-label='Color mode toggle'
      title='Toggle color mode'
      className='flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary-300 motion-safe:transition-colors dark:hover:bg-white/10'
      onClick={() => changeValue(currentValue === 'dark' ? 'light' : 'dark')}
    >
      <Sun
        aria-hidden='true'
        strokeWidth={1.7}
        className={
          value ? (value === 'dark' ? '' : 'hidden') : 'hidden dark:block'
        }
      />
      <Moon
        aria-hidden='true'
        strokeWidth={1.7}
        className={value ? (value === 'dark' ? 'hidden' : '') : 'dark:hidden'}
      />
    </button>
  );
};

export default ColorModeToggle;
