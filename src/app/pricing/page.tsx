import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Bảng Giá & Gói Dịch Vụ Đồng Hành',
  description: 'Các gói đồng hành 3 ngày, 1 tháng và cam kết hoàn tiền 100% cùng Chuyên gia Thu Hiền.',
  alternates: { canonical: '/pricing' },
};

export default function PricingPage() {
  const plans = [
    {
      name: 'Gói Sàng Lọc & Đánh Giá Ban Đầu',
      price: 'Miễn phí',
      desc: 'Phù hợp cho ba mẹ muốn kiểm tra nhanh các dấu hiệu dinh dưỡng, thiếu sắt hoặc dị ứng của con.',
      features: [
        '3 bộ checklist chuyên sâu (Dinh dưỡng, Thiếu sắt, Dị ứng)',
        'Nhận phân loại mức độ nguy cơ ngay lập tức',
        'Lưu lịch sử tra cứu theo số điện thoại',
      ],
      ctaText: 'Làm bài sàng lọc',
      ctaHref: '/danh-gia-dinh-duong',
      highlight: false,
    },
    {
      name: 'Gói Đồng Hành Chuyên Sâu 1:1',
      price: 'Theo lộ trình cá nhân hóa',
      desc: 'Thiết kế lộ trình ăn uống, điều hòa giác quan bữa ăn và theo sát thực tế cùng gia đình.',
      features: [
        'Phân tích nhật ký ăn uống & hành vi 3–5 ngày',
        'Lộ trình từng bước phù hợp nhịp sinh hoạt gia đình',
        'Cam kết đồng hành & hoàn tiền 100% nếu không phù hợp',
      ],
      ctaText: 'Đặt lịch trao đổi 1:1',
      ctaHref: '/dat-lich',
      highlight: true,
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="eyebrow-badge">Dịch vụ &amp; đồng hành</span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#174C3B]">
          Gói đồng hành xây dựng thói quen ăn uống cho trẻ
        </h1>
        <p className="text-sm sm:text-base text-[#5F6E66]">
          Không bán gói đại trà, không tạo áp lực mua hàng — mọi lộ trình đều bắt đầu từ trao đổi thực tế về tình trạng của con.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-3xl p-6 sm:p-8 bg-white shadow-sm flex flex-col justify-between space-y-6 ${
              p.highlight ? 'border-2 border-[#174C3B] shadow-lg' : 'border border-[#8FAF91]/30'
            }`}
          >
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#174C3B]">{p.name}</h2>
                <div className="text-xl font-black text-[#F08A4B] mt-1">{p.price}</div>
              </div>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">{p.desc}</p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#174C3B]">
                {p.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>
            <Link
              href={p.ctaHref}
              className={p.highlight ? 'btn-pill-peach justify-center' : 'btn-pill-ghost justify-center'}
            >
              <span>{p.ctaText}</span>
              <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
