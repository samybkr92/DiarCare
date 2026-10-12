// lib/zoom.ts — Zoom API wrapper (Server-side, OAuth2 Server-to-Server)

const ZOOM_BASE_URL = 'https://api.zoom.us/v2';

async function getZoomToken(): Promise<string> {
  const accountId = process.env.ZOOM_ACCOUNT_ID!;
  const clientId = process.env.ZOOM_CLIENT_ID!;
  const clientSecret = process.env.ZOOM_CLIENT_SECRET!;

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch(
    `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${accountId}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      next: { revalidate: 3500 }, // token lasts 1 hour
    }
  );

  if (!res.ok) throw new Error('Failed to obtain Zoom token');
  const data = await res.json();
  return data.access_token;
}

export interface CreateMeetingParams {
  topic: string;
  start_time: string; // ISO 8601
  duration: number;   // minutes
  agenda?: string;
  password?: string;
}

export interface ZoomMeeting {
  id: number;
  join_url: string;
  start_url: string;
  password: string;
  topic: string;
  start_time: string;
}

export async function createZoomMeeting(params: CreateMeetingParams): Promise<ZoomMeeting> {
  const token = await getZoomToken();

  const res = await fetch(`${ZOOM_BASE_URL}/users/me/meetings`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      topic: params.topic,
      type: 2, // scheduled
      start_time: params.start_time,
      duration: params.duration,
      agenda: params.agenda ?? '',
      settings: {
        host_video: true,
        participant_video: true,
        waiting_room: true,
        auto_recording: 'none',
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`Zoom API error: ${err.message}`);
  }

  return res.json();
}

export async function deleteZoomMeeting(meetingId: number): Promise<void> {
  const token = await getZoomToken();
  await fetch(`${ZOOM_BASE_URL}/meetings/${meetingId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}
