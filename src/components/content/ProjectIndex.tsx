'use client';

import {
  ArrowUpRight,
  Bot,
  Box,
  Cloud,
  Gamepad2,
  Image as ImageIcon,
  PanelsTopLeft,
  Puzzle,
  Search,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import UnstyledLink from '@/components/links/UnstyledLink';
import { categoryByKind, type Project, projects } from '@/constants/projects';

const ProjectPreview = dynamic(
  () => import('@/components/images/ProjectPreview'),
  { ssr: false },
);

const categories = ['All', ...new Set(Object.values(categoryByKind))];
const icons = {
  Plugin: Puzzle,
  Library: Box,
  'Web app': PanelsTopLeft,
  Game: Gamepad2,
  Bot,
  API: Cloud,
};
const focus =
  'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';
const action = `${focus} inline-flex min-h-11 items-center gap-1.5 rounded-xs text-base font-medium hover:text-primary-500 motion-safe:transition-colors md:min-h-9 lg:text-lg dark:hover:text-coral`;

const ProjectLink = ({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title: string;
}) => (
  <UnstyledLink
    href={href}
    className={action}
    aria-label={`${label} for ${title}`}
  >
    {label}
    <ArrowUpRight
      aria-hidden='true'
      className='size-[1.3em] text-zinc-500 dark:text-zinc-400'
    />
  </UnstyledLink>
);

const ProjectRow = ({ project }: { project: Project }) => {
  const { title, kind, description, tags, github, demo, npm, image } = project;
  const Icon = icons[kind];
  const [preview, setPreview] = useState(false);

  return (
    <li className='grid items-start gap-x-5 gap-y-2 pt-5 pb-3 md:grid-cols-[16%_1fr_6.25rem] md:px-3 md:py-4 xl:gap-x-8 xl:px-5'>
      <div className='flex items-center gap-2 font-mono text-sm text-zinc-600 md:pt-1 lg:gap-4 lg:text-base xl:text-lg dark:text-zinc-300'>
        <Icon
          aria-hidden='true'
          strokeWidth={1.8}
          className='size-[1.5em] shrink-0 text-primary-500 xl:size-8 dark:text-coral'
        />
        {kind}
      </div>
      <div className='min-w-0 [overflow-wrap:anywhere]'>
        <h2 className='text-xl leading-tight font-bold tracking-[0.005em] text-balance lg:text-2xl xl:text-[1.625rem]'>
          {title}
        </h2>
        <p className='mt-1 text-base leading-normal tracking-[0.01em] text-pretty text-zinc-700 md:mt-0 lg:text-lg dark:text-zinc-300'>
          {description}
        </p>
        <div className='mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-zinc-600 md:mt-1 xl:gap-x-5 xl:text-[1.0625rem] dark:text-zinc-300'>
          {tags.map((tag) => (
            <span key={tag}>
              <span className='font-bold text-primary-500 dark:text-coral'>
                #
              </span>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className='flex flex-wrap items-start gap-x-5 md:flex-col'>
        <ProjectLink
          href={`https://github.com/${github}`}
          label='GitHub'
          title={title}
        />
        {npm && (
          <ProjectLink
            href={`https://www.npmjs.com/package/${npm}`}
            label='npm'
            title={title}
          />
        )}
        {demo && <ProjectLink href={demo} label='Demo' title={title} />}
        {image && (
          <button
            type='button'
            aria-label={`Preview ${title}`}
            className={action}
            onClick={() => setPreview(true)}
          >
            Preview
            <ImageIcon
              aria-hidden='true'
              className='size-[1.1em] text-zinc-500 dark:text-zinc-400'
            />
          </button>
        )}
      </div>
      {preview && image && (
        <ProjectPreview
          src={`/images/projects/${image}`}
          alt={`${title} screenshot`}
          close={() => setPreview(false)}
        />
      )}
    </li>
  );
};

const entries = projects.map((project) => ({
  project,
  category: categoryByKind[project.kind],
  searchText: [
    project.title,
    project.kind,
    project.description,
    project.github,
    ...project.tags,
  ]
    .join(' ')
    .toLowerCase(),
}));

const ProjectIndex = () => {
  const searchInput = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const words = search
    .trim()
    .toLowerCase()
    .split(/\s+#?|^#/);
  const results = entries.filter(
    (entry) =>
      (category === 'All' || entry.category === category) &&
      words.every((word) => entry.searchText.includes(word)),
  );

  return (
    <>
      <div className='flex flex-col gap-4 border-b border-zinc-300 pb-5 md:flex-row md:items-center md:justify-between xl:pl-3 dark:border-zinc-700'>
        <div
          role='group'
          aria-label='Project category'
          className='flex flex-wrap justify-between text-base tracking-[0.012em] min-[26rem]:justify-start min-[26rem]:gap-5 lg:text-lg xl:gap-8 xl:text-xl'
        >
          {categories.map((label) => (
            <button
              key={label}
              type='button'
              aria-pressed={category === label}
              onClick={() => setCategory(label)}
              className={`${focus} min-h-11 min-w-11 border-b-[3px] border-transparent px-1 font-medium text-zinc-600 hover:text-dark aria-pressed:border-primary-500 aria-pressed:font-bold aria-pressed:text-dark motion-safe:transition-colors xl:min-h-12 xl:px-2 dark:text-zinc-300 dark:hover:text-light dark:aria-pressed:border-coral dark:aria-pressed:text-light`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className='flex h-11 items-center gap-3 rounded-[0.625rem] border border-zinc-400 bg-black/[0.02] px-4 focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500 hover:border-zinc-600 motion-safe:transition-colors md:w-[min(32vw,22rem)] xl:h-12 xl:gap-4 xl:px-6 xl:text-lg dark:border-zinc-600 dark:bg-white/[0.03] dark:focus-within:border-coral dark:focus-within:ring-coral dark:hover:border-zinc-400'>
          <Search aria-hidden='true' className='size-[1.2em] shrink-0' />
          <input
            ref={searchInput}
            type='search'
            aria-label='Search projects'
            placeholder='Search projects'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className='w-full min-w-0 border-0 bg-transparent p-0 font-normal placeholder:text-zinc-600 focus:ring-0 xl:text-lg dark:placeholder:text-zinc-400'
          />
        </label>
      </div>
      <p className='sr-only' role='status'>
        {results.length} {results.length === 1 ? 'project' : 'projects'}
      </p>
      {results.length ? (
        <ul className='divide-y divide-zinc-300 dark:divide-zinc-700'>
          {results.map(({ project }) => (
            <ProjectRow key={project.github} project={project} />
          ))}
        </ul>
      ) : (
        <div className='py-16 text-center'>
          <h2 className='text-xl'>No projects found</h2>
          <button
            type='button'
            className={`${focus} mt-2 min-h-11 font-medium text-primary-500 underline-offset-4 hover:underline dark:text-coral`}
            onClick={() => {
              setCategory('All');
              setSearch('');
              searchInput.current?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
};

export default ProjectIndex;
