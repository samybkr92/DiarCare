// app/api/bookings/route.ts — Service booking API
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { property_id, service_category, scheduled_date, notes, cost_eur = 0 } = body;

  if (!property_id || !service_category || !scheduled_date) {
    return NextResponse.json({ error: 'property_id, service_category, scheduled_date required' }, { status: 400 });
  }

  // Verify property belongs to user
  const { data: prop } = await supabase
    .from('properties')
    .select('id')
    .eq('id', property_id)
    .eq('owner_id', user.id)
    .single();

  if (!prop) return NextResponse.json({ error: 'Property not found' }, { status: 404 });

  const { data, error } = await supabase
    .from('service_bookings')
    .insert({
      client_id: user.id,
      property_id,
      service_category,
      scheduled_date,
      notes,
      cost_eur,
      status: 'pending',
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ booking: data }, { status: 201 });
}

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await supabase
    .from('service_bookings')
    .select('*, properties(title, wilaya)')
    .eq('client_id', user.id)
    .order('scheduled_date', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ bookings: data });
}
