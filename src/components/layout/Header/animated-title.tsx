const AnimatedTitle = () => (
  <span className='inline-flex items-center gap-2 font-mono text-xl font-bold tracking-tight md:text-2xl'>
    <span aria-hidden='true' className='text-primary-500 dark:text-coral'>
      &gt;
      <span className='inline-block motion-safe:group-hover:animate-pulse'>
        _
      </span>
    </span>
    <span>@lordronz</span>
  </span>
);

export default AnimatedTitle;
