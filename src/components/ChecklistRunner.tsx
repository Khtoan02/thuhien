'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CHECKLIST_REGISTRY } from '@/data/checklists/registry';
import { EvaluationOutput } from '@/data/checklists/types';
import { SITE_INFO } from '@/data/site';
import { Disclaimer } from './Disclaimer';

interface ChecklistRunnerProps {
  slug: string;
}

export function ChecklistRunner({ slug }: ChecklistRunnerProps) {
  const checklist = CHECKLIST_REGISTRY[slug];
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [gender, setGender] = useState('Nam');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');

  const [answers, setAnswers] = useState<Record<string, string | number | boolean>>({});
  const [contextSelections, setContextSelections] = useState<Record<string, string[]>>({});
  const [contextFlags, setContextFlags] = useState<Set<string>>(new Set());
  const [extraValues, setExtraValues] = useState<Record<string, string>>({});
  const [result, setResult] = useState<EvaluationOutput | null>(null);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopySummary() {
    if (!result) return;
    const childLabel = childName.trim() || 'Bé';
    const ageLabel = childAge.trim() ? ` (${childAge.trim()})` : '';
    const breakdownText = result.breakdown
      ? '\n' + result.breakdown.map((b) => `- ${b.label}: ${b.count}/${b.total}`).join('\n')
      : '';
    const summaryText = `Cô Hiền xem giúp mình kết quả của ${childLabel}${ageLabel} nhé:\n• Bài: ${checklist.title}\n• Kết quả: ${result.riskTitle}${result.statsText ? `\n• Chi tiết: ${result.statsText}` : ''}${breakdownText}\nNhờ cô gợi ý giúp mình nên để ý điều chỉnh từ đâu trước ạ.`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  const allQuestions = useMemo(() => checklist.groups.flatMap((g) => g.items), [checklist]);
  const answeredCount = useMemo(
    () => allQuestions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== false).length,
    [allQuestions, answers]
  );
  const totalAnsweredStrict = useMemo(
    () => allQuestions.filter((q) => answers[q.id] !== undefined).length,
    [allQuestions, answers]
  );

  function handleYesNo(qId: string, val: number) {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  }

  function handleSingleChoice(qId: string, points: number) {
    setAnswers((prev) => ({ ...prev, [qId]: points }));
  }

  function handleCheckbox(qId: string, checked: boolean) {
    setAnswers((prev) => ({ ...prev, [qId]: checked }));
  }

  function handleContextToggle(sectionId: string, optionLabel: string, flag?: string, exclusive?: boolean) {
    const section = checklist.contextSections?.find((s) => s.id === sectionId);
    if (!section) return;

    setContextSelections((prev) => {
      const current = new Set(prev[sectionId] || []);
      const isSelected = current.has(optionLabel);

      if (isSelected) {
        current.delete(optionLabel);
      } else {
        if (exclusive) {
          current.clear();
        } else {
          section.options.filter((o) => o.exclusive).forEach((o) => current.delete(o.label));
        }
        current.add(optionLabel);
      }

      const nextFlags = new Set<string>();
      for (const sec of checklist.contextSections || []) {
        const secList = sec.id === sectionId ? Array.from(current) : prev[sec.id] || [];
        for (const opt of sec.options) {
          if (opt.flag && secList.includes(opt.label)) {
            nextFlags.add(opt.flag);
          }
        }
      }
      setContextFlags(nextFlags);
      return { ...prev, [sectionId]: Array.from(current) };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (checklist.requireAllQuestions && totalAnsweredStrict < allQuestions.length) {
      alert(`Ba mẹ vui lòng trả lời đủ ${allQuestions.length} câu hỏi (hiện đã chọn ${totalAnsweredStrict}/${allQuestions.length})!`);
      return;
    }

    const evaluated = checklist.evaluate({
      answers,
      contextSelections,
      contextFlags,
    });
    setResult(evaluated);

    setSaving(true);
    const payload = {
      id: `eval_${checklist.slug}_${Date.now()}`,
      checklist_id: checklist.id,
      checklist_title: checklist.title,
      child_name: childName.trim() || 'Bé',
      child_age: childAge.trim(),
      parent_name: parentName.trim() || 'Phụ huynh',
      phone: parentPhone.trim(),
      gender,
      weight: weight.trim(),
      height: height.trim(),
      risk_level: evaluated.riskLevel,
      risk_title: evaluated.riskTitle,
      score: evaluated.score,
      summary: evaluated.summaryText,
      advice: evaluated.adviceText,
      extra: {
        contextSelections,
        extraValues,
        breakdown: evaluated.breakdown || [],
      },
      created_at: new Date().toLocaleString('vi-VN'),
      created_at_iso: new Date().toISOString(),
    };

    try {
      await fetch('/api/evaluations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Fallback: silent if offline
    } finally {
      setSaving(false);
    }
  }

  const riskStyles = {
    low: { title: 'text-emerald-800', box: 'border-emerald-200 bg-emerald-50/70' },
    medium: { title: 'text-amber-800', box: 'border-amber-200 bg-amber-50/70' },
    high: { title: 'text-rose-800', box: 'border-rose-200 bg-rose-50/70' },
  };

  return (
    <>
      <section className="pt-20 sm:pt-28 pb-8 md:pb-12 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#174C3B] tracking-normal leading-tight mb-4">
          {checklist.title}
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-[#5F6E66] max-w-2xl mx-auto leading-relaxed">
          {checklist.subtitle}
        </p>
      </section>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
          {/* Phần 1: Thông tin */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#8FAF91]/20">
              <span className="w-8 h-8 rounded-full bg-[#174C3B] text-white flex items-center justify-center font-bold text-sm shrink-0">
                1
              </span>
              <h2 className="text-base sm:text-lg font-black text-[#174C3B]">Thông tin</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">
                  Họ và tên bé <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="VD: Bé Bơ / Nguyễn Gia Bảo"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3B]"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">
                  Tuổi / Tháng tuổi <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder="VD: 24 tháng hoặc 3 tuổi"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3B]"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Giới tính</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Nam', 'Nữ'].map((g) => (
                    <label
                      key={g}
                      className={`flex items-center justify-center gap-2 p-3 rounded-2xl border cursor-pointer text-xs font-bold transition-all ${
                        gender === g
                          ? 'border-[#174C3B] bg-[#EEF5EA] text-[#174C3B]'
                          : 'border-[#8FAF91]/40 bg-[#FAF7F0] text-[#174C3B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="childGender"
                        checked={gender === g}
                        onChange={() => setGender(g)}
                        className="accent-[#174C3B]"
                      />
                      <span>{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Cân nặng &amp; Chiều cao</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Cân nặng (kg)"
                    className="w-full px-3 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-xs sm:text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
                  />
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Chiều cao (cm)"
                    className="w-full px-3 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-xs sm:text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Họ và tên phụ huynh</label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="VD: Mẹ Nguyễn Thị Lan"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3B]"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">Số điện thoại (để tra cứu kết quả)</label>
                <input
                  type="tel"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  placeholder="VD: 0912 345 678"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] placeholder-[#8FAF91] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3B]"
                />
              </div>
            </div>

            {checklist.contextSections?.map((sec) => (
              <div key={sec.id} className="space-y-2.5 pt-2">
                <label className="block text-xs sm:text-sm font-bold text-[#174C3B]">{sec.title}</label>
                <div className="space-y-2">
                  {sec.options.map((opt) => {
                    const checked = (contextSelections[sec.id] || []).includes(opt.label);
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer text-xs sm:text-sm text-[#174C3B] transition-all ${
                          checked ? 'border-[#174C3B] bg-[#EEF5EA]' : 'border-[#8FAF91]/30 bg-[#FAF7F0]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleContextToggle(sec.id, opt.label, opt.flag, opt.exclusive)}
                          className="mt-0.5 w-4 h-4 rounded accent-[#174C3B] shrink-0"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Phần 2: Các nhóm câu hỏi */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#8FAF91]/20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#174C3B] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  2
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#174C3B]">Dấu hiệu thường gặp</h2>
                  <p className="text-xs sm:text-sm text-[#5F6E66]">Chọn các mục đúng với tình trạng của bé</p>
                </div>
              </div>
              <span className="inline-flex items-center text-xs font-bold text-[#F08A4B] bg-orange-50 px-3 py-1.5 rounded-full border border-orange-200 self-start sm:self-center">
                {checklist.requireAllQuestions
                  ? `Đã trả lời ${totalAnsweredStrict}/${allQuestions.length} câu`
                  : `Đã chọn ${answeredCount}/${allQuestions.length} biểu hiện`}
              </span>
            </div>

            {checklist.groups.map((group) => (
              <div key={group.id} className="space-y-3">
                <div className="pb-2 border-b border-[#8FAF91]/20">
                  <h3 className="text-sm sm:text-base font-black text-[#174C3B]">{group.title}</h3>
                  {group.subtitle && <p className="text-xs text-[#5F6E66]">{group.subtitle}</p>}
                </div>

                <div className="space-y-3">
                  {group.items.map((item, idx) => {
                    if (item.type === 'checkbox') {
                      const isChecked = Boolean(answers[item.id]);
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl border cursor-pointer transition-all ${
                            isChecked
                              ? 'border-[#F08A4B] bg-[#FFF7ED] shadow-xs'
                              : 'border-[#8FAF91]/30 bg-[#FAF7F0] hover:border-[#8FAF91]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => handleCheckbox(item.id, e.target.checked)}
                            className="mt-0.5 w-4 h-4 rounded accent-[#F08A4B] shrink-0"
                          />
                          <span className="text-xs sm:text-sm font-medium text-[#174C3B] leading-relaxed">
                            <strong className="mr-1">{idx + 1}.</strong> {item.text}
                          </span>
                        </label>
                      );
                    }

                    if (item.type === 'single-choice') {
                      const val = answers[item.id];
                      return (
                        <div key={item.id} className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/30 space-y-2.5">
                          <p className="text-xs sm:text-sm font-bold text-[#174C3B]">{item.text}</p>
                          <div className="grid grid-cols-1 gap-2">
                            {item.options?.map((opt) => {
                              const selected = val === opt.value;
                              return (
                                <button
                                  key={String(opt.value)}
                                  type="button"
                                  onClick={() => handleSingleChoice(item.id, opt.points ?? Number(opt.value))}
                                  className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                                    selected
                                      ? 'border-[#174C3B] bg-[#EEF5EA] text-[#174C3B] font-bold'
                                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-[#8FAF91]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }

                    const val = answers[item.id];
                    const yesPts = item.pointsYes ?? 1;
                    const noPts = item.pointsNo ?? 0;
                    const isYes = val === 'yes' || (yesPts !== noPts && val === yesPts);
                    const isNo = val === 'no' || (yesPts !== noPts && val === noPts);

                    return (
                      <div
                        key={item.id}
                        className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-[#174C3B] leading-snug">
                            <span className="font-bold mr-1.5">{idx + 1}.</span>
                            {item.text}
                          </p>
                          {item.hint && <p className="text-[11px] text-[#5F6E66]">{item.hint}</p>}
                          {item.specialNotice && (
                            <span className="inline-block text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                              ★ {item.specialNotice}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [item.id]: yesPts === noPts ? 'yes' : yesPts,
                              }))
                            }
                            className={`px-5 py-2 min-w-[68px] rounded-xl border text-xs font-bold transition-all ${
                              isYes || val === 'yes'
                                ? 'border-[#E07837] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:border-[#8FAF91]'
                            }`}
                          >
                            Có
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [item.id]: yesPts === noPts ? 'no' : noPts,
                              }))
                            }
                            className={`px-5 py-2 min-w-[68px] rounded-xl border text-xs font-bold transition-all ${
                              isNo || val === 'no'
                                ? 'border-[#174C3B] bg-[#EEF5EA] text-[#174C3B]'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:border-[#8FAF91]'
                            }`}
                          >
                            Không
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Ghi chú thêm nếu có */}
          {checklist.extraFields && checklist.extraFields.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#8FAF91]/30 shadow-sm space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#8FAF91]/20">
                <span className="w-8 h-8 rounded-full bg-[#174C3B] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  3
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#174C3B]">{checklist.extraFieldsTitle}</h2>
                  {checklist.extraFieldsSubtitle && <p className="text-xs sm:text-sm text-[#5F6E66]">{checklist.extraFieldsSubtitle}</p>}
                </div>
              </div>

              <div className="space-y-4">
                {checklist.extraFields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-xs sm:text-sm font-bold text-[#174C3B] mb-1.5">{field.label}</label>
                    {field.multiline ? (
                      <textarea
                        rows={2}
                        value={extraValues[field.id] || ''}
                        onChange={(e) => setExtraValues((prev) => ({ ...prev, [field.id]: e.target.value }))}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
                      />
                    ) : (
                      <input
                        type="text"
                        value={extraValues[field.id] || ''}
                        onChange={(e) => setExtraValues((prev) => ({ ...prev, [field.id]: e.target.value }))}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-sm text-[#174C3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#174C3B]"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#174C3B] text-white hover:bg-[#1F5A45] font-black text-base uppercase tracking-wider shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{saving ? 'Đang xử lý...' : checklist.submitLabel}</span>
              <svg className="w-5 h-5 text-[#F08A4B]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>

        {/* Kết quả đánh giá */}
        {result && (
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#174C3B] shadow-xl space-y-7">
            <div className="text-center space-y-3 pb-6 border-b border-[#8FAF91]/20">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174C3B]/10 text-[#174C3B] text-xs font-bold uppercase tracking-wider">
                {checklist.resultHeading}
              </div>
              <h3 className={`text-2xl sm:text-3xl font-black ${riskStyles[result.riskLevel].title}`}>
                {result.riskTitle}
              </h3>
              {result.statsText && <p className="text-xs sm:text-sm text-[#5F6E66] font-medium">{result.statsText}</p>}
            </div>

            <div className={`p-5 sm:p-6 rounded-2xl border space-y-3 ${riskStyles[result.riskLevel].box}`}>
              <div className="text-xs font-bold uppercase tracking-wider text-[#5F6E66]">Nhận xét</div>
              <p className="text-sm sm:text-base text-[#174C3B] leading-relaxed font-medium">{result.summaryText}</p>
              <div className="pt-2 border-t border-black/5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#5F6E66] mb-1">Gợi ý cho ba mẹ</div>
                <p className="text-sm sm:text-base text-[#174C3B] leading-relaxed font-bold">{result.adviceText}</p>
              </div>
            </div>

            {result.alertBox && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm space-y-1">
                <div className="font-bold text-rose-800">{result.alertBox.title}</div>
                <p className="leading-relaxed text-xs">{result.alertBox.body}</p>
              </div>
            )}

            {result.breakdown && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {result.breakdown.map((b) => (
                  <div key={b.label} className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/30 text-center space-y-1">
                    <div className="text-[11px] font-bold text-[#5F6E66]">{b.label}</div>
                    <div className={`text-lg font-black ${b.count > 0 ? 'text-[#F08A4B]' : 'text-[#174C3B]'}`}>
                      {b.count}/{b.total}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {result.reassuranceNote && (
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#8FAF91]/40 text-xs sm:text-sm text-[#174C3B] leading-relaxed">
                {result.reassuranceNote}
              </div>
            )}

            {(result.customPrepSteps || checklist.preparationSteps) && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[#EEF5EA]/70 border border-[#8FAF91]/40 space-y-4">
                <h4 className="text-sm sm:text-base font-black text-[#174C3B]">Ba mẹ có thể chuẩn bị thêm</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  {(result.customPrepSteps || checklist.preparationSteps || []).map((step) => (
                    <div key={step.title} className="p-4 rounded-2xl bg-white border border-[#8FAF91]/30 space-y-1.5">
                      <div className="font-black text-[#174C3B]">{step.title}</div>
                      <p className="text-[#5F6E66] leading-relaxed">{step.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 space-y-3 text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#EEF5EA] border border-[#8FAF91]/50 text-[#174C3B] hover:bg-[#E0EBDC] font-bold text-sm transition-all cursor-pointer"
                >
                  {copied ? '✓ Đã copy! Dán vào Zalo nhé' : 'Copy tóm tắt gửi cô Hiền'}
                </button>

                <a
                  href={SITE_INFO.zaloLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0068FF] text-white hover:bg-blue-600 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Gửi qua Zalo cho cô Hiền</span>
                </a>

                <Link
                  href={parentPhone.trim() ? `/tra-cuu?phone=${encodeURIComponent(parentPhone.trim())}` : '/tra-cuu'}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-white border border-[#174C3B] text-[#174C3B] hover:bg-zinc-50 font-bold text-sm transition-all text-center"
                >
                  Tra Cứu Kết Quả
                </Link>
              </div>
              <p className="text-[11px] sm:text-xs text-[#5F6E66]">
                Gợi ý: Bấm <strong>Copy tóm tắt</strong> rồi dán vào Zalo để không cần gõ lại từ đầu.
              </p>
            </div>
          </div>
        )}

        <Disclaimer detail={checklist.disclaimerDetail} />
      </main>
    </>
  );
}
