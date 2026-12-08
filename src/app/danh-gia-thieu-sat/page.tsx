import type { Metadata } from 'next';
import { ChecklistRunner } from '@/components/ChecklistRunner';
import { ironChecklist } from '@/data/checklists/thieu-sat';

export const metadata: Metadata = {
  title: 'Checklist Đánh Giá Nguy Cơ Thiếu Sắt Ở Trẻ Rối Loạn Phát Triển',
  description: ironChecklist.subtitle,
  alternates: { canonical: '/danh-gia-thieu-sat' },
};

export default function IronChecklistPage() {
  return <ChecklistRunner slug="danh-gia-thieu-sat" />;
}
