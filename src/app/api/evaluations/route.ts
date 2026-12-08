import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { EvaluationRecord, listDocuments, saveDocument } from '@/lib/firestore';
import { isRateLimited, sendNotificationMail } from '@/lib/mailer';

function normalizePhone(phone: string): string {
  return String(phone || '').replace(/\D/g, '');
}

export async function GET(req: NextRequest) {
  const phone = req.nextUrl.searchParams.get('phone') || '';
  const cleanPhone = normalizePhone(phone);

  if (!cleanPhone) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ success: false, message: 'Thiếu số điện thoại tra cứu.' }, { status: 400 });
    }
    const items = await listDocuments<EvaluationRecord>('evaluations', 100);
    return NextResponse.json({ success: true, items });
  }

  const all = await listDocuments<EvaluationRecord>('evaluations', 200);
  const matched = all.filter((item) => normalizePhone(item.phone) === cleanPhone);
  return NextResponse.json({ success: true, items: matched });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  if (isRateLimited(`eval:${ip}`)) {
    return NextResponse.json({ success: false, message: 'Quá nhiều yêu cầu.' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Partial<EvaluationRecord>;
    if (!body.id || !body.checklist_id) {
      return NextResponse.json({ success: false, message: 'Dữ liệu đánh giá không hợp lệ.' }, { status: 400 });
    }

    const record: EvaluationRecord = {
      id: String(body.id),
      checklist_id: String(body.checklist_id),
      checklist_title: String(body.checklist_title || ''),
      child_name: String(body.child_name || 'Bé'),
      child_age: String(body.child_age || ''),
      parent_name: String(body.parent_name || 'Phụ huynh'),
      phone: String(body.phone || ''),
      gender: String(body.gender || ''),
      weight: String(body.weight || ''),
      height: String(body.height || ''),
      risk_level: String(body.risk_level || 'low'),
      risk_title: String(body.risk_title || ''),
      score: Number(body.score || 0),
      summary: String(body.summary || ''),
      advice: String(body.advice || ''),
      extra: body.extra || {},
      created_at: String(body.created_at || new Date().toLocaleString('vi-VN')),
      created_at_iso: String(body.created_at_iso || new Date().toISOString()),
    };

    const saved = await saveDocument('evaluations', record.id, record as unknown as Record<string, unknown>);

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      sendNotificationMail({
        subject: `[Thu Hiền] Phiếu sàng lọc mới: ${record.child_name} - ${record.risk_title}`,
        html: `<p><strong>Bài:</strong> ${record.checklist_title}</p><p><strong>Bé:</strong> ${record.child_name} (${record.child_age})</p><p><strong>SĐT:</strong> ${record.phone || 'Không có'}</p><p><strong>Kết quả:</strong> ${record.risk_title}</p>`,
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, saved, id: record.id });
  } catch {
    return NextResponse.json({ success: false, message: 'Lỗi xử lý dữ liệu.' }, { status: 400 });
  }
}
