import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

import navCat from '@/assets/images/nav-cat.avif';
import UnstyledLink from '@/components/links/UnstyledLink';

const NotFound = () => (
  <section className='site-width flex flex-col items-center py-10 text-center tracking-normal'>
    <h1 className='text-[min(31vw,11rem)] leading-[0.85] font-extrabold tracking-[-0.028em]'>
      <Image
        src={navCat.src}
        alt=''
        width={192}
        height={107}
        unoptimized
        loading='eager'
        fetchPriority='high'
        className='relative left-[0.18em] mx-auto -mb-[0.14em] h-auto w-[1.1em]'
      />
      404<span className='text-primary-500 dark:text-coral'>.</span>
    </h1>
    <h2 className='mt-4 text-2xl font-bold tracking-tight sm:mt-5 sm:text-3xl'>
      Page not found
    </h2>
    <p className='mt-2 text-base tracking-[0.012em] text-zinc-700 sm:text-lg dark:text-zinc-300'>
      I found this cat instead.
    </p>
    <UnstyledLink href='/' className='playground-action group mt-7 min-w-48'>
      <ArrowLeft
        aria-hidden='true'
        className='size-5 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1'
      />
      Back to home
    </UnstyledLink>
  </section>
);

export default NotFound;
