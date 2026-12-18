'use client';

import { ArrowRight, FileText, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';

import ColorModeToggle from '@/components/ColorModeToggle';
import AnimatedTitle from '@/components/layout/Header/animated-title';
import UnstyledLink from '@/components/links/UnstyledLink';

type MobileMenuProps = { links: { href: string; label: string }[] };

const linkStyles =
  'flex items-center gap-2 rounded-xs hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 active:opacity-70 aria-[current]:text-primary-500 motion-safe:transition-colors dark:hover:text-coral dark:aria-[current]:text-coral';

function currentSection(pathname: string, href: string) {
  if (pathname === href) return 'page';
  if (href !== '/' && pathname?.startsWith(`${href}/`)) return 'location';
}

export const MobileMenu = ({ links }: MobileMenuProps) => {
  const pathname = usePathname();
  const drawer = useRef<HTMLDivElement>(null);
  const close = useCallback(() => drawer.current?.hidePopover(), []);

  useEffect(() => {
    const desktop = window.matchMedia?.('(min-width: 48rem)');
    desktop?.addEventListener('change', close);
    return () => desktop?.removeEventListener('change', close);
  }, [close]);

  return (
    <div
      ref={drawer}
      id='drawer-navigation'
      className='mobile-navigation inset-0 m-0 h-dvh w-full overflow-clip border-0 bg-transparent p-0 text-dark dark:text-light'
      popover='auto'
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          close();
        }
      }}
    >
      {/* Keep the entire tap inside the popover so Safari can't click a link behind it. */}
      <button
        type='button'
        aria-label='Dismiss navigation'
        tabIndex={-1}
        className='absolute inset-0 size-full cursor-pointer bg-black/60 backdrop-blur-[4px]'
        popoverTarget='drawer-navigation'
        popoverTargetAction='hide'
      />
      <div className='mobile-navigation-drawer relative ml-auto flex h-full w-[calc(100%-3.5rem)] max-w-[22rem] flex-col overflow-y-auto overscroll-contain rounded-l-3xl border-l border-black/10 bg-light px-6 shadow-2xl dark:border-white/10 dark:bg-dark'>
        <div className='flex items-center justify-between gap-2 py-3'>
          <AnimatedTitle />
          <button
            type='button'
            aria-label='Close navigation menu'
            autoFocus
            className='mr-[calc(5vw-2rem)] inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-primary-300 dark:hover:bg-white/10'
            popoverTarget='drawer-navigation'
            popoverTargetAction='hide'
          >
            <X aria-hidden='true' strokeWidth={1.75} />
          </button>
        </div>
        <nav className='flex grow flex-col' aria-label='Mobile'>
          <ul className='divide-y divide-zinc-300 dark:divide-zinc-800'>
            {[{ href: '/', label: 'Home' }, ...links].map(({ href, label }) => {
              const current = currentSection(pathname, href);
              return (
                <li key={href}>
                  <UnstyledLink
                    href={href}
                    nextLinkProps={{ transitionTypes: ['navigation'] }}
                    onClick={close}
                    aria-current={current}
                    className={`${linkStyles} group justify-between leading-tight font-bold tracking-[-0.028em]`}
                  >
                    <span>{label}</span>
                    {current ? null : (
                      <ArrowRight
                        aria-hidden='true'
                        strokeWidth={1.6}
                        className='size-[1.375rem] text-zinc-500 group-hover:text-inherit motion-safe:transition-transform motion-safe:group-hover:translate-x-1 dark:text-zinc-400'
                      />
                    )}
                  </UnstyledLink>
                </li>
              );
            })}
          </ul>
          <div className='mobile-navigation-tools mt-auto'>
            <div className='flex items-center justify-between border-t border-zinc-300 dark:border-zinc-700'>
              <UnstyledLink
                href='/cv'
                nextLinkProps={{ transitionTypes: ['navigation'] }}
                onClick={close}
                aria-current={currentSection(pathname, '/cv')}
                className={`${linkStyles} min-h-11 text-base font-semibold tracking-tight`}
              >
                <FileText aria-hidden='true' className='size-5' /> View my CV
              </UnstyledLink>
              <div className='-mr-3'>
                <ColorModeToggle />
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};
