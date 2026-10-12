// app/admin/layout.tsx — Admin-only layout
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Sidebar } from '@/components/dashboard/Sidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  // Check admin role
  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') redirect('/dashboard');

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      <Sidebar isAdmin />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Admin indicator strip */}
        <div className="h-0.5 bg-gold w-full shrink-0" />
        {children}
      </div>
    </div>
  );
}
