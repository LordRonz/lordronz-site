import { ChevronDown, List } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import TOCLink from '@/components/links/TOCLink';
import clsxm from '@/lib/clsxm';
import type { PostHeading } from '@/types/frontmatters';

export type HeadingScrollSpy = PostHeading[];

type TableOfContentsProps = {
  toc?: HeadingScrollSpy;
  activeSection: string | null;
  minLevel: number;
};

const TableOfContents = ({
  toc,
  activeSection,
  minLevel,
}: TableOfContentsProps) => {
  const [panel, setPanel] = useState<{ above: boolean; space: number } | null>(
    null,
  );
  const toggle = useRef<HTMLButtonElement>(null);
  const open = panel !== null;
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = () => setPanel(null);
    const closeOutside = (event: Event) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !toggle.current?.contains(target) &&
        !list.current?.contains(target)
      ) {
        close();
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus({ preventScroll: true });
      }
    };

    const controller = new AbortController();
    const { signal } = controller;
    document.addEventListener('pointerdown', closeOutside, { signal });
    document.addEventListener('focusin', closeOutside, { signal });
    document.addEventListener('keydown', onKey, { signal });
    window.addEventListener('scroll', close, { signal });
    window.addEventListener('resize', close, { signal });
    return () => controller.abort();
  }, [open]);

  useLayoutEffect(() => {
    const container = list.current;
    const current = container?.querySelector<HTMLElement>('[aria-current]');
    if (!container || !current || !container.clientHeight) return;
    const top = current.offsetTop;
    const bottom = top + current.offsetHeight;
    if (open) {
      container.scrollTop = (top + bottom - container.clientHeight) / 2;
    } else if (top < container.scrollTop) container.scrollTop = top;
    else if (bottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = bottom - container.clientHeight;
    }
  }, [activeSection, open]);

  return (
    <nav aria-label='Contents' className='row-start-1 justify-self-start'>
      <h2 className='hidden text-xl leading-tight font-bold text-dark lg:block dark:text-light'>
        Contents
      </h2>
      <button
        type='button'
        ref={toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={(event) => {
          if (open) return setPanel(null);
          // The button can be near the bottom of the viewport before it sticks.
          const { top, bottom } = event.currentTarget.getBoundingClientRect();
          const bar = event.currentTarget.offsetParent;
          const inset = bar ? parseFloat(getComputedStyle(bar).top) || 0 : 0;
          const above = top - inset;
          const below = window.innerHeight - bottom;
          setPanel({
            above: above > below,
            space: Math.max(above, below) - 12,
          });
        }}
        className='inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xs font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-300 lg:hidden'
      >
        <List aria-hidden='true' className='size-[1.125rem]' />
        Contents
        <ChevronDown
          aria-hidden='true'
          className={`size-4 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={id}
        ref={list}
        className={clsxm(
          'overflow-y-auto lg:relative lg:mt-2.5 lg:block lg:max-h-[calc(100dvh-14rem)]',
          open
            ? 'absolute inset-x-0 z-10 overscroll-contain rounded-lg border border-zinc-300 bg-light px-4 py-2 text-base shadow-xl dark:border-zinc-700 dark:bg-zinc-900'
            : 'hidden',
          panel?.above
            ? 'max-lg:bottom-[calc(100%+4px)]'
            : 'max-lg:top-[calc(100%+4px)]',
        )}
        style={
          panel
            ? { maxHeight: `min(60dvh, 28.625rem, ${panel.space}px)` }
            : undefined
        }
      >
        {toc?.map(({ id, level, text }) => (
          <TOCLink
            key={id}
            id={id}
            text={text}
            level={level}
            minLevel={minLevel}
            activeSection={activeSection}
            onSelect={() => setPanel(null)}
          />
        ))}
      </div>
    </nav>
  );
};

export default TableOfContents;
