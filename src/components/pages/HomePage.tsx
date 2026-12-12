import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

import terminal from '@/assets/images/terminal.avif';
import terminalSmall from '@/assets/images/terminal-small.avif';
import UnstyledLink from '@/components/links/UnstyledLink';
import clsxm from '@/lib/clsxm';

const ctaBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[0.625rem] px-3.5 text-base font-medium max-[360px]:px-2.5 max-sm:grow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 motion-safe:transition-colors sm:gap-3 sm:px-6 lg:min-h-14 lg:text-lg xl:min-h-[3.75rem] xl:px-8 xl:text-[1.3125rem]';

const HomePage = () => (
  <section className='site-width grid items-center gap-y-8 py-10 tracking-normal sm:py-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-x-[2.5vw]'>
    <div className='mx-auto w-full max-w-xl md:max-w-none'>
      <h1 className='text-[clamp(2rem,12.5vw,5rem)] leading-[1.05] font-extrabold tracking-[-0.028em] [word-spacing:0.04em] md:text-[min(6.5vw,6rem)]'>
        Hey, I’m{' '}
        <span className='text-primary-500 dark:text-coral'>Aaron.</span>
      </h1>
      <p className='mt-5 max-w-[41ch] text-base leading-[1.58] tracking-[0.012em] text-pretty text-zinc-700 sm:text-lg md:text-[clamp(1rem,1.65vw,1.5rem)] lg:mt-6 dark:text-zinc-300'>
        I build apps for the web and mobile, from the interface down to the
        database. I use AI coding tools to explore unfamiliar code and try out
        ideas, then review and test the changes I ship.
      </p>
      <div className='mt-7 flex flex-wrap gap-3 sm:gap-4 lg:mt-10'>
        <UnstyledLink
          href='/about'
          className={clsxm(
            ctaBase,
            'group bg-primary-500 font-semibold text-white hover:bg-primary-600 dark:bg-coral dark:text-dark dark:hover:bg-primary-200',
          )}
        >
          About me
          <ArrowRight
            aria-hidden='true'
            className='size-[1.25em] motion-safe:transition-transform motion-safe:group-hover:translate-x-1'
          />
        </UnstyledLink>
        <UnstyledLink
          href='/cv'
          className={clsxm(
            ctaBase,
            'border border-zinc-400 hover:border-current hover:bg-black/5 dark:border-zinc-600 dark:hover:border-current dark:hover:bg-white/5',
          )}
        >
          <FileText aria-hidden='true' className='size-[1.15em]' />
          View my CV
        </UnstyledLink>
      </div>
      <div className='mt-6 flex items-center gap-2.5 text-sm leading-relaxed text-zinc-600 lg:mt-8 xl:text-[1.0625rem] dark:text-zinc-300'>
        <SiGithub aria-hidden='true' className='size-[1.3em] shrink-0' />
        <p>
          This site is open source.{' '}
          <UnstyledLink
            className='inline-flex items-center gap-1 rounded-xs font-semibold text-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 dark:text-light'
            href='https://github.com/lordronz/lordronz-site'
          >
            Browse the code on GitHub
            <ArrowUpRight aria-hidden='true' className='size-[1.1em]' />
          </UnstyledLink>
        </p>
      </div>
    </div>
    <picture className='mx-auto w-full max-w-[22rem] md:max-w-none'>
      <source
        media='(width < 48rem)'
        srcSet={terminalSmall.src}
        width={400}
        height={308}
      />
      <img
        alt=''
        src={terminal.src}
        width={720}
        height={554}
        fetchPriority='high'
        className='h-auto w-full'
      />
    </picture>
  </section>
);

export default HomePage;
