'use client';

import { Check, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const mail = 'me@aaronct.dev';

const CopyEmail = () => {
  const [message, setMessage] = useState('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mail);
      setMessage('Email copied');
    } catch {
      setMessage(mail);
    }
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setMessage(''), 2500);
  };

  return (
    <button
      type='button'
      aria-label='Mail button'
      title={`Copy ${mail}`}
      onClick={handleCopy}
      className='relative inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-primary-300 motion-safe:transition-colors sm:size-11 dark:hover:text-coral'
    >
      {message === 'Email copied' ? (
        <Check aria-hidden='true' className='size-5' />
      ) : (
        <Mail aria-hidden='true' className='size-5' />
      )}
      <span
        aria-live='polite'
        className='absolute bottom-full left-0 rounded-md bg-dark px-3 py-1.5 whitespace-nowrap text-light empty:sr-only dark:bg-light dark:text-dark'
      >
        {message}
      </span>
    </button>
  );
};

export default CopyEmail;
