'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SitePageConfig } from '@/data/site';
import { BookingRecord, EvaluationRecord } from '@/lib/firestore';

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  username?: string;
  initialPages: SitePageConfig[];
  initialEvaluations: EvaluationRecord[];
  initialBookings: BookingRecord[];
}

export function AdminDashboard({
  initialAuthenticated,
  username,
  initialPages,
  initialEvaluations,
  initialBookings,
}: AdminDashboardProps) {
  const router = useRouter();
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<'overview' | 'evaluations' | 'bookings' | 'pages'>('overview');
  const [pages, setPages] = useState<SitePageConfig[]>(initialPages);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMsg, setConfigMsg] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass, honeypot }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        setLoginError(json.message || 'Đăng nhập thất bại.');
      } else {
        router.refresh();
      }
    } catch {
      setLoginError('Lỗi kết nối máy chủ.');
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh();
  }

  async function togglePage(id: string) {
    const updated = pages.map((p) => (p.id === id && p.can_disable ? { ...p, enabled: !p.enabled } : p));
    setPages(updated);
    setSavingConfig(true);
    setConfigMsg('');
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pages: updated }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      setConfigMsg(json.success ? 'Đã lưu cấu hình lên Vercel Global Config.' : json.message || 'Lưu thất bại.');
    } catch {
      setConfigMsg('Lỗi kết nối khi lưu cấu hình.');
    } finally {
      setSavingConfig(false);
    }
  }

  if (!initialAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-50">
        <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center pb-5 border-b border-zinc-100">
            <img
              src="/favicon.png"
              alt="Thu Hiền"
              className="w-12 h-12 rounded-full object-cover mb-2.5 shadow-xs ring-1 ring-zinc-200"
            />
            <h1 className="text-lg font-bold tracking-tight text-zinc-900">Quản Trị Thu Hiền</h1>
          </div>

          {loginError && (
            <div className="my-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5 pt-4 text-left">
            <div className="hidden" aria-hidden="true">
              <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-700">Tài khoản</label>
              <input
                type="text"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Nhập tài khoản"
                autoComplete="username"
                className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-700">Mật khẩu</label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex h-9 w-full items-center justify-center rounded-md bg-[#174C3B] px-4 py-2 text-sm font-medium text-white hover:bg-[#1F5A45] transition-colors disabled:opacity-50"
            >
              {loggingIn ? 'Đang xác thực...' : 'Đăng nhập'}
            </button>
          </form>

          <div className="mt-4 pt-3.5 border-t border-zinc-100 text-center text-[11px] text-zinc-400">
            <Link href="/" className="hover:text-zinc-900 transition-colors">
              ← Về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-zinc-50 text-zinc-900">
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-zinc-200 p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
            <div className="flex items-center gap-2.5">
              <img src="/favicon.png" alt="Thu Hiền Admin" className="w-8 h-8 rounded-full object-cover ring-1 ring-zinc-200" />
              <div>
                <div className="text-xs font-bold text-zinc-900">Thu Hiền Admin</div>
                <div className="text-[10px] text-zinc-400">Xin chào, {username || 'admin'}</div>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 border border-emerald-200">
              Server Auth
            </span>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'overview', label: 'Tổng quan KPIs' },
              { id: 'evaluations', label: `Phiếu sàng lọc (${initialEvaluations.length})` },
              { id: 'bookings', label: `Đặt lịch 1:1 (${initialBookings.length})` },
              { id: 'pages', label: 'Bật / Tắt Trang Web' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`w-full text-left px-3 py-2 rounded-md text-xs font-semibold transition-colors ${
                  tab === item.id ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
          <Link href="/" className="text-zinc-500 hover:text-zinc-900">
            ← Xem website
          </Link>
          <button type="button" onClick={handleLogout} className="text-rose-600 font-semibold hover:underline">
            Đăng xuất
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-auto">
        {tab === 'overview' && (
          <div className="space-y-6">
            <h1 className="text-xl font-bold">Tổng quan hệ thống</h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl border border-zinc-200">
                <div className="text-xs text-zinc-500">Tổng phiếu sàng lọc</div>
                <div className="text-3xl font-black text-[#174C3B] mt-1">{initialEvaluations.length}</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-zinc-200">
                <div className="text-xs text-zinc-500">Tổng đăng ký tư vấn 1:1</div>
                <div className="text-3xl font-black text-[#F08A4B] mt-1">{initialBookings.length}</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-zinc-200">
                <div className="text-xs text-zinc-500">Trang đang bật</div>
                <div className="text-3xl font-black text-zinc-900 mt-1">
                  {pages.filter((p) => p.enabled).length}/{pages.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'evaluations' && (
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="p-4 border-b border-zinc-200 font-bold text-sm">Danh sách phiếu sàng lọc</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                  <tr>
                    <th className="p-3">Thời gian</th>
                    <th className="p-3">Bé</th>
                    <th className="p-3">SĐT</th>
                    <th className="p-3">Bài đánh giá</th>
                    <th className="p-3">Kết quả</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {initialEvaluations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-zinc-400">
                        Chưa có dữ liệu.
                      </td>
                    </tr>
                  ) : (
                    initialEvaluations.map((ev) => (
                      <tr key={ev.id}>
                        <td className="p-3 whitespace-nowrap text-zinc-500">{ev.created_at}</td>
                        <td className="p-3 font-semibold">{ev.child_name}</td>
                        <td className="p-3">{ev.phone || '-'}</td>
                        <td className="p-3">{ev.checklist_title}</td>
                        <td className="p-3 font-bold text-[#174C3B]">{ev.risk_title}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="p-4 border-b border-zinc-200 font-bold text-sm">Danh sách đặt lịch 1:1</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                  <tr>
                    <th className="p-3">Thời gian</th>
                    <th className="p-3">Phụ huynh</th>
                    <th className="p-3">SĐT</th>
                    <th className="p-3">Bé</th>
                    <th className="p-3">Nội dung</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {initialBookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-zinc-400">
                        Chưa có lịch hẹn.
                      </td>
                    </tr>
                  ) : (
                    initialBookings.map((b) => (
                      <tr key={b.id}>
                        <td className="p-3 whitespace-nowrap text-zinc-500">{b.created_at}</td>
                        <td className="p-3 font-semibold">{b.parent_name}</td>
                        <td className="p-3">{b.phone}</td>
                        <td className="p-3">{b.child_name}</td>
                        <td className="p-3 max-w-xs truncate">{b.concern}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'pages' && (
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm">Quản lý hiển thị trang trên Menu</h2>
              {configMsg && <span className="text-xs font-medium text-emerald-700">{configMsg}</span>}
            </div>
            <div className="divide-y divide-zinc-100">
              {pages.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-zinc-900">{p.title}</div>
                    <div className="text-[11px] text-zinc-500">{p.path}</div>
                  </div>
                  <button
                    type="button"
                    disabled={!p.can_disable || savingConfig}
                    onClick={() => togglePage(p.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                      p.enabled
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-zinc-100 text-zinc-500 border-zinc-200'
                    } disabled:opacity-50`}
                  >
                    {p.enabled ? 'Đang bật' : 'Đang ẩn'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
