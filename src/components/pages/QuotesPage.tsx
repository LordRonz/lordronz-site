'use client';

import { Check, Copy, RefreshCw } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import typewriterSmall from '@/assets/images/typewriter-small.avif';
import Quote from '@/components/content/Quote';
import type { RandomQuoteResponse } from '@/types/quote';

const QUOTES_API_URL = '/quotes-api';

const fetchQuote = async (
  url: string,
  signal: AbortSignal,
): Promise<RandomQuoteResponse> => {
  const response = await fetch(url, {
    priority: 'high',
    signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<RandomQuoteResponse>;
};

const QuotesPage = ({ tagParam }: { tagParam?: string }) => {
  const query = tagParam ? '?' + new URLSearchParams({ tag: tagParam }) : '';
  const url = `${QUOTES_API_URL}/random${query}`;

  const [quoteData, setQuoteData] = useState<{
    quote?: string;
    author?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const activeRequest = useRef<AbortController | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchRandomQuote = useCallback(async () => {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setCopyMessage('');
    setIsLoading(true);
    setHasError(false);

    try {
      const result = await fetchQuote(url, controller.signal);
      if (controller.signal.aborted) return;
      const nextQuote = Array.isArray(result) ? result[0] : undefined;
      if (typeof nextQuote?.quote !== 'string' || !nextQuote.quote.trim())
        throw new Error('Quote response was empty');
      setQuoteData({
        quote: nextQuote.quote,
        author:
          typeof nextQuote.author === 'string' ? nextQuote.author : undefined,
      });
    } catch {
      if (controller.signal.aborted) {
        return;
      }
      setHasError(true);
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, [url]);

  useEffect(() => {
    void fetchRandomQuote();
    return () => {
      activeRequest.current?.abort();
    };
  }, [fetchRandomQuote]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyQuote = async () => {
    if (!quoteData.quote) return;
    try {
      await navigator.clipboard.writeText(
        `“${quoteData.quote}” — ${quoteData.author || 'Anonymous'}`,
      );
      setCopyMessage('Copied');
    } catch {
      setCopyMessage('Copy failed');
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyMessage(''), 2000);
  };

  return (
    <section className='site-width flex flex-col items-center py-7 text-center tracking-normal sm:py-10'>
      <Image
        src={typewriterSmall.src}
        alt=''
        width={320}
        height={193}
        unoptimized
        loading='eager'
        fetchPriority='high'
        className='mb-2 h-auto w-40 sm:w-48'
      />
      <h1 className='text-[clamp(1.75rem,4vw,2rem)] leading-tight font-bold tracking-[-0.025em]'>
        Quotes<span className='text-primary-500 dark:text-coral'>.</span>
      </h1>

      <div className='mt-6 w-full max-w-3xl sm:mt-8'>
        <div
          aria-live='polite'
          aria-busy={isLoading}
          className='grid min-h-48 items-center'
        >
          {quoteData.quote ? (
            <Quote quote={quoteData.quote} author={quoteData.author} />
          ) : hasError ? (
            <div
              role='alert'
              className='mx-auto max-w-md text-base text-zinc-700 dark:text-zinc-300'
            >
              <p>Couldn’t load a quote. Check your connection and try again.</p>
            </div>
          ) : (
            <div
              aria-hidden='true'
              className='mx-auto grid w-full max-w-md justify-items-center gap-3 motion-safe:animate-pulse'
            >
              <div className='h-5 w-5/6 rounded-sm bg-zinc-200 dark:bg-zinc-800' />
              <div className='h-5 w-2/3 rounded-sm bg-zinc-200 dark:bg-zinc-800' />
              <div className='mt-3 h-3 w-1/3 rounded-sm bg-zinc-200 dark:bg-zinc-800' />
            </div>
          )}
        </div>
        <div className='mt-6 flex flex-col items-center'>
          <div className='flex min-h-12 flex-wrap items-center justify-center gap-3'>
            <button
              type='button'
              onClick={() => void fetchRandomQuote()}
              disabled={isLoading}
              className='playground-action min-w-44'
            >
              <RefreshCw
                aria-hidden='true'
                className={
                  isLoading ? 'size-5 motion-safe:animate-spin' : 'size-5'
                }
              />
              {isLoading
                ? 'Loading…'
                : hasError && !quoteData.quote
                  ? 'Try again'
                  : 'New quote'}
            </button>
            <button
              type='button'
              onClick={copyQuote}
              disabled={!quoteData.quote}
              aria-label='Copy quote'
              className='inline-flex size-12 cursor-pointer items-center justify-center rounded-lg border border-zinc-500 text-current hover:border-primary-500 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 disabled:cursor-not-allowed disabled:opacity-50 motion-safe:transition-colors dark:border-zinc-600 dark:hover:border-coral dark:hover:text-coral'
            >
              {copyMessage === 'Copied' ? (
                <Check aria-hidden='true' className='size-5' />
              ) : (
                <Copy aria-hidden='true' className='size-5' />
              )}
            </button>
          </div>
          <span
            className='mt-2 min-h-5 text-sm text-zinc-700 dark:text-zinc-300'
            role='status'
          >
            {copyMessage ||
              (hasError && quoteData.quote
                ? 'Couldn’t load another quote. Try again.'
                : '')}
          </span>
        </div>
      </div>
    </section>
  );
};

export default QuotesPage;
