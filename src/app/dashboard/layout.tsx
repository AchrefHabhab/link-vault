import { redirect } from 'next/navigation';

import { auth } from '@/lib/auth';

import { Sidebar } from './_components/sidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <div className="flex min-h-screen bg-neutral-950 text-white">
      <Sidebar
        userName={session.user.name ?? 'User'}
        userImage={session.user.image ?? null}
      />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
