import Link from 'next/link';
import { SITE_INFO } from '@/data/site';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="eyebrow-badge">
              <span>Đồng hành dinh dưỡng &amp; thói quen ăn uống</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#174C3B] leading-tight">
              Hiểu con từ gốc để mỗi bữa ăn trở thành giờ bình an của cả gia đình
            </h1>

            <p className="text-base sm:text-lg text-[#5F6E66] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Đồng hành cùng cha mẹ có trẻ tự kỷ (ASD), rối loạn phát triển hoặc trẻ ăn chọn lọc — xây dựng thói quen ăn uống phù hợp hơn bằng những bước nhỏ, cá nhân hóa và có thể duy trì trong đời sống thật.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link href="/danh-gia-dinh-duong" className="btn-pill-peach w-full sm:w-auto justify-center">
                <span>Làm Checklist Sàng Lọc</span>
                <span>→</span>
              </Link>
              <Link href="/dat-lich" className="btn-pill-ghost w-full sm:w-auto justify-center">
                <span>Đặt lịch trao đổi 1:1</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-xl space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/favicon.png"
                  alt="Chuyên gia Thu Hiền"
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-[#EEF5EA]"
                />
                <div>
                  <h2 className="text-lg font-black text-[#174C3B]">Bùi Thu Hiền</h2>
                  <p className="text-xs text-[#5F6E66] font-medium">Chuyên gia Dinh dưỡng &amp; Đồng hành Cha mẹ</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">
                &ldquo;Không ép ăn, không tạo áp lực mua gói đại trà — mọi lộ trình đều bắt đầu từ việc lắng nghe cơ thể, giác quan và nhịp sinh hoạt thực tế của con.&rdquo;
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#8FAF91]/20 text-xs">
                <div className="p-3 rounded-2xl bg-[#FAF7F0]">
                  <div className="font-black text-[#174C3B]">100% Cá nhân hóa</div>
                  <div className="text-[#5F6E66] text-[11px]">Theo khẩu vị &amp; giác quan</div>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF7F0]">
                  <div className="font-black text-[#174C3B]">An toàn y khoa</div>
                  <div className="text-[#5F6E66] text-[11px]">Không thuốc bổ não/TPCN</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Bộ Công Cụ Sàng Lọc */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="eyebrow-badge">Công cụ sàng lọc miễn phí</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#174C3B]">
            Ba mẹ có thể bắt đầu từ bài sàng lọc phù hợp với con
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/danh-gia-dinh-duong"
            className="bg-white rounded-3xl p-6 border border-[#8FAF91]/30 shadow-sm hover:shadow-md hover:border-[#174C3B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EEF5EA] text-[#174C3B] text-xs font-bold">
                28 tiêu chí
              </span>
              <h3 className="text-lg font-black text-[#174C3B]">Sàng lọc Dinh dưỡng &amp; Tiêu hóa</h3>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">
                Đánh giá toàn diện thói quen ăn nhai, nhạy cảm thực phẩm, tiêu hóa và bổ sung vi chất của bé.
              </p>
            </div>
            <span className="text-xs font-bold text-[#F08A4B]">Thực hiện ngay →</span>
          </Link>

          <Link
            href="/danh-gia-thieu-sat"
            className="bg-white rounded-3xl p-6 border border-[#8FAF91]/30 shadow-sm hover:shadow-md hover:border-[#174C3B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                14 câu hỏi
              </span>
              <h3 className="text-lg font-black text-[#174C3B]">Checklist Nguy cơ Thiếu sắt</h3>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">
                Phát hiện sớm dấu hiệu thiếu sắt, hội chứng chân không yên và rào cản hấp thu ảnh hưởng giấc ngủ.
              </p>
            </div>
            <span className="text-xs font-bold text-[#F08A4B]">Thực hiện ngay →</span>
          </Link>

          <Link
            href="/danh-gia-di-ung"
            className="bg-white rounded-3xl p-6 border border-[#8FAF91]/30 shadow-sm hover:shadow-md hover:border-[#174C3B] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-[#C2410C] text-xs font-bold">
                22 dấu hiệu
              </span>
              <h3 className="text-lg font-black text-[#174C3B]">Sàng lọc Nguy cơ Dị ứng</h3>
              <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">
                Kiểm tra 4 nhóm biểu hiện: Tiêu hóa, Ngoài da, Hô hấp và Hành vi – Thần kinh nghi ngờ dị ứng chậm.
              </p>
            </div>
            <span className="text-xs font-bold text-[#F08A4B]">Thực hiện ngay →</span>
          </Link>
        </div>
      </section>

      {/* 4 Nền tảng đồng hành */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#8FAF91]/30 shadow-sm space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="eyebrow-badge">4 nền tảng đồng hành tại nhà</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#174C3B]">
              Đi từng bước nhỏ nhưng bền vững cùng con
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                num: '01',
                title: 'Giải mã thế giới giác quan (Sensory)',
                desc: 'Nhận diện ngưỡng quá tải mùi, vị, kết cấu thức ăn để giảm phản ứng nôn trớ và sợ hãi bữa ăn.',
              },
              {
                num: '02',
                title: 'Bắt nhịp & kết nối cảm xúc (Floor time)',
                desc: 'Hạ mình ngang tầm mắt, chơi cùng con và tạo sự an toàn tâm lý trước khi đưa món mới.',
              },
              {
                num: '03',
                title: 'Đồng điều hòa cảm xúc & Meltdown',
                desc: 'Làm mỏ neo an toàn cho con, dịu dàng xoa dịu cơn bùng nổ mà không quát mắng hay ép ăn.',
              },
              {
                num: '04',
                title: 'Nhịp sinh hoạt trực quan (Visual Routine)',
                desc: 'Giúp con dự đoán được trình tự bữa ăn và hoạt động trong ngày, giảm lo âu và kháng cự.',
              },
            ].map((item) => (
              <div key={item.num} className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/30 space-y-2">
                <span className="text-xs font-black text-[#F08A4B]">{item.num}</span>
                <h3 className="text-base font-black text-[#174C3B]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#5F6E66] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a href={SITE_INFO.zaloLink} target="_blank" rel="noopener noreferrer" className="btn-pill-peach">
              <span>Kết nối Zalo trực tiếp</span>
              <span>→</span>
            </a>
            <Link href="/tra-cuu" className="btn-pill-ghost">
              <span>Tra cứu kết quả đã làm</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
