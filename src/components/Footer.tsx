import Link from 'next/link';
import { SITE_INFO, SitePageConfig } from '@/data/site';

interface FooterProps {
  pages: SitePageConfig[];
}

export function Footer({ pages }: FooterProps) {
  const enabledPages = pages.filter((p) => p.enabled !== false);

  return (
    <footer className="border-t border-[#8FAF91]/30 bg-[#FAF7F0] pt-14 pb-20 md:pb-12 text-[#174C3B] relative z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#8FAF91]/20">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/favicon.png"
                alt="Thu Hiền Logo"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-[#8FAF91]/30"
              />
              <div>
                <span className="font-bold text-lg text-[#174C3B] block leading-snug">
                  {SITE_INFO.brandName}
                </span>
                <span className="text-[11px] font-medium text-[#5F6E66] tracking-wider uppercase mt-0.5 block">
                  {SITE_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#5F6E66] leading-relaxed max-w-sm">
              Đồng hành cùng cha mẹ xây dựng thói quen ăn uống khoa học, tự lập và bình an cho trẻ rối loạn phát triển bằng những bước nhỏ, cá nhân hóa và bền vững trong đời sống thật.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#174C3B]/10 hover:bg-[#174C3B] text-[#174C3B] hover:text-white flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#174C3B]/10 hover:bg-[#174C3B] text-[#174C3B] hover:text-white flex items-center justify-center transition-colors"
                title="TikTok"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#174C3B]/10 hover:bg-[#174C3B] text-[#174C3B] hover:text-white flex items-center justify-center transition-colors"
                title="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-xs text-[#174C3B]">Danh Mục Website</h4>
            <ul className="space-y-2">
              {enabledPages.map((p) => (
                <li key={p.id}>
                  <Link href={p.path} className="text-xs text-[#5F6E66] hover:text-[#174C3B] transition-colors font-medium">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-xs text-[#174C3B]">Kênh Kết Nối &amp; Hỗ Trợ</h4>
            <div className="space-y-2.5 text-xs text-[#5F6E66]">
              <div>
                <span className="block text-[#8FAF91] font-bold uppercase text-[10px]">Hotline / Zalo Trực Tiếp</span>
                <a href={SITE_INFO.zaloLink} target="_blank" rel="noopener noreferrer" className="font-bold text-[#174C3B] hover:text-[#F08A4B] text-sm transition-colors">
                  {SITE_INFO.hotline}
                </a>
              </div>
              <div>
                <span className="block text-[#8FAF91] font-bold uppercase text-[10px]">Hòm Thư Điện Tử</span>
                <span className="font-medium text-[#174C3B]">{SITE_INFO.email}</span>
              </div>
              <div>
                <span className="block text-[#8FAF91] font-bold uppercase text-[10px]">Giờ Làm Việc</span>
                <span className="font-medium text-[#174C3B]">{SITE_INFO.workingHours}</span>
              </div>
              <div className="pt-2">
                <Link
                  href="/dat-lich"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#174C3B] text-white text-xs font-bold hover:bg-[#1F5A45] transition-colors shadow-sm"
                >
                  <span>Đặt Giờ Tư Vấn 1:1</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#5F6E66]">
          <p className="text-center md:text-left leading-relaxed">
            © 2026 Thu Hiền – Cùng Mẹ Hiểu Con. Mọi quyền được bảo lưu.
            <span className="block sm:inline sm:ml-2 text-[#8B9992]">
              *Nội dung nhằm mục đích hỗ trợ dinh dưỡng và thói quen tại gia đình, không thay thế chẩn đoán y khoa chuyên khoa.*
            </span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="hover:text-[#174C3B] opacity-60 hover:opacity-100 transition-opacity">
              Trang quản trị
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
