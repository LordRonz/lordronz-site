import { ChevronDown, List } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import TOCLink from '@/components/links/TOCLink';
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
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const container = list.current;
    const current = container?.querySelector<HTMLElement>('[aria-current]');
    if (!container || !current || !container.clientHeight) return;
    const top = current.offsetTop;
    const bottom = top + current.offsetHeight;
    if (top < container.scrollTop) container.scrollTop = top;
    else if (bottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = bottom - container.clientHeight;
    }
  }, [activeSection, open]);

  return (
    <nav
      aria-label='Contents'
      className='col-span-full row-start-1 grid grid-cols-subgrid lg:block'
    >
      <h2 className='hidden text-xl leading-tight font-bold text-dark lg:block dark:text-light'>
        Contents
      </h2>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className='inline-flex min-h-11 cursor-pointer items-center gap-2 justify-self-start rounded-xs font-medium focus-visible:outline-2 focus-visible:outline-primary-300 lg:hidden'
      >
        <List aria-hidden='true' className='size-5' />
        Contents
        <ChevronDown
          aria-hidden='true'
          className={`size-4 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={id}
        ref={list}
        className={`relative col-span-full mb-3 max-h-[55dvh] overflow-y-auto lg:mt-2.5 lg:mb-0 lg:block lg:max-h-[calc(100dvh-14rem)] ${open ? 'block' : 'hidden'}`}
      >
        {toc?.map(({ id, level, text }) => (
          <TOCLink
            key={id}
            id={id}
            text={text}
            level={level}
            minLevel={minLevel}
            activeSection={activeSection}
            onSelect={() => setOpen(false)}
          />
        ))}
      </div>
    </nav>
  );
};

export default TableOfContents;
