'use client';

import { useState } from 'react';
import { SITE_INFO } from '@/data/site';

export default function BookingPage() {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [concern, setConcern] = useState('');
  const [preferredTime, setPreferredTime] = useState('Buổi tối (19:30 - 21:30)');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parent_name: parentName.trim(),
          phone: phone.trim(),
          child_name: childName.trim(),
          child_age: childAge.trim(),
          concern: concern.trim(),
          preferred_time: preferredTime,
        }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        setError(json.message || 'Không thể gửi đăng ký lúc này. Vui lòng thử lại.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Lỗi kết nối máy chủ. Ba mẹ vui lòng nhắn trực tiếp qua Zalo.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-8">
      <div className="text-center space-y-3">
        <span className="eyebrow-badge">Đặt lịch trao đổi 1:1</span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#174C3B]">
          Đăng ký lịch trao đổi riêng cùng Thu Hiền
        </h1>
        <p className="text-sm sm:text-base text-[#5F6E66]">
          Chia sẻ ngắn về tình trạng ăn uống hiện tại của con để buổi trao đổi đi thẳng vào giải pháp phù hợp với gia đình.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white rounded-3xl p-8 border-2 border-[#174C3B] shadow-lg text-center space-y-4">
          <h2 className="text-2xl font-black text-[#174C3B]">Đã tiếp nhận thông tin thành công!</h2>
          <p className="text-sm text-[#5F6E66]">
            Thu Hiền sẽ liên hệ lại qua số điện thoại/Zalo <strong>{phone}</strong> trong thời gian sớm nhất.
          </p>
          <a href={SITE_INFO.zaloLink} target="_blank" rel="noopener noreferrer" className="btn-pill-peach">
            <span>Nhắn Zalo ngay để ưu tiên xếp lịch</span>
            <span>→</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">
                Họ và tên phụ huynh <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="VD: Mẹ Nguyễn Thị Lan"
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">
                Số điện thoại / Zalo <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="VD: 0912 345 678"
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Tên của bé</label>
              <input
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="VD: Bé Bơ"
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Độ tuổi của bé</label>
              <input
                type="text"
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                placeholder="VD: 3 tuổi"
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Khung giờ thuận tiện liên hệ</label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
            >
              <option>Buổi sáng (08:30 - 11:30)</option>
              <option>Buổi chiều (14:00 - 17:30)</option>
              <option>Buổi tối (19:30 - 21:30)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">
              Khó khăn hiện tại của con <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              required
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              placeholder="Mô tả ngắn gọn tình trạng ăn uống, tiêu hóa hoặc giấc ngủ của bé..."
              className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-full bg-[#174C3B] hover:bg-[#1F5A45] text-white font-black text-sm uppercase tracking-wider shadow-lg transition-all cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'Đang gửi đăng ký...' : 'Gửi Đăng Ký Trao Đổi 1:1 →'}
          </button>
        </form>
      )}
    </main>
  );
}
