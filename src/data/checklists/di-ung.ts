import { ChecklistDefinition } from './types';

export const allergyChecklist: ChecklistDefinition = {
  id: 'checklist_allergy_risk',
  slug: 'danh-gia-di-ung',
  badge: 'Dành cho ba mẹ',
  title: 'Dấu hiệu nhận biết các vấn đề ở trẻ dị ứng',
  subtitle: 'Tích chọn các dấu hiệu bé hay gặp trong 1–3 tháng gần đây để xem gợi ý theo dõi phù hợp.',
  submitLabel: 'Xem kết quả',
  resultHeading: 'Kết quả tham khảo',
  requireAllQuestions: false,
  showBookingCta: false,
  disclaimerDetail:
    'Nội dung chỉ mang tính chất tham khảo, hỗ trợ ba mẹ nhận biết sớm các dấu hiệu và theo dõi biểu hiện của trẻ. Kết quả không phải là chẩn đoán y khoa và không thay thế cho việc thăm khám, xét nghiệm từ bác sĩ hoặc cơ sở y tế.',
  contextSections: [
    {
      id: 'healthHistory',
      title: 'Trước đây bé có từng:',
      options: [
        {
          id: 'health_allergy',
          label: 'Bị dị ứng thức ăn, dị ứng thời tiết hoặc dị ứng thuốc.',
          flag: 'health_risk',
        },
        {
          id: 'health_recurrent',
          label: 'Hay ốm vặt, viêm đường hô hấp hoặc rối loạn tiêu hóa kéo dài.',
          flag: 'health_risk',
        },
        { id: 'health_none', label: 'Chưa từng ghi nhận dấu hiệu dị ứng rõ rệt.', exclusive: true },
      ],
    },
    {
      id: 'familyHistory',
      title: 'Trong gia đình (ba, mẹ, anh chị em):',
      options: [
        {
          id: 'fam_allergy',
          label: 'Có người bị viêm mũi dị ứng, hen suyễn, chàm sữa hoặc nổi mề đay.',
          flag: 'family_risk',
        },
        {
          id: 'fam_food',
          label: 'Có người bị dị ứng thức ăn, dị ứng thuốc hoặc khó tiêu sữa, bột mì.',
          flag: 'family_risk',
        },
        { id: 'fam_none', label: 'Không rõ / Không có.', exclusive: true },
      ],
    },
  ],
  groups: [
    {
      id: 'digestive',
      shortName: 'Tiêu hóa & ăn uống',
      title: '1. Tiêu hóa & ăn uống',
      items: [
        { id: 'alg_g1_1', type: 'checkbox', text: 'Táo bón kéo dài (đi ngoài dưới 3 lần/tuần, phân cứng, rặn đỏ mặt).' },
        { id: 'alg_g1_2', type: 'checkbox', text: 'Tiêu chảy, phân sống, phân nhầy hoặc có mùi chua/thối bất thường.' },
        { id: 'alg_g1_3', type: 'checkbox', text: 'Đầy hơi, chướng bụng, ợ hơi, xì hơi nhiều (nhất là sau khi uống sữa hoặc ăn một số món nhất định).' },
        { id: 'alg_g1_4', type: 'checkbox', text: 'Hay trào ngược, nôn trớ, ọc sữa.' },
        { id: 'alg_g1_5', type: 'checkbox', text: 'Biếng ăn, kén ăn kéo dài, sợ ăn hoặc né một số nhóm thức ăn.' },
        { id: 'alg_g1_6', type: 'checkbox', text: 'Thèm ăn bất thường đồ chứa sữa bò (phô mai, sữa tươi) hoặc bánh mì/bột mì – ăn xong dễ bứt rứt, quá khích.' },
        { id: 'alg_g1_7', type: 'checkbox', text: 'Chậm tăng cân, nhẹ cân hoặc ăn được nhưng hấp thu kém.' },
      ],
    },
    {
      id: 'skin',
      shortName: 'Ngoài da',
      title: '2. Ngoài da',
      items: [
        { id: 'alg_g2_1', type: 'checkbox', text: 'Da khô ráp, sần sùi (ở má, khuỷu tay, khoeo chân), chàm sữa kéo dài hoặc hay tái phát.' },
        { id: 'alg_g2_2', type: 'checkbox', text: 'Thường xuyên nổi mề đay, mẩn đỏ, ngứa ngáy sau khi ăn hoặc khi đổi thời tiết.' },
        { id: 'alg_g2_3', type: 'checkbox', text: 'Có quầng thâm rõ dưới mắt dù bé ngủ đủ giấc.' },
        { id: 'alg_g2_4', type: 'checkbox', text: 'Đỏ bừng tai hoặc đỏ ửng hai bên má sau khi ăn một số món nhất định.' },
        { id: 'alg_g2_5', type: 'checkbox', text: 'Hay gãi, cào da, khó chịu khi tiếp xúc một số loại vải, xà phòng hoặc bụi.' },
      ],
    },
    {
      id: 'respiratory',
      shortName: 'Mũi họng & hô hấp',
      title: '3. Mũi họng & hô hấp',
      items: [
        { id: 'alg_g3_1', type: 'checkbox', text: 'Nghẹt mũi, sổ mũi trong kéo dài (không sốt), hay hắt hơi liên tục vào sáng sớm.' },
        { id: 'alg_g3_2', type: 'checkbox', text: 'Hay dụi mũi, đẩy mũi lên trên hoặc dụi mắt, chảy nước mắt, chớp mắt nhiều.' },
        { id: 'alg_g3_3', type: 'checkbox', text: 'Ngủ ngáy to, thở bằng miệng khi ngủ, hay giật mình thức giấc vì nghẹt mũi.' },
        { id: 'alg_g3_4', type: 'checkbox', text: 'Ho khan kéo dài, ho nhiều hơn khi chạy nhảy, cười đùa hoặc về đêm gần sáng.' },
        { id: 'alg_g3_5', type: 'checkbox', text: 'Viêm tai giữa hoặc viêm mũi họng lặp lại nhiều lần trong năm.' },
      ],
    },
    {
      id: 'behavior_sleep',
      shortName: 'Giấc ngủ & tâm trạng',
      title: '4. Giấc ngủ & tâm trạng',
      items: [
        { id: 'alg_g4_1', type: 'checkbox', text: 'Dễ cáu gắt vô cớ, quấy khóc, bứt rứt sau bữa ăn khoảng 30 phút – 2 tiếng.' },
        { id: 'alg_g4_2', type: 'checkbox', text: 'Bồn chồn, khó ngồi yên (nhất là sau khi ăn đồ ngọt, bánh kẹo có màu, đồ đóng gói).' },
        { id: 'alg_g4_3', type: 'checkbox', text: 'Mệt mỏi, uể oải, kém tập trung, ít hứng thú vui chơi.' },
        { id: 'alg_g4_4', type: 'checkbox', text: 'Khó vào giấc, trằn trọc, ngủ không sâu giấc hoặc khóc đêm vì ngứa, nghẹt mũi, đầy bụng.' },
        { id: 'alg_g4_5', type: 'checkbox', text: 'Nhạy cảm, dễ khó chịu với xung quanh khi cơ thể đang nổi mẩn hoặc nghẹt mũi.' },
      ],
    },
  ],
  preparationSteps: [
    {
      title: '1. Ghi lại bữa ăn & phản ứng (3–5 ngày)',
      body: 'Ghi ngắn gọn bé ăn gì, uống gì và các dấu hiệu đi kèm (phân, giấc ngủ, mẩn ngứa, sổ mũi, quấy khóc) trong 24 giờ sau ăn.',
    },
    {
      title: '2. Chụp ảnh thực tế để tiện theo dõi',
      body: 'Chụp lại vùng da khô/mẩn đỏ, quầng thâm mắt, tình trạng phân hoặc nhãn sữa/thực phẩm bé đang dùng.',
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
    const hasFamilyRisk = contextFlags.has('family_risk');
    const hasHealthRisk = contextFlags.has('health_risk');

    const statsText =
      `Đã chọn ${totalSelected}/22 dấu hiệu ở ${activeGroups}/4 nhóm` +
      (hasHealthRisk ? ' • Có tiền sử sức khỏe liên quan' : '') +
      (hasFamilyRisk ? ' • Gia đình có người cơ địa dị ứng' : '');

    // Personalized preparation steps based on selected groups
    const customPrepSteps: Array<{ title: string; body: string }> = [];
    const hasDigestive = (breakdown.find((b) => b.id === 'digestive')?.count || 0) > 0;
    const hasSkin = (breakdown.find((b) => b.id === 'skin')?.count || 0) > 0;
    const hasBehavior = (breakdown.find((b) => b.id === 'behavior_sleep')?.count || 0) > 0;

    if (hasDigestive) {
      customPrepSteps.push({
        title: '1. Ghi lại bữa ăn, cữ sữa & tình trạng phân (3–5 ngày)',
        body: 'Ghi ngắn gọn bé ăn gì, uống sữa gì và phản ứng tiêu hóa trong 24 giờ sau ăn (táo bón, phân sống, đầy hơi) để dễ tìm ra món gây khó chịu.',
      });
    } else if (hasBehavior) {
      customPrepSteps.push({
        title: '1. Ghi lại giờ ăn tối & khung giờ trằn trọc (3–5 ngày)',
        body: 'Ghi lại món bé ăn trong ngày và thời điểm con hay cáu gắt, khó ngủ ban đêm để nhìn ra mối liên hệ giữa bữa ăn và giấc ngủ.',
      });
    } else {
      customPrepSteps.push({
        title: '1. Ghi lại bữa ăn & phản ứng (3–5 ngày)',
        body: 'Ghi ngắn gọn bé ăn gì, uống gì và các dấu hiệu đi kèm trong 24 giờ sau ăn.',
      });
    }

    if (hasSkin) {
      customPrepSteps.push({
        title: '2. Chụp ảnh vùng da & nhãn sản phẩm đang dùng',
        body: 'Chụp rõ vùng da khô/mẩn đỏ lúc mới nổi, quầng thâm mắt và nhãn thành phần sữa, sữa tắm hoặc thực phẩm bé dùng hàng ngày.',
      });
    } else {
      customPrepSteps.push({
        title: '2. Chụp ảnh thực tế để tiện đối chiếu',
        body: 'Chụp lại tình trạng phân, quầng thâm mắt hoặc nhãn các loại sữa/thực phẩm bổ sung bé đang dùng.',
      });
    }

    const reassuranceNote =
      'Lưu ý nhỏ: Ba mẹ khoan vội tự ý cắt bỏ hoàn toàn sữa hoặc nhiều nhóm thức ăn cùng lúc khi chưa có món thay thế phù hợp, để tránh con bị hụt năng lượng trong giai đoạn đang lớn.';

    if (totalSelected === 0) {
      return {
        riskLevel: 'low',
        riskTitle: 'Chưa thấy dấu hiệu đáng ngại',
        statsText,
        summaryText: 'Hiện tại bé chưa có dấu hiệu nào được chọn trong 4 nhóm.',
        adviceText: 'Ba mẹ tiếp tục cho bé ăn uống đa dạng và theo dõi thêm khi thay đổi món mới hoặc thời tiết.',
        score: 0,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    if (totalSelected >= 6 && (activeGroups >= 3 || hasFamilyRisk)) {
      return {
        riskLevel: 'high',
        riskTitle: 'Nhiều dấu hiệu lặp lại — Nên rà soát kỹ cùng chuyên gia',
        statsText,
        summaryText: `Các dấu hiệu của con đang xuất hiện đồng thời ở ${activeNames}. Khi nhiều nhóm đi cùng nhau như vậy, việc tự thử loại trừ từng món tại nhà thường mất 2–4 tuần mà vẫn dễ kiêng nhầm hoặc bỏ sót nguyên nhân.`,
        adviceText:
          'Thay vì tự dò từng món, ba mẹ có thể ghi nhanh 3–5 ngày ăn uống rồi gửi kèm kết quả này qua Zalo để cô Hiền xem giúp hướng ưu tiên cho con.',
        reassuranceNote,
        customPrepSteps,
        score: totalSelected,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    if (totalSelected >= 3 || activeGroups >= 2 || (totalSelected >= 1 && hasFamilyRisk)) {
      return {
        riskLevel: 'medium',
        riskTitle: 'Mức độ vừa — Cần để ý mối liên hệ giữa các bữa ăn',
        statsText,
        summaryText: `Con đang có dấu hiệu xuất hiện ở ${activeNames}. Điều khó nhất khi tự theo dõi ở nhà là khó phân biệt món nào thực sự khiến con khó chịu nếu các dấu hiệu xuất hiện chậm sau bữa ăn.`,
        adviceText:
          'Ba mẹ nên ghi nhật ký ăn uống 3–5 ngày và có thể gửi ảnh kết quả này qua Zalo để cô Hiền xem giúp xem nên bắt đầu để ý từ nhóm món nào trước.',
        reassuranceNote,
        customPrepSteps,
        score: totalSelected,
        breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
      };
    }

    return {
      riskLevel: 'low',
      riskTitle: 'Mức độ nhẹ — Theo dõi thêm ở nhà',
      statsText,
      summaryText: `Bé mới có ${totalSelected} dấu hiệu nhẹ ở nhóm ${activeNames}, có thể chỉ là phản ứng tạm thời với thời tiết hoặc môi trường.`,
      adviceText:
        'Ba mẹ theo dõi thêm trong 1–2 tuần; nếu thấy dấu hiệu lặp lại nhiều hơn sau một món ăn quen, hãy nhắn kết quả này để cô Hiền gợi ý cách kiểm tra nhẹ nhàng.',
      reassuranceNote,
      customPrepSteps,
      score: totalSelected,
      breakdown: breakdown.map(({ label, count, total }) => ({ label, count, total })),
    };
  },
};
