'use client';

import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { EvaluationRecord } from '@/lib/firestore';

function LookupContent() {
  const searchParams = useSearchParams();
  const initialPhone = searchParams.get('phone') || '';

  const [phone, setPhone] = useState(initialPhone);
  const [searchedPhone, setSearchedPhone] = useState('');
  const [results, setResults] = useState<EvaluationRecord[]>([]);
  const [loading, setLoading] = useState(false);

  async function runLookup(targetPhone: string) {
    const clean = targetPhone.trim();
    if (!clean) return;
    setLoading(true);
    setSearchedPhone(clean);
    try {
      const res = await fetch(`/api/evaluations?phone=${encodeURIComponent(clean)}`);
      const json = (await res.json()) as { success?: boolean; items?: EvaluationRecord[] };
      setResults(Array.isArray(json.items) ? json.items : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialPhone) {
      runLookup(initialPhone);
    }
  }, [initialPhone]);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-8">
      <div className="text-center space-y-3">
        <span className="eyebrow-badge">Tra cứu hồ sơ</span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#174C3B]">
          Tra cứu kết quả đánh giá &amp; sàng lọc cho bé
        </h1>
        <p className="text-sm sm:text-base text-[#5F6E66]">
          Nhập số điện thoại phụ huynh đã điền trong các bài sàng lọc để xem lại kết quả và khuyến nghị.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runLookup(phone);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Nhập số điện thoại (VD: 0912 345 678)"
            className="flex-1 px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3B]"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-7 py-3 rounded-2xl bg-[#174C3B] hover:bg-[#133F31] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Đang tra cứu...' : 'Tra Cứu'}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold pt-1">
          <span className="text-zinc-400">Chưa làm bài?</span>
          <Link href="/danh-gia-thieu-sat" className="text-amber-700 hover:underline">
            Checklist Thiếu Sắt (14 câu) →
          </Link>
          <span className="text-zinc-300">•</span>
          <Link href="/danh-gia-di-ung" className="text-orange-700 hover:underline">
            Sàng Lọc Dị Ứng (22 dấu hiệu) →
          </Link>
          <span className="text-zinc-300">•</span>
          <Link href="/danh-gia-dinh-duong" className="text-[#174C3B] hover:underline">
            Sàng Lọc Dinh Dưỡng (20 dấu hiệu) →
          </Link>
        </div>
      </div>

      {searchedPhone && !loading && results.length === 0 && (
        <div className="bg-white rounded-3xl p-8 border border-[#8FAF91]/30 text-center space-y-4">
          <h2 className="text-lg font-bold text-[#174C3B]">Chưa tìm thấy kết quả</h2>
          <p className="text-xs sm:text-sm text-[#5F6E66]">
            Hệ thống chưa ghi nhận phiếu đánh giá nào gắn với số điện thoại <strong>{searchedPhone}</strong>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/danh-gia-thieu-sat" className="px-5 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-bold">
              Checklist Thiếu Sắt →
            </Link>
            <Link href="/danh-gia-di-ung" className="px-5 py-2.5 rounded-xl bg-[#F08A4B] text-white text-xs font-bold">
              Sàng Lọc Dị Ứng →
            </Link>
            <Link href="/danh-gia-dinh-duong" className="px-5 py-2.5 rounded-xl bg-[#174C3B] text-white text-xs font-bold">
              Sàng Lọc Dinh Dưỡng →
            </Link>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-6 border border-[#8FAF91]/30 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#8FAF91]/20">
                <div>
                  <span className="text-xs font-bold text-[#F08A4B] uppercase">{item.checklist_title}</span>
                  <h3 className="text-lg font-black text-[#174C3B]">
                    Bé {item.child_name} ({item.child_age || 'Chưa rõ tuổi'})
                  </h3>
                </div>
                <span className="text-xs text-[#5F6E66]">{item.created_at}</span>
              </div>
              <div className="text-sm font-black text-[#174C3B]">{item.risk_title}</div>
              {item.summary && <p className="text-xs sm:text-sm text-[#5F6E66]">{item.summary}</p>}
              {item.advice && <p className="text-xs sm:text-sm font-medium text-[#174C3B]">{item.advice}</p>}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default function LookupPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm text-[#5F6E66]">Đang tải trang tra cứu...</div>}>
      <LookupContent />
    </Suspense>
  );
}
