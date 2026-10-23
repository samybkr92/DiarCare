// app/admin/settings/page.tsx — Paramètres, inside the team area
import { getSession } from '@/lib/session';
import { SettingsView } from '@/components/app/SettingsView';

export default async function AdminSettingsPage() {
  const { profile } = await getSession();
  return <SettingsView profile={profile} area="admin" />;
}
