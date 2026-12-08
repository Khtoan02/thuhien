interface DisclaimerProps {
  detail?: string;
}

export function Disclaimer({ detail }: DisclaimerProps) {
  return (
    <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
      <svg
        className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <div>
        <strong>Tuyên bố miễn trừ trách nhiệm (Disclaimer):</strong>{' '}
        {detail ||
          'Bảng sàng lọc này chỉ mang tính chất tham khảo, hỗ trợ phụ huynh nhận diện sớm các dấu hiệu nguy cơ và theo dõi biểu hiện của trẻ. Kết quả không phải là chẩn đoán y khoa, không xác định bệnh lý và không thay thế cho việc thăm khám, xét nghiệm hay chỉ định trực tiếp từ bác sĩ chuyên khoa hoặc cơ sở y tế.'}
      </div>
    </div>
  );
}
