import { ChecklistDefinition } from './types';

export const nutritionChecklist: ChecklistDefinition = {
  id: 'checklist_nutrition',
  slug: 'danh-gia-dinh-duong',
  badge: 'Dành cho ba mẹ',
  title: 'Dấu hiệu nhận biết các vấn đề dinh dưỡng ở trẻ',
  subtitle: 'Tích chọn các dấu hiệu bé hay gặp trong 1–3 tháng gần đây về ăn uống và tiêu hóa để xem gợi ý điều chỉnh phù hợp.',
  submitLabel: 'Xem kết quả',
  resultHeading: 'Kết quả tham khảo',
  requireAllQuestions: false,
  showBookingCta: false,
  disclaimerDetail:
    'Nội dung chỉ mang tính chất tham khảo, hỗ trợ ba mẹ nhận biết sớm các dấu hiệu về ăn uống và tiêu hóa của trẻ. Kết quả không phải là chẩn đoán y khoa và không thay thế cho việc thăm khám, xét nghiệm từ bác sĩ hoặc cơ sở y tế.',
  contextSections: [
    {
      id: 'nutritionContext',
      title: 'Tình trạng gần đây của bé:',
      options: [
        {
          id: 'nut_picky',
          label: 'Bé biếng ăn, kén ăn kéo dài hoặc chậm tăng cân / chiều cao.',
          flag: 'nutrition_risk',
        },
        {
          id: 'nut_digestive',
          label: 'Bé hay gặp vấn đề tiêu hóa (táo bón, phân sống, đầy hơi, nôn trớ) hoặc hay ốm vặt.',
          flag: 'nutrition_risk',
        },
        { id: 'nut_normal', label: 'Ăn uống và tăng trưởng bình thường theo độ tuổi.', exclusive: true },
      ],
    },
  ],
  groups: [
    {
      id: 'eating_behavior',
      shortName: 'Thói quen ăn uống',
      title: '1. Thói quen ăn uống',
      items: [
        { id: 'nut_g1_1', type: 'checkbox', text: 'Bé kén ăn, chỉ ăn quanh quẩn vài món quen (dưới 10 món) hoặc ngại thử món mới.' },
        { id: 'nut_g1_2', type: 'checkbox', text: 'Khó nhai đồ cứng/dai, hay ngậm thức ăn lâu, nuốt chửng hoặc nhè bã.' },
        { id: 'nut_g1_3', type: 'checkbox', text: 'Chỉ ăn đồ xay nhuyễn hoặc cháo loãng dù đã qua tuổi tập nhai.' },
        { id: 'nut_g1_4', type: 'checkbox', text: 'Phải có điện thoại, TV hoặc iPad mới chịu ngồi ăn.' },
        { id: 'nut_g1_5', type: 'checkbox', text: 'Lười ăn rau xanh, hoa quả tươi.' },
        { id: 'nut_g1_6', type: 'checkbox', text: 'Nhạy cảm với mùi, màu sắc hoặc độ thô thức ăn (dễ buồn nôn, từ chối khi chạm đồ lạ).' },
      ],
    },
    {
      id: 'digestive_absorption',
      shortName: 'Tiêu hóa',
      title: '2. Tiêu hóa',
      items: [
        { id: 'nut_g2_1', type: 'checkbox', text: 'Táo bón kéo dài, đi ngoài khó khăn, sợ đi vệ sinh.' },
        { id: 'nut_g2_2', type: 'checkbox', text: 'Tiêu chảy, phân sống, hoặc hay xì hơi / đi phân có mùi chua nồng.' },
        { id: 'nut_g2_3', type: 'checkbox', text: 'Hay đầy hơi, chướng bụng, ợ hơi hoặc nôn trớ sau ăn.' },
        { id: 'nut_g2_4', type: 'checkbox', text: 'Uống nhiều sữa bò/sữa tươi (trên 500–600 ml/ngày) làm bé no ngang và ăn ít bữa chính.' },
        { id: 'nut_g2_5', type: 'checkbox', text: 'Chậm tăng cân hoặc ăn được nhưng hấp thu kém.' },
      ],
    },
    {
      id: 'diet_environment',
      shortName: 'Đồ ngọt & sinh hoạt',
      title: '3. Đồ ngọt & sinh hoạt',
      items: [
        { id: 'nut_g3_1', type: 'checkbox', text: 'Thường xuyên ăn bánh kẹo ngọt hàng ngày.' },
        { id: 'nut_g3_2', type: 'checkbox', text: 'Thường xuyên uống nước ngọt, nước có gas, trà sữa hoặc đồ uống nhiều đường.' },
        { id: 'nut_g3_3', type: 'checkbox', text: 'Hay ăn đồ chế biến sẵn, đóng gói (xúc xích, mì gói, snack, đồ chiên rán).' },
        { id: 'nut_g3_4', type: 'checkbox', text: 'Ít vận động ngoài trời (chạy nhảy, đi bộ, bơi, đạp xe).' },
        { id: 'nut_g3_5', type: 'checkbox', text: 'Khó vào giấc, trằn trọc ban đêm, ngủ không sâu giấc hoặc hay đổ mồ hôi trộm.' },
      ],
    },
    {
      id: 'micronutrients',
      shortName: 'Dấu hiệu thiếu chất',
      title: '4. Dấu hiệu thiếu chất',
      items: [
        { id: 'nut_g4_1', type: 'checkbox', text: 'Da, môi hoặc lòng bàn tay nhợt nhạt; bé dễ mệt mỏi, uể oải.' },
        { id: 'nut_g4_2', type: 'checkbox', text: 'Ít ăn thịt đỏ, cá, hải sản, trứng, các loại đậu.' },
        { id: 'nut_g4_3', type: 'checkbox', text: 'Chưa bổ sung Vitamin D phù hợp hoặc ít ra nắng sáng.' },
        { id: 'nut_g4_4', type: 'checkbox', text: 'Hay ốm vặt, nhiệt miệng hoặc móng tay giòn, dễ xước măng rô.' },
      ],
    },
  ],
  preparationSteps: [
    {
      title: '1. Ghi lại bữa ăn & tiêu hóa (3–5 ngày)',
      body: 'Ghi ngắn gọn bé ăn gì, uống bao nhiêu sữa/nước mỗi ngày, món bé thích/từ chối và tình trạng đi ngoài, giấc ngủ.',
    },
    {
      title: '2. Chụp ảnh bữa ăn & sản phẩm đang dùng',
      body: 'Chụp lại 1–2 bữa ăn thực tế của bé và nhãn các loại sữa hoặc vitamin bé đang uống.',
    },
  ],
  evaluate({ answers, contextFlags }) {
    const breakdown = this.groups.map((g) => ({
      id: g.id,
      label: g.shortName,
      count: g.items.filter((it) => Boolean(answers[it.id])).length,
      total: g.items.length,
    }));
    const totalSelected = breakdown.reduce((sum, g) => sum + g.count, 0);
    const activeGroupsList = breakdown.filter((g) => g.count > 0);
    const activeGroups = activeGroupsList.length;
    const activeNames = activeGroupsList.map((g) => g.label).join(', ');
    const hasRiskContext = contextFlags.has('nutrition_risk');

    const statsText =
      `Đã chọn ${totalSelected}/20 dấu hiệu ở ${activeGroups}/4 nhóm` +
      (hasRiskContext ? ' • Có dấu hiệu biếng ăn / tiêu hóa' : '');

    const reassuranceNote =
      'Lưu ý nhỏ: Ba mẹ khoan tự ý cắt bỏ hoàn toàn sữa hay ép con ăn thêm lượng lớn trong một bữa khi bụng con chưa tiêu hóa kịp, dễ làm con sợ bữa ăn hơn.';

    const customPrepSteps: Array<{ title: string; body: string }> = [
      {
        title: '1. Ghi lại bữa ăn & lượng sữa/nước (3–5 ngày)',
        body: 'Ghi ngắn gọn bé ăn gì, uống bao nhiêu sữa mỗi ngày, món bé thích/né và tình trạng đi ngoài, giấc ngủ.',
      },
      {
        title: '2. Chụp ảnh 1–2 bữa ăn & nhãn sữa đang dùng',
        body: 'Chụp lại khẩu phần thực tế của con và mặt sau hộp sữa hoặc vitamin bé đang uống để dễ cân đối lại.',
      },
    ];

    if (totalSelected === 0) {
      return {
        riskLevel: 'low',
        riskTitle: 'Ăn uống & tiêu hóa đang ổn định',
        statsText,
        summaryText: 'Hiện tại bé chưa có dấu hiệu nào được chọn trong 4 nhóm.',
        adviceText: 'Ba mẹ tiếp tục giữ thực đơn đa dạng, đủ nhóm chất và hạn chế đồ ngọt chế biến sẵn.',
        score: 0,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    if (totalSelected >= 6 && (activeGroups >= 3 || hasRiskContext)) {
      return {
        riskLevel: 'high',
        riskTitle: 'Nhiều dấu hiệu — Cần sắp xếp lại lộ trình bữa ăn',
        statsText,
        summaryText: `Các vấn đề của con đang đan xen ở ${activeNames}. Khi nhiều khâu cùng vướng một lúc, việc tự sửa từng thứ ở nhà thường mất 2–4 tuần mà vẫn dễ lúng túng không biết gỡ từ đâu trước.`,
        adviceText:
          'Ba mẹ có thể gửi nhanh kết quả này kèm ảnh 1–2 bữa ăn gần nhất qua Zalo để cô Hiền xem giúp điểm cần ưu tiên điều chỉnh trước cho con.',
        reassuranceNote,
        customPrepSteps,
        score: totalSelected,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    if (totalSelected >= 3 || activeGroups >= 2 || (totalSelected >= 1 && hasRiskContext)) {
      return {
        riskLevel: 'medium',
        riskTitle: 'Mức độ vừa — Nên cân đối lại khẩu phần & nếp ăn',
        statsText,
        summaryText: `Khẩu phần hoặc nếp ăn của bé đang có điểm cần lưu ý ở ${activeNames}. Điểm khó khi tự chỉnh tại nhà là cân bằng giữa việc giảm món không có lợi mà vẫn giữ đủ năng lượng cho con.`,
        adviceText:
          'Nên ghi lại 3–5 ngày ăn uống và gửi kết quả này qua Zalo nếu ba mẹ muốn cô Hiền gợi ý cách thay thế món phù hợp với khẩu vị của bé.',
        reassuranceNote,
        customPrepSteps,
        score: totalSelected,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    return {
      riskLevel: 'low',
      riskTitle: 'Mức độ nhẹ — Theo dõi thêm',
      statsText,
      summaryText: `Bé mới có ${totalSelected} dấu hiệu nhẹ ở nhóm ${activeNames}, chưa đáng lo ngại.`,
      adviceText: 'Ba mẹ theo dõi thêm trong 1–2 tuần, giữ giờ ăn đều đặn và đa dạng món ăn theo tuổi.',
      reassuranceNote,
      customPrepSteps,
      score: totalSelected,
      breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
    };
  },
};
