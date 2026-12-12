import { Check, Copy, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type CopyButtonProps = {
  kind: 'code' | 'link';
  getText: () => string;
};

const CopyButton = ({ kind, getText }: CopyButtonProps) => {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setMessage('Copied');
    } catch {
      setMessage('Copy failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 2000);
  };

  const Icon = message === 'Copied' ? Check : kind === 'code' ? Copy : Link2;
  return (
    <button
      type='button'
      aria-label={kind === 'code' ? 'Copy code' : 'Copy link'}
      onClick={copy}
      className='inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xs font-primary hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-primary-300 dark:hover:text-coral'
    >
      <Icon aria-hidden='true' className='size-[1.2em]' />
      <span aria-live='polite'>
        {message || (kind === 'code' ? 'Copy' : 'Copy link')}
      </span>
    </button>
  );
};

export default CopyButton;
