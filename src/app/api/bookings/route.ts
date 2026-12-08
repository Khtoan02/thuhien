import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { BookingRecord, listDocuments, saveDocument } from '@/lib/firestore';
import { isRateLimited, sendNotificationMail } from '@/lib/mailer';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  const items = await listDocuments<BookingRecord>('bookings', 100);
  return NextResponse.json({ success: true, items });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  if (isRateLimited(`booking:${ip}`)) {
    return NextResponse.json({ success: false, message: 'Quá nhiều yêu cầu.' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Partial<BookingRecord>;
    if (!body.parent_name || !body.phone || !body.concern) {
      return NextResponse.json({ success: false, message: 'Vui lòng điền đủ họ tên, SĐT và nội dung.' }, { status: 400 });
    }

    const record: BookingRecord = {
      id: `book_${Date.now()}`,
      parent_name: String(body.parent_name).trim(),
      phone: String(body.phone).trim(),
      child_name: String(body.child_name || '').trim(),
      child_age: String(body.child_age || '').trim(),
      concern: String(body.concern).trim(),
      preferred_time: String(body.preferred_time || ''),
      status: 'pending',
      created_at: new Date().toLocaleString('vi-VN'),
      created_at_iso: new Date().toISOString(),
    };

    const saved = await saveDocument('bookings', record.id, record as unknown as Record<string, unknown>);

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      sendNotificationMail({
        subject: `[Thu Hiền] Đặt lịch tư vấn mới từ ${record.parent_name}`,
        html: `<p><strong>Phụ huynh:</strong> ${record.parent_name}</p><p><strong>SĐT:</strong> ${record.phone}</p><p><strong>Bé:</strong> ${record.child_name} (${record.child_age})</p><p><strong>Khung giờ:</strong> ${record.preferred_time}</p><p><strong>Nội dung:</strong> ${record.concern}</p>`,
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, saved, id: record.id });
  } catch {
    return NextResponse.json({ success: false, message: 'Lỗi xử lý dữ liệu.' }, { status: 400 });
  }
}
