'use client';

import { usePathname } from 'next/navigation';
import { SitePageConfig } from '@/data/site';
import { Header } from './Header';
import { Footer } from './Footer';

interface SiteShellProps {
  pages: SitePageConfig[];
  children: React.ReactNode;
}

export function SiteShell({ pages, children }: SiteShellProps) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] site-pattern-bg text-[#174C3B] selection:bg-[#F08A4B]/20 selection:text-[#174C3B]">
      <Header pages={pages} />
      <div className="flex-1">{children}</div>
      <Footer pages={pages} />
    </div>
  );
}
