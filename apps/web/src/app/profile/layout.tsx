import { Suspense } from 'react';
import { ProfileTabs } from '@/components/profile-tabs';
import { PageHeader } from '@/components/ui/page';

export default function ProfileLayout({ children }: LayoutProps<'/profile'>) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Only confirmed facts are used when a vacancy is analysed."
      />
      <Suspense>
        <ProfileTabs />
      </Suspense>
      {children}
    </div>
  );
}
