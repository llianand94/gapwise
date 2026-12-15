import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import { Suspense } from 'react';
import { Nav } from '@/components/nav';
import { Container } from '@/components/ui/container';
import { ProfileSummary } from '@/features/skills/components/profile-summary';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { default: 'Gapwise', template: '%s · Gapwise' },
  description: 'Job application tracker with AI fit analysis',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background">
        <header className="border-b border-slate-200 bg-white">
          <Container className="flex items-center justify-between py-3">
            <Link href="/" className="text-2xl font-bold tracking-tight text-accent-text">
              Gapwise
            </Link>
            <div className="flex items-center gap-4">
              <Suspense>
                <ProfileSummary />
              </Suspense>
              <Suspense>
                <Nav />
              </Suspense>
            </div>
          </Container>
        </header>
        <main className="flex-1 py-8">
          <Container>{children}</Container>
        </main>
      </body>
    </html>
  );
}
