import {
  BriefcaseBusiness,
  GraduationCap,
  type LucideIcon,
  Trophy,
} from 'lucide-react';
import Image from 'next/image';

import portrait from '@/assets/images/aaron-small.avif';
import CVActions from '@/components/content/CVActions';
import { LINK_SHORTENER_URL } from '@/constants/env';
import { MY_NAME } from '@/constants/metadata';

const experience = [
  {
    name: 'Komunal Indonesia',
    detail: 'Software engineer',
    description: 'Built the DepositoBPR mobile app in Flutter.',
  },
  {
    name: 'Social Circles Co.',
    detail: 'Software engineer',
    description:
      'Developed a social app in React Native with a Django backend.',
  },
  {
    name: 'Freelance',
    detail: 'Full-stack engineer',
    description:
      'Used .NET and Blazor to build a clinic’s staff portal and an HR system.',
  },
  {
    name: 'Apple Developer Academy | UC',
    detail: 'iOS developer',
    description:
      'Helped build Moco Kids, an iOS reading game where kids scan flashcards to answer questions.',
  },
];

type SectionProps = {
  title: string;
  icon: LucideIcon;
  entries: typeof experience;
};

const CVSection = ({ title, icon: Icon, entries }: SectionProps) => (
  <section className='grid gap-y-5 border-t border-zinc-300 py-7 lg:grid-cols-[27%_1fr] lg:py-8 dark:border-zinc-700 print:py-5'>
    <h2 className='flex items-start gap-3 text-2xl leading-tight lg:text-[min(2.2vw,1.75rem)] print:text-xl'>
      <Icon
        aria-hidden='true'
        strokeWidth={1.8}
        className='size-[1.2em] shrink-0 text-primary-500 dark:text-coral'
      />
      {title}
    </h2>
    <ul className='divide-y divide-zinc-200 dark:divide-zinc-800'>
      {entries.map(({ name, detail, description }) => (
        <li
          key={name}
          className='break-inside-avoid py-4 first:pt-0 last:pb-0 print:py-3'
        >
          <div className='flex flex-col items-baseline justify-between gap-x-5 gap-y-1 sm:flex-row sm:flex-wrap'>
            <h3 className='text-xl leading-tight text-balance md:text-2xl xl:text-[1.625rem] print:text-base'>
              {name}
            </h3>
            <span className='font-mono text-sm text-zinc-600 sm:text-base xl:text-lg dark:text-zinc-400 print:text-xs'>
              {detail}
            </span>
          </div>
          <p className='mt-1.5 text-base leading-normal tracking-[0.01em] text-pretty text-zinc-700 lg:text-lg dark:text-zinc-300 print:text-sm'>
            {description}
          </p>
        </li>
      ))}
    </ul>
  </section>
);

const CVPage = () => (
  <article id='cv' className='site-width tracking-normal'>
    <div className='grid grid-cols-[26%_1fr] items-center gap-x-4 gap-y-6 pt-6 pb-8 sm:grid-cols-[8rem_1fr] sm:gap-x-7 sm:py-10 lg:grid-cols-[min(13vw,12rem)_1fr_auto] lg:gap-x-6 lg:py-6 xl:gap-x-9 print:block print:py-4'>
      <Image
        src={portrait.src}
        width={336}
        height={387}
        unoptimized
        loading='eager'
        alt=''
        fetchPriority='high'
        className='h-auto w-full sm:max-lg:row-span-2 print:hidden'
      />
      <div>
        <h1 className='text-[6.6vw] leading-[1.08] font-extrabold tracking-[-0.012em] text-balance sm:text-[min(4.8vw,2.5rem)] lg:text-[min(3.3vw,3.25rem)] print:text-3xl'>
          {MY_NAME}
          <span className='text-primary-500 dark:text-coral'>.</span>
        </h1>
        <p className='mt-2 flex flex-col items-start gap-x-3 gap-y-0.5 text-sm text-zinc-600 min-[23rem]:text-base sm:flex-row sm:items-center sm:text-lg xl:mt-3 xl:text-[1.375rem] dark:text-zinc-300 print:text-sm'>
          Software engineer
          <span aria-hidden='true' className='hidden sm:inline'>
            ·
          </span>
          <a
            href='mailto:me@aaronct.dev'
            className='rounded-xs underline decoration-zinc-400 underline-offset-4 hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 dark:decoration-zinc-500 dark:hover:text-coral'
          >
            me@aaronct.dev
          </a>
        </p>
      </div>
      <CVActions />
    </div>
    <CVSection
      title='Experience'
      icon={BriefcaseBusiness}
      entries={experience}
    />
    <CVSection
      title='Education'
      icon={GraduationCap}
      entries={[
        {
          name: 'Sepuluh Nopember Institute of Technology',
          detail: '2019 – 2023',
          description: 'Bachelor’s degree in Computer Engineering',
        },
      ]}
    />
    <CVSection
      title='Award'
      icon={Trophy}
      entries={[
        {
          name: 'COMPFEST AI Innovation Challenge',
          detail: '2022',
          description:
            'Won second place for a trip planner that used a genetic algorithm and the Google Maps API.',
        },
      ]}
    />
    <p className='hidden border-t pt-4 text-sm print:block'>
      <a href={`${LINK_SHORTENER_URL}/academic_resume`}>
        Full CV at {LINK_SHORTENER_URL}/academic_resume
      </a>
    </p>
  </article>
);

export default CVPage;
