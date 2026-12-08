import type { Metadata } from 'next';
import { Alata } from 'next/font/google';
import './globals.css';
import { getPagesConfig } from '@/lib/config';
import { SiteShell } from '@/components/SiteShell';

const alata = Alata({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  variable: '--font-alata',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.thuhien.online'),
  title: {
    default: 'Thu Hiền – Tư Vấn Dinh Dưỡng & Thói Quen Ăn Uống Cho Trẻ Tự Kỷ (ASD)',
    template: '%s | Thu Hiền - Cùng Mẹ Hiểu Con',
  },
  description:
    'Đồng hành cùng cha mẹ xây dựng thói quen ăn uống phù hợp hơn cho trẻ tự kỷ và trẻ ăn chọn lọc bằng những bước nhỏ, cá nhân hóa và bền vững.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    siteName: 'Thu Hiền - Cùng Mẹ Hiểu Con',
    locale: 'vi_VN',
    type: 'website',
    images: ['/assets/images/thu-hien-share-banner.jpg'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { pages } = await getPagesConfig();

  return (
    <html lang="vi" className={alata.variable}>
      <body className="font-sans antialiased">
        <SiteShell pages={pages}>{children}</SiteShell>
      </body>
    </html>
  );
}
