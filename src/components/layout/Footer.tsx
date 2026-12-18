import { Gamepad2 } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import {
  SiGithub,
  SiGitlab,
  SiHackerrank,
  SiLeetcode,
  SiNpm,
  SiStackoverflow,
  SiYoutube,
} from 'react-icons/si';

import UnstyledLink from '@/components/links/UnstyledLink';
import NowPlaying from '@/components/NowPlaying';
import { LINK_SHORTENER_URL } from '@/constants/env';

import CopyEmail from './Footer/CopyEmail';

const url_shortener = LINK_SHORTENER_URL;
const copyrightYear = new Date().getFullYear();
const socials = [
  {
    label: 'GitHub',
    link: `${url_shortener}/github`,
    icon: SiGithub,
  },
  {
    label: 'GitLab',
    link: `${url_shortener}/gitlab`,
    icon: SiGitlab,
  },
  {
    label: 'Hackerrank',
    link: `${url_shortener}/hackerrank`,
    icon: SiHackerrank,
  },
  {
    label: 'LeetCode',
    link: `${url_shortener}/leetcode`,
    icon: SiLeetcode,
  },
  {
    label: 'LinkedIn',
    link: `${url_shortener}/linkedin`,
    icon: FaLinkedin,
  },
  {
    label: 'Stack Overflow',
    link: `${url_shortener}/stackoverflow`,
    icon: SiStackoverflow,
  },
  {
    label: 'NPM',
    link: `${url_shortener}/npm`,
    icon: SiNpm,
  },
  {
    label: 'YouTube',
    link: `${url_shortener}/youtube`,
    icon: SiYoutube,
  },
] as const;

const footerLinkStyle =
  'inline-flex min-h-8 items-center rounded-xs hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 motion-safe:transition-colors dark:hover:text-light';

const playground = [
  { href: '/components', text: 'Components' },
  { href: '/quotes', text: 'Quotes' },
  { href: '/apps/ttt', text: 'Tic-tac-toe' },
];

const Footer = () => (
  <footer className='site-width grid grid-cols-1 items-center justify-items-center gap-y-3 border-t border-zinc-300 pt-5 pb-8 font-mono text-sm tracking-tight text-zinc-600 min-[56rem]:grid-cols-[minmax(0,1fr)_auto] min-[56rem]:justify-items-start min-[56rem]:gap-x-6 min-[56rem]:gap-y-1 lg:pb-10 xl:gap-y-2 xl:pb-12 xl:text-base dark:border-zinc-700 dark:text-zinc-400'>
    <p className='text-zinc-700 dark:text-zinc-300'>
      &copy; {copyrightYear} Aaron Christopher
    </p>
    <div className='flex w-full max-w-sm min-w-0 items-center justify-between min-[56rem]:-mr-3 min-[56rem]:w-auto min-[56rem]:max-w-none min-[56rem]:justify-self-end lg:gap-2 xl:gap-3'>
      <CopyEmail />
      {socials.map((social) => (
        <UnstyledLink
          key={social.link}
          aria-label={social.label}
          title={social.label}
          className='inline-flex size-10 items-center justify-center rounded-full hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-primary-300 motion-safe:transition-colors sm:size-11 dark:hover:text-coral'
          href={social.link}
        >
          <social.icon
            aria-hidden='true'
            focusable='false'
            className='size-5 xl:size-[1.375rem]'
          />
        </UnstyledLink>
      ))}
    </div>
    <NowPlaying />
    <div className='grid grid-cols-2 justify-items-center gap-x-5 gap-y-1 sm:flex min-[56rem]:justify-self-end lg:gap-x-8'>
      {footerLinks.map(({ href, text, tooltip }) => (
        <UnstyledLink
          key={href}
          title={tooltip}
          className={footerLinkStyle}
          href={href}
        >
          {text}
        </UnstyledLink>
      ))}
    </div>
    <nav
      aria-label='Playground'
      className='flex flex-wrap items-center justify-center gap-x-4 min-[56rem]:col-span-2 min-[56rem]:justify-self-end lg:gap-x-8'
    >
      <span className='hidden items-center gap-2 text-zinc-700 sm:flex dark:text-zinc-300'>
        <Gamepad2
          aria-hidden='true'
          className='size-5 text-primary-500 dark:text-coral'
        />
        Playground
      </span>
      {playground.map(({ href, text }) => (
        <UnstyledLink
          key={href}
          href={href}
          nextLinkProps={{ transitionTypes: ['navigation'] }}
          className={footerLinkStyle}
        >
          {text}
        </UnstyledLink>
      ))}
    </nav>
  </footer>
);

const footerLinks: { href: string; text: string; tooltip: string }[] = [
  {
    href: 'https://go.aaronct.dev/trakteer',
    text: 'Trakteer',
    tooltip: 'Support me through Trakteer!',
  },
  {
    href: 'https://go.aaronct.dev/saweria',
    text: 'Saweria',
    tooltip: 'Support me through Saweria!',
  },
  {
    href: 'https://go.aaronct.dev/github-sponsor',
    text: 'GitHub Sponsor',
    tooltip: 'Support me through GitHub Sponsor!',
  },
  {
    href: 'https://github.com/lordronz/lordronz-site',
    text: 'Source Code',
    tooltip: "View this website's source code",
  },
];

export default Footer;
