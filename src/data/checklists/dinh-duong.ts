import { ChecklistDefinition } from './types';

export const nutritionChecklist: ChecklistDefinition = {
  id: 'checklist_nutrition',
  slug: 'danh-gia-dinh-duong',
  badge: 'Bảng sàng lọc dinh dưỡng & tiêu hóa ở trẻ',
  title: 'Bảng sàng lọc & đánh giá dinh dưỡng ở trẻ',
  subtitle:
    'Hãy tích chọn các biểu hiện bé đang gặp phải thường xuyên trong 1–3 tháng gần đây về ăn uống, tiêu hóa và vi chất để nhận đánh giá sơ bộ và hướng dẫn theo dõi phù hợp.',
  submitLabel: 'Xem Đánh Giá Sơ Bộ Ngay',
  resultHeading: 'Kết Quả Sàng Lọc Dinh Dưỡng & Tiêu Hóa',
  requireAllQuestions: false,
  showBookingCta: false,
  disclaimerDetail:
    'Bảng sàng lọc này chỉ mang tính chất tham khảo, hỗ trợ phụ huynh nhận diện sớm các dấu hiệu nguy cơ dinh dưỡng và tiêu hóa ở trẻ. Kết quả không phải là chẩn đoán y khoa, không xác định trẻ thiếu vi chất hay bệnh lý và không thay thế cho việc thăm khám, xét nghiệm hay chỉ định trực tiếp từ bác sĩ chuyên khoa hoặc cơ sở y tế.',
  contextSections: [
    {
      id: 'nutritionContext',
      title: 'Tiền sử & bối cảnh dinh dưỡng hiện tại của bé (có thể chọn nhiều):',
      options: [
        {
          id: 'nut_picky',
          label: 'Bé đang biếng ăn, kén ăn kéo dài hoặc chậm tăng cân / chậm tăng chiều cao.',
          flag: 'nutrition_risk',
        },
        {
          id: 'nut_digestive',
          label: 'Bé thường xuyên gặp vấn đề tiêu hóa (táo bón, phân sống, đầy hơi, nôn trớ) hoặc ốm vặt.',
          flag: 'nutrition_risk',
        },
        { id: 'nut_normal', label: 'Ăn uống và tăng trưởng tương đối ổn định theo độ tuổi.', exclusive: true },
      ],
    },
  ],
  groups: [
    {
      id: 'eating_behavior',
      shortName: 'Thói quen & Nhai nuốt',
      title: 'Nhóm 1: Thói quen ăn uống, nhai nuốt & bữa ăn',
      items: [
        { id: 'nut_g1_1', type: 'checkbox', text: 'Bé kén ăn, chỉ ăn một số món nhất định (dưới 10 món) hoặc từ chối nhóm thực phẩm mới.' },
        { id: 'nut_g1_2', type: 'checkbox', text: 'Khó nhai đồ cứng/dai, hay ngậm thức ăn lâu, nuốt chửng hoặc nhè bã.' },
        { id: 'nut_g1_3', type: 'checkbox', text: 'Chỉ ăn đồ xay nhuyễn hoặc cháo loãng dù đã qua độ tuổi tập nhai.' },
        { id: 'nut_g1_4', type: 'checkbox', text: 'Phải có điện thoại, TV hoặc iPad mới chịu ngồi ăn / nuốt thức ăn.' },
        { id: 'nut_g1_5', type: 'checkbox', text: 'Lười ăn rau xanh, hoa quả tươi dẫn đến thiếu chất xơ và vitamin tự nhiên.' },
        { id: 'nut_g1_6', type: 'checkbox', text: 'Quá nhạy cảm với mùi, màu sắc hoặc kết cấu thức ăn (dễ buồn nôn, phản kháng khi chạm đồ lạ).' },
      ],
    },
    {
      id: 'digestive_absorption',
      shortName: 'Tiêu hóa & Hấp thu',
      title: 'Nhóm 2: Biểu hiện Tiêu hóa & Hấp thu',
      items: [
        { id: 'nut_g2_1', type: 'checkbox', text: 'Táo bón kéo dài, đi đại tiện khó khăn, sợ sệt hoặc gồng mình khi đi ngoài.' },
        { id: 'nut_g2_2', type: 'checkbox', text: 'Tiêu chảy, phân sống, hoặc thường xuyên xì hơi / đi phân có mùi chua nồng khó chịu.' },
        { id: 'nut_g2_3', type: 'checkbox', text: 'Hay đầy hơi, chướng bụng, ợ hơi hoặc trào ngược, nôn trớ sau ăn.' },
        { id: 'nut_g2_4', type: 'checkbox', text: 'Uống nhiều sữa bò/sữa tươi (trên 500–600 ml/ngày) làm bé no ngang và ăn ít bữa chính.' },
        { id: 'nut_g2_5', type: 'checkbox', text: 'Chậm tăng cân, suy dinh dưỡng hoặc ăn nhiều nhưng hấp thu kém.' },
      ],
    },
    {
      id: 'diet_environment',
      shortName: 'Khẩu phần & Sinh hoạt',
      title: 'Nhóm 3: Khẩu phần đường – phụ gia & Thói quen sinh hoạt',
      items: [
        { id: 'nut_g3_1', type: 'checkbox', text: 'Thường xuyên ăn bánh kẹo ngọt, đồ ngọt tinh luyện hàng ngày.' },
        { id: 'nut_g3_2', type: 'checkbox', text: 'Thường xuyên uống nước ngọt, nước có gas, trà sữa hoặc đồ uống có đường.' },
        { id: 'nut_g3_3', type: 'checkbox', text: 'Hay ăn thực phẩm chế biến sẵn, đóng hộp (xúc xích, mì gói, snack, đồ chiên rán).' },
        { id: 'nut_g3_4', type: 'checkbox', text: 'Ít vận động thể lực ngoài trời (chạy nhảy, đi bộ, bơi, đạp xe) làm giảm nhu động ruột.' },
        { id: 'nut_g3_5', type: 'checkbox', text: 'Khó vào giấc, trằn trọc ban đêm, ngủ không sâu giấc hoặc hay đổ mồ hôi trộm nhiều.' },
      ],
    },
    {
      id: 'micronutrients',
      shortName: 'Dấu hiệu Vi chất',
      title: 'Nhóm 4: Dấu hiệu nghi ngờ thiếu hụt Vi chất & Miễn dịch',
      items: [
        { id: 'nut_g4_1', type: 'checkbox', text: 'Da, môi hoặc lòng bàn tay nhợt nhạt; bé dễ mệt mỏi, uể oải.' },
        { id: 'nut_g4_2', type: 'checkbox', text: 'Ít ăn thực phẩm giàu sắt, kẽm (thịt đỏ, cá, hải sản, trứng, các loại đậu).' },
        { id: 'nut_g4_3', type: 'checkbox', text: 'Chưa được bổ sung Vitamin D / vi chất phù hợp hoặc ít tiếp xúc ánh nắng sáng.' },
        { id: 'nut_g4_4', type: 'checkbox', text: 'Hay ốm vặt, viêm đường hô hấp hoặc nhiệt miệng, móng tay giòn/xước măng rô.' },
      ],
    },
  ],
  preparationSteps: [
    {
      title: '1. Ghi Nhật ký Ăn uống & Tiêu hóa (3–5 ngày)',
      body: 'Ghi lại chi tiết lượng ăn, lượng sữa/nước mỗi ngày, món bé thích/từ chối và tình trạng đi tiêu, giấc ngủ của con.',
    },
    {
      title: '2. Chụp ảnh khẩu phần & thực phẩm đang dùng',
      body: 'Chụp lại 1–2 bữa ăn thực tế của bé, tình trạng phân (theo bảng Bristol) và nhãn các loại sữa hoặc vitamin bé đang sử dụng.',
    },
  ],
  evaluate({ answers, contextFlags }) {
    const breakdown = this.groups.map((g) => ({
      label: g.shortName,
      count: g.items.filter((it) => Boolean(answers[it.id])).length,
      total: g.items.length,
    }));
    const totalSelected = breakdown.reduce((sum, g) => sum + g.count, 0);
    const activeGroups = breakdown.filter((g) => g.count > 0).length;
    const hasRiskContext = contextFlags.has('nutrition_risk');

    const statsText =
      `Đã chọn ${totalSelected}/20 biểu hiện tại ${activeGroups}/4 nhóm` +
      (hasRiskContext ? ' • Có yếu tố nguy cơ biếng ăn / tiêu hóa' : '');

    if (totalSelected === 0) {
      return {
        riskLevel: 'low',
        riskTitle: 'Nền tảng dinh dưỡng & tiêu hóa ổn định',
        statsText,
        summaryText: 'Hiện tại bé chưa có biểu hiện bất thường nào được tích chọn trong 4 nhóm dinh dưỡng.',
        adviceText: 'Ba mẹ tiếp tục duy trì thực đơn đa dạng, cân đối các nhóm chất và hạn chế đồ ngọt chế biến sẵn.',
        score: 0,
        breakdown,
      };
    }

    if (totalSelected >= 6 && (activeGroups >= 3 || hasRiskContext)) {
      return {
        riskLevel: 'high',
        riskTitle: 'MỨC 3: Nguy cơ cao / Cần rà soát dinh dưỡng chuyên sâu',
        statsText,
        summaryText:
          'Bé đang có nhiều rào cản đồng thời về thói quen ăn uống, hấp thu tiêu hóa và nguy cơ thiếu hụt vi chất, có thể ảnh hưởng trực tiếp đến tăng trưởng và sức đề kháng.',
        adviceText:
          'Ba mẹ nên ghi nhật ký ăn uống 3–5 ngày, chụp ảnh khẩu phần & nhãn sữa/vi chất đang dùng và trao đổi với chuyên gia dinh dưỡng/y tế để có lộ trình điều chỉnh phù hợp.',
        score: totalSelected,
        breakdown,
      };
    }

    if (totalSelected >= 3 || activeGroups >= 2 || (totalSelected >= 1 && hasRiskContext)) {
      return {
        riskLevel: 'medium',
        riskTitle: 'MỨC 2: Nguy cơ trung bình / Cần điều chỉnh khẩu phần',
        statsText,
        summaryText:
          'Khẩu phần và thói quen ăn uống của bé đang có dấu hiệu mất cân đối hoặc quá tải ở một số nhóm (đồ ngọt, sữa, thiếu rau xanh hoặc thiếu vận động).',
        adviceText:
          'Cần ghi nhật ký ăn uống 5–7 ngày, giảm dần đường tinh luyện/thiết bị điện tử khi ăn và tăng cường thực phẩm tự nhiên giàu vi chất.',
        score: totalSelected,
        breakdown,
      };
    }

    return {
      riskLevel: 'low',
      riskTitle: 'MỨC 1: Nguy cơ thấp / Theo dõi thêm',
      statsText,
      summaryText: 'Bé mới có 1–2 dấu hiệu nhẹ về thói quen ăn uống hoặc khẩu phần, chưa có biểu hiện rối loạn dinh dưỡng kéo dài.',
      adviceText: 'Ba mẹ theo dõi thêm trong 2 tuần, duy trì giờ ăn ổn định và đa dạng hóa món ăn theo độ tuổi.',
      score: totalSelected,
      breakdown,
    };
  },
};
