import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Lời Khuyên Dinh Dưỡng Cho Trẻ Đặc Biệt',
  description: 'Tìm hiểu chế độ ăn GFCF+SF, nhóm thực phẩm khuyên dùng và nhóm cần hạn chế cho trẻ rối loạn phát triển.',
  alternates: { canonical: '/dinh-duong' },
};

export default function NutritionGuidePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-8">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="eyebrow-badge">Kiến thức dinh dưỡng khoa học</span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#174C3B]">
          Lời khuyên dinh dưỡng &amp; chế độ ăn GFCF+SF cho trẻ đặc biệt
        </h1>
        <p className="text-sm sm:text-base text-[#5F6E66]">
          Chế độ ăn giảm gánh nặng tiêu hóa (hạn chế Gluten, Casein, Đậu nành và đường tinh luyện) giúp ổn định trục Não – Ruột và cải thiện khả năng tiếp thu của trẻ.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-emerald-800">Nhóm thực phẩm ưu tiên</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#174C3B]">
            <li>• Đạm sạch dễ hấp thu: Thịt đỏ nạc, cá biển sâu ít thủy ngân, thịt gia cầm thả vườn, trứng (nếu không dị ứng).</li>
            <li>• Tinh bột tự nhiên không gluten: Gạo lứt, khoai lang, bí đỏ, yến mạch chứng nhận gluten-free, hạt diêm mạch.</li>
            <li>• Chất béo tốt cho não bộ: Dầu ô-liu ép lạnh, dầu quả bơ, dầu hạt lanh, hạt chia, óc chó.</li>
            <li>• Rau xanh &amp; quả ít đường: Bông cải xanh, rau ngót, cải bó xôi, bơ, việt quất, táo.</li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-rose-800">Nhóm cần cân nhắc hạn chế / theo dõi</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#174C3B]">
            <li>• Sữa bò &amp; chế phẩm chứa Casein (phô mai, sữa tươi, váng sữa) khi trẻ có dấu hiệu đầy hơi hoặc táo bón.</li>
            <li>• Bột mì &amp; thực phẩm chứa Gluten (bánh mì, mì gói, bánh quy công nghiệp).</li>
            <li>• Đường tinh luyện, bánh kẹo, nước ngọt có gas làm tăng hưng phấn và loạn khuẩn đường ruột.</li>
            <li>• Thực phẩm chế biến sẵn chứa phẩm màu tổng hợp, chất bảo quản và bột ngọt.</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black text-[#174C3B]">Muốn kiểm tra xem con có dấu hiệu nhạy cảm thực phẩm?</h3>
          <p className="text-xs sm:text-sm text-[#5F6E66]">Ba mẹ có thể làm nhanh bài sàng lọc nguy cơ dị ứng (22 dấu hiệu) hoặc dinh dưỡng (28 tiêu chí).</p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link href="/danh-gia-di-ung" className="btn-pill-peach">
            <span>Sàng lọc Dị ứng</span>
          </Link>
          <Link href="/danh-gia-dinh-duong" className="btn-pill-ghost">
            <span>Sàng lọc Dinh dưỡng</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
