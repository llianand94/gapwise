'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { tabClass, tabListClass } from '@/components/ui/tab';

const tabs = [
  { href: '/profile', label: 'Skills' },
  { href: '/profile/background', label: 'Background' },
];

export function ProfileTabs() {
  const pathname = usePathname();

  return (
    <nav className={tabListClass}>
      {tabs.map(({ href, label }) => (
        <Link key={href} href={href} className={tabClass(pathname === href)}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
