import { ChecklistDefinition } from './types';

export const allergyChecklist: ChecklistDefinition = {
  id: 'checklist_allergy_risk',
  slug: 'danh-gia-di-ung',
  badge: 'Công cụ sàng lọc nguy cơ dị ứng chuyên sâu',
  title: 'Bảng sàng lọc & đánh giá nguy cơ dị ứng ở trẻ',
  subtitle:
    'Hãy tích chọn tất cả các biểu hiện bé đang gặp phải thường xuyên hoặc lặp đi lặp lại trong 1–3 tháng gần đây để nhận đánh giá sơ bộ và hướng dẫn theo dõi phù hợp.',
  submitLabel: 'Xem Đánh Giá Sơ Bộ Ngay',
  resultHeading: 'Kết Quả Sàng Lọc Nguy Cơ Dị Ứng',
  requireAllQuestions: false,
  showBookingCta: false,
  disclaimerDetail:
    'Bảng sàng lọc này chỉ mang tính chất tham khảo, hỗ trợ phụ huynh nhận diện sớm các dấu hiệu nguy cơ và theo dõi biểu hiện của trẻ. Kết quả không phải là chẩn đoán y khoa, không xác định bệnh lý hay dị nguyên chính xác, và không thay thế cho việc thăm khám, xét nghiệm hay chỉ định trực tiếp từ bác sĩ chuyên khoa hoặc cơ sở y tế.',
  contextSections: [
    {
      id: 'devStatus',
      title: 'Tình trạng phát triển hiện tại của bé (có thể chọn nhiều):',
      options: [
        { id: 'dev_normal', label: 'Phát triển bình thường theo độ tuổi.' },
        {
          id: 'dev_disorder',
          label: 'Đã có chẩn đoán/nghi ngờ rối loạn phát triển (Tự kỷ, ADHD, chậm nói, rối loạn xử lý cảm giác...).',
          flag: 'dev_risk',
        },
        { id: 'dev_therapy', label: 'Đang can thiệp âm ngữ trị liệu / hành vi / dinh dưỡng.' },
      ],
    },
    {
      id: 'familyHistory',
      title: 'Tiền sử gia đình (Ba, mẹ, anh chị em ruột):',
      options: [
        {
          id: 'fam_allergy',
          label: 'Có người bị viêm mũi dị ứng, hen suyễn, chàm sữa (viêm da cơ địa), nổi mề đay.',
          flag: 'family_risk',
        },
        {
          id: 'fam_food',
          label: 'Có người bị dị ứng thực phẩm, dị ứng thuốc hoặc bất dung nạp (sữa, gluten...).',
          flag: 'family_risk',
        },
        { id: 'fam_none', label: 'Không rõ / Không có.', exclusive: true },
      ],
    },
  ],
  groups: [
    {
      id: 'digestive',
      shortName: 'Tiêu hóa & Hấp thu',
      title: 'Nhóm 1: Biểu hiện Tiêu hóa & Hấp thu',
      subtitle: 'Rất phổ biến ở trẻ rối loạn phát triển',
      items: [
        { id: 'alg_g1_1', type: 'checkbox', text: 'Táo bón kéo dài (đi ngoài dưới 3 lần/tuần, phân cứng, rặn đỏ mặt).' },
        { id: 'alg_g1_2', type: 'checkbox', text: 'Tiêu chảy, phân sống, có mùi chua/thối khẳm bất thường.' },
        { id: 'alg_g1_3', type: 'checkbox', text: 'Đầy hơi, chướng bụng, ợ hơi, trung tiện nhiều (đặc biệt sau khi uống sữa hoặc ăn đồ chứa tinh bột/đường).' },
        { id: 'alg_g1_4', type: 'checkbox', text: 'Trào ngược dạ dày - thực quản, hay nôn trớ, ọc sữa.' },
        { id: 'alg_g1_5', type: 'checkbox', text: 'Biếng ăn, kén ăn cực đoan (chỉ ăn đúng 1–2 món cố định, từ chối hoàn toàn rau xanh, đạm hoặc thức ăn có kết cấu lạ).' },
        { id: 'alg_g1_6', type: 'checkbox', text: 'Thèm ăn vô độ các thực phẩm chứa sữa bò (phô mai, sữa tươi) hoặc tinh bột/bánh mì (gluten) – ăn vào có biểu hiện hưng phấn bất thường.' },
        { id: 'alg_g1_7', type: 'checkbox', text: 'Chậm tăng cân, suy dinh dưỡng hoặc ngược lại là thừa cân nhưng thiếu vi chất.' },
      ],
    },
    {
      id: 'skin',
      shortName: 'Ngoài da & Niêm mạc',
      title: 'Nhóm 2: Biểu hiện Ngoài da & Niêm mạc',
      subtitle: 'Dấu hiệu kích ứng qua da và niêm mạc',
      items: [
        { id: 'alg_g2_1', type: 'checkbox', text: 'Da khô ráp, sần sùi (hay gặp ở má, khuỷu tay, khoeo chân), chàm sữa kéo dài không dứt.' },
        { id: 'alg_g2_2', type: 'checkbox', text: 'Thường xuyên nổi mề đay, mẩn đỏ, phát ban ngứa ngáy sau khi ăn hoặc khi thời tiết thay đổi.' },
        { id: 'alg_g2_3', type: 'checkbox', text: 'Quầng thâm rõ dưới mắt ("mắt gấu trúc" dị ứng) dù bé ngủ đủ giấc.' },
        { id: 'alg_g2_4', type: 'checkbox', text: 'Đỏ bừng tai hoặc đỏ ửng hai bên má bất thường sau khi ăn một số thực phẩm nhất định.' },
        { id: 'alg_g2_5', type: 'checkbox', text: 'Hay gãi, cào cấu da, bứt rứt khó chịu với nhãn mác quần áo hoặc chất liệu vải.' },
      ],
    },
    {
      id: 'respiratory',
      shortName: 'Hô hấp & Tai Mũi Họng',
      title: 'Nhóm 3: Biểu hiện Hô hấp & Tai Mũi Họng',
      subtitle: 'Phản ứng đường thở và tai mũi họng kéo dài',
      items: [
        { id: 'alg_g3_1', type: 'checkbox', text: 'Nghẹt mũi, sổ mũi trong kéo dài (không sốt), hay hắt hơi thành tràng vào buổi sáng sớm.' },
        { id: 'alg_g3_2', type: 'checkbox', text: 'Hay dùng tay dụi mũi, đẩy mũi lên trên ("kiểu chào dị ứng") hoặc dụi mắt, chớp mắt liên tục.' },
        { id: 'alg_g3_3', type: 'checkbox', text: 'Ngủ ngáy to, thở bằng miệng khi ngủ, hay giật mình thức giấc nửa đêm.' },
        { id: 'alg_g3_4', type: 'checkbox', text: 'Ho khan kéo dài, ho tăng lên khi vận động mạnh, cười đùa hoặc về đêm gần sáng.' },
        { id: 'alg_g3_5', type: 'checkbox', text: 'Viêm tai giữa tái đi tái lại nhiều lần trong năm.' },
      ],
    },
    {
      id: 'neuro_behavior',
      shortName: 'Hành vi & Thần kinh',
      title: 'Nhóm 4: Biểu hiện Hành vi, Thần kinh & Cảm giác',
      subtitle: 'Dấu hiệu đặc thù cần lưu ý ở trẻ rối loạn phát triển',
      items: [
        { id: 'alg_g4_1', type: 'checkbox', text: 'Cá tính thay đổi đột ngột: Cáu gắt vô cớ, bùng nổ cơn giận dữ (meltdown), la hét sau bữa ăn khoảng 30 phút – 2 tiếng.' },
        { id: 'alg_g4_2', type: 'checkbox', text: 'Tăng động quá mức, bồn chồn không thể ngồi yên, leo trèo liên tục (đặc biệt sau khi ăn đồ ngọt, phẩm màu, thực phẩm chế biến sẵn).' },
        { id: 'alg_g4_3', type: 'checkbox', text: 'Mất tập trung, giảm tương tác mắt, đờ đẫn ("sương mù não") hoặc đột ngột giảm khả năng tiếp thu trong giờ học/can thiệp.' },
        { id: 'alg_g4_4', type: 'checkbox', text: 'Rối loạn giấc ngủ nặng: Rất khó vào giấc, trằn trọc, cười khanh khách hoặc khóc thét trong đêm không rõ lý do.' },
        { id: 'alg_g4_5', type: 'checkbox', text: 'Tự kích thích giác quan (stimming) tăng vọt hoặc có hành vi tự làm đau bản thân (đập đầu, cắn tay) do khó chịu cơ thể mà không diễn đạt được bằng lời.' },
      ],
    },
  ],
  preparationSteps: [
    {
      title: '1. Ghi Nhật ký Ăn uống & Hành vi (3–5 ngày)',
      body: 'Ghi lại chi tiết bé ăn gì, uống gì và các phản ứng đi kèm (phân, giấc ngủ, cơn cáu gắt, mẩn ngứa) trong vòng 24 giờ sau ăn.',
    },
    {
      title: '2. Chụp ảnh thực tế làm tư liệu đối chiếu',
      body: 'Chụp lại tình trạng phân của bé (đối chiếu bảng phân Bristol), các vùng da khô/mẩn đỏ, quầng thâm mắt hoặc nhãn thành phần các loại sữa/thực phẩm chức năng bé đang dùng.',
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
    const hasFamilyRisk = contextFlags.has('family_risk');
    const hasDevRisk = contextFlags.has('dev_risk');

    const statsText =
      `Đã chọn ${totalSelected}/22 biểu hiện tại ${activeGroups}/4 nhóm` +
      (hasFamilyRisk ? ' • Có tiền sử dị ứng gia đình' : '') +
      (hasDevRisk ? ' • Có yếu tố rối loạn phát triển' : '');

    if (totalSelected === 0) {
      return {
        riskLevel: 'low',
        riskTitle: 'Chưa ghi nhận dấu hiệu nguy cơ dị ứng rõ rệt',
        statsText,
        summaryText: 'Hiện tại bé chưa có biểu hiện lâm sàng nào được tích chọn trong 4 nhóm triệu chứng.',
        adviceText: 'Ba mẹ tiếp tục duy trì chế độ ăn đa dạng, lành mạnh và theo dõi thêm nếu có thay đổi thực đơn hoặc thời tiết.',
        score: 0,
        breakdown,
      };
    }

    if (totalSelected >= 6 && (activeGroups >= 3 || hasFamilyRisk || hasDevRisk)) {
      return {
        riskLevel: 'high',
        riskTitle: 'MỨC 3: Nguy cơ cao / Cần rà soát chuyên sâu',
        statsText,
        summaryText:
          'Hệ miễn dịch và trục Não - Ruột của bé đang bị kích hoạt mạnh. Tình trạng viêm âm ỉ kéo dài không chỉ ảnh hưởng thể chất mà còn có thể kích hoạt các hành vi tiêu cực ở trẻ.',
        adviceText:
          'Ba mẹ nên ghi nhật ký ăn uống & hành vi 3–5 ngày, chụp lại ảnh thực tế (phân, vùng da, nhãn sữa/thực phẩm) để rà soát nhóm dị nguyên nghi ngờ cùng chuyên gia dinh dưỡng/y tế.',
        score: totalSelected,
        breakdown,
      };
    }

    if (totalSelected >= 3 || activeGroups >= 2 || (totalSelected >= 1 && hasFamilyRisk)) {
      return {
        riskLevel: 'medium',
        riskTitle: 'MỨC 2: Nguy cơ trung bình / Nghi ngờ dị ứng chậm',
        statsText,
        summaryText:
          'Cơ thể bé đang có dấu hiệu quá tải hoặc phản ứng dị ứng chậm (Non-IgE) với thực phẩm hoặc môi trường. Ở trẻ rối loạn phát triển, tình trạng này có thể làm giảm hiệu quả can thiệp.',
        adviceText: 'Cần ghi nhật ký ăn uống 5–7 ngày và tham vấn chuyên gia dinh dưỡng/y tế để rà soát nhóm thực phẩm nghi ngờ.',
        score: totalSelected,
        breakdown,
      };
    }

    return {
      riskLevel: 'low',
      riskTitle: 'MỨC 1: Nguy cơ thấp / Theo dõi thêm',
      statsText,
      summaryText: 'Bé chưa có dấu hiệu rõ rệt của dị ứng mạn tính. Đây có thể là phản ứng thích nghi tạm thời với thời tiết hoặc môi trường.',
      adviceText: 'Ba mẹ theo dõi thêm trong 2 tuần, duy trì vệ sinh mũi họng và chế độ ăn đa dạng, lành mạnh.',
      score: totalSelected,
      breakdown,
    };
  },
};
