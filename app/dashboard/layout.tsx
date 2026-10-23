// app/dashboard/layout.tsx — client area (admins can open it too, to see what clients see)
import { AppShell } from '@/components/app/AppShell';
import { getSession } from '@/lib/session';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getSession();

  return (
    <AppShell area="client" isAdmin={profile.role === 'admin'} user={{ name: profile.full_name, email: profile.email }}>
      {children}
    </AppShell>
  );
}
