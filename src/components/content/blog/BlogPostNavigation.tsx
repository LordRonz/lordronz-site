import { ArrowLeft, ArrowRight } from 'lucide-react';

import UnstyledLink from '@/components/links/UnstyledLink';
import clsxm from '@/lib/clsxm';
import type { BlogFrontmatter } from '@/types/frontmatters';

type PostLink = Pick<BlogFrontmatter, 'slug' | 'title'>;

const BlogPostNavigation = ({
  older,
  newer,
}: {
  older?: PostLink;
  newer?: PostLink;
}) => {
  if (!older && !newer) return null;

  return (
    <nav
      aria-label='Adjacent blog posts'
      className='my-10 grid gap-6 border-y border-zinc-300 py-6 sm:grid-cols-2 sm:gap-10 dark:border-zinc-700'
    >
      {[
        { post: older, label: 'Older post', rel: 'prev', Arrow: ArrowLeft },
        { post: newer, label: 'Newer post', rel: 'next', Arrow: ArrowRight },
      ].map(({ post, label, rel, Arrow }) =>
        post ? (
          <UnstyledLink
            key={rel}
            href={`/blog/${post.slug}`}
            rel={rel}
            className={clsxm(
              'flex min-w-0 flex-col gap-2 rounded-xs text-dark dark:text-light',
              'hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 motion-safe:transition-colors dark:hover:text-coral',
              rel === 'next' && 'sm:col-start-2 sm:text-right',
            )}
          >
            <span
              className={clsxm(
                'flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400',
                rel === 'next' &&
                  'flex-row-reverse justify-end sm:justify-start',
              )}
            >
              <Arrow
                aria-hidden='true'
                className='size-5 shrink-0 text-primary-500 dark:text-coral'
              />
              {label}
            </span>
            <span className='text-lg leading-tight font-semibold wrap-anywhere sm:text-xl'>
              {post.title}
            </span>
          </UnstyledLink>
        ) : null,
      )}
    </nav>
  );
};

export default BlogPostNavigation;
