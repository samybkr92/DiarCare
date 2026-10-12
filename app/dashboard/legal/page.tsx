// app/dashboard/legal/page.tsx — Legal & Paperwork Hub
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Topbar } from '@/components/dashboard/Topbar';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { StatusBadge, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { FileText, Lock, Download, Upload, Plus, AlertCircle } from 'lucide-react';

const CASE_TYPE_LABELS: Record<string, string> = {
  title_deed: 'Livret Foncier',
  inheritance: 'Succession',
  tax: 'Fiscalité Foncière',
  power_of_attorney: 'Procuration',
  notary: 'Rendez-vous Notarial',
};

export default async function LegalPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: legalCases } = await supabase
    .from('legal_cases')
    .select('*, legal_documents(*), properties(title, wilaya)')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });

  const cases = legalCases ?? [];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar
        title="Juridique & Administratif"
        subtitle="Dossiers légaux et documents sécurisés"
      />

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Header actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-500">{cases.length} dossier(s) actif(s)</p>
          <Button variant="secondary" size="sm">
            <Plus className="w-3.5 h-3.5" /> Ouvrir un dossier
          </Button>
        </div>

        {/* Info banner */}
        <div className="flex items-start gap-3 p-4 border border-zinc-800 bg-zinc-900/50">
          <Lock className="w-4 h-4 text-gold mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-medium text-white mb-1">Coffre-fort Sécurisé</p>
            <p className="text-xs text-zinc-500">
              Tous vos documents (actes, procurations, contrats) sont chiffrés et stockés en Europe.
              Accès sécurisé 24/7 avec journal d&apos;accès.
            </p>
          </div>
        </div>

        {cases.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 text-center">
            <FileText className="w-12 h-12 text-zinc-700" />
            <div>
              <p className="text-base font-medium text-zinc-300">Aucun dossier juridique</p>
              <p className="text-sm text-zinc-600 mt-1">Ouvrez un dossier pour commencer les démarches.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {cases.map((c) => {
              const docs = (c.legal_documents ?? []) as any[];
              const prop = (c as any).properties;

              return (
                <Card key={c.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline">{CASE_TYPE_LABELS[c.case_type] ?? c.case_type}</Badge>
                          <StatusBadge status={c.status} />
                        </div>
                        {prop && (
                          <p className="text-xs text-zinc-600">
                            {prop.title} — {prop.wilaya}
                          </p>
                        )}
                      </div>
                      {c.assigned_notary && (
                        <div className="text-right">
                          <p className="text-xs text-zinc-500">Notaire assigné</p>
                          <p className="text-xs font-medium text-white">{c.assigned_notary}</p>
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-4">
                    {c.description && (
                      <p className="text-sm text-zinc-400">{c.description}</p>
                    )}

                    {/* Documents */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs text-zinc-500 uppercase tracking-wider">
                          Documents ({docs.length})
                        </p>
                        <button className="text-xs text-zinc-500 hover:text-white flex items-center gap-1.5 transition-colors">
                          <Upload className="w-3.5 h-3.5" /> Ajouter
                        </button>
                      </div>

                      {docs.length === 0 ? (
                        <div className="border border-dashed border-zinc-800 p-4 text-center">
                          <p className="text-xs text-zinc-600">Aucun document joint</p>
                          <button className="text-xs text-zinc-400 hover:text-white mt-1 transition-colors">
                            Glisser-déposer ou cliquer pour ajouter
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          {docs.map((doc: any) => (
                            <div
                              key={doc.id}
                              className="flex items-center gap-3 px-3 py-2.5 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-colors group"
                            >
                              <FileText className="w-4 h-4 text-zinc-600 shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-zinc-300 truncate">{doc.name}</p>
                                <p className="text-xs text-zinc-600">{formatDate(doc.uploaded_at)}</p>
                              </div>
                              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <Download className="w-4 h-4 text-zinc-400 hover:text-white" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Opened date */}
                    <p className="text-xs text-zinc-700">
                      Dossier ouvert le {formatDate(c.created_at)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
