import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useRef, useState } from 'react';

const focus =
  'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300';

type TopicPickerProps = {
  tags: string[];
  topics: string[];
  available: Set<string>;
  count: string;
  onChange: (topics: string[]) => void;
  className: string;
};

const TopicPicker = ({
  tags,
  topics,
  available,
  count,
  onChange,
  className,
}: TopicPickerProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [hasOpened, setHasOpened] = useState(false);
  return (
    <>
      <button
        type='button'
        aria-haspopup='dialog'
        onClick={(event) => {
          // Safari doesn't focus buttons on click. Give the dialog a return target.
          event.currentTarget.focus({ preventScroll: true });
          setHasOpened(true);
          dialog.current?.showModal();
        }}
        data-filtered={topics.length > 0}
        className={`${className} shrink-0 cursor-pointer data-[filtered=true]:text-primary-500 max-sm:gap-1.5 max-sm:px-2.5 max-[23rem]:w-11 dark:data-[filtered=true]:text-coral`}
      >
        <SlidersHorizontal
          aria-hidden='true'
          className={topics.length ? 'min-[23rem]:max-sm:hidden' : undefined}
        />
        <span className='max-[23rem]:sr-only'>
          Topics{topics.length > 0 && ` (${topics.length})`}
        </span>
        <ChevronDown aria-hidden='true' className='max-sm:hidden' />
      </button>
      <dialog
        ref={dialog}
        closedby='any'
        aria-labelledby='topics-title'
        className='m-auto max-h-[85dvh] w-[min(90%,36rem)] rounded-2xl border border-zinc-300 bg-light p-5 text-dark shadow-xl backdrop:bg-black/50 sm:p-7 dark:border-zinc-700 dark:bg-zinc-900 dark:text-light'
      >
        <div className='mb-4 flex items-center justify-between'>
          <h2 id='topics-title' className='text-xl'>
            Topics
          </h2>
          <button
            type='button'
            aria-label='Close topics'
            onClick={() => dialog.current?.close()}
            className={`${focus} -mr-2 grid size-10 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10`}
          >
            <X aria-hidden='true' className='size-5' />
          </button>
        </div>
        <div className='-m-1.5 flex max-h-[max(7rem,85dvh-11rem)] flex-wrap gap-2 overflow-y-auto overscroll-contain p-1.5'>
          {hasOpened &&
            tags.map((tag) => {
              const selected = topics.includes(tag);
              return (
                <button
                  key={tag}
                  type='button'
                  aria-pressed={selected}
                  disabled={!selected && !available.has(tag)}
                  onClick={() =>
                    onChange(
                      selected
                        ? topics.filter((topic) => topic !== tag)
                        : [...topics, tag],
                    )
                  }
                  className={`${focus} min-h-9 rounded-md border border-zinc-300 px-2.5 font-mono text-sm enabled:hover:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:border-primary-500 aria-pressed:bg-primary-500 aria-pressed:text-white dark:border-zinc-700 dark:enabled:hover:border-coral dark:aria-pressed:border-coral dark:aria-pressed:bg-coral dark:aria-pressed:text-dark`}
                >
                  {tag}
                </button>
              );
            })}
        </div>
        <div className='mt-6 flex items-center justify-between gap-3'>
          <button
            type='button'
            disabled={!topics.length}
            onClick={() => onChange([])}
            className={`${focus} min-h-11 underline-offset-4 enabled:hover:underline disabled:cursor-default disabled:opacity-50`}
          >
            Clear topics
          </button>
          <button
            type='button'
            onClick={() => dialog.current?.close()}
            className={`${focus} min-h-11 rounded-lg bg-primary-500 px-4 font-semibold text-white hover:bg-primary-600 dark:bg-coral dark:text-dark dark:hover:bg-primary-200`}
          >
            Show {count}
          </button>
        </div>
      </dialog>
    </>
  );
};

export default TopicPicker;
