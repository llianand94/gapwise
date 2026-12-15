import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FactList } from '@/features/profile-facts/components/fact-list';

export const metadata: Metadata = { title: 'Background' };

export default function BackgroundPage() {
  return (
    <Suspense fallback={<p className="text-slate-500">Loading...</p>}>
      <FactList />
    </Suspense>
  );
}
