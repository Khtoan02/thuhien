'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { CHECKLIST_PAGE_IDS, SITE_INFO, SitePageConfig } from '@/data/site';

interface HeaderProps {
  pages: SitePageConfig[];
}

export function Header({ pages }: HeaderProps) {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);

  const enabledPages = pages.filter((p) => p.enabled !== false);
  const checklistPages = enabledPages.filter((p) => CHECKLIST_PAGE_IDS.has(p.id));
  const isAnyChecklistActive = checklistPages.some((p) => pathname.startsWith(p.path));

  let checklistRendered = false;

  return (
    <>
      <header className="nav-island">
        <nav className="nav-island-inner justify-between">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <img
              src="/favicon.png"
              alt="Thu Hiền Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shadow-sm ring-2 ring-white/80 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg md:text-xl text-white leading-snug tracking-normal">
                {SITE_INFO.brandName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-white/90 tracking-wide uppercase">
                {SITE_INFO.tagline}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
            {enabledPages.map((p) => {
              if (p.id === 'dat-lich') return null;

              if (CHECKLIST_PAGE_IDS.has(p.id)) {
                if (checklistRendered || checklistPages.length === 0) return null;
                checklistRendered = true;

                return (
                  <div key="checklist-dropdown" className="relative group hidden lg:inline-flex items-center">
                    <button
                      type="button"
                      className={`px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] transition-all inline-flex items-center gap-1 whitespace-nowrap font-bold ${
                        isAnyChecklistActive
                          ? 'bg-white text-[#174C3B] shadow-sm'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      <span>Đánh giá</span>
                      <svg
                        className="w-3.5 h-3.5 opacity-80 transition-transform group-hover:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 focus-within:visible focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 z-50">
                      <div className="w-64 rounded-2xl bg-white border border-zinc-200/90 shadow-xl p-1.5 space-y-0.5">
                        {checklistPages.map((cp) => {
                          const cpActive = pathname.startsWith(cp.path);
                          return (
                            <Link
                              key={cp.id}
                              href={cp.path}
                              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                                cpActive
                                  ? 'bg-[#EEF5EA] text-[#174C3B]'
                                  : 'text-zinc-700 hover:bg-[#FAF7F0] hover:text-[#174C3B]'
                              }`}
                            >
                              <span>{cp.shortTitle || cp.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = p.path === '/' ? pathname === '/' : pathname.startsWith(p.path);
              let responsiveClass = 'inline-flex';
              if (p.id === 'cong-dong' || p.id === 'pricing' || p.id === 'tra-cuu') {
                responsiveClass = 'hidden lg:inline-flex';
              } else if (p.id === 'dinh-duong') {
                responsiveClass = 'hidden sm:inline-flex';
              }

              return (
                <Link
                  key={p.id}
                  href={p.path}
                  className={`px-2.5 lg:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-bold transition-all items-center whitespace-nowrap ${responsiveClass} ${
                    isActive
                      ? 'bg-white text-[#174C3B] shadow-sm'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {p.shortTitle || p.title}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Mở menu"
              className="lg:hidden p-2 rounded-full text-white hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>

            <Link
              href="/dat-lich"
              className="bg-[#174C3B] hover:bg-[#133F31] text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-full text-xs sm:text-sm font-bold shadow-sm flex items-center gap-1.5 group transition-all shrink-0 whitespace-nowrap"
            >
              <span>Đặt lịch 1:1</span>
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-zinc-100">
                <div className="flex items-center gap-2.5">
                  <img src="/favicon.png" alt="Thu Hiền" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <span className="font-bold text-sm text-[#174C3B] block leading-none">{SITE_INFO.brandName}</span>
                    <span className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">{SITE_INFO.tagline}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Đóng menu"
                  className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center hover:bg-zinc-200 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="py-4 space-y-1">
                {enabledPages.map((p) => {
                  const isActive = p.path === '/' ? pathname === '/' : pathname.startsWith(p.path);
                  return (
                    <Link
                      key={p.id}
                      href={p.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl transition-colors text-sm ${
                        isActive
                          ? 'bg-[#EEF5EA] text-[#174C3B] font-bold border-l-4 border-[#174C3B]'
                          : 'text-zinc-700 hover:bg-zinc-50 font-medium'
                      }`}
                    >
                      <span>{p.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 space-y-3">
              <Link
                href="/dat-lich"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#174C3B] text-white font-bold text-sm shadow-md hover:bg-[#133F31] transition-colors"
              >
                <span>Đặt Lịch Tư Vấn 1:1</span>
                <span>→</span>
              </Link>
              <a
                href={SITE_INFO.zaloLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-zinc-200 text-[#174C3B] font-bold text-xs hover:bg-zinc-50 transition-colors"
              >
                <span>Zalo: {SITE_INFO.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
