export interface SitePageConfig {
  id: string;
  title: string;
  shortTitle?: string;
  path: string;
  slug: string;
  enabled: boolean;
  can_disable: boolean;
  category: string;
  description: string;
}

export const SITE_INFO = {
  brandName: 'Thu Hiền',
  tagline: 'Cùng Mẹ Hiểu Con',
  domain: 'https://www.thuhien.online',
  hotline: '0988 776 655',
  email: 'thuhien.cungmehieucon@gmail.com',
  zaloLink: 'https://hieucontugoc.online/zalo',
  facebookUrl: 'https://www.facebook.com/thuhien.cungmehieucon',
  tiktokUrl: 'https://www.tiktok.com/@thuhien.cungmehieucon',
  youtubeUrl: 'https://www.youtube.com/@thuhien.cungmehieucon',
  workingHours: '08:00 - 21:30 (Thứ 2 - Chủ Nhật)',
};

export const DEFAULT_PAGES: SitePageConfig[] = [
  {
    id: 'home',
    title: 'Trang Chủ',
    shortTitle: 'Trang chủ',
    path: '/',
    slug: 'home',
    enabled: true,
    can_disable: false,
    category: 'Trang Chính',
    description: 'Trang thông tin tổng quan giới thiệu dịch vụ và đồng hành cùng phụ huynh',
  },
  {
    id: 'chuyen-gia',
    title: 'Chuyên Gia Bùi Thu Hiền',
    shortTitle: 'Chuyên gia',
    path: '/chuyen-gia',
    slug: 'chuyen-gia',
    enabled: true,
    can_disable: true,
    category: 'Hồ Sơ Chuyên Môn',
    description: 'Hồ sơ năng lực, 4 điểm tựa kinh nghiệm và phong cách làm việc',
  },
  {
    id: 'dinh-duong',
    title: 'Lời Khuyên Dinh Dưỡng',
    shortTitle: 'Dinh dưỡng',
    path: '/dinh-duong',
    slug: 'dinh-duong',
    enabled: true,
    can_disable: true,
    category: 'Kiến Thức Khoa Học',
    description: 'Chế độ ăn GFCF+SF, thực phẩm khuyên dùng và nhóm cần hạn chế',
  },
  {
    id: 'cong-dong',
    title: 'Kênh & Cộng Đồng',
    shortTitle: 'Cộng đồng',
    path: '/cong-dong',
    slug: 'cong-dong',
    enabled: true,
    can_disable: true,
    category: 'Mạng Xã Hội',
    description: 'Cộng đồng Hiểu Con Từ Gốc và kênh TikTok, YouTube, Facebook',
  },
  {
    id: 'pricing',
    title: 'Bảng Giá & Gói Dịch Vụ',
    shortTitle: 'Bảng giá',
    path: '/pricing',
    slug: 'pricing',
    enabled: true,
    can_disable: true,
    category: 'Dịch Vụ & Chi Phí',
    description: 'Bảng giá các gói đồng hành 3 ngày, 1 tháng và cam kết hoàn tiền 100%',
  },
  {
    id: 'danh-gia',
    title: 'Bảng Sàng Lọc & Đánh Giá Dinh Dưỡng',
    shortTitle: 'Sàng lọc Dinh dưỡng (20 dấu hiệu)',
    path: '/danh-gia-dinh-duong',
    slug: 'danh-gia-dinh-duong',
    enabled: true,
    can_disable: true,
    category: 'Đánh Giá & Khảo Sát',
    description: 'Checklist 20 biểu hiện sàng lọc thói quen ăn uống, nhai nuốt, tiêu hóa và nguy cơ thiếu vi chất ở trẻ',
  },
  {
    id: 'danh-gia-thieu-sat',
    title: 'Checklist Đánh Giá Thiếu Sắt',
    shortTitle: 'Nguy cơ Thiếu sắt (14 câu)',
    path: '/danh-gia-thieu-sat',
    slug: 'danh-gia-thieu-sat',
    enabled: true,
    can_disable: true,
    category: 'Đánh Giá & Khảo Sát',
    description: 'Checklist 14 câu hỏi đánh giá nguy cơ thiếu sắt ở trẻ rối loạn phát triển',
  },
  {
    id: 'danh-gia-di-ung',
    title: 'Checklist Đánh Giá Nguy Cơ Dị Ứng',
    shortTitle: 'Nguy cơ Dị ứng (22 dấu hiệu)',
    path: '/danh-gia-di-ung',
    slug: 'danh-gia-di-ung',
    enabled: true,
    can_disable: true,
    category: 'Đánh Giá & Khảo Sát',
    description: 'Bảng sàng lọc 22 biểu hiện nguy cơ dị ứng tiêu hóa, da liễu, hô hấp và hành vi ở trẻ',
  },
  {
    id: 'tra-cuu',
    title: 'Tra Cứu Kết Quả Đánh Giá',
    shortTitle: 'Tra cứu',
    path: '/tra-cuu',
    slug: 'tra-cuu',
    enabled: true,
    can_disable: true,
    category: 'Đánh Giá & Khảo Sát',
    description: 'Trang tra cứu lịch sử đánh giá của bé theo số điện thoại của phụ huynh',
  },
  {
    id: 'dat-lich',
    title: 'Đặt Lịch Tư Vấn 1:1',
    shortTitle: 'Đặt lịch 1:1',
    path: '/dat-lich',
    slug: 'dat-lich',
    enabled: true,
    can_disable: true,
    category: 'Đặt Lịch & Biểu Mẫu',
    description: 'Form khảo sát tình trạng bé và đăng ký giờ hẹn trao đổi riêng',
  },
];

export const CHECKLIST_PAGE_IDS = new Set([
  'danh-gia',
  'danh-gia-thieu-sat',
  'danh-gia-di-ung',
]);
