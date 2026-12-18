import Image from 'next/image';

import Button from '@/components/buttons/Button';
import ArrowLink from '@/components/links/ArrowLink';
import ButtonLink from '@/components/links/ButtonLink';
import CustomLink from '@/components/links/CustomLink';
import UnstyledLink from '@/components/links/UnstyledLink';
import ComponentDemo from '@/components/pages/ComponentDemo';

const variants = ['primary', 'outline', 'ghost', 'light', 'dark'] as const;
const links = [
  ['primary', '/projects', 'Projects'],
  ['outline', '/blog', 'Blog'],
  ['ghost', '/about', 'About'],
  ['light', '/quotes', 'Quotes'],
  ['dark', '/apps/ttt', 'Tic-tac-toe'],
] as const;

const Example = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className='flex min-h-11 items-center justify-between gap-3'>
    <dt className='text-sm text-zinc-700 first-letter:uppercase sm:text-base dark:text-zinc-300'>
      {label}
    </dt>
    <dd className='flex w-36 shrink-0 justify-center'>{children}</dd>
  </div>
);

const ComponentsPage = () => (
  <section className='site-width py-6 tracking-normal sm:py-10'>
    <div className='mx-auto max-w-5xl'>
      <header className='mb-6 flex flex-col items-center gap-2 text-center md:mb-10 md:flex-row-reverse md:justify-between md:text-left'>
        <Image
          src='/images/projects/toolbox-small.avif'
          alt=''
          width={320}
          height={194}
          unoptimized
          loading='eager'
          fetchPriority='high'
          className='h-auto w-40 md:w-56'
        />
        <div>
          <h1 className='text-[min(11.6vw,4rem)] leading-none font-extrabold tracking-[-0.025em]'>
            Components
            <span className='text-primary-500 dark:text-coral'>.</span>
          </h1>
          <p className='mt-3 text-lg text-zinc-700 sm:text-xl dark:text-zinc-300'>
            Buttons and links from this site.
          </p>
        </div>
      </header>
      <div className='grid gap-7 md:grid-cols-2 md:gap-16 lg:gap-24'>
        <section className='border-t border-zinc-300 pt-5 dark:border-zinc-700'>
          <h2 className='mb-4 text-2xl font-bold'>Buttons</h2>
          <dl className='space-y-2'>
            {variants.map((variant) => (
              <Example key={variant} label={variant}>
                <ComponentDemo variant={variant} />
              </Example>
            ))}
            <Example label='Disabled'>
              <Button
                disabled
                className='min-h-11 w-36 justify-center rounded-lg border-zinc-400 bg-zinc-200 text-zinc-600 disabled:bg-zinc-200 disabled:hover:bg-zinc-200 disabled:hover:text-zinc-600 dark:border-zinc-700 dark:text-zinc-400 dark:disabled:bg-zinc-800 dark:disabled:hover:bg-zinc-800 dark:disabled:hover:text-zinc-400'
              >
                Button
              </Button>
            </Example>
          </dl>
        </section>
        <section className='border-t border-zinc-300 pt-5 dark:border-zinc-700'>
          <h2 className='mb-4 text-2xl font-bold'>Links</h2>
          <dl className='space-y-2'>
            <Example label='Default'>
              <CustomLink href='/projects'>Projects</CustomLink>
            </Example>
            <Example label='Arrow'>
              <ArrowLink href='/'>Home</ArrowLink>
            </Example>
            <Example label='Unstyled'>
              <UnstyledLink href='/cv'>CV</UnstyledLink>
            </Example>
            {links.map(([variant, href, title]) => (
              <Example key={variant} label={variant + ' button'}>
                <ButtonLink
                  variant={variant}
                  className='min-h-11 w-36 justify-center rounded-lg text-base'
                  href={href}
                >
                  {title}
                </ButtonLink>
              </Example>
            ))}
          </dl>
        </section>
      </div>
    </div>
  </section>
);

export default ComponentsPage;
