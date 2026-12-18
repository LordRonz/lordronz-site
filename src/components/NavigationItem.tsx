'use client';

import { usePathname } from 'next/navigation';

import UnstyledLink from '@/components/links/UnstyledLink';

export type NavigationItemProps = {
  href: string;
  label: string;
  onClick?: () => void;
};

const NavigationItem = ({ href, label, onClick }: NavigationItemProps) => {
  const pathname = usePathname();
  return (
    <li>
      <UnstyledLink
        href={href}
        nextLinkProps={{ transitionTypes: ['navigation'] }}
        onClick={onClick}
        aria-current={pathname === href ? 'page' : undefined}
        className='inline-flex min-h-11 items-center rounded-xs font-mono tracking-tight hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300 aria-[current=page]:text-primary-500 motion-safe:transition-colors dark:hover:text-coral dark:aria-[current=page]:text-coral'
      >
        {label}
      </UnstyledLink>
    </li>
  );
};

export default NavigationItem;
