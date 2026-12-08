import { ChecklistDefinition } from './types';

export const ironChecklist: ChecklistDefinition = {
  id: 'checklist_iron_deficiency',
  slug: 'danh-gia-thieu-sat',
  badge: 'Công cụ khảo sát sàng lọc vi chất chuyên sâu',
  title: 'Checklist đánh giá nguy cơ thiếu sắt ở trẻ rối loạn phát triển',
  subtitle:
    'Sắt là vi chất then chốt cho dẫn truyền thần kinh Dopamine, sự tập trung và giấc ngủ của trẻ. Dành 3 phút hoàn thành 14 câu hỏi dưới đây để phát hiện sớm nguy cơ thiếu sắt của con.',
  submitLabel: 'Hoàn Thành & Xem Kết Quả Ngay',
  resultHeading: 'Kết Quả Đánh Giá Nguy Cơ Thiếu Sắt',
  requireAllQuestions: true,
  showBookingCta: false,
  disclaimerDetail:
    'Bảng sàng lọc này chỉ mang tính chất tham khảo, hỗ trợ phụ huynh nhận diện sớm các dấu hiệu nguy cơ thiếu sắt ở trẻ. Kết quả không phải là chẩn đoán y khoa, không xác định tình trạng thiếu máu/vi chất và không thay thế cho việc thăm khám, xét nghiệm (như công thức máu, Ferritin) hay chỉ định trực tiếp từ bác sĩ chuyên khoa hoặc cơ sở y tế.',
  groups: [
    {
      id: 'iron_14',
      shortName: 'Sàng lọc 14 dấu hiệu',
      title: '14 câu hỏi sàng lọc nguy cơ thiếu sắt',
      subtitle: 'Ba mẹ vui lòng chọn "Có" hoặc "Không" tương ứng với biểu hiện của con',
      items: [
        { id: 'iron_q1', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ thường xuyên có biểu hiện da, môi hoặc lòng bàn tay nhợt hơn bình thường?' },
        { id: 'iron_q2', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ dễ mệt, ít vận động hoặc nhanh đuối hơn so với trước đây?' },
        { id: 'iron_q3', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ thường xuyên biếng ăn, ăn ít hoặc giảm hứng thú với thức ăn?' },
        { id: 'iron_q4', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ ít ăn các thực phẩm giàu sắt như thịt đỏ, thịt gia cầm, cá, trứng, đậu hoặc thực phẩm tăng cường sắt?' },
        { id: 'iron_q5', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ kén ăn kéo dài, chế độ ăn ít đa dạng hoặc loại bỏ nhiều nhóm thực phẩm?' },
        { id: 'iron_q6', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Với trẻ trên 12 tháng: trẻ uống nhiều sữa bò / sữa tươi, khoảng trên 500–600 ml mỗi ngày và vì vậy ăn ít bữa chính?' },
        { id: 'iron_q7', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Sau 6 tháng tuổi, trẻ ăn dặm ít thực phẩm giàu sắt hoặc khẩu phần ăn dặm chủ yếu là cháo/bột, rau củ?' },
        { id: 'iron_q8', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ sinh non, nhẹ cân khi sinh hoặc từng được đánh giá có nguy cơ thiếu sắt?' },
        { id: 'iron_q9', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ tăng cân chậm, chậm phát triển thể chất hoặc có giai đoạn tăng trưởng rất nhanh nhưng khẩu phần ăn không đáp ứng tốt?' },
        { id: 'iron_q10', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ có biểu hiện bất thường như thích ăn/nhai đất, giấy, đá lạnh hoặc các vật không phải thức ăn (Hội chứng Pica)?' },
        { id: 'iron_q11', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ chưa từng/hiếm khi bổ sung sắt trong thời gian trước đây?' },
        {
          id: 'iron_q12',
          type: 'yes-no',
          pointsYes: 2,
          pointsNo: 0,
          specialNotice: 'Dấu hiệu thần kinh nhạy cảm',
          text: 'Trẻ có biểu hiện hội chứng chân không yên (bồn chồn, cọ xát hai chân, chân khó chịu, hay gãi chân, tác động vào chân,...)?',
        },
        { id: 'iron_q13', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ có tiền sử dị ứng / bất dung nạp thực phẩm?' },
        { id: 'iron_q14', type: 'yes-no', pointsYes: 1, pointsNo: 0, text: 'Trẻ không tẩy giun thường xuyên theo định kỳ 6 tháng/lần?' },
      ],
    },
  ],
  extraFieldsTitle: 'Thói quen ăn uống & ghi chú thêm của mẹ',
  extraFieldsSubtitle: 'Giúp chuyên gia hiểu rõ hơn về khẩu phần ăn thực tế của con',
  extraFields: [
    {
      id: 'waterAndMilkAmount',
      label: 'Lượng sữa và nước bé uống mỗi ngày (ước tính)',
      placeholder: 'VD: Uống khoảng 600ml sữa tươi và 400ml nước lọc...',
    },
    {
      id: 'dietDesc',
      label: 'Món ăn bé thích nhất hoặc món bé kiên quyết từ chối',
      placeholder: 'VD: Bé chỉ thích ăn cơm chan canh hoặc cháo thịt băm, không chịu ăn thịt bò, cá và rau lá xanh...',
      multiline: true,
    },
    {
      id: 'otherDifficulties',
      label: 'Khó khăn về giấc ngủ, hành vi hoặc băn khoăn khác',
      placeholder: 'VD: Bé trằn trọc khó vào giấc, hay cựa quậy lăn lộn ban đêm, ngủ không sâu giấc...',
      multiline: true,
    },
  ],
  evaluate({ answers }) {
    let totalScore = 0;
    for (const val of Object.values(answers)) {
      totalScore += Number(val || 0);
    }

    const hasRLS = Number(answers.iron_q12 || 0) === 2;
    const alertBox = hasRLS
      ? {
          title: 'Lưu ý: Biểu hiện chân không yên về đêm',
          body: 'Bé hay bồn chồn, cọ xát hoặc khó chịu chân. Đây là dấu hiệu thần kinh liên quan mật thiết đến thiếu hụt sắt, cần ưu tiên xét nghiệm Ferritin sớm.',
        }
      : undefined;

    if (totalScore <= 2) {
      return {
        riskLevel: 'low',
        riskTitle: 'Nguy cơ thấp',
        summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm.`,
        adviceText: 'Tiếp tục duy trì chế độ ăn đa dạng và có nguồn thực phẩm giàu sắt hằng ngày.',
        score: totalScore,
        alertBox,
      };
    }

    if (totalScore <= 5) {
      return {
        riskLevel: 'medium',
        riskTitle: 'Có nguy cơ thiếu sắt',
        summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm.`,
        adviceText: 'Nên xem lại khẩu phần, đặc biệt lượng thực phẩm giàu sắt, và cân nhắc trao đổi với chuyên gia để đánh giá thêm.',
        score: totalScore,
        alertBox,
      };
    }

    return {
      riskLevel: 'high',
      riskTitle: 'Nguy cơ cao',
      summaryText: `Tổng điểm sàng lọc: ${totalScore} điểm.`,
      adviceText:
        'Nên cho trẻ được đánh giá tình trạng sắt; thường cần kết hợp triệu chứng, chế độ ăn và các xét nghiệm như công thức máu, hemoglobin và ferritin để xác định chính xác.',
      score: totalScore,
      alertBox,
    };
  },
};
