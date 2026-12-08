import type { Metadata } from 'next';
import { ChecklistRunner } from '@/components/ChecklistRunner';
import { nutritionChecklist } from '@/data/checklists/dinh-duong';

export const metadata: Metadata = {
  title: 'Phiếu Đánh Giá & Nhận Tư Vấn Dinh Dưỡng Cho Trẻ',
  description: nutritionChecklist.subtitle,
  alternates: { canonical: '/danh-gia-dinh-duong' },
};

export default function NutritionChecklistPage() {
  return <ChecklistRunner slug="danh-gia-dinh-duong" />;
}
