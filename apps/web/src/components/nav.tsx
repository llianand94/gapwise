'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
          <Link
            key={href}
            href={href}
            className={`rounded px-3 py-1.5 text-sm font-medium ${
              active ? 'bg-accent-soft text-accent-text' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
