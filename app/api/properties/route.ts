// app/api/properties/route.ts — Property management API
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ properties: data });
}

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { title, wilaya, address, property_type, surface_m2, estimated_value_eur } = body;

  if (!title || !wilaya || !address) {
    return NextResponse.json({ error: 'title, wilaya, address required' }, { status: 400 });
  }

  const VALID_WILAYAS = ['Algiers', 'Tizi Ouzou', 'Bejaia'];
  if (!VALID_WILAYAS.includes(wilaya)) {
    return NextResponse.json({ error: `wilaya must be one of: ${VALID_WILAYAS.join(', ')}` }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('properties')
    .insert({
      owner_id: user.id,
      title,
      wilaya,
      address,
      property_type: property_type ?? 'apartment',
      surface_m2: surface_m2 ?? null,
      estimated_value_eur: estimated_value_eur ?? null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ property: data }, { status: 201 });
}
