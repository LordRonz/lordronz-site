'use client';

import {
  ArrowLeft,
  ArrowUp,
  Clock3,
  Eye,
  History,
  Languages,
} from 'lucide-react';
import { getMDXComponent } from 'mdx-bundler/client';
import { type ReactNode, useMemo } from 'react';

import Comment from '@/components/content/Comment';
import CopyButton from '@/components/content/CopyButton';
import MDXComponents from '@/components/content/MDXComponents';
import TableOfContents from '@/components/content/TableOfContents';
import CloudinaryImg from '@/components/images/CloudinaryImg';
import UnstyledLink from '@/components/links/UnstyledLink';
import useContentMeta from '@/hooks/useContentMeta';
import useScrollSpy from '@/hooks/useScrollSpy';
import { cleanBlogPrefix } from '@/lib/blog';
import type { BlogType, PostHeading } from '@/types/frontmatters';

type SingleBlogPageProps = {
  headings: PostHeading[];
  postNavigation: ReactNode;
  translationSlug?: string;
} & BlogType;

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const link =
  'inline-flex min-h-11 items-center gap-2.5 rounded-xs hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-safe:transition-colors dark:hover:text-coral';

const PostViews = ({ slug }: { slug: string }) => {
  const meta = useContentMeta(`b_${cleanBlogPrefix(slug)}`, {
    runIncrement: true,
  });
  const views = meta?.currentViews;

  if (views == null) return null;
  return (
    <span className='inline-flex items-center gap-2'>
      <span aria-hidden='true' className='mr-2'>
        ·
      </span>
      <Eye aria-hidden='true' className='size-[1.25em]' />
      {views.toLocaleString('en-US')} {views === 1 ? 'view' : 'views'}
    </span>
  );
};

const BackToTop = () => (
  <a className={link} href='#post'>
    <ArrowUp aria-hidden='true' className='size-5' />
    Back to top
  </a>
);

const PostContents = ({ headings }: { headings: PostHeading[] }) => {
  const activeSection = useScrollSpy(headings);
  return (
    <aside className='border-b border-zinc-300 bg-light max-lg:top-17 max-lg:z-30 max-lg:has-[nav]:sticky md:max-lg:top-21 lg:col-start-2 lg:row-start-1 lg:border-0 dark:border-zinc-700 dark:bg-dark'>
      <div className='grid grid-cols-[1fr_auto] items-center gap-x-3 text-sm text-zinc-700 lg:sticky lg:top-28 lg:block lg:text-base dark:text-zinc-300'>
        {headings.length > 1 && (
          <TableOfContents
            toc={headings}
            minLevel={Math.min(...headings.map(({ level }) => level))}
            activeSection={activeSection ?? headings[0].id}
          />
        )}
        <div className='col-start-2 row-start-1 flex flex-wrap items-center gap-x-6 self-start lg:border-zinc-300 lg:text-sm lg:text-zinc-600 lg:not-first:mt-4 lg:not-first:border-t lg:not-first:pt-1 lg:dark:border-zinc-700 lg:dark:text-zinc-400 lg:[&_svg]:size-4'>
          <CopyButton
            kind='link'
            getText={() => location.origin + location.pathname}
          />
          <div className='hidden lg:block'>
            <BackToTop />
          </div>
        </div>
      </div>
    </aside>
  );
};

