import { type ComponentPropsWithoutRef, useRef } from 'react';

import CopyButton from '@/components/content/CopyButton';

export const Pre = (
  props: ComponentPropsWithoutRef<'pre'> & { 'data-language'?: string },
) => {
  const code = useRef<HTMLPreElement>(null);

  return (
    <div className='not-prose my-7 overflow-hidden rounded-xl border border-zinc-300 dark:border-zinc-700'>
      <div className='flex items-center justify-between gap-3 border-b border-zinc-300 bg-zinc-100 px-4 font-mono text-sm text-zinc-700 sm:px-5 sm:text-base dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'>
        <span>{props['data-language']}</span>
        <CopyButton
          kind='code'
          getText={() => code.current?.textContent ?? ''}
        />
      </div>
      <pre
        {...props}
        ref={code}
        className='overflow-x-auto py-4 text-sm leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-300 sm:py-5 sm:text-[0.9375rem]'
      />
    </div>
  );
};
