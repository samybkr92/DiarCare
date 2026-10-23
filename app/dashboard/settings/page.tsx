// app/dashboard/settings/page.tsx — Paramètres
import { getSession } from '@/lib/session';
import { SettingsView } from '@/components/app/SettingsView';

export default async function SettingsPage() {
  const { profile } = await getSession();
  return <SettingsView profile={profile} area="client" />;
}
