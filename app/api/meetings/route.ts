// app/api/meetings/route.ts — Meeting booking + Zoom creation
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createZoomMeeting } from '@/lib/zoom';

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { title, scheduled_at, duration_minutes = 30, admin_id } = body;

  if (!title || !scheduled_at) {
    return NextResponse.json({ error: 'title and scheduled_at are required' }, { status: 400 });
  }

  try {
    // Zoom is optional: without credentials the team adds the link by hand from the admin area
    let joinUrl: string | null = null;
    if (process.env.ZOOM_ACCOUNT_ID && process.env.ZOOM_CLIENT_ID && process.env.ZOOM_CLIENT_SECRET) {
      try {
        const zoomMeeting = await createZoomMeeting({ topic: title, start_time: scheduled_at, duration: duration_minutes });
        joinUrl = zoomMeeting.join_url;
      } catch {
        joinUrl = null;
      }
    }

    // Store in DB
    const { data, error } = await supabase
      .from('meetings')
      .insert({
        client_id: user.id,
        admin_id: admin_id ?? null,
        title,
        scheduled_at,
        duration_minutes,
        meeting_url: joinUrl,
        status: 'scheduled',
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ meeting: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data, error } = await supabase
    .from('meetings')
    .select('*')
    .eq('client_id', user.id)
    .order('scheduled_at', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ meetings: data });
}
