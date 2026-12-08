import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { isRateLimited, sendNotificationMail } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  if (isRateLimited(`mail:${ip}`)) {
    return NextResponse.json({ success: false, message: 'Rate limit exceeded' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as { to?: string; subject?: string; html?: string };
    const res = await sendNotificationMail({
      to: body.to,
      subject: body.subject || 'Kiểm tra kết nối email - Thu Hiền',
      html: body.html || '<p>Email kiểm tra từ hệ thống Thu Hiền.</p>',
    });
    if (!res.ok) {
      return NextResponse.json({ success: false, error: res.error }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Send email failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
