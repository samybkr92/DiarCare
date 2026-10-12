// app/api/escrow/approve/route.ts — DiarEscrow™ milestone approval
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { renovation_id } = await req.json();
  if (!renovation_id) return NextResponse.json({ error: 'renovation_id required' }, { status: 400 });

  // Verify the renovation belongs to a property owned by this client
  const { data: reno } = await supabase
    .from('renovations')
    .select('id, escrow_status, properties(owner_id)')
    .eq('id', renovation_id)
    .single();

  if (!reno) return NextResponse.json({ error: 'Renovation not found' }, { status: 404 });

  const prop = (reno as any).properties;
  if (prop?.owner_id !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  if (reno.escrow_status !== 'pending_approval') {
    return NextResponse.json({ error: 'No pending milestone to approve' }, { status: 409 });
  }

  const { data, error } = await supabase
    .from('renovations')
    .update({ escrow_status: 'released' })
    .eq('id', renovation_id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // TODO: Trigger Stripe/BaridiMob payout to contractor here

  return NextResponse.json({ success: true, renovation: data });
}
