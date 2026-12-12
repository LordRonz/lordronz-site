import typewriter from '@/assets/images/typewriter.avif';
import typewriterSmall from '@/assets/images/typewriter-small.avif';
import BlogIndex from '@/components/content/blog/BlogIndex';
import { cleanBlogPrefix } from '@/lib/blog';
import { pickContentMeta } from '@/lib/contentMeta';
import type { BlogFrontmatter } from '@/types/frontmatters';
import type { ContentMeta } from '@/types/meta';

const BlogPage = ({
  posts,
  tags,
  meta,
}: {
  posts: BlogFrontmatter[];
  tags: string[];
  meta?: ContentMeta[];
}) => {
  const views = new Map(
    pickContentMeta(meta, 'blog').map((item) => [item.slug, item.currentViews]),
  );
  const entries = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.lastUpdated ?? post.publishedAt,
    topics: post.tags.split(','),
    readingTime: post.readingTime.text,
    views: views.get(cleanBlogPrefix(post.slug)),
  }));

  return (
    <section
      id='blog-index'
      className='site-width pb-12 tracking-normal lg:pb-20'
    >
      <div className='grid grid-cols-2 items-center gap-y-4 pt-6 pb-6 sm:py-10 md:grid-cols-[3fr_2fr] md:gap-y-5 lg:px-[3.5%] lg:py-12 xl:pt-12 xl:pb-14'>
        <h1 className='text-[min(15vw,5.5rem)] leading-none font-extrabold tracking-[-0.018em] md:self-end md:text-[min(7.5vw,7rem)]'>
          Blog<span className='text-primary-500 dark:text-coral'>.</span>
        </h1>
        <picture className='col-start-2 row-start-1 w-full max-w-[24rem] justify-self-end sm:max-md:max-w-56 md:row-span-2 md:w-[min(26vw,24rem)]'>
          <source
            media='(width < 48rem)'
            srcSet={typewriterSmall.src}
            width={320}
            height={193}
          />
          <img
            src={typewriter.src}
            alt=''
            width={640}
            height={386}
            fetchPriority='high'
            className='h-auto w-full'
          />
        </picture>
        <p className='col-span-full max-w-[38ch] self-start text-base leading-[1.5] tracking-[0.012em] text-balance text-zinc-700 sm:text-lg md:col-span-1 md:text-[clamp(1.125rem,1.65vw,1.5rem)] dark:text-zinc-300'>
          Notes from building web and mobile apps, debugging APIs, and trying
          new tools.
        </p>
      </div>
      <BlogIndex posts={entries} tags={tags} />
    </section>
  );
};

export default BlogPage;
