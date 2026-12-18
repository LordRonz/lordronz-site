import Image from 'next/image';

import navCat from '@/assets/images/nav-cat.avif';
import UnstyledLink from '@/components/links/UnstyledLink';

const NotFound = () => (
  <section className='site-width flex flex-col items-center py-12 text-center tracking-normal sm:py-16'>
    <Image
      src={navCat.src}
      alt=''
      width={192}
      height={107}
      unoptimized
      loading='eager'
      fetchPriority='high'
      className='mb-5 h-auto w-40 sm:w-48'
    />
    <h1 className='text-[clamp(6rem,31vw,11rem)] leading-[0.85] font-extrabold tracking-[-0.04em]'>
      404<span className='text-primary-500 dark:text-coral'>.</span>
    </h1>
    <h2 className='mt-5 text-2xl font-semibold sm:text-3xl'>Page Not Found</h2>
    <div className='mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-7'>
      <UnstyledLink className='playground-action min-w-48' href='/'>
        Back to home
      </UnstyledLink>
      <UnstyledLink
        href='/projects'
        className='inline-flex min-h-11 items-center font-semibold text-primary-500 underline decoration-2 underline-offset-4 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 dark:text-coral dark:hover:text-primary-200'
      >
        Projects
      </UnstyledLink>
    </div>
  </section>
);

export default NotFound;
