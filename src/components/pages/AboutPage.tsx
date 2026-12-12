import { ArrowUpRight, CodeXml, FileText } from 'lucide-react';

import portrait from '@/assets/images/aaron.avif';
import portraitSmall from '@/assets/images/aaron-small.avif';
import UnstyledLink from '@/components/links/UnstyledLink';
import TechStack from '@/components/TechStack';
import { LINK_SHORTENER_URL } from '@/constants/env';
import clsxm from '@/lib/clsxm';

const action =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[0.625rem] px-3 font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 motion-safe:transition-colors max-sm:grow sm:gap-3 sm:px-6 lg:min-h-14 lg:text-lg';

const AboutPage = () => (
  <div className='site-width tracking-normal'>
    <section className='grid grid-cols-[1.5fr_1fr] items-center gap-y-6 py-10 sm:py-14 md:grid-cols-[1.25fr_1fr] md:gap-x-[3vw] lg:py-20 [@media(max-height:48rem)]:py-8'>
      <h1 className='self-end text-[min(8.6vw,3.75rem)] leading-[1.03] font-extrabold tracking-[-0.025em] [word-spacing:0.04em] max-md:self-center md:text-[min(5.4vw,4.875rem)]'>
        Hey, I'm{' '}
        <span className='block text-primary-500 dark:text-coral'>
          Aaron Christopher.
        </span>
      </h1>
      <picture className='col-start-2 row-start-1 w-full max-w-[33rem] justify-self-end md:row-span-2'>
        <source
          media='(width < 48rem)'
          srcSet={portraitSmall.src}
          width={336}
          height={387}
        />
        <img
          src={portrait.src}
          alt='Pixel art of Aaron with his laptop and a sleeping cat'
          width={672}
          height={774}
          fetchPriority='high'
          className='h-auto w-full'
        />
      </picture>
      <div className='col-span-full self-start md:col-span-1'>
        <div className='max-w-[57ch] space-y-4 text-base leading-[1.6] text-pretty text-zinc-700 sm:text-lg lg:space-y-5 xl:text-xl dark:text-zinc-300 [&_strong]:font-semibold [&_strong]:text-dark dark:[&_strong]:text-light'>
          <p>
            My background is in backend development and Linux systems
            administration. I’ve built APIs with <strong>Go</strong> and{' '}
            <strong>Node.js</strong>, deployed them with Docker, and used GitHub
            Actions to automate releases.
          </p>
          <p>
            At the Apple Developer Academy, I learned <strong>Swift</strong> and
            went on to release apps on the App Store. I also build mobile
            interfaces with React Native and web apps with React and TypeScript.
          </p>
          <p>
            When a feature starts in Figma, I use MCP to give a coding agent
            access to the design. Then I compare the running app with the
            original, right down to the type sizes and spacing.
          </p>
        </div>
        <div className='mt-7 flex flex-wrap gap-3 text-base sm:gap-4 lg:mt-8'>
          <UnstyledLink
            href={`${LINK_SHORTENER_URL}/academic_resume`}
            className={clsxm(
              action,
              'bg-primary-500 font-semibold text-white hover:bg-primary-600 dark:bg-coral dark:text-dark dark:hover:bg-primary-200',
            )}
          >
            <FileText aria-hidden='true' className='size-[1.15em]' />
            View my CV
          </UnstyledLink>
          <UnstyledLink
            href={LINK_SHORTENER_URL}
            className={clsxm(
              action,
              'group border border-zinc-400 hover:border-current hover:bg-black/5 dark:border-zinc-600 dark:hover:border-current dark:hover:bg-white/5',
            )}
          >
            My links
            <ArrowUpRight
              aria-hidden='true'
              className='size-[1.15em] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
            />
          </UnstyledLink>
        </div>
      </div>
    </section>
    <section className='border-t border-zinc-300 py-10 sm:py-14 lg:py-16 dark:border-zinc-700'>
      <h2 className='mb-7 flex items-center gap-3 text-3xl font-bold tracking-tight sm:mb-10 sm:text-4xl lg:text-[2.75rem]'>
        <CodeXml
          aria-hidden='true'
          className='size-[1em] text-primary-500 dark:text-coral'
        />
        Tech Stack
      </h2>
      <TechStack />
    </section>
  </div>
);

export default AboutPage;
