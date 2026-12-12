'use client';

import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ChevronDown,
  Search,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import BlogCard, { type BlogEntry } from '@/components/content/blog/BlogCard';
import TopicPicker from '@/components/content/blog/TopicPicker';

const control =
  'flex h-11 min-w-0 items-center justify-center gap-2 rounded-[0.625rem] border border-zinc-400 px-3 text-base font-medium focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500 hover:border-zinc-600 motion-safe:transition-colors xl:h-[3.25rem] xl:gap-4 xl:px-6 xl:text-lg dark:border-zinc-600 dark:focus-within:border-coral dark:focus-within:ring-coral dark:hover:border-zinc-400 [&_svg]:size-[1.2em] [&_svg]:shrink-0';
const focus =
  'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';

const orders = {
  newest: 'Newest',
  oldest: 'Oldest',
  most: 'Most views',
  fewest: 'Fewest views',
};

type Order = keyof typeof orders;

const BlogIndex = ({ posts, tags }: { posts: BlogEntry[]; tags: string[] }) => {
  const [language, setLanguage] = useState('English');
  const [search, setSearch] = useState('');
  const [topics, setTopics] = useState<string[]>([]);
  const [order, setOrder] = useState<Order>('newest');
  const hasViews = posts.some((post) => post.views !== undefined);

  // Restore the existing session preference after the server render.
  useEffect(() => {
    try {
      const ascending = sessionStorage.getItem('blog-sort-dir') === 'asc';
      if (hasViews && sessionStorage.getItem('blog-sort') === '1') {
        setOrder(ascending ? 'fewest' : 'most');
      } else {
        setOrder(ascending ? 'oldest' : 'newest');
      }
    } catch {
      // Keep the default sort when storage is disabled.
    }
  }, [hasViews]);

  const changeOrder = (value: Order) => {
    setOrder(value);
    try {
      sessionStorage.setItem(
        'blog-sort',
        value === 'most' || value === 'fewest' ? '1' : '0',
      );
      sessionStorage.setItem(
        'blog-sort-dir',
        value === 'oldest' || value === 'fewest' ? 'asc' : 'desc',
      );
    } catch {
      // The current page can still sort without persisting the preference.
    }
  };

  const resetFilters = () => {
    setSearch('');
    setTopics([]);
  };

  const query = search.trim().toLowerCase();
  const words = query.split(/\s+/);
  const languagePosts = posts.filter(
    (post) => post.slug.startsWith('id-') === (language === 'Bahasa Indonesia'),
  );
  const results = languagePosts.filter(
    (post) =>
      topics.every((topic) => post.topics.includes(topic)) &&
      (!query ||
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        words.every((word) =>
          post.topics.some((topic) => topic.toLowerCase().includes(word)),
        )),
  );
  // getBlogs already returns newest first.
  if (order === 'oldest') results.reverse();
  if (order === 'most' || order === 'fewest') {
    const direction = order === 'most' ? -1 : 1;
    results.sort((a, b) => direction * ((a.views ?? 0) - (b.views ?? 0)));
  }

  const languageTopics = new Set(languagePosts.flatMap((post) => post.topics));
  const available = new Set(results.flatMap((post) => post.topics));
  const SortIcon =
    order === 'oldest' || order === 'fewest'
      ? ArrowUpNarrowWide
      : ArrowDownWideNarrow;
  const count = `${results.length} ${results.length === 1 ? 'post' : 'posts'}`;

  return (
    <>
      <div className='flex flex-col gap-4 border-b border-zinc-300 pb-5 min-[58rem]:flex-row min-[58rem]:items-center min-[58rem]:justify-between xl:pb-7 xl:pl-3 dark:border-zinc-700'>
        <div
          role='group'
          aria-label='Post language'
          className='flex gap-5 text-base tracking-[0.012em] lg:text-lg xl:gap-8 xl:text-xl'
        >
          {['English', 'Bahasa Indonesia'].map((label) => (
            <button
              key={label}
              type='button'
              aria-pressed={language === label}
              onClick={() => {
                if (label === language) return;
                setLanguage(label);
                resetFilters();
              }}
              className={`${focus} min-h-11 border-b-[3px] border-transparent px-1 font-medium text-zinc-600 hover:text-dark aria-pressed:border-primary-500 aria-pressed:font-bold aria-pressed:text-dark motion-safe:transition-colors xl:min-h-14 xl:px-2 dark:text-zinc-300 dark:hover:text-light dark:aria-pressed:border-coral dark:aria-pressed:text-light`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className='flex gap-2 sm:gap-3 xl:gap-5'>
          <label
            className={`${control} grow bg-black/[0.02] min-[58rem]:w-[23vw] min-[58rem]:max-w-84 dark:bg-white/[0.03]`}
          >
            <Search aria-hidden='true' />
            <input
              type='search'
              aria-label='Search posts'
              placeholder='Search posts'
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className='w-full min-w-0 border-0 bg-transparent p-0 font-normal placeholder:text-zinc-600 focus:ring-0 xl:text-lg dark:placeholder:text-zinc-400'
            />
          </label>
          <TopicPicker
            className={control}
            tags={tags.filter((tag) => languageTopics.has(tag))}
            topics={topics}
            onChange={setTopics}
            available={available}
            count={count}
          />
          <label
            className={`${control} relative shrink-0 cursor-pointer max-sm:w-11`}
          >
            <SortIcon aria-hidden='true' />
            <select
              aria-label='Sort posts'
              value={order}
              onChange={(event) => changeOrder(event.target.value as Order)}
              className='absolute inset-0 size-full cursor-pointer opacity-0'
            >
              {Object.entries(orders).map(([value, label]) => (
                <option
                  key={value}
                  value={value}
                  disabled={
                    !hasViews && (value === 'most' || value === 'fewest')
                  }
                >
                  {label}
                </option>
              ))}
            </select>
            <span aria-hidden='true' className='max-sm:hidden'>
              {orders[order]}
            </span>
            <ChevronDown aria-hidden='true' className='max-sm:hidden' />
          </label>
        </div>
      </div>

      <p className='sr-only' role='status'>
        {count}
      </p>
      {results.length ? (
        <ul className='divide-y divide-zinc-300 dark:divide-zinc-700'>
          {results.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </ul>
      ) : (
        <div className='py-16 text-center'>
          <h2 className='text-xl'>No posts found</h2>
          <button
            type='button'
            className={`${focus} mt-2 min-h-11 font-medium text-primary-500 underline-offset-4 hover:underline dark:text-coral`}
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
};

export default BlogIndex;
