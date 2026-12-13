// app/api/escrow/checkout/route.ts — Create a Stripe Checkout session for an escrow milestone
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createEscrowCheckoutSession } from '@/lib/payments';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { renovation_id, amount_eur, milestone_title } = body as {
    renovation_id?: string;
    amount_eur?: number;
    milestone_title?: string;
  };

  if (!renovation_id || !amount_eur || amount_eur <= 0) {
    return NextResponse.json({ error: 'renovation_id and positive amount_eur are required' }, { status: 400 });
  }

  // Verify the renovation belongs to a property owned by the signed-in user
  const { data: renovation } = await supabase
    .from('renovations')
    .select('id, title, properties!inner(owner_id)')
    .eq('id', renovation_id)
    .eq('properties.owner_id', user.id)
    .single();

  if (!renovation) {
    return NextResponse.json({ error: 'Renovation not found' }, { status: 404 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || req.nextUrl.origin;

  try {
    const session = await createEscrowCheckoutSession({
      renovationId: renovation.id,
      clientId: user.id,
      amountEur: amount_eur,
      milestoneTitle: milestone_title || renovation.title,
      customerEmail: user.email,
      successUrl: `${appUrl}/dashboard/renovations?checkout=success`,
      cancelUrl: `${appUrl}/dashboard/renovations?checkout=cancelled`,
    });
    return NextResponse.json(session);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Checkout failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
