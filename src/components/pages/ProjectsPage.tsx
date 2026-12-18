import ProjectIndex from '@/components/content/ProjectIndex';

const ProjectsPage = () => (
  <section
    id='projects-index'
    className='site-width pb-12 tracking-normal lg:pb-20'
  >
    <div className='grid grid-cols-[3fr_2fr] items-center gap-y-4 py-6 sm:py-8 md:py-6 lg:px-[3.5%] xl:pt-4'>
      <h1 className='text-[min(11.8vw,4rem)] leading-none font-extrabold tracking-[-0.018em] md:self-end md:text-[clamp(4rem,6.3vw,5.75rem)]'>
        Projects<span className='text-primary-500 dark:text-coral'>.</span>
      </h1>
      <picture className='col-start-2 row-start-1 w-full max-w-56 justify-self-end md:row-span-2 md:w-[clamp(14rem,25vw,23rem)] md:max-w-none'>
        <source
          media='(width < 48rem)'
          srcSet='/images/projects/toolbox-small.avif'
          width={320}
          height={194}
        />
        <img
          src='/images/projects/toolbox.avif'
          alt=''
          width={640}
          height={388}
          fetchPriority='high'
          className='h-auto w-full'
        />
      </picture>
      <p className='col-span-full max-w-[38ch] self-start text-base leading-[1.5] tracking-[0.012em] text-balance text-zinc-700 sm:text-lg md:col-span-1 md:text-[clamp(1.125rem,1.65vw,1.5rem)] dark:text-zinc-300'>
        I build tools for developers, web apps, and the occasional game or chat
        bot.
      </p>
    </div>
    <ProjectIndex />
  </section>
);

export default ProjectsPage;
