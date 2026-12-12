import clsxm from '@/lib/clsxm';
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
    className={clsxm(
      'block py-2.5 leading-6 wrap-anywhere hover:text-primary-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-300 lg:py-1 dark:hover:text-coral',
      level === minLevel
        ? 'font-medium text-zinc-700 lg:text-[0.9375rem]/5 dark:text-zinc-300'
        : 'text-zinc-600 lg:text-sm/5 dark:text-zinc-400',
      activeSection === id && 'font-semibold text-primary-500 dark:text-coral',
    )}
    style={{ paddingLeft: `${level - minLevel}rem` }}
    onClick={onSelect}
  >
    {text}
  </a>
);

export default TOCLink;