const SingleBlogPage = ({
  code,
  frontmatter,
  headings,
  postNavigation,
  translationSlug,
}: SingleBlogPageProps) => {
  const Component = useMemo(() => getMDXComponent(code), [code]);
  const { slug, title, banner, publishedAt, lastUpdated, readingTime } =
    frontmatter;
  const isIndonesian = slug.startsWith('id-');
  const lang = isIndonesian ? 'id' : 'en';
  const source = `main/src/contents/blog/${slug}.mdx`;
  const repo = 'https://github.com/lordronz/lordronz-site';

  return (
    <article
      id='post'
      aria-labelledby='post-title'
      className='mx-auto w-[90%] max-w-[50rem] scroll-mt-24 pb-10 tracking-normal lg:max-w-[72.5rem] lg:pb-16'
    >
      <header
        className={`grid items-center gap-y-4 pt-1 pb-4 sm:py-8 lg:gap-x-[3%] lg:pt-9 lg:pb-10 ${banner ? 'lg:grid-cols-[minmax(0,1fr)_37.5%]' : ''}`}
      >
        <div className='min-w-0'>
          <div className='flex flex-wrap items-center gap-x-4 text-sm text-zinc-700 sm:gap-x-7 sm:text-base dark:text-zinc-300'>
            <UnstyledLink href='/blog' className={link}>
              <ArrowLeft className='size-5' aria-hidden='true' />
              All posts
            </UnstyledLink>
            {translationSlug && (
              <>
                <span
                  className='h-4 w-px bg-zinc-400 dark:bg-zinc-600'
                  aria-hidden='true'
                />
                <UnstyledLink
                  href={`/blog/${translationSlug}`}
                  hrefLang={isIndonesian ? 'en' : 'id'}
                  className={link}
                >
                  <Languages className='size-5' aria-hidden='true' />
                  {isIndonesian ? 'English' : 'Bahasa Indonesia'}
                </UnstyledLink>
              </>
            )}
          </div>
          <h1
            id='post-title'
            lang={lang}
            className='mt-2 max-w-[32ch] text-[clamp(1.55rem,6.4vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.018em] text-balance wrap-anywhere sm:mt-4 lg:text-[min(3.65vw,3.125rem)]'
          >
            {title}
          </h1>
          <div className='mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-700 sm:mt-6 sm:text-base min-[70rem]:gap-x-4 xl:text-[1.0625rem] dark:text-zinc-300'>
            <div className='flex w-full items-center gap-3 sm:w-auto sm:gap-4'>
              <UnstyledLink
                href='/about'
                rel='author'
                className='rounded-xs font-semibold text-dark hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 dark:text-light dark:hover:text-coral'
              >
                Aaron Christopher
              </UnstyledLink>
              <span aria-hidden='true'>·</span>
              <time dateTime={publishedAt}>
                {dateFormat.format(new Date(publishedAt))}
              </time>
            </div>
            <span className='hidden sm:inline' aria-hidden='true'>
              ·
            </span>
            <span className='inline-flex items-center gap-2'>
              <Clock3 aria-hidden='true' className='size-[1.1em]' />
              {readingTime.text}
            </span>
            <PostViews slug={slug} />
          </div>
          {lastUpdated && (
            <UnstyledLink
              href={`${repo}/commits/${source}`}
              className={`${link} mt-1 text-sm text-zinc-600 dark:text-zinc-400`}
            >
              <History aria-hidden='true' className='size-4' />
              Updated {dateFormat.format(new Date(lastUpdated))}
            </UnstyledLink>
          )}
        </div>
        {banner && (
          <CloudinaryImg
            publicId={`lordronz-site/banner/${banner}`}
            alt=''
            width={960}
            height={500}
            aspect={{ width: 48, height: 25 }}
            priority
            sizes='(min-width: 1290px) 435px, (min-width: 1024px) 34vw, (min-width: 890px) 800px, 90vw'
            className='rounded-xl max-lg:aspect-[2.7]!'
          />
        )}
      </header>
      <div className='grid grid-cols-1 border-t border-zinc-300 lg:grid-cols-[minmax(0,1fr)_26%] lg:gap-x-[4%] lg:pt-9 dark:border-zinc-700'>
        <PostContents headings={headings} />
        <div className='min-w-0 pt-5 sm:pt-8 lg:col-start-1 lg:row-start-1 lg:pt-0'>
          <div className='mdx post-body prose dark:prose-invert' lang={lang}>
            {/* eslint-disable-next-line react-hooks/static-components -- MDX is compiled once per post. */}
            <Component components={MDXComponents} />
          </div>

          {postNavigation}
          <Comment />
          <div className='mt-6 flex flex-wrap items-center justify-between gap-x-2.5 text-sm text-zinc-700 sm:text-base dark:text-zinc-300'>
            <UnstyledLink href='/blog' className={link}>
              <ArrowLeft className='size-5' aria-hidden='true' />
              All posts
            </UnstyledLink>
            <UnstyledLink className={link} href={`${repo}/blob/${source}`}>
              Edit on GitHub
            </UnstyledLink>
            <div className='lg:hidden'>
              <BackToTop />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SingleBlogPage;
