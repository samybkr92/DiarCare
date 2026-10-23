// app/admin/layout.tsx — team area, admins only
import { redirect } from 'next/navigation';
import { AppShell } from '@/components/app/AppShell';
import { getSession } from '@/lib/session';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getSession();
  if (profile.role !== 'admin') redirect('/dashboard');

  return (
    <AppShell area="admin" isAdmin user={{ name: profile.full_name, email: profile.email }}>
      {children}
    </AppShell>
  );
}
