import type { Metadata } from 'next';
import { SITE_INFO } from '@/data/site';

export const metadata: Metadata = {
  title: 'Kênh Thông Tin & Cộng Đồng Hiểu Con Từ Gốc',
  description: 'Kết nối cộng đồng Hiểu Con Từ Gốc trên Zalo, Facebook, TikTok và YouTube cùng Chuyên gia Thu Hiền.',
  alternates: { canonical: '/cong-dong' },
};

export default function CommunityPage() {
  const channels = [
    {
      name: 'Nhóm Zalo Cộng Đồng',
      desc: 'Trao đổi trực tiếp, nhận tài liệu thực đơn và hỏi đáp nhanh cùng Thu Hiền.',
      url: SITE_INFO.zaloLink,
      cta: 'Tham gia Zalo →',
      accent: 'bg-[#0068FF] text-white',
    },
    {
      name: 'Fanpage Facebook',
      desc: 'Cập nhật bài viết chuyên sâu về dinh dưỡng, giác quan và hành vi trẻ đặc biệt.',
      url: SITE_INFO.facebookUrl,
      cta: 'Theo dõi Facebook →',
      accent: 'bg-[#174C3B] text-white',
    },
    {
      name: 'Kênh TikTok',
      desc: 'Video ngắn hướng dẫn thực tế từng bước cho bữa ăn hàng ngày của bé.',
      url: SITE_INFO.tiktokUrl,
      cta: 'Xem TikTok →',
      accent: 'bg-zinc-900 text-white',
    },
    {
      name: 'Kênh YouTube',
      desc: 'Video phân tích chuyên sâu về trục Não – Ruột, vi chất và giải pháp tại nhà.',
      url: SITE_INFO.youtubeUrl,
      cta: 'Xem YouTube →',
      accent: 'bg-rose-600 text-white',
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-8">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="eyebrow-badge">Kết nối cộng đồng</span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#174C3B]">
          Kênh &amp; Cộng đồng Hiểu Con Từ Gốc
        </h1>
        <p className="text-sm sm:text-base text-[#5F6E66]">
          Đồng hành cùng hàng nghìn phụ huynh đang áp dụng dinh dưỡng khoa học và điều hòa giác quan cho con tại nhà.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {channels.map((ch) => (
          <div key={ch.name} className="bg-white rounded-3xl p-6 border border-[#8FAF91]/30 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <h2 className="text-lg font-black text-[#174C3B]">{ch.name}</h2>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">{ch.desc}</p>
            </div>
            <div>
              <a
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center px-5 py-2.5 rounded-full text-xs font-bold shadow-sm transition-opacity hover:opacity-90 ${ch.accent}`}
              >
                {ch.cta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
