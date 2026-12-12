'use client';

import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

import NavigationItem from '@/components/NavigationItem';

type MobileMenuProps = { links: { href: string; label: string }[] };

export const MobileMenu = ({ links }: MobileMenuProps) => {
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia?.('(min-width: 48rem)');
    const close = () => drawer.current?.hidePopover();
    desktop?.addEventListener('change', close);
    return () => desktop?.removeEventListener('change', close);
  }, []);

  return (
    <div
      ref={drawer}
      id='drawer-navigation'
      aria-label='Mobile navigation'
      className='mobile-navigation-drawer inset-y-0 left-0 z-99 m-0 h-dvh w-80 max-w-[calc(100vw-3.5rem)] overflow-y-auto border-0 bg-light p-6 text-dark shadow-2xl dark:bg-dark dark:text-light'
      popover='auto'
    >
      <button
        type='button'
        aria-label='Close sidebar button'
        className='absolute top-3 right-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary-300 dark:hover:bg-white/10'
        popoverTarget='drawer-navigation'
        popoverTargetAction='hide'
      >
        <X aria-hidden='true' />
      </button>
      <nav className='mt-12' aria-label='Mobile'>
        <ul className='space-y-3 text-xl'>
          {links.map((link) => (
            <NavigationItem
              key={link.href}
              {...link}
              onClick={() => drawer.current?.hidePopover()}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
};
