'use client';

import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { useRef, useState } from 'react';

import UnstyledLink from '@/components/links/UnstyledLink';

const fileId = '1TJNK452AnsMcaqgq3qQ_xhu01uwwRtyY';
const documentUrl = `https://drive.google.com/file/d/${fileId}`;
const focus =
  'rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';
const action =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[0.625rem] px-3 font-medium text-base whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 motion-safe:transition-colors max-[23rem]:px-2 max-[23rem]:text-sm max-sm:grow sm:px-5 lg:px-3 xl:min-h-[3.25rem] xl:gap-3 xl:px-5 xl:text-lg [&_svg]:size-[1.2em]';

const CVActions = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(false);

  return (
    <div className='col-span-full flex flex-wrap gap-3 sm:col-span-1 sm:col-start-2 lg:col-start-3 xl:gap-4 print:hidden'>
      <UnstyledLink
        href={`${documentUrl}/view`}
        aria-haspopup='dialog'
        className={`${action} border border-zinc-400 hover:border-current hover:bg-black/5 dark:border-zinc-600 dark:hover:bg-white/5`}
        onClick={(event) => {
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            !dialog.current?.showModal
          )
            return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          dialog.current.showModal();
          setPreview(true);
        }}
      >
        <FileText aria-hidden='true' />
        View full CV
      </UnstyledLink>
      <UnstyledLink
        href={`https://drive.google.com/uc?export=download&id=${fileId}`}
        className={`${action} bg-primary-500 text-white hover:bg-primary-600 dark:bg-coral dark:text-dark dark:hover:bg-primary-200`}
      >
        <Download aria-hidden='true' />
        Download PDF
      </UnstyledLink>

      <dialog
        ref={dialog}
        closedby='any'
        onClose={() => setPreview(false)}
        aria-label='Aaron’s full CV'
        className='m-auto h-dvh max-h-dvh w-full max-w-5xl overflow-hidden bg-light text-dark backdrop:bg-black/65 open:flex open:flex-col sm:h-[92dvh] sm:w-[94%] sm:rounded-xl dark:bg-zinc-900 dark:text-light print:open:hidden'
      >
        <div className='flex items-center justify-between py-2 pr-2 pl-5 text-base font-medium'>
          <UnstyledLink
            href={`${documentUrl}/view`}
            className={`${focus} inline-flex min-h-11 items-center gap-1.5 hover:text-primary-500 dark:hover:text-coral`}
          >
            Open in Google Drive
            <ArrowUpRight aria-hidden='true' className='size-5' />
          </UnstyledLink>
          <button
            type='button'
            aria-label='Close CV preview'
            onClick={() => dialog.current?.close()}
            className={`${focus} grid size-11 cursor-pointer place-items-center hover:text-primary-500 dark:hover:text-coral`}
          >
            <X aria-hidden='true' />
          </button>
        </div>
        {preview && (
          <iframe
            title="Aaron's CV"
            src={`${documentUrl}/preview`}
            allowFullScreen
            className='min-h-0 w-full flex-1'
          />
        )}
      </dialog>
    </div>
  );
};

export default CVActions;
