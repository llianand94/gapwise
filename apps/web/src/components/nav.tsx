'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { tabClass } from '@/components/ui/tab';

const links = [
  { href: '/', label: 'Vacancies' },
  { href: '/profile', label: 'Profile' },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1">
      {links.map(({ href, label }) => {
        const active =
          href === '/'
            ? pathname === '/' || pathname.startsWith('/vacancies')
            : pathname.startsWith(href);
        return (
          <Link key={href} href={href} className={tabClass(active)}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
