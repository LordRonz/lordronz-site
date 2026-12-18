import { Menu } from 'lucide-react';
import Link from 'next/link';

import ColorModeToggle from '@/components/ColorModeToggle';
import SkipToContent from '@/components/layout/Header/SkipToContent';
import { MobileMenu } from '@/components/layout/MobileMenu';
import NavigationItem from '@/components/NavigationItem';

import AnimatedTitle from './animated-title';

export const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

const Header = ({ ...rest }: React.ComponentPropsWithoutRef<'header'>) => (
  <header
    className='sticky top-0 z-50 bg-light motion-safe:transition-colors dark:bg-dark'
    {...rest}
  >
    <SkipToContent />
    <nav
      className='site-width flex items-center gap-4 py-3 md:gap-8 md:py-5 lg:gap-10'
      aria-label='Main'
    >
      <Link
        href='/'
        transitionTypes={['navigation']}
        prefetch={false}
        aria-label='@lordronz – Aaron Christopher, home'
        className='group mr-auto inline-flex min-h-11 items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300'
      >
        <AnimatedTitle />
      </Link>
      <ul className='hidden items-center gap-8 text-base md:flex lg:gap-10 lg:text-lg'>
        {links.map((link) => (
          <NavigationItem key={link.href} {...link} />
        ))}
      </ul>
      <div className='flex items-center md:gap-5 lg:gap-7'>
        <span
          className='hidden h-5 w-px bg-zinc-300 md:block dark:bg-zinc-700'
          aria-hidden='true'
        />
        <ColorModeToggle />
        <button
          type='button'
          aria-label='Open navigation menu'
          className='-mr-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary-300 md:hidden dark:hover:bg-white/10'
          popoverTarget='drawer-navigation'
        >
          <Menu aria-hidden='true' strokeWidth={1.75} />
        </button>
      </div>
    </nav>
    <MobileMenu links={links} />
  </header>
);

export default Header;
