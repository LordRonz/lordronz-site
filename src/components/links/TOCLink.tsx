import type { PostHeading } from '@/types/frontmatters';

type TOCLinkProps = PostHeading & {
  minLevel: number;
  activeSection: string | null;
  onSelect: () => void;
};

const TOCLink = ({
  id,
  level,
  minLevel,
  text,
  activeSection,
  onSelect,
}: TOCLinkProps) => (
  <a
    href={`#${id}`}
    aria-current={activeSection === id ? 'location' : undefined}
    className='relative block py-2.5 pr-1 leading-snug wrap-anywhere before:absolute before:inset-y-2 before:left-0.5 before:w-px before:bg-zinc-300 hover:text-primary-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-300 aria-[current=location]:font-semibold aria-[current=location]:text-primary-500 aria-[current=location]:before:left-px aria-[current=location]:before:w-[3px] aria-[current=location]:before:bg-primary-500 lg:py-1.5 lg:before:inset-y-1.5 dark:before:bg-zinc-600 dark:hover:text-coral dark:aria-[current=location]:text-coral dark:aria-[current=location]:before:bg-coral'
    style={{ paddingLeft: `${1.25 + level - minLevel}rem` }}
    onClick={onSelect}
  >
    {text}
  </a>
);

export default TOCLink;
