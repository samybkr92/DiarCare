// app/api/escrow/approve/route.ts — a client validates a finished stage (checks run in approve_milestone)
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { renovation_id } = await req.json();
  if (!renovation_id) return NextResponse.json({ error: 'renovation_id required' }, { status: 400 });

  const { error } = await supabase.rpc('approve_milestone', { p_renovation_id: renovation_id });
  if (error) return NextResponse.json({ error: error.message }, { status: 409 });

  return NextResponse.json({ success: true });
}
