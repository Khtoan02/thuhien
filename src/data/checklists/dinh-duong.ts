import { ChecklistDefinition } from './types';

export const nutritionChecklist: ChecklistDefinition = {
  id: 'checklist_nutrition',
  slug: 'danh-gia-dinh-duong',
  badge: 'Khảo sát dinh dưỡng & tiêu hóa toàn diện',
  title: 'Phiếu đánh giá & nhận tư vấn dinh dưỡng cho trẻ',
  subtitle:
    'Khảo sát các yếu tố về thói quen ăn uống, nhai nuốt, tiêu hóa, môi trường và bổ sung vi chất giúp định hướng chế độ ăn phù hợp cho con.',
  submitLabel: 'Hoàn Thành & Xem Kết Quả Ngay',
  resultHeading: 'Kết Quả Sàng Lọc Dinh Dưỡng & Tiêu Hóa',
  requireAllQuestions: true,
  showBookingCta: false,
  disclaimerDetail:
    'Kết quả được tổng hợp theo các dấu hiệu sàng lọc của bảng hỏi, chỉ mang tính chất tham khảo và định hướng hỗ trợ phụ huynh. Kết quả không phải là chẩn đoán y khoa, không xác định trẻ thiếu vi chất hay bệnh lý và không thay thế cho việc thăm khám, xét nghiệm hay chỉ định trực tiếp từ bác sĩ chuyên khoa hoặc cơ sở y tế.',
  groups: [
    {
      id: 'eating_habits',
      shortName: 'Thói quen & Nhai nuốt',
      title: 'Phần A: Thói quen ăn uống, nhai nuốt & sinh hoạt',
      items: [
        {
          id: 'q1',
          type: 'single-choice',
          text: '1. Thói quen ăn uống hàng ngày của bé:',
          options: [
            { label: 'Bé ăn đa dạng các loại thực phẩm', value: 0, points: 0 },
            { label: 'Bé kén ăn, chỉ ăn một số món nhất định (< 10 món)', value: 1, points: 1 },
            { label: 'Bé ăn bình thường nhưng hay ngậm lâu', value: 2, points: 1 },
          ],
        },
        {
          id: 'q2',
          type: 'single-choice',
          text: '2. Khả năng nhai nuốt và xử lý thức ăn:',
          options: [
            { label: 'Nhai nuốt tốt, ăn được đồ thô phù hợp tuổi', value: 0, points: 0 },
            { label: 'Khó nhai đồ cứng/dai, hay nuốt chửng hoặc nhè bã', value: 1, points: 1 },
            { label: 'Chỉ ăn đồ xay nhuyễn hoặc cháo loãng', value: 2, points: 2 },
          ],
        },
        {
          id: 'q4',
          type: 'single-choice',
          text: '3. Chất lượng giấc ngủ ban đêm:',
          options: [
            { label: 'Ngủ sâu giấc, ít thức giấc giữa đêm', value: 0, points: 0 },
            { label: 'Khó vào giấc, hay trằn trọc hoặc thức giấc khóc đêm', value: 1, points: 1 },
            { label: 'Ngủ rất ít, hay kích động hoặc đổ mồ hôi trộm nhiều', value: 2, points: 2 },
          ],
        },
        {
          id: 'q6',
          type: 'single-choice',
          text: '4. Sử dụng thiết bị điện tử (điện thoại, TV, iPad) trong khi ăn:',
          options: [
            { label: 'Không sử dụng khi ăn', value: 0, points: 0 },
            { label: 'Thỉnh thoảng mới xem', value: 1, points: 1 },
            { label: 'Phải có thiết bị điện tử bé mới chịu ăn', value: 2, points: 2 },
          ],
        },
      ],
    },
    {
      id: 'clinical_14',
      shortName: 'Dấu hiệu lâm sàng',
      title: 'Phần B: 14 dấu hiệu tiêu hóa, cảm giác & môi trường',
      subtitle: 'Chọn "Có" hoặc "Không" theo tình trạng thực tế của bé',
      items: [
        { id: 'q7_1', type: 'yes-no', pointsYes: 0, pointsNo: 1, text: '1. Trẻ có thích những đồ dùng và thức ăn thô ráp không?', hint: 'Nếu từ chối/sợ chạm đồ thô ráp = nguy cơ kén ăn cảm giác' },
        { id: 'q7_2', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '2. Trẻ có tình trạng lười ăn rau, lười ăn hoa quả không?' },
        { id: 'q7_3', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '3. Trẻ có quá nhạy cảm với mùi, màu sắc hoặc kết cấu thực phẩm nào không?' },
        { id: 'q7_4', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '4. Trẻ có thường xuyên sử dụng thực phẩm trái mùa không?' },
        { id: 'q7_5', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '5. Trẻ có thường xuyên ăn bánh kẹo ngọt, đồ ngọt không?' },
        { id: 'q7_6', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '6. Trẻ có thường xuyên uống nước ngọt, nước có gas không?' },
        { id: 'q7_7', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '7. Trẻ có thường xuyên sử dụng socola, thực phẩm chứa caffein không?' },
        { id: 'q7_8', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '8. Trẻ có ăn các thực phẩm chế biến sẵn, đóng hộp (xúc xích, mì gói, snack...)?' },
        { id: 'q7_9', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '9. Trẻ có sống gần nhà máy, xí nghiệp, khói bụi hoặc nguồn ô nhiễm không?' },
        { id: 'q7_10', type: 'yes-no', pointsYes: 0, pointsNo: 1, text: '10. Trẻ có được sử dụng nguồn nước tinh khiết, lọc RO/Nano đạt chuẩn không?' },
        { id: 'q7_11', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '11. Trẻ thường xuyên xì hơi hoặc đi phân có mùi khó chịu/chua nồng không?' },
        { id: 'q7_12', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '12. Trẻ có khó khăn, sợ sệt hoặc gồng mình khi đi đại tiện không?' },
        { id: 'q7_13', type: 'yes-no', pointsYes: 0, pointsNo: 1, text: '13. Trẻ có thường xuyên hoạt động thể lực (đi bộ, bơi, chạy nhảy, đạp xe...)?' },
        { id: 'q7_14', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '14. Trẻ có gặp khó khăn khi cầm thìa, tự xúc cơm ăn không?' },
      ],
    },
    {
      id: 'supplements_9',
      shortName: 'Vi chất & Chế độ ăn',
      title: 'Phần C: Tình hình bổ sung vi chất & chế độ ăn kiêng',
      items: [
        { id: 'supp_vitamin', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '1. Trẻ có uống bổ sung vitamin/khoáng chất hàng ngày không?' },
        { id: 'supp_special', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '2. Trẻ có dùng sản phẩm dinh dưỡng dành riêng cho trẻ phổ tự kỷ không?' },
        { id: 'supp_gfcf', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '3. Trẻ đã thử chế độ ăn kiêng không gluten, không casein (GFCF) chưa?' },
        { id: 'supp_iron', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: '4. Trẻ có dấu hiệu thiếu máu hoặc từng được chẩn đoán thiếu máu thiếu sắt?' },
        { id: 'supp_vitd_test', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '5. Trẻ đã từng được xét nghiệm kiểm tra mức Vitamin D trong máu chưa?' },
        { id: 'supp_vitd_use', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '6. Trẻ có đang bổ sung Vitamin D hàng ngày hoặc liều cao không?' },
        { id: 'supp_enzyme', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '7. Trẻ có đang dùng men tiêu hóa (Enzyme) hỗ trợ không?' },
        { id: 'supp_omega', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '8. Trẻ có uống Omega-3, Kẽm, Magie, Acid folic, B6... không?' },
        { id: 'supp_probiotic', type: 'yes-no', pointsYes: 0, pointsNo: 0, text: '9. Trẻ có dùng men vi sinh (probiotic) hoặc ăn thực phẩm lên men (≥2 lần/tuần)?' },
      ],
    },
  ],
  evaluate({ answers }) {
    let totalScore = 0;
    for (const val of Object.values(answers)) {
      totalScore += Number(val || 0);
    }

    if (totalScore <= 4) {
      return {
        riskLevel: 'low',
        riskTitle: 'Nguy cơ rối loạn dinh dưỡng thấp',
        summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm. Nền tảng ăn uống và tiêu hóa của bé tương đối ổn định.`,
        adviceText: 'Ba mẹ tiếp tục duy trì thực đơn đa dạng, hạn chế đường tinh luyện và theo dõi định kỳ.',
        score: totalScore,
      };
    }

    if (totalScore <= 10) {
      return {
        riskLevel: 'medium',
        riskTitle: 'Nguy cơ trung bình — Cần điều chỉnh thói quen & khẩu phần',
        summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm. Bé đang có một số rào cản về chọn lọc thực phẩm, tiêu hóa hoặc thói quen bữa ăn.`,
        adviceText: 'Nên rà soát lại nhóm thực phẩm ngọt/chế biến sẵn, tăng cường rau xanh và ghi nhật ký ăn uống 5–7 ngày để tối ưu dần từng bước.',
        score: totalScore,
      };
    }

    return {
      riskLevel: 'high',
      riskTitle: 'Nguy cơ cao — Cần đồng hành & rà soát chuyên sâu',
      summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm. Bé có nhiều dấu hiệu nhạy cảm tiêu hóa, kén ăn kéo dài hoặc thiếu hụt vi chất cần được chú ý sớm.`,
      adviceText: 'Ba mẹ nên gửi kết quả qua Zalo để được hướng dẫn lộ trình điều chỉnh thói quen ăn uống và cân nhắc kiểm tra vi chất tại cơ sở y tế.',
      score: totalScore,
    };
  },
};
