import { ArrowUpRight, Clock3, Eye } from 'lucide-react';

import UnstyledLink from '@/components/links/UnstyledLink';
import type { BlogFrontmatter } from '@/types/frontmatters';

export type BlogEntry = Pick<
  BlogFrontmatter,
  'slug' | 'title' | 'description'
> & {
  date: string;
  topics: string[];
  readingTime: string;
  views?: number;
};

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const BlogCard = ({ post }: { post: BlogEntry }) => (
  <li className='group relative grid scroll-mt-24 grid-cols-[1fr_auto] items-start gap-x-3 gap-y-2.5 py-6 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary-300 sm:py-7 md:grid-cols-[minmax(7.5rem,16.5%)_1fr_auto] md:gap-x-5 md:px-3 lg:py-8 xl:gap-x-8 xl:px-5'>
    <div className='col-span-full flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-600 min-[23rem]:text-[0.8125rem] sm:gap-x-4 sm:text-sm md:col-span-1 md:pt-1 xl:text-[0.9375rem] dark:text-zinc-400 [&_svg]:size-[1.1em]'>
      <time
        dateTime={post.date}
        className='text-zinc-700 md:w-full lg:text-base xl:text-lg dark:text-zinc-200'
      >
        {dateFormat.format(new Date(post.date))}
      </time>
      <span className='inline-flex items-center gap-1.5'>
        <Clock3 aria-hidden='true' />
        {post.readingTime}
      </span>
      {post.views !== undefined && (
        <span className='inline-flex items-center gap-2'>
          <Eye aria-hidden='true' />
          {post.views.toLocaleString('en-US')}
          <span className='sr-only'>views</span>
        </span>
      )}
    </div>
    <div
      className='min-w-0 [overflow-wrap:anywhere]'
      lang={post.slug.startsWith('id-') ? 'id' : 'en'}
    >
      <h2 className='text-xl leading-tight font-bold tracking-[0.005em] text-balance group-focus-within:text-primary-500 group-hover:text-primary-500 motion-safe:transition-colors lg:text-2xl xl:text-[1.625rem] dark:group-focus-within:text-coral dark:group-hover:text-coral'>
        <UnstyledLink
          href={`/blog/${post.slug}`}
          data-umami-event='Blog Card Click'
          data-umami-event-slug={post.slug}
          className='after:absolute after:inset-0 focus-visible:outline-none'
        >
          {post.title}
        </UnstyledLink>
      </h2>
      {post.description && (
        <p className='mt-2 text-base leading-[1.5] tracking-[0.01em] text-pretty text-zinc-700 lg:text-lg dark:text-zinc-300'>
          {post.description}
        </p>
      )}
      <div className='mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-zinc-600 xl:gap-x-5 xl:text-[1.0625rem] dark:text-zinc-300'>
        {post.topics.map((topic) => (
          <span key={topic}>
            <span className='font-bold text-primary-500 dark:text-coral'>
              #
            </span>
            {topic}
          </span>
        ))}
      </div>
    </div>
    <ArrowUpRight
      aria-hidden='true'
      strokeWidth={1.75}
      className='mt-0.5 size-5 text-zinc-500 group-focus-within:text-primary-500 group-hover:text-primary-500 motion-safe:transition motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:size-6 xl:size-8 dark:text-zinc-400 dark:group-focus-within:text-coral dark:group-hover:text-coral'
    />
  </li>
);

export default BlogCard;
