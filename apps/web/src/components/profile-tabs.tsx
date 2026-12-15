'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/profile', label: 'Skills' },
  { href: '/profile/background', label: 'Background' },
];

export function ProfileTabs() {
  const pathname = usePathname();

  return (
    <nav className="inline-flex gap-1 rounded-lg bg-slate-100 p-1">
      {tabs.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`rounded-md px-4 py-1.5 text-sm font-medium ${
            pathname === href ? 'bg-white text-accent-text shadow-sm' : 'text-slate-600'
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
