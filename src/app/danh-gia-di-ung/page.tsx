import type { Metadata } from 'next';
import { ChecklistRunner } from '@/components/ChecklistRunner';
import { allergyChecklist } from '@/data/checklists/di-ung';

export const metadata: Metadata = {
  title: 'Bảng Sàng Lọc & Đánh Giá Nguy Cơ Dị Ứng Ở Trẻ',
  description: allergyChecklist.subtitle,
  alternates: { canonical: '/danh-gia-di-ung' },
};

export default function AllergyChecklistPage() {
  return <ChecklistRunner slug="danh-gia-di-ung" />;
}
