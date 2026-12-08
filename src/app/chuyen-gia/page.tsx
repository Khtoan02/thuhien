import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Chuyên Gia Dinh Dưỡng Bùi Thu Hiền',
  description: 'Hồ sơ năng lực, 4 điểm tựa kinh nghiệm và triết lý đồng hành cùng cha mẹ có trẻ tự kỷ và trẻ ăn chọn lọc.',
  alternates: { canonical: '/chuyen-gia' },
};

export default function ExpertPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-10">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#8FAF91]/30 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            src="/favicon.png"
            alt="Chuyên gia Bùi Thu Hiền"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-[#EEF5EA]"
          />
          <div className="text-center sm:text-left space-y-2">
            <span className="eyebrow-badge">Hồ sơ chuyên gia</span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#174C3B]">Bùi Thu Hiền – Cùng Mẹ Hiểu Con</h1>
            <p className="text-sm sm:text-base text-[#5F6E66]">
              Người đồng hành dinh dưỡng và thói quen ăn uống cho gia đình có trẻ tự kỷ (ASD), chậm nói và rối loạn xử lý cảm giác.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#8FAF91]/20">
          {[
            {
              title: 'Lắng nghe thấu cảm người mẹ',
              desc: 'Không phán xét, không đổ lỗi cho cha mẹ; tập trung tháo gỡ áp lực tâm lý trong từng bữa ăn tại nhà.',
            },
            {
              title: 'Nguyên tắc an toàn pháp lý & y khoa',
              desc: 'Không khẳng định chữa khỏi tự kỷ, không bán thực phẩm chức năng hay thuốc bổ não, không thay thế chẩn đoán bác sĩ chuyên khoa.',
            },
            {
              title: 'Cá nhân hóa theo giác quan của trẻ',
              desc: 'Tôn trọng ngưỡng nhạy cảm mùi, vị, kết cấu của từng bé để mở rộng thực đơn tự nhiên, không ép ăn.',
            },
            {
              title: 'Bám sát đời sống thực tế gia đình',
              desc: 'Thiết kế các bước nhỏ khả thi với thời gian và điều kiện nấu nướng thực tế của gia đình Việt.',
            },
          ].map((card) => (
            <div key={card.title} className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/30 space-y-1.5">
              <h2 className="text-base font-black text-[#174C3B]">{card.title}</h2>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link href="/danh-gia-dinh-duong" className="btn-pill-peach">
            <span>Làm bài đánh giá dinh dưỡng</span>
            <span>→</span>
          </Link>
          <Link href="/dat-lich" className="btn-pill-ghost">
            <span>Đặt lịch trao đổi 1:1</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
