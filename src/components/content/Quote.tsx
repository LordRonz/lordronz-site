type QuoteProps = {
  quote: string;
  author?: string;
};

const Quote = ({ quote, author }: QuoteProps) => {
  return (
    <figure className='mx-auto w-full min-w-0 text-center'>
      <blockquote>
        <p className='text-[clamp(1.5rem,4vw,2rem)] leading-[1.4] font-medium tracking-[-0.015em] text-balance wrap-anywhere text-zinc-950 dark:text-zinc-50'>
          {'“'}
          {quote}
          {'”'}
        </p>
      </blockquote>
      <figcaption className='mt-5 text-base leading-snug text-zinc-700 sm:mt-6 dark:text-zinc-300'>
        <cite className='wrap-anywhere not-italic'>
          — {author || 'Anonymous'}
        </cite>
      </figcaption>
    </figure>
  );
};

export default Quote;
