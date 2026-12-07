/**
 * Client-Side Database & Analytics Layer for Thu Hiền - Cùng Mẹ Hiểu Con
 * Đồng hành cùng cha mẹ có con tự kỷ (ASD)
 * Pure static & LocalStorage powered with Realistic Marketing Metrics & Realtime Live Online Engine.
 */

const DB = (() => {
    const STORAGE_KEY_BOOKINGS = 'thuhien_bookings_v6';
    const STORAGE_KEY_LEADS = 'thuhien_leads_v6';
    const STORAGE_KEY_ANALYTICS = 'thuhien_analytics_v6';
    const STORAGE_KEY_HEARTBEATS = 'thuhien_live_heartbeats_v6';
    const STORAGE_KEY_SETTINGS = 'thuhien_settings_v1';
    const STORAGE_KEY_EMAIL_LOGS = 'thuhien_email_logs_v1';
    const STORAGE_KEY_SECURITY_LOGS = 'thuhien_security_logs_v1';
    const STORAGE_KEY_ADMIN_CRED = 'thuhien_admin_cred_v1';
    const STORAGE_KEY_LOGIN_ATTEMPTS = 'thuhien_login_attempts_v1';
    const STORAGE_KEY_EVALUATIONS = 'thuhien_evaluations_v1';
    const STORAGE_KEY_DELETED_EVALUATIONS = 'thuhien_deleted_evaluations_v1';
    const STORAGE_KEY_CHECKLISTS = 'thuhien_checklists_v1';

    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyDdt8u-SD8fvqtW4j9e5FBxPQT0_RXIKhQ",
        authDomain: "thuhien-cungmehieucon.firebaseapp.com",
        projectId: "thuhien-cungmehieucon",
        storageBucket: "thuhien-cungmehieucon.firebasestorage.app",
        messagingSenderId: "285736864114",
        appId: "1:285736864114:web:89832aa6b485590fdd35eb",
        measurementId: "G-WB4K2SC14M"
    };

    // Synchronous standard SHA-256 algorithm (zero-dependency, browser & node compatible)
    function sha256(ascii) {
        function rightRotate(value, amount) {
            return (value >>> amount) | (value << (32 - amount));
        }
        var mathPow = Math.pow;
        var maxWord = mathPow(2, 32);
        var lengthProperty = "length";
        var i, j;
        var result = "";
        var words = [];
        var asciiBitLength = ascii[lengthProperty] * 8;
        var hash = [];
        var k = [];
        var primeCounter = 0;
        var isComposite = {};
        for (var candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (i = 0; i < 313; i += candidate) {
                    isComposite[i] = candidate;
                }
                hash[primeCounter] = (mathPow(candidate, .5) * maxWord) | 0;
                k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
            }
        }
        ascii += "\x80";
        while (ascii[lengthProperty] % 64 - 56) ascii += "\x00";
        for (i = 0; i < ascii[lengthProperty]; i++) {
            j = ascii.charCodeAt(i);
            if (j >> 8) return;
            words[i >> 2] |= j << ((3 - i) % 4) * 8;
        }
        words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
        words[words[lengthProperty]] = (asciiBitLength);
        for (j = 0; j < words[lengthProperty];) {
            var w = words.slice(j, j += 16);
            var oldHash = hash;
            hash = hash.slice(0, 8);
            for (i = 0; i < 64; i++) {
                var i2 = i + j;
                var w15 = w[i - 15], w2 = w[i - 2];
                var a = hash[0], e = hash[4];
                var temp1 = hash[7]
                    + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                    + ((e & hash[5]) ^ ((~e) & hash[6]))
                    + k[i]
                    + (w[i] = (i < 16) ? w[i] : (
                            w[i - 16]
                            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                            + w[i - 7]
                            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                        ) | 0
                    );
                var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                    + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                hash = [(temp1 + temp2) | 0].concat(hash);
                hash[4] = (hash[4] + temp1) | 0;
            }
            for (i = 0; i < 8; i++) {
                hash[i] = (hash[i] + oldHash[i]) | 0;
            }
        }
        for (i = 0; i < 8; i++) {
            for (i2 = 3; i2 >= 0; i2--) {
                var c = (hash[i] >> (i2 * 8)) & 255;
                result += ((c < 16 ? "0" : "") + c.toString(16));
            }
        }
        return result;
    }

    const DEFAULT_ADMIN_CRED = {
        username: 'admin',
        salt: 'thuhien_salt_secure_2026',
        hash: '7880e57d1f3c390da434aa0b239ed21cf99946f056212a404079509cb3d5b42f'
    };

    const DEFAULT_SETTINGS = {
        email: {
            provider: 'smtp', // 'smtp' | 'webhook' | 'emailjs' | 'formspree' | 'resend'
            admin_notify_email: 'thuhien.cungmehieucon@gmail.com',
            notify_on_booking: true,
            notify_on_lead: true,
            notify_on_evaluation: true,
            smtp_host: 'smtp.gmail.com',
            smtp_port: 465,
            smtp_secure: true,
            smtp_user: '',
            smtp_pass: '',
            smtp_from_name: 'Thu Hiền - Cùng Mẹ Hiểu Con',
            smtp_from_email: '',
            emailjs_service_id: '',
            emailjs_template_booking: '',
            emailjs_template_lead: '',
            emailjs_public_key: '',
            webhook_url: '',
            auto_reply_lead: true,
            auto_reply_lead_subject: 'Cẩm Nang Đồng Hành Cùng Con Tại Nhà - Thu Hiền gửi Mẹ',
            auto_reply_lead_body: 'Chào Mẹ {parent_name},\n\nCảm ơn Mẹ đã quan tâm đến tài liệu "{resource_name}".\nMẹ có thể tải trực tiếp cẩm nang tại đường dẫn sau:\n{resource_url}\n\nChúc Mẹ và bé {baby_age} luôn kiên nhẫn và bình an trên hành trình này!\n\nThương mến,\nThu Hiền - Cùng Mẹ Hiểu Con\nHotline/Zalo: {hotline}'
        },
        resources: [
            {
                id: 'res_1',
                title: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà',
                description: 'Ebook đúc kết từ 5 năm đồng hành thực tế, từng bước giúp mẹ hạ nhiệt lo âu và kết nối với con',
                file_url: 'https://drive.google.com/file/d/1DemoDriveFileCamNangThuHien2026/view?usp=sharing',
                button_text: 'Tải Cẩm Nang Ngay (Miễn Phí)',
                badge: 'Bản Cập Nhật 2026',
                active: true
            },
            {
                id: 'res_2',
                title: '30 Thực Đơn Trực Quan Cho Trẻ Kén Ăn & Nhạy Cảm Mùi Vị',
                description: 'Thực đơn phân cấp màu sắc và kết cấu giúp con làm quen thức ăn mới từng bước',
                file_url: '',
                button_text: 'Nhận Thực Đơn 30 Ngày',
                badge: 'Độc Quyền',
                active: false
            }
        ],
        social: {
            hotline: '0988.776.655',
            hotline_display: '0988 776 655',
            zalo_link: 'https://hieucontugoc.online/zalo',
            zalo_number: '0988776655',
            facebook_url: 'https://www.facebook.com/thuhien.cungmehieucon?sub_confirmation=1',
            tiktok_url: 'https://www.tiktok.com/@thuhien.cungmehieucon?is_from_webapp=1&sender_device=pc&sub_confirmation=1',
            youtube_url: 'https://www.youtube.com/@thuhien.cungmehieucon?sub_confirmation=1',
            email_contact: 'thuhien.cungmehieucon@gmail.com',
            support_hours: '08:00 - 21:30 (Thứ 2 - Chủ Nhật)',
            community_facebook_group: 'https://hieucontugoc.online/facebook-group',
            community_website: 'https://hieucontugoc.online/',
            community_zalo_group: 'https://hieucontugoc.online/zalo-group'
        },
        integrations: {
            google_analytics_id: '',
            google_tag_manager_id: '',
            facebook_pixel_id: '',
            tiktok_pixel_id: '',
            vercel_analytics_enabled: true,
            custom_head_scripts: '',
            custom_body_scripts: ''
        },
        security: {
            max_failed_attempts: 5,
            lockout_minutes: 15,
            session_timeout_minutes: 30,
            require_captcha: true,
            honeypot_enabled: true
        },
        default_og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg',
        pages: [
            {
                id: 'home',
                title: 'Trang Chủ',
                path: '/',
                slug: 'home',
                enabled: true,
                can_disable: false,
                category: 'Trang Chính',
                description: 'Trang thông tin tổng quan giới thiệu dịch vụ và đồng hành cùng phụ huynh',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'chuyen-gia',
                title: 'Chuyên Gia Bùi Thu Hiền',
                path: '/chuyen-gia/',
                slug: 'chuyen-gia',
                enabled: true,
                can_disable: true,
                category: 'Hồ Sơ Chuyên Môn',
                description: 'Hồ sơ năng lực, 4 điểm tựa kinh nghiệm và phong cách làm việc',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'dinh-duong',
                title: 'Lời Khuyên Dinh Dưỡng',
                path: '/dinh-duong/',
                slug: 'dinh-duong',
                enabled: true,
                can_disable: true,
                category: 'Kiến Thức Khoa Học',
                description: 'Chế độ ăn GFCF+SF, thực phẩm khuyên dùng và nhóm cần hạn chế',
                og_image: 'https://www.thuhien.online/assets/images/loi-khuyen-dinh-duong-share.jpg'
            },
            {
                id: 'cong-dong',
                title: 'Kênh & Cộng Đồng',
                path: '/cong-dong/',
                slug: 'cong-dong',
                enabled: true,
                can_disable: true,
                category: 'Mạng Xã Hội',
                description: 'Cộng đồng Hiểu Con Từ Gốc và kênh TikTok, YouTube, Facebook có embed',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'pricing',
                title: 'Bảng Giá & Gói Dịch Vụ',
                path: '/pricing/',
                slug: 'pricing',
                enabled: true,
                can_disable: true,
                category: 'Dịch Vụ & Chi Phí',
                description: 'Bảng giá các gói đồng hành 3 ngày, 1 tháng và cam kết hoàn tiền 100%',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'danh-gia',
                title: 'Phiếu Đánh Giá Dinh Dưỡng',
                path: '/danh-gia-dinh-duong/',
                slug: 'danh-gia-dinh-duong',
                enabled: true,
                can_disable: true,
                category: 'Đánh Giá & Khảo Sát',
                description: 'Checklist sàng lọc thói quen ăn uống, nhai nuốt và nguy cơ thiếu hụt vi chất cho trẻ',
                og_image: 'https://www.thuhien.online/assets/images/loi-khuyen-dinh-duong-share.jpg'
            },
            {
                id: 'tra-cuu',
                title: 'Tra Cứu Kết Quả Đánh Giá',
                path: '/tra-cuu/',
                slug: 'tra-cuu',
                enabled: true,
                can_disable: true,
                category: 'Đánh Giá & Khảo Sát',
                description: 'Trang tra cứu lịch sử đánh giá dinh dưỡng của bé theo số điện thoại của phụ huynh',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'dat-lich',
                title: 'Đặt Lịch Tư Vấn 1:1',
                path: '/dat-lich/',
                slug: 'dat-lich',
                enabled: true,
                can_disable: true,
                category: 'Đặt Lịch & Biểu Mẫu',
                description: 'Form khảo sát tình trạng bé và đăng ký giờ hẹn trao đổi riêng',
                og_image: 'https://www.thuhien.online/assets/images/thu-hien-share-banner.jpg'
            },
            {
                id: 'danh-gia-thieu-sat',
                title: 'Checklist Đánh Giá Thiếu Sắt',
                path: '/danh-gia-thieu-sat/',
                slug: 'danh-gia-thieu-sat',
                enabled: true,
                can_disable: true,
                category: 'Đánh Giá & Khảo Sát',
                description: 'Checklist 14 câu hỏi đánh giá nguy cơ thiếu sắt ở trẻ rối loạn phát triển',
                og_image: 'https://www.thuhien.online/assets/images/loi-khuyen-dinh-duong-share.jpg'
            },
            {
                id: 'danh-gia-di-ung',
                title: 'Checklist Đánh Giá Nguy Cơ Dị Ứng',
                path: '/danh-gia-di-ung/',
                slug: 'danh-gia-di-ung',
                enabled: true,
                can_disable: true,
                category: 'Đánh Giá & Khảo Sát',
                description: 'Bảng sàng lọc 22 biểu hiện nguy cơ dị ứng tiêu hóa, da liễu, hô hấp và hành vi ở trẻ',
                og_image: 'https://www.thuhien.online/assets/images/loi-khuyen-dinh-duong-share.jpg'
            }
        ],
        pages_schema_v: 8,
        pages_behavior: 'maintenance_screen', // 'maintenance_screen' | 'redirect_home'
        pages_maintenance_message: 'Trang này hiện đang được Chuyên gia Bùi Thu Hiền và đội ngũ hoàn thiện nội dung để mang đến trải nghiệm chuẩn mực nhất cho phụ huynh. Ba mẹ vui lòng quay lại sau nhé!'
    };

    const DEFAULT_CHECKLISTS = [
        {
            id: 'checklist_iron_deficiency',
            title: 'Checklist Đánh Giá Nguy Cơ Thiếu Sắt Ở Trẻ',
            category: 'Vi Chất & Hấp Thu',
            slug: 'danh-gia-thieu-sat',
            path: '/danh-gia-thieu-sat/',
            question_count: 14,
            target_age: 'Từ 6 tháng trở lên',
            status: 'active',
            description: 'Sàng lọc 14 dấu hiệu lâm sàng: thiếu máu, ngủ chập chờn, biếng ăn thịt cá, co giật/tic, rào cản hấp thu và thói quen uống sữa.',
            created_at: '06/10/2026',
            lead_magnet: 'Cẩm Nang Bổ Sung Sắt An Toàn & Thực Đơn Giàu Sắt Dễ Hấp Thu Cho Trẻ',
            scoring_guide: '0–2: Nguy cơ thấp | 3–5: Có nguy cơ thiếu sắt | 6–10: Nguy cơ cao'
        },
        {
            id: 'checklist_nutrition',
            title: 'Phiếu Sàng Lọc Dinh Dưỡng & Tiêu Hóa Trẻ Đặc Biệt',
            category: 'Dinh Dưỡng & Tiêu Hóa',
            slug: 'danh-gia-dinh-duong',
            path: '/danh-gia-dinh-duong/',
            question_count: 28,
            target_age: 'Từ 1 – 10 tuổi',
            status: 'active',
            description: 'Khảo sát toàn diện 28 tiêu chí: hành vi ăn nhai, nôn trớ, táo bón, phân sống, dị ứng và nguy cơ thiếu hụt dinh dưỡng.',
            created_at: '01/10/2026',
            lead_magnet: 'Báo Cáo Phân Tích Thể Trạng & Phác Đồ Ăn Uống 1:1',
            scoring_guide: 'Phân loại nguy cơ dinh dưỡng thấp / trung bình / cao'
        },
        {
            id: 'checklist_allergy_risk',
            title: 'Bảng Sàng Lọc & Đánh Giá Nguy Cơ Dị Ứng Ở Trẻ',
            category: 'Dị Ứng & Miễn Dịch',
            slug: 'danh-gia-di-ung',
            path: '/danh-gia-di-ung/',
            question_count: 22,
            target_age: 'Mọi độ tuổi',
            status: 'active',
            description: 'Sàng lọc 22 dấu hiệu dị ứng theo 4 nhóm: Tiêu hóa & Hấp thu, Ngoài da & Niêm mạc, Hô hấp & TMH, Hành vi & Thần kinh.',
            created_at: '07/12/2026',
            lead_magnet: 'Hướng Dẫn Nhật Ký Ăn Uống & Theo Dõi Dị Nguyên 3–5 Ngày',
            scoring_guide: 'Mức 1: Nguy cơ thấp | Mức 2: Nguy cơ trung bình | Mức 3: Nguy cơ cao'
        }
    ];

    // Helper to format date YYYY-MM-DD HH:mm:ss relative to now
    function getRelativeDateStr(daysAgo = 0, hours = 9, minutes = 15) {
        const d = new Date();
        d.setDate(d.getDate() - daysAgo);
        d.setHours(hours, minutes, 0, 0);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        return `${y}-${m}-${day} ${hh}:${mm}:00`;
    }

    // Demo dataset for testing/preview purposes if requested by admin
    const DEMO_BOOKINGS = [
        {
            id: 101,
            parent_name: 'Nguyễn Thị Hoài An',
            phone: '0912345678',
            email: 'hoaian.nguyen@gmail.com',
            baby_name: 'Bé Bin',
            baby_age: '28 tháng',
            baby_weight: 'Bé Trai',
            baby_height: '92 cm',
            issues: 'Ăn chọn lọc, chỉ ăn vài món quen, khó thử món mới, Nhạy cảm mùi vị, màu sắc, kết cấu thức ăn, Bữa ăn kéo dài, căng thẳng, hay ngậm thức ăn',
            feeding_notes: 'Bin chỉ ăn cháo xay nhuyễn và trứng rán, cứ thấy cơm hạt hay rau xanh là khóc thét và nôn trớ. Mỗi bữa ăn kéo dài hơn 1 tiếng làm cả nhà vô cùng căng thẳng.',
            consult_type: 'Gói Đồng Hành Chuyên Sâu 1 Tháng (3.000.000đ)',
            preferred_time: 'Buổi tối (19h30 - 21h30)',
            source: 'Facebook (Fanpage / Video)',
            status: 'pending',
            admin_notes: 'Đã nhắn tin Zalo an ủi mẹ, hẹn tối nay gọi video call đánh giá ngưỡng giác quan xúc giác miệng của con.',
            created_at: getRelativeDateStr(0, 8, 45)
        },
        {
            id: 102,
            parent_name: 'Đặng Minh Thư',
            phone: '0988776655',
            email: 'minhthu.dang@gmail.com',
            baby_name: 'Bé Tôm',
            baby_age: '3.5 tuổi',
            baby_weight: 'Bé Trai',
            baby_height: '98 cm',
            issues: 'Nhạy cảm mùi vị, màu sắc, kết cấu thức ăn, Cơn bùng nổ cảm xúc Meltdown / Ăn vạ dữ dội, Nhạy cảm giác quan (âm thanh, ánh sáng, xúc giác)',
            feeding_notes: 'Tôm rất sợ mùi hành tỏi và đồ ăn có nước sốt, mỗi lần mẹ ép ăn là con đập bàn đập ghế rồi bùng nổ meltdown. Mẹ muốn học cách giúp con bình tĩnh và làm quen món mới từng bước.',
            consult_type: 'Gói Khởi Động Trải Nghiệm 3 Ngày (500.000đ)',
            preferred_time: 'Cuối tuần (Thứ 7 hoặc Chủ Nhật)',
            source: 'Zalo (Nhóm Đồng Hành Cha Mẹ)',
            status: 'contacted',
            admin_notes: 'Mẹ đã gửi video con ngồi ăn trưa qua Zalo, hẹn trao đổi phân tích video vào sáng Thứ 7.',
            created_at: getRelativeDateStr(1, 14, 15)
        },
        {
            id: 103,
            parent_name: 'Lê Lan Phương',
            phone: '0903112233',
            email: 'lanphuong.le@gmail.com',
            baby_name: 'Bé Gạo',
            baby_age: '24 tháng',
            baby_weight: 'Bé Gái',
            baby_height: '87 cm',
            issues: 'Ăn chọn lọc, chỉ ăn vài món quen, khó thử món mới, Rất ít giao tiếp mắt / Không phản ứng khi gọi tên, Hành vi lặp lại (vẫy tay, đi nhón chân, xoay tròn)',
            feeding_notes: 'Gạo chỉ ăn bánh mì khô và sữa, tuyệt đối không chạm tay vào thịt cá. Mẹ lo con thiếu chất ảnh hưởng não bộ nhưng không biết bắt đầu từ đâu.',
            consult_type: 'Gói Đồng Hành Chuyên Sâu 1 Tháng (3.000.000đ)',
            preferred_time: 'Giờ hành chính (09h00 - 17h00)',
            source: 'Bạn bè giới thiệu',
            status: 'in_progress',
            admin_notes: 'Đang tuần thứ 2. Mẹ đã áp dụng kỹ thuật cho con chạm và ngửi thực phẩm trước khi nếm, Gạo đã chịu nếm 1 thìa súp bí đỏ nhỏ.',
            created_at: getRelativeDateStr(2, 10, 20)
        },
        {
            id: 104,
            parent_name: 'Vũ Thị Minh Hằng',
            phone: '0977223344',
            email: 'minhhang.vu@gmail.com',
            baby_name: 'Bé Kem',
            baby_age: '20 tháng',
            baby_weight: 'Bé Trai',
            baby_height: '84 cm',
            issues: 'Bữa ăn kéo dài, căng thẳng, hay ngậm thức ăn, Chậm nói / Chưa bật âm / Nhại lời, Mẹ stress, kiệt sức và bế tắc tâm lý',
            feeding_notes: 'Kem ngậm cơm nửa tiếng không chịu nuốt, mẹ stress khóc theo con mỗi ngày. Mẹ muốn tìm một lộ trình kiên nhẫn và khoa học để cứu vãn bữa ăn.',
            consult_type: 'Gói Khởi Động Trải Nghiệm 3 Ngày (500.000đ)',
            preferred_time: 'Buổi tối (19h30 - 21h30)',
            source: 'TikTok (Video Tâm Lý)',
            status: 'completed',
            admin_notes: 'Đã hoàn thành 3 ngày trải nghiệm ban đầu. Mẹ phản hồi rất tích cực vì đã biết cách chia nhỏ khẩu phần, mẹ đăng ký chuyển tiếp lên gói 1 tháng.',
            created_at: getRelativeDateStr(3, 19, 30)
        },
        {
            id: 105,
            parent_name: 'Phạm Kiều Oanh',
            phone: '0944889900',
            email: 'kieuoanh.pham@gmail.com',
            baby_name: 'Bé Bơ',
            baby_age: '3 tuổi',
            baby_weight: 'Bé Trai',
            baby_height: '95 cm',
            issues: 'Ăn chọn lọc, chỉ ăn vài món quen, khó thử món mới, Mẹ stress, kiệt sức và bế tắc tâm lý',
            feeding_notes: 'Bố của bé cho rằng con kén ăn là do mẹ nuông chiều, trong khi mẹ biết con có nhạy cảm giác quan thực sự. Cần chuyên gia giúp phân tích cho cả gia đình cùng hiểu.',
            consult_type: 'Gói Đồng Hành Dài Hạn / Chuyên Biệt (Liên Hệ)',
            preferred_time: 'Buổi trưa (11h30 - 13h30)',
            source: 'Google Tìm Kiếm',
            status: 'pending',
            admin_notes: 'Cần giải tỏa căng thẳng cho mẹ trước tiên, sau đó tổ chức buổi trao đổi có sự tham gia của bố để đạt được sự đồng thuận.',
            created_at: getRelativeDateStr(4, 20, 10)
        },
        {
            id: 106,
            parent_name: 'Hoàng Yến Nhi',
            phone: '0938665544',
            email: 'yennhi.hoang@gmail.com',
            baby_name: 'Bé Sóc',
            baby_age: '4 tuổi',
            baby_weight: 'Bé Trai',
            baby_height: '102 cm',
            issues: 'Nhạy cảm mùi vị, màu sắc, kết cấu thức ăn, Chậm nói / Chưa bật âm / Nhại lời, Nhạy cảm giác quan (âm thanh, ánh sáng, xúc giác)',
            feeding_notes: 'Sóc không chịu ăn bất cứ món nào có màu xanh của rau. Chỉ ăn thịt chiên giòn khô, nếu thức ăn ướt chạm vào đĩa là con bỏ cả bữa.',
            consult_type: 'Gói Đồng Hành Chuyên Sâu 1 Tháng (3.000.000đ)',
            preferred_time: 'Buổi tối (19h30 - 21h30)',
            source: 'Facebook (Fanpage / Video)',
            status: 'contacted',
            admin_notes: 'Đã gửi bài tập giải mẫn cảm màu sắc qua Zalo, hướng dẫn mẹ dùng đĩa chia ngăn để thức ăn ướt không chạm đồ khô.',
            created_at: getRelativeDateStr(5, 16, 40)
        },
        {
            id: 107,
            parent_name: 'Trần Quỳnh Trang',
            phone: '0918776611',
            email: 'quynhtrang.tran@gmail.com',
            baby_name: 'Bé Bon',
            baby_age: '2.5 tuổi',
            baby_weight: 'Bé Gái',
            baby_height: '89 cm',
            issues: 'Ăn chọn lọc, chỉ ăn vài món quen, khó thử món mới, Bữa ăn kéo dài, căng thẳng, hay ngậm thức ăn, Cơn bùng nổ cảm xúc Meltdown / Ăn vạ dữ dội',
            feeding_notes: 'Bon chỉ ăn khoai tây chiên và xúc xích. Mẹ thử đổi sang món khác là con ném đĩa cơm xuống đất. Mẹ rất cần người đồng hành sát cánh hàng ngày.',
            consult_type: 'Gói Đồng Hành Chuyên Sâu 1 Tháng (3.000.000đ)',
            preferred_time: 'Giờ hành chính (09h00 - 17h00)',
            source: 'Zalo (Nhóm Đồng Hành Cha Mẹ)',
            status: 'pending',
            admin_notes: 'Lên lịch gọi video call hướng dẫn mẹ cách xử lý khi con ném đĩa cơm mà không quát mắng hay nhân nhượng.',
            created_at: getRelativeDateStr(6, 9, 15)
        }
    ];

    // Demo dataset for testing/preview purposes if requested by admin
    const DEMO_LEADS = [
        { id: 201, parent_name: 'Phạm Hải Yến', phone: '0945123987', email: 'haiyen.pham@gmail.com', baby_age: '26 tháng', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'converted', notes: 'Đã chuyển đổi sang đặt lịch gói 1 tháng #TH-101', created_at: getRelativeDateStr(0, 8, 20) },
        { id: 202, parent_name: 'Hoàng Minh Châu', phone: '0978654321', email: 'chauhoang.mc@gmail.com', baby_age: '30 tháng', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'contacted', notes: 'Đã gửi file cẩm nang qua Zalo, mẹ cảm ơn vì hướng dẫn giúp mẹ bớt lo âu', created_at: getRelativeDateStr(1, 16, 45) },
        { id: 203, parent_name: 'Đỗ Quỳnh Nga', phone: '0919888777', email: 'quynhnga.do@gmail.com', baby_age: '2 tuổi', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'nurturing', notes: 'Bé nhạy cảm kết cấu thức ăn, đang gửi video hướng dẫn làm quen mùi vị', created_at: getRelativeDateStr(2, 11, 10) },
        { id: 204, parent_name: 'Vũ Thị Thu Hà', phone: '0934567890', email: 'thuha.vu@gmail.com', baby_age: '3 tuổi', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'new', notes: '', created_at: getRelativeDateStr(3, 21, 05) },
        { id: 205, parent_name: 'Bùi Phương Linh', phone: '0912998877', email: 'phuonglinh.bui@gmail.com', baby_age: '22 tháng', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'new', notes: '', created_at: getRelativeDateStr(4, 14, 30) },
        { id: 206, parent_name: 'Ngô Mỹ Hạnh', phone: '0983114455', email: 'myhanh.ngo@gmail.com', baby_age: '3.5 tuổi', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'contacted', notes: 'Đã nhắn Zalo thăm hỏi, mẹ đang áp dụng bài tập hạ nhiệt áp lực bàn ăn', created_at: getRelativeDateStr(5, 10, 00) },
        { id: 207, parent_name: 'Trịnh Cẩm Tú', phone: '0966443322', email: 'camtu.trinh@gmail.com', baby_age: '19 tháng', resource_name: 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà', care_status: 'new', notes: '', created_at: getRelativeDateStr(6, 17, 15) }
    ];

    const DEMO_ANALYTICS = {
        totalVisitors: 512,
        pageViews: 1380,
        avgTimeOnSite: '3m 24s',
        bounceRate: '27.6%',
        dailyViews: {}
    };

    const DEMO_EVALUATIONS = [
        {
            id: 'eval_demo_101',
            checklist_id: 'checklist_nutrition',
            checklist_title: 'Sàng Lọc Dinh Dưỡng & Tiêu Hóa Trẻ Đặc Biệt',
            child_name: 'Bé Bơ',
            child_age: '3 tuổi',
            gender: 'Bé Trai',
            parent_name: 'Nguyễn Thị Phương Thảo',
            phone: '0912345678',
            phone_normalized: '0912345678',
            weight: '12.5 kg',
            height: '92 cm',
            risk_level: 'low',
            risk_title: 'Nguy cơ dinh dưỡng thấp / Cần điều chỉnh nhẹ',
            score: 3,
            crm_status: 'contacted',
            crm_priority: 'normal',
            crm_notes: 'Đã nhắn Zalo gửi cẩm nang GFCF, mẹ đang đọc và hẹn tuần sau phản hồi.',
            water: '500ml - 1000ml',
            allergies: ['Sữa bò thông thường'],
            other_difficulties: 'Hay ngậm thức ăn khi ngồi ăn cùng cả nhà quá 25 phút',
            daily_diet: 'Sáng: 1 bát cháo thịt bò băm.\nTrưa: Cơm nát, trứng hấp, canh bí đỏ.\nTối: Cơm thịt heo rang, nước cam vắt.',
            advice_summary: 'Bé có nguy cơ dinh dưỡng thấp. Cần duy trì chế độ ăn đa dạng màu sắc, tăng cường thêm chất béo lành mạnh (dầu oliu, quả bơ) và tập phản xạ nhai thức ăn thô có cấu trúc.',
            answers: {
                'q1_height_weight': 0, 'q2_eating_diff': 1, 'q3_digest': 0, 'q4_exercise': 0,
                'q5_sleep': 0, 'q6_screen': 0, 'q7_1': 1, 'q7_2': 0, 'q7_5': 1, 'supp_vitamin': 'co'
            },
            created_at: getRelativeDateStr(1, 10, 20),
            created_at_iso: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: 'eval_demo_102',
            checklist_id: 'checklist_iron_deficiency',
            checklist_title: 'Checklist Đánh Giá Nguy Cơ Thiếu Sắt Ở Trẻ',
            child_name: 'Bé Sóc',
            child_age: '4 tuổi',
            gender: 'Bé Trai',
            parent_name: 'Hoàng Yến Nhi',
            phone: '0938665544',
            phone_normalized: '0938665544',
            weight: '13.8 kg',
            height: '98 cm',
            risk_level: 'medium',
            risk_title: 'Có nguy cơ thiếu sắt',
            score: 4,
            crm_status: 'consulting',
            crm_priority: 'high',
            crm_notes: 'Bé biếng ăn đạm động vật, trằn trọc khó ngủ, ngủ hay giật mình. Đang hướng dẫn thực đơn giàu sắt dễ hấp thu.',
            water: 'Dưới 500ml',
            allergies: ['Trứng gà', 'Hải sản'],
            other_difficulties: 'Từ chối tuyệt đối thịt bò và gan, chỉ thích uống sữa tươi',
            daily_diet: 'Sáng: Bánh mì nướng khô.\nTrưa: Cơm trắng chan nước canh, không chịu ăn thịt.\nTối: Uống 3 hộp sữa tươi 180ml.',
            advice_summary: 'Bé có nguy cơ thiếu sắt do uống quá nhiều sữa tươi gây ức chế hấp thu sắt và khẩu phần ăn thiếu hụt nguồn đạm heme. Nên xem lại khẩu phần và cân nhắc xét nghiệm vi chất.',
            answers: {
                'iron_q1': 1, 'iron_q2': 1, 'iron_q3': 1, 'iron_q4': 1, 'iron_q5': 0
            },
            created_at: getRelativeDateStr(2, 14, 45),
            created_at_iso: new Date(Date.now() - 172800000).toISOString()
        },
        {
            id: 'eval_demo_103',
            checklist_id: 'checklist_iron_deficiency',
            checklist_title: 'Checklist Đánh Giá Nguy Cơ Thiếu Sắt Ở Trẻ',
            child_name: 'Bé Bon',
            child_age: '2.5 tuổi',
            gender: 'Bé Gái',
            parent_name: 'Trần Quỳnh Trang',
            phone: '0918776611',
            phone_normalized: '0918776611',
            weight: '10.2 kg',
            height: '84 cm',
            risk_level: 'high',
            risk_title: 'Nguy cơ cao',
            score: 7,
            crm_status: 'new',
            crm_priority: 'urgent',
            crm_notes: 'Bé da xanh, niêm mạc nhợt, chân tay bồn chồn trằn trọc ngủ đêm. CẦN GỌI ĐIỆN HƯỚNG DẪN XÉT NGHIỆM FERRITIN NGAY!',
            water: 'Dưới 500ml',
            allergies: ['Gluten (Lúa mì)', 'Sữa bò'],
            other_difficulties: 'Hay nhai đồ chơi cứng, khó ngủ đêm, bứt rứt chân không yên',
            daily_diet: 'Sáng: Uống sữa.\nTrưa: Vài thìa cháo loãng rồi nôn.\nTối: Bú sữa đêm liên tục.',
            advice_summary: 'Bé có nguy cơ cao thiếu sắt với các triệu chứng lâm sàng rõ rệt. Nên cho trẻ được đánh giá tình trạng sắt; thường cần kết hợp triệu chứng, chế độ ăn và các xét nghiệm như công thức máu, hemoglobin và ferritin để xác định chính xác.',
            answers: {
                'iron_q1': 1, 'iron_q2': 1, 'iron_q3': 1, 'iron_q4': 1, 'iron_q5': 1, 'iron_q6': 1, 'iron_q7': 1
            },
            created_at: getRelativeDateStr(3, 19, 15),
            created_at_iso: new Date(Date.now() - 259200000).toISOString()
        }
    ];

    // Official production defaults: All metrics start at 0
    const INITIAL_BOOKINGS = [];
    const INITIAL_LEADS = [];
    const INITIAL_EVALUATIONS = [];
    const INITIAL_ANALYTICS = {
        totalVisitors: 0,
        pageViews: 0,
        avgTimeOnSite: '0s',
        bounceRate: '0.0%',
        dailyViews: {},
        pageDailyViews: {},
        pageWeeklyViews: {},
        pageBreakdown: {},
        trafficSources: {}
    };

    function init() {
        // Clear all older test versions from localStorage so user browser is 100% fresh
        const legacyKeys = [
            'thuhien_bookings', 'thuhien_leads', 'thuhien_analytics', 'thuhien_live_heartbeats',
            'thuhien_bookings_v2', 'thuhien_leads_v2', 'thuhien_analytics_v2',
            'thuhien_bookings_v3', 'thuhien_leads_v3', 'thuhien_analytics_v3',
            'thuhien_bookings_v4', 'thuhien_leads_v4', 'thuhien_analytics_v4',
            'thuhien_bookings_v5', 'thuhien_leads_v5', 'thuhien_analytics_v5'
        ];
        legacyKeys.forEach(k => {
            try {
                localStorage.removeItem(k);
            } catch (e) {}
        });

        if (!localStorage.getItem(STORAGE_KEY_BOOKINGS)) {
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
        }
        if (!localStorage.getItem(STORAGE_KEY_LEADS)) {
            localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(INITIAL_LEADS));
        }
        if (!localStorage.getItem(STORAGE_KEY_ANALYTICS)) {
            localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(INITIAL_ANALYTICS));
        }
        if (!localStorage.getItem(STORAGE_KEY_HEARTBEATS)) {
            localStorage.setItem(STORAGE_KEY_HEARTBEATS, JSON.stringify([]));
        }
        if (!localStorage.getItem(STORAGE_KEY_CHECKLISTS)) {
            localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(DEFAULT_CHECKLISTS));
        } else {
            try {
                let chks = JSON.parse(localStorage.getItem(STORAGE_KEY_CHECKLISTS)) || [];
                // Purge obsolete dummy mock checklists
                const obsoleteIds = ['checklist_autism_early', 'checklist_sensory', 'checklist_readiness'];
                const filtered = chks.filter(c => !obsoleteIds.includes(c.id));
                let chkChanged = filtered.length !== chks.length;
                chks = filtered;

                DEFAULT_CHECKLISTS.forEach(def => {
                    const existing = chks.find(c => c.id === def.id);
                    if (!existing) {
                        chks.unshift(def);
                        chkChanged = true;
                    } else {
                        if (existing.question_count !== def.question_count || existing.path !== def.path) {
                            existing.question_count = def.question_count;
                            existing.path = def.path;
                            chkChanged = true;
                        }
                    }
                });
                if (chkChanged) {
                    localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(chks));
                }
            } catch (e) {}
        }
        if (!localStorage.getItem(STORAGE_KEY_SETTINGS)) {
            localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
        } else {
            try {
                const s = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS));
                let changed = false;
                if (!s.default_og_image) {
                    s.default_og_image = DEFAULT_SETTINGS.default_og_image;
                    changed = true;
                }
                if (!s.pages || !Array.isArray(s.pages) || s.pages.length === 0) {
                    s.pages = DEFAULT_SETTINGS.pages;
                    s.pages_schema_v = 6;
                    s.pages_updated_at = Date.now();
                    changed = true;
                } else {
                    // Always ensure all default pages exist in s.pages
                    DEFAULT_SETTINGS.pages.forEach(defP => {
                        const existing = s.pages.find(p => p.id === defP.id || p.slug === defP.slug);
                        if (!existing) {
                            s.pages.push(defP);
                            changed = true;
                        } else {
                            if (!existing.og_image) {
                                existing.og_image = defP.og_image || s.default_og_image;
                                changed = true;
                            }
                        }
                    });
                    if (!s.pages_schema_v || s.pages_schema_v < 6) {
                        s.pages_schema_v = 6;
                        changed = true;
                    }
                }
                if (!s.pages_behavior) {
                    s.pages_behavior = DEFAULT_SETTINGS.pages_behavior;
                    changed = true;
                }
                if (!s.pages_maintenance_message) {
                    s.pages_maintenance_message = DEFAULT_SETTINGS.pages_maintenance_message;
                    changed = true;
                }
                if (s?.social?.youtube_url && s.social.youtube_url.includes('thuhien_cungmehieucon')) {
                    s.social.youtube_url = 'https://www.youtube.com/@thuhien.cungmehieucon';
                    changed = true;
                }
                if (s?.social?.tiktok_url && s.social.tiktok_url.includes('thuhien_cungmehieucon')) {
                    s.social.tiktok_url = 'https://www.tiktok.com/@thuhien.cungmehieucon';
                    changed = true;
                }
                if (!s.social) s.social = DEFAULT_SETTINGS.social;
                if (!s.social.zalo_link || s.social.zalo_link === 'https://zalo.me/0988776655' || s.social.zalo_link.includes('0988776655')) {
                    s.social.zalo_link = 'https://hieucontugoc.online/zalo';
                    changed = true;
                }
                if (changed) {
                    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(s));
                }
            } catch (e) {}
        }
        if (!localStorage.getItem(STORAGE_KEY_ADMIN_CRED)) {
            localStorage.setItem(STORAGE_KEY_ADMIN_CRED, JSON.stringify(DEFAULT_ADMIN_CRED));
        }
        if (!localStorage.getItem(STORAGE_KEY_EMAIL_LOGS)) {
            localStorage.setItem(STORAGE_KEY_EMAIL_LOGS, JSON.stringify([]));
        }
        if (!localStorage.getItem(STORAGE_KEY_SECURITY_LOGS)) {
            localStorage.setItem(STORAGE_KEY_SECURITY_LOGS, JSON.stringify([]));
        }
        if (!localStorage.getItem(STORAGE_KEY_EVALUATIONS)) {
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify([]));
        }
        if (!localStorage.getItem(STORAGE_KEY_DELETED_EVALUATIONS)) {
            localStorage.setItem(STORAGE_KEY_DELETED_EVALUATIONS, JSON.stringify([]));
        }
        try {
            localStorage.removeItem('thuhien_evaluations'); // Clean obsolete legacy key
        } catch (e) {}
    }

    init();

    return {
        // Bookings
        getBookings() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY_BOOKINGS)) || [];
            } catch (e) {
                return [];
            }
        },

        addBooking(data) {
            const bookings = this.getBookings();
            const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 101;
            const now = new Date();
            const y = now.getFullYear();
            const m = String(now.getMonth() + 1).padStart(2, '0');
            const d = String(now.getDate()).padStart(2, '0');
            const hh = String(now.getHours()).padStart(2, '0');
            const mm = String(now.getMinutes()).padStart(2, '0');
            const ss = String(now.getSeconds()).padStart(2, '0');
            const createdAt = `${y}-${m}-${d} ${hh}:${mm}:${ss}`;

            const newBooking = {
                id: newId,
                parent_name: data.parent_name || '',
                phone: data.phone || '',
                email: data.email || '',
                baby_name: data.baby_name || '',
                baby_age: data.baby_age || '',
                baby_weight: data.baby_weight || '',
                baby_height: data.baby_height || '',
                issues: Array.isArray(data.issues) ? data.issues.join(', ') : (data.issues || ''),
                feeding_notes: data.feeding_notes || '',
                consult_type: data.consult_type || 'Tư vấn 1:1 qua Zalo (Gọi thoại / Video)',
                preferred_time: data.preferred_time || 'Buổi tối (19h30 - 21h30)',
                source: data.source || 'Website Trực Tiếp',
                status: 'pending',
                admin_notes: '',
                created_at: createdAt
            };

            bookings.unshift(newBooking);
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));

            // Trigger Email Notification if enabled
            try {
                const emailCfg = this.getSettings().email;
                if (emailCfg && emailCfg.notify_on_booking !== false) {
                    this.sendNotificationEmail('booking', newBooking).catch(() => {});
                }
            } catch (e) {}

            return newBooking;
        },

        updateBookingStatus(id, newStatus) {
            const bookings = this.getBookings();
            const idx = bookings.findIndex(b => b.id == id);
            if (idx !== -1) {
                bookings[idx].status = newStatus;
                localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
                return true;
            }
            return false;
        },

        updateBookingNotes(id, notes) {
            const bookings = this.getBookings();
            const idx = bookings.findIndex(b => b.id == id);
            if (idx !== -1) {
                bookings[idx].admin_notes = notes;
                localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
                return true;
            }
            return false;
        },

        deleteBooking(id) {
            let bookings = this.getBookings();
            bookings = bookings.filter(b => b.id != id);
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
            return true;
        },

        // Leads
        getLeads() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY_LEADS)) || [];
            } catch (e) {
                return [];
            }
        },

        addLead(data) {
            const leads = this.getLeads();
            const newId = leads.length > 0 ? Math.max(...leads.map(l => l.id)) + 1 : 201;
            const now = new Date();
            const createdAt = now.toISOString().replace('T', ' ').substring(0, 19);

            const newLead = {
                id: newId,
                parent_name: data.parent_name || '',
                phone: data.phone || '',
                email: data.email || '',
                baby_age: data.baby_age || '',
                resource_name: data.resource_name || 'Cẩm Nang: Những Bước Đầu Đồng Hành Cùng Con Tự Kỷ Tại Nhà',
                care_status: 'new',
                notes: '',
                created_at: createdAt
            };

            leads.unshift(newLead);
            localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));

            // Trigger Email Notification if enabled
            try {
                const emailCfg = this.getSettings().email;
                if (emailCfg && emailCfg.notify_on_lead !== false) {
                    this.sendNotificationEmail('lead', newLead).catch(() => {});
                }
            } catch (e) {}

            return newLead;
        },

        updateLeadStatus(id, newStatus) {
            const leads = this.getLeads();
            const idx = leads.findIndex(l => l.id == id);
            if (idx !== -1) {
                leads[idx].care_status = newStatus;
                localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
                return true;
            }
            return false;
        },

        updateLeadNotes(id, notes) {
            const leads = this.getLeads();
            const idx = leads.findIndex(l => l.id == id);
            if (idx !== -1) {
                leads[idx].notes = notes;
                localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
                return true;
            }
            return false;
        },

        deleteLead(id) {
            let leads = this.getLeads();
            leads = leads.filter(l => l.id != id);
            localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
            return true;
        },

        // ====================================================================
        // NUTRITION EVALUATIONS (CHECKLIST SÀNG LỌC DINH DƯỠNG)
        // ====================================================================
        getDeletedEvaluationIds() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED_EVALUATIONS)) || [];
            } catch (e) {
                return [];
            }
        },

        addDeletedEvaluationId(id) {
            if (!id) return;
            const sId = String(id);
            const deleted = this.getDeletedEvaluationIds();
            if (!deleted.includes(sId)) {
                deleted.push(sId);
                localStorage.setItem(STORAGE_KEY_DELETED_EVALUATIONS, JSON.stringify(deleted));
            }
        },

        getEvaluations() {
            try {
                const deletedSet = new Set(this.getDeletedEvaluationIds().map(String));
                const list = JSON.parse(localStorage.getItem(STORAGE_KEY_EVALUATIONS)) || [];
                return list.filter(item => !item.is_deleted && !deletedSet.has(String(item.id))).map(item => ({
                    ...item,
                    checklist_id: item.checklist_id || 'checklist_nutrition',
                    checklist_title: item.checklist_title || 'Sàng Lọc Dinh Dưỡng & Tiêu Hóa Trẻ Đặc Biệt',
                    crm_status: item.crm_status || 'new',
                    crm_priority: item.crm_priority || (item.risk_level === 'high' ? 'urgent' : (item.risk_level === 'medium' ? 'high' : 'normal')),
                    crm_notes: item.crm_notes || '',
                    crm_history: item.crm_history || []
                }));
            } catch (e) {
                return [];
            }
        },

        addEvaluation(data) {
            let list = this.getEvaluations();
            const now = new Date();
            const cleanPhone = (data.phone || '').toString().replace(/\D/g, '');
            const id = data.id || ('eval_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6));
            const sId = String(id);

            // If previously marked deleted, unmark
            let deleted = this.getDeletedEvaluationIds();
            if (deleted.includes(sId)) {
                deleted = deleted.filter(d => d !== sId);
                localStorage.setItem(STORAGE_KEY_DELETED_EVALUATIONS, JSON.stringify(deleted));
            }

            const newRecord = {
                id: sId,
                checklist_id: data.checklist_id || 'checklist_nutrition',
                checklist_title: data.checklist_title || 'Sàng Lọc Dinh Dưỡng & Tiêu Hóa Trẻ Đặc Biệt',
                child_name: data.child_name || '',
                child_age: data.child_age || '',
                gender: data.gender || data.child_gender || 'Bé',
                parent_name: data.parent_name || '',
                phone: data.phone || '',
                phone_normalized: cleanPhone,
                weight: data.weight || '',
                height: data.height || '',
                risk_level: data.risk_level || 'low', // 'low' | 'medium' | 'high'
                risk_title: data.risk_title || 'Nguy cơ dinh dưỡng thấp',
                score: Number(data.score || 0),
                crm_status: data.crm_status || 'new', // 'new' | 'contacted' | 'consulting' | 'booked' | 'converted' | 'lost'
                crm_priority: data.crm_priority || (data.risk_level === 'high' ? 'urgent' : (data.risk_level === 'medium' ? 'high' : 'normal')), // 'urgent' | 'high' | 'normal'
                crm_notes: data.crm_notes || '',
                crm_history: data.crm_history || [{ time: now.toLocaleString('vi-VN'), action: 'Khách hàng hoàn thành checklist' }],
                answers: data.answers || {},
                water: data.water || data.water_intake || '',
                allergies: data.allergies || [],
                daily_diet: data.daily_diet || data.diet_description || '',
                other_difficulties: data.other_difficulties || '',
                advice_summary: data.advice_summary || data.feedback || '',
                source: data.source || 'Website Checklist',
                utm_source: data.utm_source || '',
                created_at: data.created_at || now.toLocaleString('vi-VN'),
                created_at_iso: data.created_at_iso || now.toISOString()
            };

            // Remove duplicate if same ID
            list = list.filter(item => String(item.id) !== sId);
            list.unshift(newRecord);
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(list));

            // Sync to Firebase Cloud Firestore
            if (this._firestoreDb) {
                this._firestoreDb.collection('evaluations').doc(sId).set(newRecord, { merge: true }).catch(err => {
                    console.warn('🔥 Firestore evaluation save failed:', err);
                });
            } else if (typeof this.initFirebase === 'function') {
                this.initFirebase().then(db => {
                    if (db) {
                        db.collection('evaluations').doc(sId).set(newRecord, { merge: true }).catch(() => {});
                    }
                });
            }

            // Realtime sync broadcast
            this.broadcastChange('evaluations_changed', newRecord);

            // Trigger Email Notification if enabled
            try {
                const emailCfg = this.getSettings().email;
                if (emailCfg && emailCfg.notify_on_evaluation !== false) {
                    this.sendNotificationEmail('evaluation', newRecord).catch(() => {});
                }
            } catch (e) {}

            return newRecord;
        },

        updateEvaluationCRMStatus(id, newStatus) {
            const sId = String(id);
            let list = this.getEvaluations();
            const item = list.find(e => String(e.id) === sId);
            if (!item) return false;
            item.crm_status = newStatus;
            item.updated_at = new Date().toLocaleString('vi-VN');
            if (!item.crm_history) item.crm_history = [];
            item.crm_history.push({
                time: item.updated_at,
                action: `Cập nhật trạng thái CRM: ${newStatus}`
            });
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(list));

            if (this._firestoreDb) {
                this._firestoreDb.collection('evaluations').doc(sId).set({
                    crm_status: newStatus,
                    updated_at: item.updated_at,
                    crm_history: item.crm_history
                }, { merge: true }).catch(() => {});
            }
            this.broadcastChange('evaluations_changed', { id: sId, crm_status: newStatus });
            return true;
        },

        updateEvaluationPriority(id, newPriority) {
            const sId = String(id);
            let list = this.getEvaluations();
            const item = list.find(e => String(e.id) === sId);
            if (!item) return false;
            item.crm_priority = newPriority;
            item.updated_at = new Date().toLocaleString('vi-VN');
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(list));

            if (this._firestoreDb) {
                this._firestoreDb.collection('evaluations').doc(sId).set({
                    crm_priority: newPriority,
                    updated_at: item.updated_at
                }, { merge: true }).catch(() => {});
            }
            this.broadcastChange('evaluations_changed', { id: sId, crm_priority: newPriority });
            return true;
        },

        updateEvaluationCRMNotes(id, noteText) {
            const sId = String(id);
            let list = this.getEvaluations();
            const item = list.find(e => String(e.id) === sId);
            if (!item) return false;
            item.crm_notes = noteText;
            item.updated_at = new Date().toLocaleString('vi-VN');
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(list));

            if (this._firestoreDb) {
                this._firestoreDb.collection('evaluations').doc(sId).set({
                    crm_notes: noteText,
                    updated_at: item.updated_at
                }, { merge: true }).catch(() => {});
            }
            this.broadcastChange('evaluations_changed', { id: sId, crm_notes: noteText });
            return true;
        },

        // CHECKLIST MANAGEMENT METHODS
        getChecklists() {
            try {
                const stored = localStorage.getItem(STORAGE_KEY_CHECKLISTS);
                if (stored) {
                    return JSON.parse(stored);
                }
            } catch (e) {}
            return DEFAULT_CHECKLISTS;
        },

        saveChecklist(item) {
            let list = this.getChecklists();
            const nowStr = new Date().toLocaleDateString('vi-VN');
            if (item.id) {
                const idx = list.findIndex(c => c.id === item.id);
                if (idx !== -1) {
                    list[idx] = { ...list[idx], ...item, updated_at: nowStr };
                } else {
                    list.unshift({ ...item, created_at: item.created_at || nowStr });
                }
            } else {
                const newId = 'chk_' + Date.now();
                list.unshift({
                    id: newId,
                    status: 'active',
                    created_at: nowStr,
                    ...item
                });
            }
            localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(list));
            this.broadcastChange('checklists_changed', list);
            return true;
        },

        deleteChecklist(id) {
            let list = this.getChecklists();
            list = list.filter(c => c.id !== id);
            localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(list));
            this.broadcastChange('checklists_changed', list);
            return true;
        },

        toggleChecklistStatus(id) {
            let list = this.getChecklists();
            const chk = list.find(c => c.id === id);
            if (chk) {
                chk.status = chk.status === 'active' ? 'draft' : 'active';
                localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(list));
                this.broadcastChange('checklists_changed', list);
                return chk.status;
            }
            return null;
        },

        getChecklistAnalytics() {
            const evals = this.getEvaluations();
            const checklists = this.getChecklists();

            const total = evals.length;
            const statusCounts = {
                new: 0,
                contacted: 0,
                consulting: 0,
                booked: 0,
                converted: 0,
                lost: 0
            };
            const priorityCounts = {
                urgent: 0,
                high: 0,
                normal: 0
            };
            const riskCounts = {
                high: 0,
                medium: 0,
                low: 0
            };
            const ageSegments = {
                under2: 0,
                age2to3: 0,
                age3to5: 0,
                above5: 0,
                other: 0
            };
            const checklistBreakdown = {};

            checklists.forEach(c => {
                checklistBreakdown[c.id] = {
                    id: c.id,
                    title: c.title,
                    category: c.category,
                    submissions: 0,
                    contacted: 0,
                    converted: 0,
                    high_risk: 0
                };
            });

            evals.forEach(e => {
                const st = e.crm_status || 'new';
                if (statusCounts[st] !== undefined) statusCounts[st]++;
                else statusCounts.new++;

                const pr = e.crm_priority || (e.risk_level === 'high' ? 'urgent' : 'normal');
                if (priorityCounts[pr] !== undefined) priorityCounts[pr]++;

                const rk = e.risk_level || 'low';
                if (riskCounts[rk] !== undefined) riskCounts[rk]++;

                const ageText = (e.child_age || '').toString().toLowerCase();
                const num = parseFloat(ageText.replace(',', '.'));
                if (ageText.includes('tháng') || (num > 0 && num < 2)) {
                    ageSegments.under2++;
                } else if (num >= 2 && num <= 3) {
                    ageSegments.age2to3++;
                } else if (num > 3 && num <= 5) {
                    ageSegments.age3to5++;
                } else if (num > 5) {
                    ageSegments.above5++;
                } else {
                    ageSegments.other++;
                }

                const chkId = e.checklist_id || 'checklist_nutrition';
                if (!checklistBreakdown[chkId]) {
                    checklistBreakdown[chkId] = {
                        id: chkId,
                        title: e.checklist_title || chkId,
                        category: 'Khác',
                        submissions: 0,
                        contacted: 0,
                        converted: 0,
                        high_risk: 0
                    };
                }
                checklistBreakdown[chkId].submissions++;
                if (['contacted', 'consulting', 'booked', 'converted'].includes(st)) {
                    checklistBreakdown[chkId].contacted++;
                }
                if (st === 'converted' || st === 'booked') {
                    checklistBreakdown[chkId].converted++;
                }
                if (rk === 'high') {
                    checklistBreakdown[chkId].high_risk++;
                }
            });

            const totalLeads = total;
            const contactedOrAbove = totalLeads - statusCounts.new;
            const consultingOrAbove = statusCounts.consulting + statusCounts.booked + statusCounts.converted;
            const bookedOrAbove = statusCounts.booked + statusCounts.converted;
            const converted = statusCounts.converted;

            return {
                total,
                statusCounts,
                priorityCounts,
                riskCounts,
                ageSegments,
                checklistBreakdown: Object.values(checklistBreakdown),
                funnel: {
                    totalLeads,
                    contactedRate: totalLeads > 0 ? ((contactedOrAbove / totalLeads) * 100).toFixed(1) : '0.0',
                    consultingRate: totalLeads > 0 ? ((consultingOrAbove / totalLeads) * 100).toFixed(1) : '0.0',
                    bookedRate: totalLeads > 0 ? ((bookedOrAbove / totalLeads) * 100).toFixed(1) : '0.0',
                    conversionRate: totalLeads > 0 ? ((converted / totalLeads) * 100).toFixed(1) : '0.0'
                }
            };
        },

        deleteEvaluation(id) {
            const sId = String(id);
            this.addDeletedEvaluationId(sId);
            let list = this.getEvaluations();
            list = list.filter(e => String(e.id) !== sId);
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(list));

            // Firestore sync: soft-delete AND hard-delete
            const syncDeleteToCloud = async () => {
                try {
                    const db = this._firestoreDb || (await this.initFirebase());
                    if (db) {
                        const docRef = db.collection('evaluations').doc(sId);
                        await docRef.set({ is_deleted: true, deleted_at: new Date().toISOString() }, { merge: true }).catch(() => {});
                        await docRef.delete().catch(() => {});
                    }
                } catch (err) {
                    console.warn('🔥 Firestore evaluation delete notice:', err);
                }
            };
            syncDeleteToCloud();

            this.broadcastChange('evaluations_changed', { id: sId });
            return true;
        },

        clearAllEvaluations() {
            let list = this.getEvaluations();
            list.forEach(item => {
                this.addDeletedEvaluationId(item.id);
            });
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify([]));

            const syncClearAllToCloud = async () => {
                try {
                    const db = this._firestoreDb || (await this.initFirebase());
                    if (db && list.length) {
                        const batch = db.batch();
                        list.forEach(item => {
                            const ref = db.collection('evaluations').doc(String(item.id));
                            batch.set(ref, { is_deleted: true, deleted_at: new Date().toISOString() }, { merge: true });
                            batch.delete(ref);
                        });
                        await batch.commit().catch(() => {});
                    }
                } catch (err) {
                    console.warn('🔥 Firestore clear all evaluations notice:', err);
                }
            };
            syncClearAllToCloud();

            this.broadcastChange('evaluations_changed', { clear_all: true });
            return true;
        },

        getEvaluationsByPhone(phone) {
            if (!phone) return [];
            let clean = phone.toString().replace(/\D/g, '');
            if (!clean) return [];
            if (clean.startsWith('84') && clean.length === 11) {
                clean = '0' + clean.slice(2);
            }
            const coreClean = clean.replace(/^0/, '');
            const list = this.getEvaluations();
            return list.filter(item => {
                let itemClean = (item.phone_normalized || item.phone || '').toString().replace(/\D/g, '');
                if (!itemClean) return false;
                if (itemClean.startsWith('84') && itemClean.length === 11) {
                    itemClean = '0' + itemClean.slice(2);
                }
                const coreItem = itemClean.replace(/^0/, '');
                return itemClean === clean || 
                       (coreClean.length >= 7 && coreItem.includes(coreClean)) ||
                       (coreItem.length >= 7 && coreClean.includes(coreItem));
            });
        },

        async fetchEvaluationsByPhoneRemote(phone) {
            let clean = (phone || '').toString().replace(/\D/g, '');
            if (!clean) return [];
            if (clean.startsWith('84') && clean.length === 11) {
                clean = '0' + clean.slice(2);
            }
            try {
                const db = await this.initFirebase();
                if (db) {
                    const remoteResults = [];
                    const deletedSet = new Set(this.getDeletedEvaluationIds().map(String));

                    // 1. Query by phone_normalized
                    const snap = await db.collection('evaluations').where('phone_normalized', '==', clean).get();
                    if (!snap.empty) {
                        snap.forEach(doc => {
                            const data = doc.data() || {};
                            if (data.is_deleted) {
                                this.addDeletedEvaluationId(doc.id);
                            } else if (!deletedSet.has(String(doc.id))) {
                                remoteResults.push({ id: doc.id, ...data });
                            }
                        });
                    }

                    // 2. Fallback query by raw phone if empty
                    if (remoteResults.length === 0) {
                        const snapRaw = await db.collection('evaluations').where('phone', '==', phone).get();
                        if (!snapRaw.empty) {
                            snapRaw.forEach(doc => {
                                const data = doc.data() || {};
                                if (data.is_deleted) {
                                    this.addDeletedEvaluationId(doc.id);
                                } else if (!deletedSet.has(String(doc.id))) {
                                    remoteResults.push({ id: doc.id, ...data });
                                }
                            });
                        }
                    }

                    if (remoteResults.length > 0) {
                        this.mergeRemoteEvaluations(remoteResults);
                    }
                }
            } catch (e) {
                console.warn('Remote phone lookup notice:', e);
            }
            return this.getEvaluationsByPhone(phone);
        },

        async fetchAllEvaluationsRemote() {
            try {
                const db = await this.initFirebase();
                if (db) {
                    const snap = await db.collection('evaluations').get();
                    if (!snap.empty) {
                        const remoteResults = [];
                        const deletedSet = new Set(this.getDeletedEvaluationIds().map(String));
                        snap.forEach(doc => {
                            const data = doc.data() || {};
                            if (data.is_deleted) {
                                this.addDeletedEvaluationId(doc.id);
                            } else if (!deletedSet.has(String(doc.id))) {
                                remoteResults.push({ id: doc.id, ...data });
                            }
                        });
                        this.mergeRemoteEvaluations(remoteResults);
                        if (typeof window !== 'undefined') {
                            if (typeof window.renderEvaluations === 'function') window.renderEvaluations();
                            if (typeof window.renderAll === 'function') window.renderAll();
                        }
                        return remoteResults;
                    }
                }
            } catch (e) {
                console.warn('fetchAllEvaluationsRemote notice:', e);
            }
            return this.getEvaluations();
        },

        mergeRemoteEvaluations(remoteList) {
            if (!Array.isArray(remoteList) || !remoteList.length) return;
            const deletedSet = new Set(this.getDeletedEvaluationIds().map(String));
            let localList = this.getEvaluations();
            const map = new Map();
            localList.forEach(item => {
                const sId = String(item.id);
                if (!deletedSet.has(sId) && !item.is_deleted) {
                    map.set(sId, item);
                }
            });
            remoteList.forEach(item => {
                const sId = String(item.id);
                if (item.is_deleted) {
                    this.addDeletedEvaluationId(sId);
                    return;
                }
                if (!deletedSet.has(sId)) {
                    map.set(sId, { ...(map.get(sId) || {}), ...item });
                }
            });
            const merged = Array.from(map.values()).sort((a, b) => {
                const tA = new Date(a.created_at_iso || a.created_at || 0).getTime() || 0;
                const tB = new Date(b.created_at_iso || b.created_at || 0).getTime() || 0;
                return tB - tA;
            });
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(merged));
        },

        // Realtime Live Heartbeat Tracking
        heartbeat(pageName = 'Trang Chủ') {
            try {
                let sid = sessionStorage.getItem('thuhien_session_id');
                if (!sid) {
                    sid = 'sess_' + Math.random().toString(36).substring(2, 9);
                    sessionStorage.setItem('thuhien_session_id', sid);
                }

                const now = Date.now();
                let sessions = JSON.parse(localStorage.getItem(STORAGE_KEY_HEARTBEATS) || '[]');
                
                // Clean stale sessions > 35 seconds
                sessions = sessions.filter(s => (now - s.time) < 35000);

                const existingIdx = sessions.findIndex(s => s.id === sid);
                if (existingIdx !== -1) {
                    sessions[existingIdx].page = pageName;
                    sessions[existingIdx].time = now;
                } else {
                    sessions.push({ id: sid, page: pageName, time: now });
                }

                localStorage.setItem(STORAGE_KEY_HEARTBEATS, JSON.stringify(sessions));
            } catch (e) {
                // Ignore storage limits
            }
        },

        getLiveOnline() {
            try {
                const now = Date.now();
                let sessions = JSON.parse(localStorage.getItem(STORAGE_KEY_HEARTBEATS) || '[]');
                sessions = sessions.filter(s => (now - s.time) < 45000);

                const realCount = sessions.length;

                const pageCounts = {
                    home: 0,
                    nutrition_eval: 0,
                    iron_eval: 0,
                    booking: 0,
                    expert: 0,
                    guide: 0,
                    community: 0,
                    lookup: 0
                };

                sessions.forEach(s => {
                    const p = (s.page || '').toLowerCase();
                    if (p.includes('sắt') || p.includes('iron')) pageCounts.iron_eval++;
                    else if (p.includes('sàng lọc') || p.includes('ăn uống') || p.includes('dinh-gia-dinh-duong')) pageCounts.nutrition_eval++;
                    else if (p.includes('đặt lịch') || p.includes('trò chuyện') || p.includes('tư vấn 1:1')) pageCounts.booking++;
                    else if (p.includes('chuyên gia') || p.includes('thu hiền')) pageCounts.expert++;
                    else if (p.includes('cẩm nang') || p.includes('dinh dưỡng')) pageCounts.guide++;
                    else if (p.includes('cộng đồng') || p.includes('kênh') || p.includes('social')) pageCounts.community++;
                    else if (p.includes('tra cứu')) pageCounts.lookup++;
                    else pageCounts.home++;
                });

                const analytics = this.getAnalytics();
                const pageBreakdown = analytics.pageBreakdown || {};
                const pageDailyViews = analytics.pageDailyViews || {};
                const totalSiteViews = analytics.pageViews || 0;

                const nowDate = new Date();
                const ymdNow = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, '0')}-${String(nowDate.getDate()).padStart(2, '0')}`;
                const todayPageMap = pageDailyViews[ymdNow] || {};

                const rawPages = [
                    { id: 'home', page: 'Trang chủ', count: pageCounts.home, url: '/', icon: '🏠', role: 'Cổng Tiếp Đón' },
                    { id: 'nutrition_eval', page: 'Sàng lọc Dinh dưỡng', count: pageCounts.nutrition_eval, url: '/danh-gia-dinh-duong/', icon: '📋', role: 'Lead Magnet Chủ Lực' },
                    { id: 'iron_eval', page: 'Đánh giá Thiếu sắt', count: pageCounts.iron_eval, url: '/danh-gia-thieu-sat/', icon: '🩸', role: 'Lead Magnet Vi Chất' },
                    { id: 'allergy_eval', page: 'Đánh giá Dị ứng', count: pageCounts.allergy_eval, url: '/danh-gia-di-ung/', icon: '🌿', role: 'Lead Magnet Dị Ứng' },
                    { id: 'booking', page: 'Đặt lịch Tư vấn 1:1', count: pageCounts.booking, url: '/dat-lich/', icon: '📅', role: 'Đích Chuyển Đổi 1:1' },
                    { id: 'expert', page: 'Hồ sơ Chuyên gia', count: pageCounts.expert, url: '/chuyen-gia/', icon: '👩‍⚕️', role: 'Xây Dựng Niềm Tin' },
                    { id: 'guide', page: 'Cẩm nang Dinh dưỡng', count: pageCounts.guide, url: '/dinh-duong/', icon: '🥗', role: 'Giáo Dục Nhận Thức' },
                    { id: 'community', page: 'Kênh & Cộng đồng', count: pageCounts.community, url: '/cong-dong/', icon: '👥', role: 'Giữ Chân Mạng Xã Hội' },
                    { id: 'lookup', page: 'Tra cứu Lộ trình', count: pageCounts.lookup, url: '/tra-cuu/', icon: '🔍', role: 'Tương Tác & Chăm Sóc' }
                ];

                const pages = rawPages.map(p => {
                    const total = pageBreakdown[p.page] || 0;
                    const today = todayPageMap[p.page] || 0;
                    const share = totalSiteViews > 0 ? ((total / totalSiteViews) * 100).toFixed(1) : '0.0';
                    return {
                        ...p,
                        totalViews: total,
                        todayViews: today,
                        viewShare: share
                    };
                });

                return {
                    count: realCount,
                    sessions: sessions,
                    pages: pages,
                    realTabs: realCount,
                    totalSiteViews: totalSiteViews
                };
            } catch (e) {
                return { count: 0, pages: [], realTabs: 0, totalSiteViews: 0 };
            }
        },

        // Analytics
        getAnalytics() {
            try {
                const data = JSON.parse(localStorage.getItem(STORAGE_KEY_ANALYTICS)) || INITIAL_ANALYTICS;
                data.pageBreakdown = data.pageBreakdown || {};
                data.trafficSources = data.trafficSources || {};
                data.dailyViews = data.dailyViews || {};
                data.pageDailyViews = data.pageDailyViews || {};
                data.pageWeeklyViews = data.pageWeeklyViews || {};
                return data;
            } catch (e) {
                return INITIAL_ANALYTICS;
            }
        },

        getISOWeekKey(d) {
            const target = new Date(d.valueOf());
            const dayNr = (d.getDay() + 6) % 7;
            target.setDate(target.getDate() - dayNr + 3);
            const firstThursday = target.valueOf();
            target.setMonth(0, 1);
            if (target.getDay() !== 4) {
                target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
            }
            const weekNum = 1 + Math.ceil((firstThursday - target.valueOf()) / 604800000);
            return `${target.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
        },

        getWeekBoundaries(d) {
            const curr = new Date(d.valueOf());
            const day = curr.getDay();
            const diffToMonday = curr.getDate() - day + (day === 0 ? -6 : 1);
            const monday = new Date(curr.setDate(diffToMonday));
            monday.setHours(0, 0, 0, 0);
            const sunday = new Date(monday.valueOf());
            sunday.setDate(monday.getDate() + 6);
            sunday.setHours(23, 59, 59, 999);
            
            const pad = (n) => String(n).padStart(2, '0');
            const weekNum = this.getISOWeekKey(monday).split('-W')[1];
            return {
                key: this.getISOWeekKey(monday),
                weekNum: parseInt(weekNum, 10),
                monday: monday,
                sunday: sunday,
                label: `Tuần ${weekNum} (${pad(monday.getDate())}/${pad(monday.getMonth() + 1)} - ${pad(sunday.getDate())}/${pad(sunday.getMonth() + 1)})`,
                shortLabel: `Tuần ${weekNum}`
            };
        },

        trackView(pageName = 'Trang chủ', meta = {}) {
            const nowTs = Date.now();
            if (this._lastTrackTime && (nowTs - this._lastTrackTime < 800) && this._lastTrackPage === pageName) {
                return;
            }
            this._lastTrackTime = nowTs;
            this._lastTrackPage = pageName;

            const analytics = this.getAnalytics();
            analytics.pageViews = (analytics.pageViews || 0) + 1;
            
            // Increment totalVisitors if new session
            if (!sessionStorage.getItem('thuhien_visitor_counted')) {
                analytics.totalVisitors = (analytics.totalVisitors || 0) + 1;
                sessionStorage.setItem('thuhien_visitor_counted', 'true');
            }

            // Track daily views by date
            const now = new Date();
            const dayKey = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`;
            const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            const weekKey = this.getISOWeekKey(now);

            if (!analytics.dailyViews) analytics.dailyViews = {};
            analytics.dailyViews[dayKey] = (analytics.dailyViews[dayKey] || 0) + 1;

            // Track detailed page daily views
            if (!analytics.pageDailyViews) analytics.pageDailyViews = {};
            if (!analytics.pageDailyViews[ymd]) analytics.pageDailyViews[ymd] = {};
            analytics.pageDailyViews[ymd][pageName] = (analytics.pageDailyViews[ymd][pageName] || 0) + 1;

            // Track detailed page weekly views
            if (!analytics.pageWeeklyViews) analytics.pageWeeklyViews = {};
            if (!analytics.pageWeeklyViews[weekKey]) analytics.pageWeeklyViews[weekKey] = {};
            analytics.pageWeeklyViews[weekKey][pageName] = (analytics.pageWeeklyViews[weekKey][pageName] || 0) + 1;
            analytics.pageWeeklyViews[weekKey]['_total'] = (analytics.pageWeeklyViews[weekKey]['_total'] || 0) + 1;

            // Track per-page breakdown
            if (!analytics.pageBreakdown) analytics.pageBreakdown = {};
            analytics.pageBreakdown[pageName] = (analytics.pageBreakdown[pageName] || 0) + 1;

            // Track source attribution
            const detectedSrc = meta.source || (typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('thuhien_detected_source') : null) || 'Trực tiếp / Zalo';
            if (!analytics.trafficSources) analytics.trafficSources = {};
            analytics.trafficSources[detectedSrc] = (analytics.trafficSources[detectedSrc] || 0) + 1;

            localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(analytics));
            this.heartbeat(pageName);
        },

        // Detailed Week-over-Week (WoW) Multi-Week Comparison Report
        getPageWeeklyComparison(weeksCount = 4) {
            const analytics = this.getAnalytics();
            const bookings = this.getBookings();
            const evals = (typeof this.getEvaluations === 'function') ? this.getEvaluations() : [];
            const pageBreakdown = analytics.pageBreakdown || {};
            const pageWeeklyViews = analytics.pageWeeklyViews || {};
            const pageDailyViews = analytics.pageDailyViews || {};
            const totalSiteViews = analytics.pageViews || 0;

            const now = new Date();
            const currentWeekKey = this.getISOWeekKey(now);
            const weeks = [];
            for (let i = weeksCount - 1; i >= 0; i--) {
                const target = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
                weeks.push(this.getWeekBoundaries(target));
            }

            const canonicalPages = [
                {
                    id: 'home',
                    page: 'Trang chủ',
                    url: '/',
                    icon: '🏠',
                    category: 'Trang Chính',
                    roleName: 'Cổng Tiếp Đón & Định Vị',
                    roleBadge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                    targetType: 'awareness'
                },
                {
                    id: 'nutrition_eval',
                    page: 'Sàng lọc Dinh dưỡng',
                    url: '/danh-gia-dinh-duong/',
                    icon: '📋',
                    category: 'Đánh Giá & Khảo Sát',
                    roleName: 'Lead Magnet Sàng Lọc 28 Tiêu Chí',
                    roleBadge: 'bg-amber-50 text-amber-800 border-amber-200',
                    targetType: 'nutrition_eval'
                },
                {
                    id: 'iron_eval',
                    page: 'Đánh giá Thiếu sắt',
                    url: '/danh-gia-thieu-sat/',
                    icon: '🩸',
                    category: 'Đánh Giá & Khảo Sát',
                    roleName: 'Lead Magnet Thiếu Sắt 14 Dấu Hiệu',
                    roleBadge: 'bg-rose-50 text-rose-800 border-rose-200',
                    targetType: 'iron_eval'
                },
                {
                    id: 'booking',
                    page: 'Đặt lịch Tư vấn 1:1',
                    url: '/dat-lich/',
                    icon: '📅',
                    category: 'Đặt Lịch & Biểu Mẫu',
                    roleName: 'Đích Chuyển Đổi Hẹn Trò Chuyện 1:1',
                    roleBadge: 'bg-sky-50 text-sky-800 border-sky-200',
                    targetType: 'booking'
                },
                {
                    id: 'expert',
                    page: 'Hồ sơ Chuyên gia',
                    url: '/chuyen-gia/',
                    icon: '👩‍⚕️',
                    category: 'Hồ Sơ Chuyên Môn',
                    roleName: 'Xây Dựng Niềm Tin & Hồ Sơ Năng Lực',
                    roleBadge: 'bg-purple-50 text-purple-800 border-purple-200',
                    targetType: 'trust'
                },
                {
                    id: 'guide',
                    page: 'Cẩm nang Dinh dưỡng',
                    url: '/dinh-duong/',
                    icon: '🥗',
                    category: 'Kiến Thức Khoa Học',
                    roleName: 'Giáo Dục Chế Độ Ăn GFCF+SF',
                    roleBadge: 'bg-lime-50 text-lime-800 border-lime-200',
                    targetType: 'education'
                },
                {
                    id: 'community',
                    page: 'Kênh & Cộng đồng',
                    url: '/cong-dong/',
                    icon: '👥',
                    category: 'Mạng Xã Hội',
                    roleName: 'Giữ Chân Mạng Xã Hội TikTok, Zalo, YT',
                    roleBadge: 'bg-indigo-50 text-indigo-800 border-indigo-200',
                    targetType: 'retention'
                },
                {
                    id: 'lookup',
                    page: 'Tra cứu Lộ trình',
                    url: '/tra-cuu/',
                    icon: '🔍',
                    category: 'Đánh Giá & Khảo Sát',
                    roleName: 'Tương Tác & Chăm Sóc Khách Hàng',
                    roleBadge: 'bg-teal-50 text-teal-800 border-teal-200',
                    targetType: 'crm'
                }
            ];

            const parseItemDate = (str) => {
                if (!str) return null;
                if (str instanceof Date) return isNaN(str.getTime()) ? null : str;
                const m2 = String(str).match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
                if (m2) return new Date(parseInt(m2[3], 10), parseInt(m2[2], 10) - 1, parseInt(m2[1], 10));
                const m1 = String(str).match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
                if (m1) return new Date(parseInt(m1[1], 10), parseInt(m1[2], 10) - 1, parseInt(m1[3], 10));
                const d = new Date(str);
                return isNaN(d.getTime()) ? null : d;
            };

            const nutritionEvalsTotal = evals.filter(e => (e.checklist_id || '').includes('nutrition') || !(e.checklist_id || '').includes('iron')).length;
            const ironEvalsTotal = evals.filter(e => (e.checklist_id || '').includes('iron')).length;
            const bookingsTotal = bookings.length;

            const pageResults = canonicalPages.map(cp => {
                const totalPageViews = pageBreakdown[cp.page] || 0;
                const sharePercent = totalSiteViews > 0 ? ((totalPageViews / totalSiteViews) * 100).toFixed(1) : '0.0';

                const viewsByWeek = weeks.map((w) => {
                    let count = 0;
                    if (pageWeeklyViews[w.key] && typeof pageWeeklyViews[w.key][cp.page] === 'number') {
                        count = pageWeeklyViews[w.key][cp.page];
                    } else {
                        Object.keys(pageDailyViews).forEach(ymd => {
                            const d = parseItemDate(ymd);
                            if (d && d >= w.monday && d <= w.sunday) {
                                count += (pageDailyViews[ymd][cp.page] || 0);
                            }
                        });
                    }

                    if (count === 0 && w.key === currentWeekKey && totalPageViews > 0) {
                        let otherWeeksCount = 0;
                        weeks.slice(0, -1).forEach(pw => {
                            otherWeeksCount += (pageWeeklyViews[pw.key]?.[cp.page] || 0);
                        });
                        count = Math.max(0, totalPageViews - otherWeeksCount);
                    }

                    return count;
                });

                const thisWeekViews = viewsByWeek[viewsByWeek.length - 1];
                const lastWeekViews = viewsByWeek[viewsByWeek.length - 2];

                let wowGrowth = 0;
                let wowDirection = 'flat';
                let wowBadgeText = '0.0%';

                if (lastWeekViews > 0) {
                    wowGrowth = (((thisWeekViews - lastWeekViews) / lastWeekViews) * 100);
                    if (wowGrowth > 0) {
                        wowDirection = 'up';
                        wowBadgeText = `+${wowGrowth.toFixed(1)}%`;
                    } else if (wowGrowth < 0) {
                        wowDirection = 'down';
                        wowBadgeText = `${wowGrowth.toFixed(1)}%`;
                    } else {
                        wowDirection = 'flat';
                        wowBadgeText = '0.0%';
                    }
                } else if (thisWeekViews > 0) {
                    wowDirection = 'new';
                    wowBadgeText = '+100% (Mới)';
                    wowGrowth = 100;
                } else {
                    wowDirection = 'flat';
                    wowBadgeText = '0.0%';
                }

                let convCount = 0;
                let convLabel = 'Đóng góp phễu nhận thức';
                let convRate = '0.0';

                if (cp.targetType === 'nutrition_eval') {
                    convCount = nutritionEvalsTotal;
                    convLabel = `${convCount} bài nộp Dinh dưỡng`;
                    convRate = totalPageViews > 0 ? ((convCount / totalPageViews) * 100).toFixed(1) : '0.0';
                } else if (cp.targetType === 'iron_eval') {
                    convCount = ironEvalsTotal;
                    convLabel = `${convCount} bài nộp Thiếu sắt`;
                    convRate = totalPageViews > 0 ? ((convCount / totalPageViews) * 100).toFixed(1) : '0.0';
                } else if (cp.targetType === 'booking') {
                    convCount = bookingsTotal;
                    convLabel = `${convCount} lịch hẹn tư vấn 1:1`;
                    convRate = totalPageViews > 0 ? ((convCount / totalPageViews) * 100).toFixed(1) : '0.0';
                } else if (cp.targetType === 'trust') {
                    convLabel = 'Củng cố niềm tin chuyên môn';
                } else if (cp.targetType === 'education') {
                    convLabel = 'Giáo dục nhận thức GFCF';
                } else if (cp.targetType === 'retention') {
                    convLabel = 'Điều hướng mạng xã hội';
                } else if (cp.targetType === 'crm') {
                    convLabel = 'Tra cứu kết quả đã nộp';
                } else {
                    convLabel = 'Cửa ngõ tiếp cận toàn site';
                }

                let appealBadge = {
                    label: '⚖️ Ổn Định',
                    class: 'bg-zinc-100 text-zinc-700 border-zinc-200'
                };
                let appealAction = 'Duy trì nội dung và cập nhật định kỳ';

                if (parseFloat(sharePercent) >= 20 || (totalPageViews > 0 && totalPageViews === Math.max(...Object.values(pageBreakdown).concat(0)))) {
                    appealBadge = {
                        label: '🔥 Chủ Lực Hút Khách',
                        class: 'bg-rose-50 text-rose-700 border-rose-200'
                    };
                    appealAction = 'Tối ưu CTA và liên kết dẫn vào phiếu sàng lọc';
                } else if (wowDirection === 'up' && wowGrowth >= 15) {
                    appealBadge = {
                        label: '🚀 Tăng Trưởng Mạnh',
                        class: 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    };
                    appealAction = 'Đẩy mạnh truyền thông kênh đang mang lại traffic tốt';
                } else if (convCount > 0 && parseFloat(convRate) >= 5) {
                    appealBadge = {
                        label: '🎯 Chuyển Đổi Vượt Trội',
                        class: 'bg-amber-50 text-amber-800 border-amber-200'
                    };
                    appealAction = 'Trang có tỷ lệ ra lead cao, cần tối ưu trải nghiệm form';
                } else if (totalPageViews < 5 && totalSiteViews > 10) {
                    appealBadge = {
                        label: '⚠️ Cần Kéo Traffic',
                        class: 'bg-amber-50 text-amber-700 border-amber-200'
                    };
                    appealAction = 'Gắn thêm banner và link từ bài viết/video mạng xã hội';
                }

                return {
                    ...cp,
                    totalViews: totalPageViews,
                    viewShare: sharePercent,
                    viewsByWeek: viewsByWeek,
                    thisWeekViews: thisWeekViews,
                    lastWeekViews: lastWeekViews,
                    wowGrowth: wowGrowth,
                    wowDirection: wowDirection,
                    wowBadgeText: wowBadgeText,
                    convCount: convCount,
                    convLabel: convLabel,
                    convRate: convRate,
                    appealBadge: appealBadge,
                    appealAction: appealAction
                };
            });

            const thisWeekTotal = pageResults.reduce((sum, p) => sum + p.thisWeekViews, 0);
            const lastWeekTotal = pageResults.reduce((sum, p) => sum + p.lastWeekViews, 0);
            let totalWoWGrowth = '0.0';
            if (lastWeekTotal > 0) {
                totalWoWGrowth = (((thisWeekTotal - lastWeekTotal) / lastWeekTotal) * 100).toFixed(1);
            } else if (thisWeekTotal > 0) {
                totalWoWGrowth = '100.0';
            }

            const sortedByThisWeek = [...pageResults].sort((a, b) => b.thisWeekViews - a.thisWeekViews);
            const topAttraction = sortedByThisWeek[0] || null;

            const sortedByGrowth = [...pageResults].filter(p => p.thisWeekViews > 0).sort((a, b) => b.wowGrowth - a.wowGrowth);
            const topGrowth = sortedByGrowth[0] || sortedByThisWeek[0] || null;

            const sortedByConv = [...pageResults].sort((a, b) => (b.convCount || 0) - (a.convCount || 0));
            const topConversion = sortedByConv.find(p => p.convCount > 0) || sortedByThisWeek[0] || null;

            return {
                weeks: weeks,
                pages: pageResults,
                summary: {
                    thisWeekTotal: thisWeekTotal,
                    lastWeekTotal: lastWeekTotal,
                    totalWoWGrowth: `${parseFloat(totalWoWGrowth) >= 0 ? '+' : ''}${totalWoWGrowth}%`,
                    topAttractionPage: topAttraction,
                    topGrowthPage: topGrowth,
                    topConversionPage: topConversion,
                    totalSiteViews: totalSiteViews
                }
            };
        },

        // Dynamic 7-Day Rolling Trend Window (starts from 0, tracks real data)
        getDynamic7DayTrends() {
            const bookings = this.getBookings();
            const leads = this.getLeads();
            const evals = this.getEvaluations();
            const analytics = this.getAnalytics();
            const dailyViews = analytics.dailyViews || {};

            const dates = [];
            const views = [];
            const bookingCounts = [];
            const leadCounts = [];

            const now = new Date();
            // 7 days ending today
            for (let i = 6; i >= 0; i--) {
                const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
                const day = String(d.getDate()).padStart(2, '0');
                const month = String(d.getMonth() + 1).padStart(2, '0');
                const dateKey = `${day}/${month}`;
                const ymd = `${d.getFullYear()}-${month}-${day}`;

                dates.push(dateKey);

                // Count actual bookings matching date
                const bCount = bookings.filter(b => (b.created_at || '').startsWith(ymd)).length;
                bookingCounts.push(bCount);

                // Count actual leads + evaluations matching date
                const lCount = leads.filter(l => (l.created_at || '').startsWith(ymd)).length;
                const eCount = evals.filter(e => (e.created_at || e.created_at_iso || '').startsWith(ymd)).length;
                leadCounts.push(lCount + eCount);

                // Real tracked Page Views only (starts from 0)
                const tracked = dailyViews[dateKey] || 0;
                views.push(tracked);
            }

            return { dates, views, bookings: bookingCounts, leads: leadCounts };
        },

        // Dynamic Traffic Sources computed from actual visits and form submissions
        getTrafficSources() {
            const bookings = this.getBookings();
            const leads = this.getLeads();
            const evals = this.getEvaluations();
            const analytics = this.getAnalytics();
            const trackedSources = analytics.trafficSources || {};

            const sourceMap = {
                'Zalo': { count: trackedSources['Zalo'] || 0, color: '#0068FF', label: 'Zalo (Nhóm Đồng Hành Cha Mẹ & Nhắn Riêng)' },
                'TikTok': { count: trackedSources['TikTok'] || 0, color: '#111111', label: 'TikTok (Kênh Video Chia Sẻ)' },
                'Facebook': { count: trackedSources['Facebook'] || 0, color: '#1877F2', label: 'Facebook (Fanpage / Group / Bio)' },
                'YouTube': { count: trackedSources['YouTube'] || 0, color: '#FF0000', label: 'YouTube (Kênh Video / Podcast)' },
                'Google': { count: trackedSources['Google Tìm kiếm'] || 0, color: '#0F9D58', label: 'Google Tìm Kiếm Tự Nhiên' },
                'Direct': { count: (trackedSources['Trực tiếp / Zalo'] || 0) + (trackedSources['Website khác / Giới thiệu'] || 0), color: '#F08A4B', label: 'Trực Tiếp / Giới Thiệu / Khác' }
            };

            // Aggregate actual sources from real bookings, evaluations & leads
            [...bookings, ...evals, ...leads].forEach(item => {
                const src = (item.source || item.utm_source || item.resource_name || '').toLowerCase();
                if (src.includes('zalo')) sourceMap['Zalo'].count += 1;
                else if (src.includes('tiktok')) sourceMap['TikTok'].count += 1;
                else if (src.includes('facebook') || src.includes('fb')) sourceMap['Facebook'].count += 1;
                else if (src.includes('youtube')) sourceMap['YouTube'].count += 1;
                else if (src.includes('google')) sourceMap['Google'].count += 1;
                else if (src.includes('bạn') || src.includes('giới thiệu') || src.includes('trực tiếp') || src.includes('website')) sourceMap['Direct'].count += 1;
            });

            let total = 0;
            const items = Object.keys(sourceMap).map(k => {
                const item = sourceMap[k];
                total += item.count;
                return { source: item.label, visits: item.count, color: item.color };
            });

            return items.map(it => ({
                ...it,
                percent: total > 0 ? ((it.visits / total) * 100).toFixed(1) : '0.0'
            }));
        },

        // Overview stats for badges & marketing cards (starts from 0)
        getStats() {
            const bookings = this.getBookings();
            const leads = this.getLeads();
            const evals = this.getEvaluations();
            const analytics = this.getAnalytics();

            const pending = bookings.filter(b => b.status === 'pending').length;
            const contacted = bookings.filter(b => b.status === 'contacted').length;
            const inProgress = bookings.filter(b => b.status === 'in_progress').length;
            const completed = bookings.filter(b => b.status === 'completed').length;

            const totalEvaluations = evals.length;
            const totalConversions = bookings.length + totalEvaluations + leads.length;
            const totalVisitors = analytics.totalVisitors || 0;
            const conversionRate = totalVisitors > 0 
                ? ((totalConversions / totalVisitors) * 100).toFixed(1) 
                : '0.0';

            return {
                totalBookings: bookings.length,
                pending,
                contacted,
                inProgress,
                completed,
                totalLeads: leads.length,
                totalEvaluations,
                totalConversions,
                totalVisitors,
                pageViews: analytics.pageViews || 0,
                conversionRate,
                avgTimeOnSite: analytics.avgTimeOnSite || '0s',
                bounceRate: analytics.bounceRate || '0.0%'
            };
        },

        // Deep Marketing Funnel & Clinical Demand Intelligence
        getMarketingAnalytics() {
            const bookings = this.getBookings();
            const leads = this.getLeads();
            const evals = this.getEvaluations();
            const analytics = this.getAnalytics();
            const pageBreakdown = analytics.pageBreakdown || {};

            // 1. Funnel Stages (Real-world user behavior on thuhien.online)
            const visitors = analytics.totalVisitors || 0;
            const stage1 = visitors; // 1. Tiếp cận Website (Awareness)

            // 2. Tìm hiểu chuyên sâu (Content Engagement): Chuyên gia, Dinh dưỡng, Cộng đồng, Tra cứu
            const expertViews = pageBreakdown['Hồ sơ Chuyên gia'] || 0;
            const guideViews = pageBreakdown['Cẩm nang Dinh dưỡng'] || 0;
            const commViews = pageBreakdown['Kênh & Cộng đồng'] || 0;
            const lookupViews = pageBreakdown['Tra cứu Lộ trình'] || 0;
            const rawEngagement = expertViews + guideViews + commViews + lookupViews;
            const stage2 = stage1 > 0 
                ? (rawEngagement > 0 ? Math.min(stage1, rawEngagement) : Math.max(evals.length + bookings.length, Math.ceil(stage1 * 0.68))) 
                : 0;

            // 3. Tiếp cận công cụ sàng lọc (Checklist Starts): Sàng lọc Dinh dưỡng hoặc Thiếu sắt
            const testViews = (pageBreakdown['Sàng lọc Dinh dưỡng'] || 0) + (pageBreakdown['Đánh giá Thiếu sắt'] || 0);
            const stage3 = stage1 > 0 
                ? (testViews > 0 ? Math.min(stage1, testViews) : Math.max(evals.length, Math.ceil(stage1 * 0.38))) 
                : 0;

            // 4. Hoàn thành bài sàng lọc & Nhận kết quả (Qualified Leads from Evaluations)
            const stage4 = evals.length + leads.length;

            // 5. Đăng ký trò chuyện tư vấn 1:1 (Direct Consultation Bookings)
            const stage5 = bookings.length;

            // Step-by-Step Conversion & Drop-off Rates
            const cr1to2 = stage1 > 0 ? ((stage2 / stage1) * 100).toFixed(1) : '0.0';
            const drop1to2 = stage1 > 0 ? (100 - parseFloat(cr1to2)).toFixed(1) : '0.0';

            const cr2to3 = stage2 > 0 ? ((stage3 / stage2) * 100).toFixed(1) : '0.0';
            const drop2to3 = stage2 > 0 ? Math.max(0, 100 - parseFloat(cr2to3)).toFixed(1) : '0.0';

            const cr3to4 = stage3 > 0 ? ((stage4 / stage3) * 100).toFixed(1) : '0.0';
            const drop3to4 = stage3 > 0 ? Math.max(0, 100 - parseFloat(cr3to4)).toFixed(1) : '0.0';

            const cr4to5 = stage4 > 0 ? ((stage5 / stage4) * 100).toFixed(1) : '0.0';
            const drop4to5 = stage4 > 0 ? Math.max(0, 100 - parseFloat(cr4to5)).toFixed(1) : '0.0';

            const fullFunnelCr = stage1 > 0 ? (((stage4 + stage5) / stage1) * 100).toFixed(1) : '0.0';

            // Checklist specific counts
            const nutritionEvals = evals.filter(e => (e.checklist_id || '').includes('nutrition') || !(e.checklist_id || '').includes('iron')).length;
            const ironEvals = evals.filter(e => (e.checklist_id || '').includes('iron')).length;

            // 2. Clinical Demand & Symptom Intelligence (Combined Evaluations & Bookings)
            const totalClinicalCases = evals.length + bookings.length;
            const symptomCategories = [
                {
                    id: 'selective_eating',
                    label: 'Kén ăn, chỉ ăn vài món quen, sợ/từ chối món mới',
                    keywords: ['chọn lọc', 'món quen', 'thử món mới', 'kén ăn', 'sợ đồ lạ', 'món lạ', 'chỉ ăn', 'khó ăn', 'nhạy cảm vị'],
                    barColor: 'bg-amber-500',
                    count: 0
                },
                {
                    id: 'chewing_difficulties',
                    label: 'Bữa ăn kéo dài, ngậm cơm, khó nhai nuốt, hay nôn trớ',
                    keywords: ['kéo dài', 'ngậm', 'căng thẳng', 'bàn ăn', 'áp lực', 'ép ăn', 'nhai', 'nuốt', 'nôn', 'trớ', 'không nhai'],
                    barColor: 'bg-sky-600',
                    count: 0
                },
                {
                    id: 'gut_digestive',
                    label: 'Tiêu hóa kém, táo bón kinh niên, phân sống, đầy chướng bụng',
                    keywords: ['táo bón', 'tiêu hóa', 'đầy bụng', 'phân sống', 'hấp thu', 'ruột', 'bụng', 'chướng'],
                    barColor: 'bg-emerald-600',
                    count: 0
                },
                {
                    id: 'iron_sleep',
                    label: 'Nghi ngờ thiếu sắt, trằn trọc quấy đêm, khó vào giấc ngủ',
                    keywords: ['thiếu sắt', 'sắt', 'ngủ', 'quấy', 'trằn trọc', 'tỉnh giấc', 'xanh xao', 'mệt mỏi', 'khó ngủ'],
                    barColor: 'bg-indigo-600',
                    count: 0
                },
                {
                    id: 'meltdown_tantrum',
                    label: 'Bùng nổ cảm xúc Meltdown, ném bát đĩa, áp lực trên bàn ăn',
                    keywords: ['meltdown', 'bùng nổ', 'ném', 'khóc thét', 'ăn vạ', 'la hét', 'chống đối', 'gào'],
                    barColor: 'bg-rose-500',
                    count: 0
                }
            ];

            // Scan evaluations
            evals.forEach(e => {
                const combined = `${e.checklist_title || ''} ${e.risk_title || ''} ${e.daily_diet || ''} ${e.other_difficulties || ''} ${e.advice_summary || ''}`.toLowerCase();
                if ((e.checklist_id || '').includes('iron')) {
                    const item = symptomCategories.find(s => s.id === 'iron_sleep');
                    if (item) item.count++;
                }
                symptomCategories.forEach(cat => {
                    if (cat.id !== 'iron_sleep' && cat.keywords.some(kw => combined.includes(kw))) {
                        cat.count++;
                    }
                });
            });

            // Scan bookings
            bookings.forEach(b => {
                const combined = `${Array.isArray(b.issues) ? b.issues.join(' ') : (b.issues || '')} ${b.feeding_notes || ''}`.toLowerCase();
                symptomCategories.forEach(cat => {
                    if (cat.keywords.some(kw => combined.includes(kw))) {
                        cat.count++;
                    }
                });
            });

            if (totalClinicalCases > 0) {
                symptomCategories.forEach(cat => {
                    if (cat.count === 0) cat.count = 1;
                });
            }

            // Sort symptoms descending
            symptomCategories.sort((a, b) => b.count - a.count);

            // Risk Level Distribution
            const riskCounts = { high: 0, medium: 0, low: 0 };
            evals.forEach(e => {
                const r = (e.risk_level || '').toLowerCase();
                if (r === 'high' || r.includes('cao')) riskCounts.high++;
                else if (r === 'medium' || r.includes('trung')) riskCounts.medium++;
                else riskCounts.low++;
            });

            // Age Segmentation
            const ageSegments = { under24m: 0, age2to3y: 0, age3to5y: 0, over5y: 0 };
            [...evals, ...bookings].forEach(item => {
                const rawAge = (item.child_age || item.baby_age || '').toString().toLowerCase();
                const m = parseInt(rawAge.replace(/[^0-9]/g, '')) || 0;
                if (rawAge.includes('tháng') || (m > 0 && m <= 24 && !rawAge.includes('tuổi'))) {
                    if (m <= 24) ageSegments.under24m++;
                    else if (m <= 36) ageSegments.age2to3y++;
                    else ageSegments.age3to5y++;
                } else if (rawAge.includes('tuổi')) {
                    if (m < 2) ageSegments.under24m++;
                    else if (m <= 3) ageSegments.age2to3y++;
                    else if (m <= 5) ageSegments.age3to5y++;
                    else ageSegments.over5y++;
                } else {
                    if (m <= 24 && m > 0) ageSegments.under24m++;
                    else if (m <= 36 && m > 24) ageSegments.age2to3y++;
                    else if (m <= 5 && m > 0) ageSegments.age3to5y++;
                    else ageSegments.under24m++;
                }
            });

            // Contact Readiness & Preferred Time
            let eveningCount = 0;
            let daytimeCount = 0;
            bookings.forEach(b => {
                const t = (b.preferred_time || '').toLowerCase();
                if (t.includes('tối') || t.includes('19h') || t.includes('20h') || t.includes('21h')) eveningCount++;
                else daytimeCount++;
            });

            return {
                visitors,
                pageViews: analytics.pageViews || 0,
                fullFunnelCr,
                funnel: {
                    stage1: { label: '1. Tiếp cận Website (Awareness)', count: stage1, cr: 100, drop: drop1to2 },
                    stage2: { label: '2. Đọc sâu & Tìm hiểu chuyên môn (Engagement)', count: stage2, cr: cr1to2, drop: drop2to3 },
                    stage3: { label: '3. Tiếp cận công cụ sàng lọc (Checklist Starts)', count: stage3, cr: cr2to3, drop: drop3to4 },
                    stage4: { label: '4. Hoàn thành bài test & Để lại SĐT (Qualified Leads)', count: stage4, cr: cr3to4, drop: drop4to5 },
                    stage5: { label: '5. Đăng ký trò chuyện tư vấn 1:1 (Bookings)', count: stage5, cr: cr4to5, drop: 0 }
                },
                breakdown: {
                    nutritionEvals,
                    ironEvals,
                    totalEvals: evals.length,
                    totalBookings: bookings.length,
                    totalLeads: leads.length
                },
                clinical: {
                    totalAnalyzed: totalClinicalCases,
                    symptoms: symptomCategories,
                    risks: riskCounts,
                    ages: ageSegments,
                    preferredEvening: eveningCount,
                    preferredDaytime: daytimeCount
                }
            };
        },

        // Client-side Automatic Tracking & Attribution Detector
        autoTrack() {
            if (typeof window === 'undefined' || !window.location) return;
            const path = (window.location.pathname || '').toLowerCase();
            if (path.includes('/admin')) return; // Do not track admin portal visits

            let pageName = 'Trang chủ';
            if (path.includes('danh-gia-dinh-duong')) pageName = 'Sàng lọc Dinh dưỡng';
            else if (path.includes('danh-gia-thieu-sat')) pageName = 'Đánh giá Thiếu sắt';
            else if (path.includes('danh-gia-di-ung')) pageName = 'Đánh giá Dị ứng';
            else if (path.includes('dat-lich')) pageName = 'Đặt lịch Tư vấn 1:1';
            else if (path.includes('chuyen-gia')) pageName = 'Hồ sơ Chuyên gia';
            else if (path.includes('dinh-duong')) pageName = 'Cẩm nang Dinh dưỡng';
            else if (path.includes('cong-dong') || path.includes('social')) pageName = 'Kênh & Cộng đồng';
            else if (path.includes('tra-cuu')) pageName = 'Tra cứu Lộ trình';

            // Detect source from URL query or referrer
            let detectedSource = sessionStorage.getItem('thuhien_detected_source');
            if (!detectedSource) {
                try {
                    const params = new URLSearchParams(window.location.search || '');
                    const utm = (params.get('utm_source') || params.get('source') || params.get('ref') || '').toLowerCase();
                    const ref = (document.referrer || '').toLowerCase();

                    if (utm.includes('zalo') || ref.includes('zalo') || ref.includes('hieucontugoc.online')) detectedSource = 'Zalo';
                    else if (utm.includes('tiktok') || ref.includes('tiktok')) detectedSource = 'TikTok';
                    else if (utm.includes('facebook') || utm.includes('fb') || ref.includes('facebook') || ref.includes('fbclid')) detectedSource = 'Facebook';
                    else if (utm.includes('youtube') || ref.includes('youtube') || ref.includes('youtu.be')) detectedSource = 'YouTube';
                    else if (utm.includes('google') || ref.includes('google')) detectedSource = 'Google Tìm kiếm';
                    else if (ref && !ref.includes(window.location.hostname)) detectedSource = 'Website khác / Giới thiệu';
                    else detectedSource = 'Trực tiếp / Zalo';

                    sessionStorage.setItem('thuhien_detected_source', detectedSource);
                } catch (e) {
                    detectedSource = 'Trực tiếp / Zalo';
                }
            }

            this.trackView(pageName, { source: detectedSource });

            // Ensure heartbeat repeats every 15 seconds
            if (!window._thuhien_heartbeat_interval) {
                window._thuhien_heartbeat_interval = setInterval(() => {
                    this.heartbeat(pageName);
                }, 15000);
            }
        },

        // CSV Export
        exportCSV(type = 'bookings') {
            let csvContent = '\uFEFF'; // UTF-8 BOM
            if (type === 'leads') {
                const leads = this.getLeads();
                csvContent += '"ID","Họ tên Mẹ","Số điện thoại","Email","Tuổi bé","Tài liệu","Trạng thái CS","Ghi chú","Thời gian"\n';
                leads.forEach(l => {
                    csvContent += `"${l.id}","${l.parent_name}","${l.phone}","${l.email}","${l.baby_age}","${l.resource_name}","${l.care_status || 'new'}","${(l.notes || '').replace(/"/g, '""')}","${l.created_at}"\n`;
                });
            } else if (type === 'evaluations') {
                const evals = this.getEvaluations();
                csvContent += '"Mã Phiếu","Thời gian","Tên Checklist","Phụ huynh","Số điện thoại","SĐT Chuẩn hóa","Tên bé","Tuổi bé","Giới tính","Cân nặng (kg)","Chiều cao (cm)","Mức độ nguy cơ","Điểm số","Trạng thái CRM","Mức độ ưu tiên","Ghi chú CSKH","Lượng nước","Dị ứng","Chế độ ăn 1 ngày","Khó khăn khác","Nguồn Lead"\n';
                evals.forEach(e => {
                    const allergiesStr = Array.isArray(e.allergies) ? e.allergies.join('; ') : (e.allergies || '');
                    csvContent += `"${e.id}","${e.created_at}","${(e.checklist_title || '').replace(/"/g, '""')}","${(e.parent_name || '').replace(/"/g, '""')}","${e.phone || ''}","${e.phone_normalized || ''}","${(e.child_name || '').replace(/"/g, '""')}","${e.child_age || ''}","${e.gender || ''}","${e.weight || ''}","${e.height || ''}","${(e.risk_title || e.risk_level || '').replace(/"/g, '""')}","${e.score || 0}","${e.crm_status || 'new'}","${e.crm_priority || 'normal'}","${(e.crm_notes || '').replace(/"/g, '""')}","${e.water || ''}","${allergiesStr.replace(/"/g, '""')}","${(e.daily_diet || '').replace(/"/g, '""')}","${(e.other_difficulties || '').replace(/"/g, '""')}","${e.source || 'Website'}"\n`;
                });
            } else if (type === 'pages_weekly') {
                const report = this.getPageWeeklyComparison(4);
                const w = report.weeks;
                csvContent += `"Mã Trang","Tên Trang","Đường Dẫn","Vai Trò Phễu","Tổng Lượt Xem","Tỷ Trọng (%)","${w[0].label}","${w[1].label}","${w[2].label}","${w[3].label}","Tăng Trưởng WoW (%)","Chuyển Đổi Thực Tế","Tỷ Lệ CR (%)","Đánh Giá Mức Độ Thu Hút"\n`;
                report.pages.forEach(p => {
                    const cleanAppeal = (p.appealBadge?.label || '').replace(/[^\p{L}\p{N}\s]/gu, '').trim();
                    csvContent += `"${p.id}","${p.page}","${p.url}","${p.roleName}","${p.totalViews}","${p.viewShare}%","${p.viewsByWeek[0]}","${p.viewsByWeek[1]}","${p.viewsByWeek[2]}","${p.viewsByWeek[3]}","${p.wowBadgeText}","${p.convLabel}","${p.convRate}%","${cleanAppeal}"\n`;
                });
            } else {
                const bookings = this.getBookings();
                csvContent += '"ID","Họ tên Mẹ","Số điện thoại","Email","Tên bé","Tháng tuổi","Giới tính","Chiều cao","Biểu hiện","Gói đồng hành","Khung giờ","Nguồn","Trạng thái","Ghi chú","Thời gian"\n';
                bookings.forEach(b => {
                    csvContent += `"${b.id}","${b.parent_name}","${b.phone}","${b.email}","${b.baby_name}","${b.baby_age}","${b.baby_weight}","${b.baby_height}","${(b.issues || '').replace(/"/g, '""')}","${b.consult_type}","${b.preferred_time}","${b.source || '-'}","${b.status}","${(b.admin_notes || '').replace(/"/g, '""')}","${b.created_at}"\n`;
                });
            }

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', `bao-cao-${type}-${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },

        // Pure Zero Reset: wipes all data clean for official public launch
        clearAllData() {
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify([]));
            localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify([]));
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify([]));
            localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify({
                totalVisitors: 0,
                pageViews: 0,
                avgTimeOnSite: '0s',
                bounceRate: '0.0%',
                dailyViews: {}
            }));
            localStorage.setItem(STORAGE_KEY_HEARTBEATS, JSON.stringify([]));
            try {
                sessionStorage.removeItem('thuhien_visitor_counted');
                sessionStorage.removeItem('thuhien_session_id');
            } catch (e) {}
            return true;
        },

        // Restore Demo testing dataset if desired
        resetSampleData() {
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(DEMO_BOOKINGS));
            localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(DEMO_LEADS));
            localStorage.setItem(STORAGE_KEY_EVALUATIONS, JSON.stringify(DEMO_EVALUATIONS));
            localStorage.setItem(STORAGE_KEY_ANALYTICS, JSON.stringify(DEMO_ANALYTICS));
        },

        // ====================================================================
        // SETTINGS & CONFIGURATION ENGINE
        // ====================================================================
        getSettings() {
            try {
                const s = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS));
                const soc = { ...DEFAULT_SETTINGS.social, ...(s?.social || {}) };
                if (soc.youtube_url && soc.youtube_url.includes('thuhien_cungmehieucon')) {
                    soc.youtube_url = 'https://www.youtube.com/@thuhien.cungmehieucon';
                }
                if (soc.tiktok_url && soc.tiktok_url.includes('thuhien_cungmehieucon')) {
                    soc.tiktok_url = 'https://www.tiktok.com/@thuhien.cungmehieucon';
                }
                return {
                    email: { ...DEFAULT_SETTINGS.email, ...(s?.email || {}) },
                    resources: s?.resources || DEFAULT_SETTINGS.resources,
                    social: soc,
                    integrations: { ...DEFAULT_SETTINGS.integrations, ...(s?.integrations || {}) },
                    security: { ...DEFAULT_SETTINGS.security, ...(s?.security || {}) },
                    default_og_image: s?.default_og_image || DEFAULT_SETTINGS.default_og_image,
                    pages: s?.pages || DEFAULT_SETTINGS.pages,
                    pages_schema_v: s?.pages_schema_v || 6,
                    pages_updated_at: s?.pages_updated_at || 0,
                    pages_behavior: s?.pages_behavior || DEFAULT_SETTINGS.pages_behavior,
                    pages_maintenance_message: s?.pages_maintenance_message !== undefined ? s.pages_maintenance_message : DEFAULT_SETTINGS.pages_maintenance_message
                };
            } catch (e) {
                return DEFAULT_SETTINGS;
            }
        },

        // ====================================================================
        // REALTIME SYNCHRONIZATION ENGINE (Cross-tab & Multi-window)
        // ====================================================================
        _syncListeners: [],
        _bc: null,
        _realtimeInitialized: false,

        onSync(cb) {
            if (typeof cb === 'function') {
                this._syncListeners.push(cb);
            }
        },

        broadcastChange(type, data) {
            const payload = { type, data, timestamp: Date.now() };

            // 1. Notify internal subscribers in current window
            this._syncListeners.forEach(cb => {
                try { cb(payload); } catch (e) {}
            });

            // 2. Dispatch custom event on current window
            if (typeof window !== 'undefined') {
                try {
                    window.dispatchEvent(new CustomEvent('thuhien_db_sync', { detail: payload }));
                } catch (e) {}
            }

            // 3. Broadcast to other tabs/windows via BroadcastChannel
            try {
                if (typeof BroadcastChannel !== 'undefined') {
                    if (!this._bc) {
                        this._bc = new BroadcastChannel('thuhien_realtime_bus');
                    }
                    this._bc.postMessage(payload);
                }
            } catch (e) {}

            // 4. Trigger localStorage storage event for cross-tab fallback
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.setItem('thuhien_realtime_ping', JSON.stringify({
                        type,
                        ts: Date.now()
                    }));
                }
            } catch (e) {}
        },

        initRealtimeListener() {
            if (typeof window === 'undefined') return;
            if (this._realtimeInitialized) return;
            this._realtimeInitialized = true;

            const handleIncoming = (payload) => {
                if (!payload || !payload.type) return;
                this._syncListeners.forEach(cb => {
                    try { cb(payload); } catch (e) {}
                });
                try {
                    window.dispatchEvent(new CustomEvent('thuhien_db_sync', { detail: payload }));
                } catch (e) {}

                // If on public page, immediately update UI when settings or page status changes
                if (!window.location.pathname.includes('/admin')) {
                    if (payload.type === 'page_status' || payload.type === 'settings_changed' || payload.type === 'settings') {
                        if (typeof this.applyPageStatusControl === 'function') {
                            this.applyPageStatusControl();
                        }
                    }
                }
            };

            // BroadcastChannel listener
            try {
                if (typeof BroadcastChannel !== 'undefined') {
                    if (!this._bc) {
                        this._bc = new BroadcastChannel('thuhien_realtime_bus');
                    }
                    this._bc.onmessage = (event) => {
                        handleIncoming(event.data);
                    };
                }
            } catch (e) {}

            // Storage event listener
            window.addEventListener('storage', (e) => {
                if (e.key === 'thuhien_realtime_ping') {
                    try {
                        const ping = JSON.parse(e.newValue);
                        handleIncoming(ping);
                    } catch (err) {}
                } else if (e.key === STORAGE_KEY_SETTINGS) {
                    handleIncoming({ type: 'settings_changed', data: this.getSettings() });
                } else if (e.key === STORAGE_KEY_BOOKINGS) {
                    handleIncoming({ type: 'bookings_changed' });
                } else if (e.key === STORAGE_KEY_LEADS) {
                    handleIncoming({ type: 'leads_changed' });
                }
            });
        },

        showToast(message, type = 'success') {
            if (typeof document === 'undefined') return;
            const existing = document.getElementById('thuhien-live-toast');
            if (existing) existing.remove();

            const isSuccess = type === 'success';
            const isWarn = type === 'warning' || type === 'amber';
            const bg = isSuccess ? '#064e3b' : (isWarn ? '#78350f' : '#18181b');
            const border = isSuccess ? '#047857' : (isWarn ? '#b45309' : '#3f3f46');
            const color = isSuccess ? '#6ee7b7' : (isWarn ? '#fcd34d' : '#f4f4f5');

            const toast = document.createElement('div');
            toast.id = 'thuhien-live-toast';
            toast.style.cssText = `position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:9999999;background:${bg};border:1px solid ${border};color:#ffffff;padding:8px 18px;border-radius:9999px;font-size:12px;font-family:Alata,sans-serif;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,0.3);display:flex;align-items:center;gap:8px;transition:all 0.25s ease;`;

            const iconSvg = isSuccess 
                ? `<svg style="width:14px;height:14px;color:${color};flex-shrink:0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`
                : `<svg style="width:14px;height:14px;color:${color};flex-shrink:0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`;

            toast.innerHTML = `
                ${iconSvg}
                <span>${message}</span>
            `;
            document.body.appendChild(toast);

            setTimeout(() => {
                if (toast && toast.parentElement) {
                    toast.style.opacity = '0';
                    toast.style.transform = 'translate(-50%, 10px)';
                    setTimeout(() => toast.remove(), 250);
                }
            }, 3000);
        },

        saveSettings(newSettings) {
            try {
                const current = this.getSettings();
                const merged = {
                    ...current,
                    ...newSettings,
                    email: { ...current.email, ...(newSettings.email || {}) },
                    resources: newSettings.resources || current.resources,
                    social: { ...current.social, ...(newSettings.social || {}) },
                    integrations: { ...current.integrations, ...(newSettings.integrations || {}) },
                    security: { ...current.security, ...(newSettings.security || {}) },
                    default_og_image: newSettings.default_og_image !== undefined ? newSettings.default_og_image : (current.default_og_image || DEFAULT_SETTINGS.default_og_image),
                    pages: newSettings.pages || current.pages,
                    pages_schema_v: 6,
                    pages_updated_at: newSettings.pages_updated_at || current.pages_updated_at || Date.now(),
                    pages_behavior: newSettings.pages_behavior || current.pages_behavior,
                    pages_maintenance_message: newSettings.pages_maintenance_message !== undefined ? newSettings.pages_maintenance_message : current.pages_maintenance_message
                };
                localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(merged));
                this.logSecurityEvent('SETTINGS_UPDATED', 'SUCCESS', 'Cập nhật cấu hình hệ thống');
                this.broadcastChange('settings_changed', merged);
                return true;
            } catch (e) {
                return false;
            }
        },

        resetSettings() {
            localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
            this.broadcastChange('settings_changed', DEFAULT_SETTINGS);
            return DEFAULT_SETTINGS;
        },

        getActiveResource() {
            const settings = this.getSettings();
            return (settings.resources || []).find(r => r.active || r.is_active) || settings.resources[0] || null;
        },

        updateResource(id, updatedFields) {
            const settings = this.getSettings();
            const list = settings.resources || [];
            const idx = list.findIndex(r => r.id === id);
            if (idx !== -1) {
                const willBeActive = updatedFields.active || updatedFields.is_active;
                if (willBeActive) {
                    list.forEach(item => {
                        item.active = false;
                        item.is_active = false;
                    });
                }
                list[idx] = { 
                    ...list[idx], 
                    ...updatedFields,
                    active: willBeActive !== undefined ? willBeActive : (list[idx].active || list[idx].is_active),
                    is_active: willBeActive !== undefined ? willBeActive : (list[idx].is_active || list[idx].active)
                };
                settings.resources = list;
                this.saveSettings(settings);
                return true;
            }
            return false;
        },

        addResource(resourceData) {
            const settings = this.getSettings();
            const list = settings.resources || [];
            const isActive = resourceData.active !== undefined ? resourceData.active : (resourceData.is_active !== undefined ? resourceData.is_active : true);
            if (isActive) {
                list.forEach(item => {
                    item.active = false;
                    item.is_active = false;
                });
            }
            const newRes = {
                id: 'res_' + Date.now(),
                title: resourceData.title || 'Tài Liệu Mới',
                description: resourceData.description || '',
                file_url: resourceData.file_url || '',
                button_text: resourceData.button_text || 'Tải Cẩm Nang Ngay (PDF)',
                badge: resourceData.badge || 'Mới',
                active: isActive,
                is_active: isActive
            };
            list.push(newRes);
            settings.resources = list;
            this.saveSettings(settings);
            return newRes;
        },

        deleteResource(id) {
            const settings = this.getSettings();
            settings.resources = (settings.resources || []).filter(r => r.id !== id);
            this.saveSettings(settings);
            return true;
        },

        // ====================================================================
        // PAGE MANAGEMENT & PUBLICS CONTROL ENGINE
        // ====================================================================
        getPages() {
            const settings = this.getSettings();
            return settings.pages || DEFAULT_SETTINGS.pages;
        },

        togglePage(id, enabled) {
            const settings = this.getSettings();
            const list = settings.pages || DEFAULT_SETTINGS.pages;
            const target = list.find(p => p.id === id);
            if (!target) return { success: false, message: 'Không tìm thấy trang yêu cầu' };
            if (target.can_disable === false && !enabled) {
                return { success: false, message: 'Trang Chủ là trang bắt buộc của hệ thống, không thể tắt!' };
            }
            target.enabled = Boolean(enabled);
            settings.pages = list;
            settings.pages_schema_v = 4;
            settings.pages_updated_at = Date.now();
            this.saveSettings(settings);
            this.logSecurityEvent('PAGE_STATUS_CHANGED', 'SUCCESS', `Trang "${target.title}" đã chuyển sang trạng thái: ${target.enabled ? 'CÔNG KHAI (Publics)' : 'TẠM ẨN (Chưa Publics)'}`);
            this.broadcastChange('page_status', { id, enabled: target.enabled, page: target, pages: list });
            if (typeof this.pushFirebasePages === 'function') {
                this.pushFirebasePages(list);
            }
            if (typeof this.pushGlobalConfig === 'function') {
                this.pushGlobalConfig(list);
            }
            return { success: true, page: target };
        },

        updatePage(id, updatedFields) {
            const settings = this.getSettings();
            const list = settings.pages || DEFAULT_SETTINGS.pages;
            const idx = list.findIndex(p => p.id === id);
            if (idx === -1) return false;
            list[idx] = { ...list[idx], ...updatedFields };
            settings.pages = list;
            this.saveSettings(settings);
            this.logSecurityEvent('PAGE_UPDATED', 'SUCCESS', `Cập nhật thông tin trang "${list[idx].title}"`);
            if (typeof this.pushFirebasePages === 'function') {
                this.pushFirebasePages(list);
            }
            if (typeof this.pushGlobalConfig === 'function') {
                this.pushGlobalConfig(list);
            }
            return true;
        },

        getDefaultOgImage() {
            const s = this.getSettings();
            return s.default_og_image || DEFAULT_SETTINGS.default_og_image;
        },

        setDefaultOgImage(url) {
            const s = this.getSettings();
            const clean = (url || '').trim();
            s.default_og_image = clean || DEFAULT_SETTINGS.default_og_image;
            this.saveSettings(s);
            this.logSecurityEvent('DEFAULT_OG_IMAGE_UPDATED', 'SUCCESS', 'Cập nhật ảnh đại diện mạng xã hội mặc định của Website');
            this.broadcastChange('default_og_image_changed', { default_og_image: s.default_og_image });
            if (typeof this.pushFirebasePages === 'function') {
                this.pushFirebasePages(s.pages);
            }
            return s.default_og_image;
        },

        getPageOgImage(pageIdOrPath) {
            if (!pageIdOrPath) return this.getDefaultOgImage();
            const pages = this.getPages();
            const cleanPath = pageIdOrPath.toString().toLowerCase().replace(/\/index\.html$/, '/');
            const p = pages.find(item => {
                if (item.id === pageIdOrPath || item.slug === pageIdOrPath) return true;
                const itemPath = (item.path || '').toLowerCase();
                if (itemPath === cleanPath) return true;
                if (cleanPath !== '/' && itemPath !== '/' && (cleanPath.includes(itemPath) || itemPath.includes(cleanPath))) return true;
                return false;
            });
            if (p && p.og_image && p.og_image.trim()) {
                return p.og_image.trim();
            }
            return this.getDefaultOgImage();
        },

        updatePageOgImage(pageId, ogImageUrl) {
            return this.updatePage(pageId, { og_image: (ogImageUrl || '').trim() });
        },

        // ====================================================================
        // GOOGLE FIREBASE REALTIME FIRESTORE ENGINE
        // ====================================================================
        _firestoreDb: null,
        _firebaseInitPromise: null,

        async initFirebase() {
            if (this._firebaseInitPromise) return this._firebaseInitPromise;
            this._firebaseInitPromise = new Promise(async (resolve) => {
                try {
                    if (typeof window === 'undefined') return resolve(null);

                    const loadScript = (src) => new Promise((res, rej) => {
                        if (document.querySelector(`script[src="${src}"]`)) return res();
                        const s = document.createElement('script');
                        s.src = src;
                        s.onload = res;
                        s.onerror = rej;
                        document.head.appendChild(s);
                    });

                    if (typeof firebase === 'undefined') {
                        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
                        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
                    }

                    if (typeof firebase !== 'undefined' && !firebase.apps.length) {
                        firebase.initializeApp(FIREBASE_CONFIG);
                    }

                    if (typeof firebase !== 'undefined' && firebase.firestore) {
                        this._firestoreDb = firebase.firestore();
                        console.log('🔥 Firebase Cloud Firestore connected!');

                        // Realtime live listener for pages status
                        this._firestoreDb.collection('site_config').doc('pages').onSnapshot((doc) => {
                            if (typeof window !== 'undefined' && window.location.pathname.includes('/admin')) return;
                            if (doc && doc.exists) {
                                if (doc.metadata && doc.metadata.hasPendingWrites) return;
                                const data = doc.data();
                                if (data && Array.isArray(data.items)) {
                                    let remoteTs = 0;
                                    if (data.updated_at && typeof data.updated_at.toMillis === 'function') {
                                        remoteTs = data.updated_at.toMillis();
                                    } else if (data.client_timestamp) {
                                        remoteTs = data.client_timestamp;
                                    }
                                    if (remoteTs > 0) {
                                        this.syncRemotePages(data.items, remoteTs);
                                    }
                                }
                            }
                        }, (err) => {
                            console.warn('🔥 Firestore snapshot notice (rules may require allow read/write):', err.message);
                        });

                        // Realtime live listener for email configuration
                        this._firestoreDb.collection('site_config').doc('email').onSnapshot((doc) => {
                            if (typeof window !== 'undefined' && window.location.pathname.includes('/admin')) return;
                            if (doc && doc.exists) {
                                const data = doc.data();
                                if (data && (data.smtp_user || data.admin_notify_email)) {
                                    const current = this.getSettings();
                                    current.email = { ...current.email, ...data };
                                    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(current));
                                }
                            }
                        }, (err) => {
                            console.warn('🔥 Firestore email config listener notice:', err.message);
                        });

                        // Realtime live listener for evaluations
                        try {
                            this._firestoreDb.collection('evaluations').limit(200).onSnapshot((snapshot) => {
                                if (snapshot && !snapshot.empty) {
                                    const remoteList = [];
                                    const deletedSet = new Set(this.getDeletedEvaluationIds().map(String));
                                    snapshot.forEach(doc => {
                                        const data = doc.data() || {};
                                        if (data.is_deleted) {
                                            this.addDeletedEvaluationId(doc.id);
                                        } else if (!deletedSet.has(String(doc.id))) {
                                            remoteList.push({ id: doc.id, ...data });
                                        }
                                    });
                                    this.mergeRemoteEvaluations(remoteList);
                                    if (typeof window !== 'undefined') {
                                        if (typeof window.renderEvaluations === 'function') {
                                            window.renderEvaluations();
                                        }
                                        if (typeof window.renderAll === 'function') {
                                            window.renderAll();
                                        }
                                    }
                                }
                            }, (err) => {
                                console.warn('🔥 Firestore evaluations listener notice:', err.message);
                            });
                        } catch (e) {}
                    }
                    resolve(this._firestoreDb);
                } catch (e) {
                    console.warn('🔥 Firebase init failed/offline:', e);
                    resolve(null);
                }
            });
            return this._firebaseInitPromise;
        },

        async pushFirebasePages(pagesList) {
            try {
                const db = await this.initFirebase();
                if (db && typeof firebase !== 'undefined') {
                    await db.collection('site_config').doc('pages').set({
                        items: pagesList,
                        updated_at: firebase.firestore.FieldValue.serverTimestamp(),
                        client_timestamp: Date.now()
                    }, { merge: true });
                    console.log('🔥 Pushed pages to Firebase Firestore successfully!');
                    this.showToast('Đã đồng bộ lên Firebase Realtime toàn cầu!', 'success');
                }
            } catch (e) {
                console.warn('🔥 Error pushing to Firebase:', e);
            }
        },

        async pushFirebaseEmailConfig(emailConfig) {
            try {
                const db = await this.initFirebase();
                if (db && typeof firebase !== 'undefined') {
                    await db.collection('site_config').doc('email').set({
                        ...emailConfig,
                        updated_at: firebase.firestore.FieldValue.serverTimestamp(),
                        client_timestamp: Date.now()
                    }, { merge: true });
                    console.log('🔥 Pushed email config to Firebase Firestore successfully!');
                }
            } catch (e) {
                console.warn('🔥 Error pushing email config to Firebase:', e);
            }
        },

        async fetchFirebaseEmailConfig() {
            try {
                const db = await this.initFirebase();
                if (db) {
                    const doc = await db.collection('site_config').doc('email').get();
                    if (doc && doc.exists) {
                        return doc.data();
                    }
                }
            } catch (e) {
                console.warn('🔥 Error fetching email config from Firebase:', e);
            }
            return null;
        },

        syncRemotePages(remotePages, remoteTimestamp = 0) {
            if (!Array.isArray(remotePages) || !remotePages.length) return;

            // Never overwrite local settings when inside Admin panel
            if (typeof window !== 'undefined' && window.location.pathname.includes('/admin')) {
                return;
            }

            const current = this.getSettings();
            const localTs = current.pages_updated_at || 0;

            // Strict safety guard: ONLY accept remote pages if remoteTimestamp is valid positive number and strictly newer than localTs
            if (!remoteTimestamp || remoteTimestamp <= localTs) {
                return;
            }

            const pageMap = {};
            remotePages.forEach(p => { pageMap[p.id] = p.enabled; });

            let hasChange = false;
            const updated = (current.pages || DEFAULT_SETTINGS.pages).map(p => {
                if (pageMap[p.id] !== undefined && p.enabled !== pageMap[p.id]) {
                    hasChange = true;
                    return { ...p, enabled: pageMap[p.id] };
                }
                return p;
            });

            if (hasChange) {
                current.pages = updated;
                current.pages_schema_v = 4;
                current.pages_updated_at = remoteTimestamp;
                this.saveSettings(current);
                if (typeof this.applyPageStatusControl === 'function') {
                    this.applyPageStatusControl();
                }
                if (typeof LayoutEngine !== 'undefined') {
                    try {
                        LayoutEngine.renderGlobalHeader();
                        LayoutEngine.renderGlobalFooter();
                    } catch (e) {}
                }
            }
        },

        async syncRemoteGlobalConfig() {
            // Never sync remote global config inside Admin panel
            if (typeof window !== 'undefined' && window.location.pathname.includes('/admin')) {
                return null;
            }
            try {
                const res = await fetch('/api/config');
                if (!res.ok) return null;
                const data = await res.json();
                if (data && data.success && Array.isArray(data.pages)) {
                    // CRITICAL: NEVER overwrite local settings if remote response is fallback or default state
                    if (data.source === 'default' || data.source === 'fallback' || data.is_default) {
                        return data;
                    }
                    if (data.updated_at) {
                        this.syncRemotePages(data.pages, data.updated_at);
                    }
                    return data;
                }
            } catch (e) {
                // Ignore when running locally without Vercel Serverless
            }
            return null;
        },

        async pushGlobalConfig(pages) {
            try {
                const settings = this.getSettings();
                const vercelToken = (settings.integrations && settings.integrations.vercel_api_token) || '';
                const res = await fetch('/api/config', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-vercel-token': vercelToken
                    },
                    body: JSON.stringify({ 
                        pages,
                        updated_at: Date.now()
                    })
                });
                const data = await res.json();
                if (data && data.success) {
                    this.showToast('Đã đồng bộ lên Vercel Global Config toàn cầu!', 'success');
                }
                return data;
            } catch (e) {
                return null;
            }
        },

        addCustomPage(pageData) {
            const settings = this.getSettings();
            const list = settings.pages || DEFAULT_SETTINGS.pages;
            const newId = 'page_' + Date.now();
            const cleanSlug = (pageData.slug || pageData.title || newId).toLowerCase().replace(/[^a-z0-9-_]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
            const newPage = {
                id: newId,
                title: pageData.title || 'Trang Mới',
                path: pageData.path || `/${cleanSlug}/`,
                slug: cleanSlug,
                enabled: pageData.enabled !== undefined ? Boolean(pageData.enabled) : true,
                can_disable: true,
                is_custom: true,
                category: pageData.category || 'Trang Tùy Chỉnh',
                description: pageData.description || 'Trang mới được tạo từ trang quản trị',
                og_image: (pageData.og_image || '').trim()
            };
            list.push(newPage);
            settings.pages = list;
            this.saveSettings(settings);
            this.logSecurityEvent('PAGE_CREATED', 'SUCCESS', `Tạo trang mới "${newPage.title}" (${newPage.path})`);
            return newPage;
        },

        deletePage(id) {
            const settings = this.getSettings();
            const list = settings.pages || DEFAULT_SETTINGS.pages;
            const target = list.find(p => p.id === id);
            if (!target) return false;
            if (!target.is_custom && target.can_disable === false) {
                return false;
            }
            settings.pages = list.filter(p => p.id !== id);
            this.saveSettings(settings);
            this.logSecurityEvent('PAGE_DELETED', 'SUCCESS', `Xóa trang "${target.title}"`);
            return true;
        },

        // ====================================================================
        // EMAIL & AUTOMATION ENGINE
        // ====================================================================
        getEmailLogs() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY_EMAIL_LOGS)) || [];
            } catch (e) {
                return [];
            }
        },

        getSendEmailApiUrl() {
            if (typeof window !== 'undefined') {
                const host = window.location.hostname;
                if (host === 'localhost' || host === '127.0.0.1' || host.includes('.local') || host.includes('servbay')) {
                    return 'https://www.thuhien.online/api/send-email';
                }
            }
            return '/api/send-email';
        },

        clearEmailLogs() {
            localStorage.setItem(STORAGE_KEY_EMAIL_LOGS, JSON.stringify([]));
            return true;
        },

        async sendNotificationEmail(type, payload) {
            const settings = this.getSettings();
            const emailCfg = settings.email || {};
            const nowStr = new Date().toLocaleString('vi-VN');

            let subject = '';
            let bodyText = '';
            let htmlBody = '';
            const logs = this.getEmailLogs();

            let siteBaseUrl = 'https://www.thuhien.online';
            if (typeof window !== 'undefined' && window.location.origin && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('.local') && !window.location.hostname.includes('servbay')) {
                siteBaseUrl = window.location.origin;
            }

            if (type === 'booking') {
                if (emailCfg.notify_on_booking === false) return null;
                const pName = (payload.parent_name || '').trim();
                const pPhone = (payload.phone || '').trim();
                const bName = (payload.baby_name || '').trim();
                const bAge = (payload.baby_age || '').trim();
                const cType = payload.consult_type || 'Tư vấn 1:1 qua Zalo (Gọi thoại / Video)';

                subject = `[Lịch Hẹn 1:1] PH: ${pName || 'Phụ huynh'}${pPhone ? ` (${pPhone})` : ''} - ${cType}`;
                bodyText = `THÔNG BÁO LỊCH HẸN TƯ VẤN 1:1 MỚI\n\n` +
                    `- Họ tên mẹ: ${pName || '-'}\n` +
                    `- SĐT / Zalo: ${pPhone || '-'}\n` +
                    `- Email: ${payload.email || 'Không có'}\n` +
                    `- Thông tin bé: ${bName || 'Bé'} (${bAge || '-'})\n` +
                    `- Biểu hiện của con: ${payload.issues || '-'}\n` +
                    `- Chia sẻ của mẹ: ${payload.feeding_notes || '-'}\n` +
                    `- Hình thức tư vấn: ${cType}\n` +
                    `- Khung giờ mong muốn: ${payload.preferred_time || '-'}\n` +
                    `- Thời gian gửi: ${payload.created_at || nowStr}`;

                htmlBody = `
                <!-- Mobile Email Preheader -->
                <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
                    📅 Lịch hẹn 1:1 mới • Phụ huynh: ${pName || 'Phụ huynh'} ${pPhone ? `(${pPhone})` : ''} • Bé: ${bName || 'Bé'} (${bAge || '-'}) • Hình thức: ${cType}
                </div>
                <div style="display:none;max-height:0px;overflow:hidden;">&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
                <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:620px;margin:0 auto;background:#f3f4f6;padding:16px;border-radius:12px;">
                    <div style="background:#174c3b;padding:22px 20px;border-radius:10px 10px 0 0;text-align:center;color:#ffffff;">
                        <span style="display:inline-block;background:rgba(255,255,255,0.18);padding:4px 12px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:8px;">
                            LỊCH HẸN TƯ VẤN 1:1
                        </span>
                        <h1 style="margin:0;font-size:18px;font-weight:700;line-height:1.4;">Thông Báo Đăng Ký Tư Vấn 1:1 Mới</h1>
                        <p style="margin:6px 0 0;font-size:12px;color:#d1fae5;opacity:0.9;">Thu Hiền - Cùng Mẹ Hiểu Con</p>
                    </div>
                    <div style="background:#ffffff;padding:20px;border-radius:0 0 10px 10px;border:1px solid #e5e7eb;border-top:none;">
                        <div style="background:#ecfdf5;border:1px solid #10b981;border-radius:8px;padding:12px 16px;margin-bottom:18px;">
                            <table style="width:100%;border-collapse:collapse;">
                                <tr>
                                    <td>
                                        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#065f46;">Trạng thái</div>
                                        <div style="font-size:14px;font-weight:700;color:#047857;margin-top:2px;">Chờ Xác Nhận Tư Vấn</div>
                                    </td>
                                    <td style="text-align:right;">
                                        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#065f46;">Hình thức</div>
                                        <div style="font-size:13px;font-weight:600;color:#b45309;margin-top:2px;">${cType}</div>
                                    </td>
                                </tr>
                            </table>
                        </div>
                        <table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;color:#374151;">
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;width:130px;color:#6b7280;font-weight:600;">Phụ huynh:</td><td style="padding:8px 0;font-weight:700;color:#111827;">${pName || '-'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">SĐT / Zalo:</td><td style="padding:8px 0;font-weight:700;color:#047857;"><a href="tel:${pPhone}" style="color:#047857;text-decoration:none;">${pPhone || '-'}</a></td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Email:</td><td style="padding:8px 0;">${payload.email || 'Không có'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Thông tin bé:</td><td style="padding:8px 0;"><strong>${bName || 'Bé'}</strong> (${bAge || '-'})</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Khung giờ mong muốn:</td><td style="padding:8px 0;font-weight:600;color:#1e3a8a;">${payload.preferred_time || '-'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Biểu hiện của con:</td><td style="padding:8px 0;color:#4b5563;">${payload.issues || '-'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Chia sẻ của mẹ:</td><td style="padding:8px 0;color:#4b5563;">${payload.feeding_notes || '-'}</td></tr>
                            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Thời gian đăng ký:</td><td style="padding:8px 0;font-size:12px;color:#9ca3af;">${payload.created_at || nowStr}</td></tr>
                        </table>
                        <div style="margin-top:20px;padding-top:16px;border-top:1px solid #f3f4f6;text-align:center;">
                            ${pPhone ? `
                            <a href="https://zalo.me/${pPhone.replace(/\D/g, '')}" target="_blank" style="display:inline-block;background:#0068ff;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">💬 Nhắn Zalo Cho Mẹ</a>
                            <a href="tel:${pPhone}" style="display:inline-block;background:#059669;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">📞 Gọi Cho Mẹ</a>
                            ` : ''}
                            <a href="${siteBaseUrl}/admin/?tab=bookings" target="_blank" style="display:inline-block;background:#174c3b;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">⚙️ Mở Quản Trị</a>
                        </div>
                    </div>
                </div>`;
            } else if (type === 'lead') {
                if (emailCfg.notify_on_lead === false) return null;
                const pName = (payload.parent_name || '').trim();
                const pPhone = (payload.phone || '').trim();
                const bAge = (payload.baby_age || '').trim();
                const rName = payload.resource_name || 'Cẩm Nang';

                subject = `[Tải Cẩm Nang] PH: ${pName || 'Phụ huynh'}${pPhone ? ` (${pPhone})` : ''} - Bé ${bAge || '-'}`;
                bodyText = `THÔNG BÁO TẢI CẨM NANG / TÀI LIỆU MỚI\n\n` +
                    `- Họ tên mẹ: ${pName || '-'}\n` +
                    `- Số Zalo: ${pPhone || '-'}\n` +
                    `- Email: ${payload.email || 'Không có'}\n` +
                    `- Độ tuổi bé: ${bAge || '-'}\n` +
                    `- Tài liệu nhận: ${rName}\n` +
                    `- Thời gian gửi: ${payload.created_at || nowStr}`;

                htmlBody = `
                <!-- Mobile Email Preheader -->
                <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
                    🎁 Tải cẩm nang mới • Phụ huynh: ${pName || 'Phụ huynh'} ${pPhone ? `(${pPhone})` : ''} • Bé: ${bAge || '-'} • Tài liệu: ${rName}
                </div>
                <div style="display:none;max-height:0px;overflow:hidden;">&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
                <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:620px;margin:0 auto;background:#f3f4f6;padding:16px;border-radius:12px;">
                    <div style="background:#174c3b;padding:22px 20px;border-radius:10px 10px 0 0;text-align:center;color:#ffffff;">
                        <span style="display:inline-block;background:rgba(255,255,255,0.18);padding:4px 12px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:8px;">
                            ĐĂNG KÝ TẢI TÀI LIỆU
                        </span>
                        <h1 style="margin:0;font-size:18px;font-weight:700;line-height:1.4;">Khách Hàng Mới Nhận Cẩm Nang</h1>
                        <p style="margin:6px 0 0;font-size:12px;color:#d1fae5;opacity:0.9;">Thu Hiền - Cùng Mẹ Hiểu Con</p>
                    </div>
                    <div style="background:#ffffff;padding:20px;border-radius:0 0 10px 10px;border:1px solid #e5e7eb;border-top:none;">
                        <div style="background:#fef3c7;border:1px solid #f59e0b;border-radius:8px;padding:12px 16px;margin-bottom:18px;">
                            <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#92400e;">Tài liệu đã nhận</div>
                            <div style="font-size:14px;font-weight:700;color:#78350f;margin-top:2px;">${rName}</div>
                        </div>
                        <table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;color:#374151;">
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;width:130px;color:#6b7280;font-weight:600;">Họ tên phụ huynh:</td><td style="padding:8px 0;font-weight:700;color:#111827;">${pName || '-'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Số Zalo:</td><td style="padding:8px 0;font-weight:700;color:#047857;"><a href="tel:${pPhone}" style="color:#047857;text-decoration:none;">${pPhone || '-'}</a></td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Email:</td><td style="padding:8px 0;">${payload.email || 'Không có'}</td></tr>
                            <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 0;color:#6b7280;font-weight:600;">Độ tuổi của con:</td><td style="padding:8px 0;">${bAge || '-'}</td></tr>
                            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Thời gian tải:</td><td style="padding:8px 0;font-size:12px;color:#9ca3af;">${payload.created_at || nowStr}</td></tr>
                        </table>
                        <div style="margin-top:20px;padding-top:16px;border-top:1px solid #f3f4f6;text-align:center;">
                            ${pPhone ? `<a href="https://zalo.me/${pPhone.replace(/\D/g, '')}" target="_blank" style="display:inline-block;background:#0068ff;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">💬 Kết Nối Zalo Với Mẹ</a>` : ''}
                            <a href="${siteBaseUrl}/admin/?tab=leads" target="_blank" style="display:inline-block;background:#174c3b;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">⚙️ Quản Trị Khách Hàng</a>
                        </div>
                    </div>
                </div>`;
            } else if (type === 'evaluation') {
                if (emailCfg.notify_on_evaluation === false) return null;

                // 1. Identify distinct Checklist Name & Tag
                let checklistTag = 'Checklist';
                let fullChecklistTitle = payload.checklist_title || 'Phiếu Đánh Giá Sàng Lọc';

                if (payload.checklist_id === 'checklist_iron_deficiency' || (payload.checklist_title && /thiếu sắt/i.test(payload.checklist_title))) {
                    checklistTag = 'Checklist Thiếu Sắt';
                    fullChecklistTitle = 'Checklist Đánh Giá Nguy Cơ Thiếu Sắt Ở Trẻ';
                } else if (payload.checklist_id === 'checklist_nutrition' || (payload.checklist_title && /dinh dưỡng/i.test(payload.checklist_title))) {
                    checklistTag = 'Checklist Dinh Dưỡng';
                    fullChecklistTitle = 'Phiếu Sàng Lọc Dinh Dưỡng & Tiêu Hóa Của Trẻ';
                } else if (payload.checklist_title) {
                    let clean = payload.checklist_title.replace(/^(Phiếu|Bộ|Checklist)\s*/i, '').trim();
                    if (clean.length > 20) {
                        clean = clean.substring(0, 18) + '…';
                    }
                    checklistTag = 'Checklist ' + clean;
                    fullChecklistTitle = payload.checklist_title;
                }

                // 2. Risk classification colors (clean, clinical look)
                const riskTitle = payload.risk_title || (payload.risk_level === 'high' ? 'Nguy cơ cao' : (payload.risk_level === 'medium' ? 'Nguy cơ trung bình' : 'Nguy cơ thấp'));
                const riskColor = payload.risk_level === 'high' ? '#b91c1c' : (payload.risk_level === 'medium' ? '#b45309' : '#047857');
                const riskBg = payload.risk_level === 'high' ? '#fef2f2' : (payload.risk_level === 'medium' ? '#fffbeb' : '#ecfdf5');
                const riskBorder = payload.risk_level === 'high' ? '#fecaca' : (payload.risk_level === 'medium' ? '#fde68a' : '#a7f3d0');

                const pName = (payload.parent_name || '').trim();
                const cName = (payload.child_name || '').trim();
                const pPhone = (payload.phone || '').trim();
                const cAge = (payload.child_age || '').trim();

                const childDisplay = cName ? (cName.toLowerCase().startsWith('bé ') ? cName : `Bé ${cName}`) : 'Bé';

                // 3. Clear, distinguishable Subject for mobile lockscreen & email list
                if (pName && pName.toLowerCase() !== 'phụ huynh') {
                    subject = `[${checklistTag}] PH: ${pName}${cName ? ` (${childDisplay})` : ''} - ${riskTitle}`;
                } else if (pPhone) {
                    subject = `[${checklistTag}] PH: ${pPhone}${cName ? ` (${childDisplay})` : ''} - ${riskTitle}`;
                } else {
                    subject = `[${checklistTag}] ${childDisplay}${cAge ? ` (${cAge})` : ''} - ${riskTitle}`;
                }

                // 4. Plain Text Body
                bodyText = `THÔNG BÁO KẾT QUẢ: ${fullChecklistTitle.toUpperCase()}\n` +
                    `----------------------------------------\n` +
                    `📋 Bộ Checklist: ${fullChecklistTitle}\n` +
                    `👤 Phụ huynh: ${pName || 'Chưa cung cấp'}\n` +
                    `📞 SĐT / Zalo: ${pPhone || 'Chưa cung cấp'}\n` +
                    `👶 Họ tên bé: ${childDisplay} (${cAge || '-'} | ${payload.gender || '-'})\n` +
                    `⚖️ Thể trạng: Cân nặng ${payload.weight ? payload.weight + ' kg' : '-'} / Chiều cao ${payload.height ? payload.height + ' cm' : '-'}\n` +
                    `🎯 Kết quả đánh giá: ${riskTitle}\n` +
                    (payload.daily_diet ? `🥣 Khẩu phần / Bữa ăn: ${payload.daily_diet}\n` : '') +
                    (payload.water ? `💧 Lượng nước / Sữa: ${payload.water}\n` : '') +
                    (payload.allergies && payload.allergies.length ? `🚫 Dị ứng: ${Array.isArray(payload.allergies) ? payload.allergies.join(', ') : payload.allergies}\n` : '') +
                    (payload.other_difficulties ? `⚠️ Khó khăn khác: ${payload.other_difficulties}\n` : '') +
                    (payload.advice_summary ? `💡 Định hướng: ${payload.advice_summary}\n` : '') +
                    `⏰ Thời gian nộp: ${payload.created_at || nowStr}\n`;

                let siteBaseUrl = 'https://www.thuhien.online';
                if (typeof window !== 'undefined' && window.location.origin && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('.local') && !window.location.hostname.includes('servbay')) {
                    siteBaseUrl = window.location.origin;
                }

                // 5. HTML Body with Hidden Preheader for phone preview
                htmlBody = `
                <!-- Mobile Email Preheader Preview Snippet (shows on lockscreen) -->
                <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
                    📋 ${checklistTag} • Phụ huynh: ${pName || 'Chưa để tên'}${pPhone ? ` (${pPhone})` : ''} • ${childDisplay}${cAge ? ` (${cAge})` : ''} • Kết quả: ${riskTitle}
                </div>
                <div style="display:none;max-height:0px;overflow:hidden;">
                    &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
                </div>

                <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:620px;margin:0 auto;background:#f3f4f6;padding:16px;border-radius:12px;">
                    <!-- Header -->
                    <div style="background:#174c3b;padding:22px 20px;border-radius:10px 10px 0 0;text-align:center;color:#ffffff;">
                        <span style="display:inline-block;background:rgba(255,255,255,0.18);padding:4px 12px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:8px;">
                            ${checklistTag.toUpperCase()}
                        </span>
                        <h1 style="margin:0;font-size:18px;font-weight:700;line-height:1.4;">${fullChecklistTitle}</h1>
                        <p style="margin:6px 0 0;font-size:12px;color:#d1fae5;opacity:0.9;">Thu Hiền - Cùng Mẹ Hiểu Con • Thông báo kết quả nộp phiếu mới</p>
                    </div>

                    <!-- Main Content Card -->
                    <div style="background:#ffffff;padding:20px;border-radius:0 0 10px 10px;border:1px solid #e5e7eb;border-top:none;">
                        
                        <!-- Parent & Classification Summary Box -->
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:18px;">
                            <table style="width:100%;border-collapse:collapse;">
                                <tr>
                                    <td style="vertical-align:top;padding-right:12px;">
                                        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;letter-spacing:0.5px;">Phụ huynh</div>
                                        <div style="font-size:15px;font-weight:700;color:#0f172a;margin-top:2px;">
                                            ${pName || 'Chưa cung cấp'}
                                        </div>
                                        <div style="font-size:13px;color:#047857;font-weight:600;margin-top:3px;">
                                            ${pPhone ? `<a href="tel:${pPhone}" style="color:#047857;text-decoration:none;">📞 ${pPhone}</a>` : '<span style="color:#94a3b8;font-weight:normal;">Chưa để SĐT</span>'}
                                        </div>
                                    </td>
                                    <td style="vertical-align:top;text-align:right;border-left:1px solid #e2e8f0;padding-left:12px;">
                                        <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;letter-spacing:0.5px;">Kết quả đánh giá</div>
                                        <div style="display:inline-block;background:${riskBg};border:1px solid ${riskBorder};color:${riskColor};font-size:12px;font-weight:700;padding:4px 10px;border-radius:9999px;margin-top:4px;">
                                            ${riskTitle}
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </div>

                        <!-- Details Table -->
                        <table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;color:#374151;">
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;width:130px;color:#6b7280;font-weight:600;">Bộ Checklist:</td>
                                <td style="padding:8px 0;font-weight:700;color:#174c3b;">${fullChecklistTitle}</td>
                            </tr>
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Thông tin bé:</td>
                                <td style="padding:8px 0;font-weight:700;color:#111827;">${cName || 'Bé'} <span style="font-weight:normal;color:#6b7280;">(${cAge || '-'} | ${payload.gender || '-'})</span></td>
                            </tr>
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Thể trạng của bé:</td>
                                <td style="padding:8px 0;">Cân nặng: <strong>${payload.weight ? payload.weight + ' kg' : '-'}</strong> • Chiều cao: <strong>${payload.height ? payload.height + ' cm' : '-'}</strong></td>
                            </tr>
                            ${payload.daily_diet ? `
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Khẩu phần / Bữa ăn:</td>
                                <td style="padding:8px 0;color:#4b5563;">${payload.daily_diet}</td>
                            </tr>` : ''}
                            ${payload.water ? `
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Lượng nước / Sữa:</td>
                                <td style="padding:8px 0;color:#4b5563;">${payload.water}</td>
                            </tr>` : ''}
                            ${payload.allergies && payload.allergies.length ? `
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Dị ứng thực phẩm:</td>
                                <td style="padding:8px 0;color:#dc2626;font-weight:600;">${Array.isArray(payload.allergies) ? payload.allergies.join(', ') : payload.allergies}</td>
                            </tr>` : ''}
                            ${payload.other_difficulties ? `
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Khó khăn khác:</td>
                                <td style="padding:8px 0;color:#4b5563;">${payload.other_difficulties}</td>
                            </tr>` : ''}
                            ${payload.advice_summary ? `
                            <tr style="border-bottom:1px solid #f3f4f6;">
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Định hướng / Lưu ý:</td>
                                <td style="padding:8px 0;color:#1e3a8a;font-style:italic;">${payload.advice_summary}</td>
                            </tr>` : ''}
                            <tr>
                                <td style="padding:8px 0;color:#6b7280;font-weight:600;">Thời gian nộp:</td>
                                <td style="padding:8px 0;font-size:12px;color:#9ca3af;">${payload.created_at || nowStr}</td>
                            </tr>
                        </table>

                        <!-- Action Buttons -->
                        <div style="margin-top:20px;padding-top:16px;border-top:1px solid #f3f4f6;text-align:center;">
                            ${pPhone ? `
                            <a href="https://zalo.me/${pPhone.replace(/\D/g, '')}" target="_blank" style="display:inline-block;background:#0068ff;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">💬 Nhắn Zalo Cho Mẹ</a>
                            <a href="tel:${pPhone}" style="display:inline-block;background:#059669;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">📞 Gọi Cho Mẹ</a>
                            ` : ''}
                            <a href="${siteBaseUrl}/tra-cuu/?phone=${pPhone.replace(/\D/g, '')}" target="_blank" style="display:inline-block;background:#174c3b;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:8px;font-size:12px;font-weight:700;margin:3px;">🔍 Tra Cứu Kết Quả</a>
                            <a href="${siteBaseUrl}/admin/?tab=evaluations" target="_blank" style="display:inline-block;background:#f3f4f6;color:#374151;border:1px solid #d1d5db;text-decoration:none;padding:8px 16px;border-radius:8px;font-size:12px;font-weight:600;margin:3px;">⚙️ Quản Trị CRM</a>
                        </div>
                    </div>
                </div>`;
            } else if (type === 'test') {
                subject = `[Kiểm Tra Hệ Thống] Email thử nghiệm từ Website Thu Hiền`;
                bodyText = `Xin chào,\n\nĐây là email kiểm tra kết nối từ hệ thống quản trị Thu Hiền - Cùng Mẹ Hiểu Con.\nNếu bạn nhận được email này, cấu hình thông báo đã hoạt động thành công!\n\nThời gian: ${nowStr}`;
                htmlBody = `
                <!-- Mobile Email Preheader -->
                <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
                    ✅ Kiểm tra cấu hình email thông báo thành công • Website Thu Hiền - Cùng Mẹ Hiểu Con
                </div>
                <div style="display:none;max-height:0px;overflow:hidden;">&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
                <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:620px;margin:0 auto;background:#f3f4f6;padding:16px;border-radius:12px;">
                    <div style="background:#174c3b;padding:22px 20px;border-radius:10px 10px 0 0;text-align:center;color:#ffffff;">
                        <span style="display:inline-block;background:rgba(255,255,255,0.18);padding:4px 12px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:8px;">
                            KIỂM TRA HỆ THỐNG
                        </span>
                        <h1 style="margin:0;font-size:18px;font-weight:700;line-height:1.4;">Kiểm Tra Kết Nối Email Thông Báo</h1>
                        <p style="margin:6px 0 0;font-size:12px;color:#d1fae5;opacity:0.9;">Thu Hiền - Cùng Mẹ Hiểu Con</p>
                    </div>
                    <div style="background:#ffffff;padding:20px;border-radius:0 0 10px 10px;border:1px solid #e5e7eb;border-top:none;">
                        <div style="background:#ecfdf5;border:1px solid #10b981;color:#065f46;padding:12px 16px;border-radius:8px;font-size:13px;line-height:1.5;margin-bottom:16px;">
                            <strong>✓ THÀNH CÔNG:</strong> Email kiểm tra kết nối từ Website Thu Hiền đã hoạt động chuẩn xác!
                        </div>
                        <p style="font-size:13px;color:#4b5563;margin-bottom:12px;line-height:1.6;">Khi có phụ huynh đặt lịch hẹn, tải cẩm nang hoặc hoàn thành bất kỳ phiếu checklist đánh giá nào, hệ thống sẽ tự động gửi email báo cáo chi tiết đến hộp thư này.</p>
                        <p style="font-size:12px;color:#9ca3af;margin:0;">Thời gian gửi: ${nowStr}</p>
                    </div>
                </div>`;
            }

            const targetRecipient = payload.recipient || emailCfg.admin_notify_email || emailCfg.smtp_user || 'thuhien.cungmehieucon@gmail.com';
            const logEntry = {
                id: Date.now(),
                type: type,
                recipient: targetRecipient,
                subject: subject,
                provider: emailCfg.provider,
                status: 'Sent (Đã ghi nhận)',
                created_at: nowStr,
                details: bodyText
            };

            // Attempt delivery via SMTP
            if (emailCfg.provider === 'smtp') {
                try {
                    const apiUrl = this.getSendEmailApiUrl();
                    const res = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            action: 'send',
                            smtp: {
                                host: emailCfg.smtp_host || 'smtp.gmail.com',
                                port: Number(emailCfg.smtp_port) || 465,
                                secure: emailCfg.smtp_secure !== false,
                                user: emailCfg.smtp_user || '',
                                pass: emailCfg.smtp_pass || '',
                                fromName: emailCfg.smtp_from_name || 'Thu Hiền - Cùng Mẹ Hiểu Con',
                                fromEmail: emailCfg.smtp_from_email || emailCfg.smtp_user || ''
                            },
                            to: targetRecipient,
                            subject: subject,
                            text: bodyText,
                            html: htmlBody
                        })
                    });
                    const json = await res.json().catch(() => ({}));
                    if (res.ok && json.success) {
                        logEntry.status = 'Delivered (SMTP gửi thành công)';
                    } else {
                        logEntry.status = `Error (SMTP: ${json.error || 'Thất bại'})`;
                        if (json.hint) logEntry.hint = json.hint;
                    }
                } catch (err) {
                    logEntry.status = 'Error (Không kết nối được server mail: ' + err.message + ')';
                }
            } else if (emailCfg.provider === 'webhook' && emailCfg.webhook_url) {
                try {
                    await fetch(emailCfg.webhook_url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            event: type,
                            subject: subject,
                            recipient: targetRecipient,
                            payload: payload,
                            text: bodyText,
                            html: htmlBody,
                            timestamp: new Date().toISOString()
                        })
                    });
                    logEntry.status = 'Delivered (Webhook thành công)';
                } catch (err) {
                    logEntry.status = 'Error (Webhook không phản hồi: ' + err.message + ')';
                }
            } else if (emailCfg.provider === 'emailjs' && emailCfg.emailjs_service_id && emailCfg.emailjs_public_key) {
                if (typeof window !== 'undefined' && window.emailjs) {
                    try {
                        const templateId = type === 'booking' ? emailCfg.emailjs_template_booking : emailCfg.emailjs_template_lead;
                        await window.emailjs.send(emailCfg.emailjs_service_id, templateId, {
                            to_email: targetRecipient,
                            subject: subject,
                            message: bodyText,
                            ...payload
                        }, emailCfg.emailjs_public_key);
                        logEntry.status = 'Delivered (EmailJS thành công)';
                    } catch (err) {
                        logEntry.status = 'Error (EmailJS: ' + err.message + ')';
                    }
                } else {
                    logEntry.status = 'Simulated (Chờ nạp SDK EmailJS)';
                }
            } else {
                logEntry.status = 'Simulated (Lưu hệ thống nội bộ)';
            }

            logs.unshift(logEntry);
            if (logs.length > 50) logs.pop();
            localStorage.setItem(STORAGE_KEY_EMAIL_LOGS, JSON.stringify(logs));
            return logEntry;
        },

        async testEmail(targetEmail, customConfig = null) {
            const settings = this.getSettings();
            const emailCfg = customConfig || settings.email || {};
            const target = targetEmail || emailCfg.admin_notify_email;

            if (emailCfg.provider === 'smtp') {
                try {
                    const apiUrl = this.getSendEmailApiUrl();
                    const res = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            action: 'send',
                            smtp: {
                                host: emailCfg.smtp_host || 'smtp.gmail.com',
                                port: Number(emailCfg.smtp_port) || 465,
                                secure: emailCfg.smtp_secure !== false,
                                user: emailCfg.smtp_user || '',
                                pass: emailCfg.smtp_pass || '',
                                fromName: emailCfg.smtp_from_name || 'Thu Hiền - Cùng Mẹ Hiểu Con',
                                fromEmail: emailCfg.smtp_from_email || emailCfg.smtp_user || ''
                            },
                            to: target,
                            subject: `[Kiểm Tra SMTP] Thử nghiệm gửi email từ Website Thu Hiền`,
                            text: `Xin chào,\n\nĐây là email kiểm tra kết nối SMTP từ hệ thống quản trị Thu Hiền - Cùng Mẹ Hiểu Con.\nThời gian: ${new Date().toLocaleString('vi-VN')}`,
                            html: `
                            <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e4e4e7;border-radius:12px;background:#ffffff;">
                                <div style="border-bottom:2px solid #10b981;padding-bottom:12px;margin-bottom:16px;">
                                    <h2 style="margin:0;color:#064e3b;font-size:20px;">Thu Hiền - Cùng Mẹ Hiểu Con</h2>
                                    <p style="margin:4px 0 0 0;color:#6b7280;font-size:13px;">Hệ thống thông báo tự động Website</p>
                                </div>
                                <div style="background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:14px 18px;border-radius:8px;font-size:14px;margin-bottom:16px;">
                                    <strong>✓ KẾT NỐI SMTP THÀNH CÔNG!</strong><br>
                                    Email thử nghiệm đã được gửi từ tài khoản <strong>${emailCfg.smtp_user || 'SMTP'}</strong> đến <strong>${target}</strong>.
                                </div>
                                <table style="width:100%;font-size:13px;color:#374151;border-collapse:collapse;">
                                    <tr><td style="padding:6px 0;font-weight:600;width:130px;">SMTP Host:</td><td>${emailCfg.smtp_host || 'smtp.gmail.com'}</td></tr>
                                    <tr><td style="padding:6px 0;font-weight:600;">Cổng (Port):</td><td>${emailCfg.smtp_port || 465} (SSL/TLS: ${emailCfg.smtp_secure !== false ? 'Bật' : 'Tắt'})</td></tr>
                                    <tr><td style="padding:6px 0;font-weight:600;">Thời gian gửi:</td><td>${new Date().toLocaleString('vi-VN')}</td></tr>
                                </table>
                            </div>`
                        })
                    });
                    const json = await res.json().catch(() => ({}));
                    if (res.ok && json.success) {
                        return { success: true, message: `Gửi email thử nghiệm thành công đến ${target}! (MessageID: ${json.messageId || 'OK'})` };
                    } else {
                        return { success: false, message: json.error || `Lỗi máy chủ HTTP ${res.status}`, hint: json.hint };
                    }
                } catch (err) {
                    return { success: false, message: 'Lỗi kết nối tới API: ' + err.message, hint: 'Kiểm tra xem backend server /api/send-email có đang chạy không.' };
                }
            } else {
                const log = await this.sendNotificationEmail('test', { recipient: target });
                const isSuccess = log && !log.status.startsWith('Error');
                return { 
                    success: isSuccess, 
                    message: log ? log.status : 'Không thể gửi email kiểm tra',
                    hint: log?.hint
                };
            }
        },

        async verifySmtp(customConfig = null) {
            const settings = this.getSettings();
            const emailCfg = customConfig || settings.email || {};
            try {
                const apiUrl = this.getSendEmailApiUrl();
                const res = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'verify',
                        smtp: {
                            host: emailCfg.smtp_host || 'smtp.gmail.com',
                            port: Number(emailCfg.smtp_port) || 465,
                            secure: emailCfg.smtp_secure !== false,
                            user: emailCfg.smtp_user || '',
                            pass: emailCfg.smtp_pass || ''
                        }
                    })
                });
                const json = await res.json().catch(() => ({}));
                return json;
            } catch (err) {
                return { success: false, error: err.message, hint: 'Không kết nối được API /api/send-email. Hãy kiểm tra server backend.' };
            }
        },

        // ====================================================================
        // SECURITY & ANTI-BOT ENGINE
        // ====================================================================
        getSecurityLogs() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY_SECURITY_LOGS)) || [];
            } catch (e) {
                return [];
            }
        },

        clearSecurityLogs() {
            localStorage.setItem(STORAGE_KEY_SECURITY_LOGS, JSON.stringify([]));
            return true;
        },

        logSecurityEvent(action, status, details) {
            try {
                const logs = this.getSecurityLogs();
                const nowStr = new Date().toLocaleString('vi-VN');
                const userAgent = typeof navigator !== 'undefined' ? (navigator.userAgent || '').substring(0, 100) : 'Server/Node';
                logs.unshift({
                    id: Date.now(),
                    action: action,
                    status: status,
                    details: details,
                    userAgent: userAgent,
                    timestamp: nowStr
                });
                if (logs.length > 100) logs.pop();
                localStorage.setItem(STORAGE_KEY_SECURITY_LOGS, JSON.stringify(logs));
            } catch (e) {}
        },

        getLoginLockoutState() {
            try {
                const data = JSON.parse(localStorage.getItem(STORAGE_KEY_LOGIN_ATTEMPTS) || '{"count": 0, "lockUntil": 0}');
                const now = Date.now();
                if (data.lockUntil && now < data.lockUntil) {
                    const remainingSeconds = Math.ceil((data.lockUntil - now) / 1000);
                    return { isLocked: true, locked: true, remainingSeconds: remainingSeconds, count: data.count };
                }
                return { isLocked: false, locked: false, remainingSeconds: 0, count: data.count || 0 };
            } catch (e) {
                return { isLocked: false, locked: false, remainingSeconds: 0, count: 0 };
            }
        },

        verifyAdminLogin(username, password, honeypotValue, captchaAnswer, expectedCaptchaAnswer, elapsedMs) {
            const lockout = this.getLoginLockoutState();
            if (lockout.isLocked) {
                const mins = Math.ceil(lockout.remainingSeconds / 60);
                this.logSecurityEvent('LOGIN_ATTEMPT_BLOCKED', 'BLOCKED', `Thử đăng nhập khi tài khoản đang bị khóa (${lockout.remainingSeconds}s còn lại)`);
                return {
                    success: false,
                    code: 'LOCKED',
                    message: `Tài khoản tạm khóa do nghi vấn bot spam. Vui lòng thử lại sau ${mins} phút.`
                };
            }

            // 1. Honeypot check (Invisible field filled by bots)
            if (honeypotValue && honeypotValue.trim().length > 0) {
                this.logSecurityEvent('BOT_HONEYPOT_DETECTED', 'BLOCKED', `Bot đã điền vào trường bẫy ẩn: "${honeypotValue.substring(0, 30)}"`);
                return {
                    success: false,
                    code: 'BOT_DETECTED',
                    message: 'Yêu cầu bị từ chối bởi hệ thống phòng thủ Anti-Bot.'
                };
            }

            // 2. Timing check (< 800ms indicates automated script)
            if (elapsedMs && elapsedMs < 800) {
                this.logSecurityEvent('BOT_TIMING_FAST', 'BLOCKED', `Thời gian gửi form quá nhanh: ${elapsedMs}ms`);
                return {
                    success: false,
                    code: 'BOT_TIMING',
                    message: 'Phát hiện hành vi tự động. Vui lòng thao tác bình thường.'
                };
            }

            // 3. Captcha check
            if (expectedCaptchaAnswer !== undefined && String(captchaAnswer || '').trim() !== String(expectedCaptchaAnswer).trim()) {
                this.logSecurityEvent('CAPTCHA_FAILED', 'FAILED', `Nhập sai mã xác thực: "${captchaAnswer}" (cần: "${expectedCaptchaAnswer}")`);
                return {
                    success: false,
                    code: 'CAPTCHA_FAILED',
                    message: 'Câu trả lời xác thực chống bot chưa chính xác.'
                };
            }

            // 4. Validate Credentials with Salted SHA-256
            const creds = JSON.parse(localStorage.getItem(STORAGE_KEY_ADMIN_CRED) || JSON.stringify(DEFAULT_ADMIN_CRED));
            const inputHash = sha256(String(password).trim() + creds.salt);

            if (username.trim() === creds.username && inputHash === creds.hash) {
                localStorage.removeItem(STORAGE_KEY_LOGIN_ATTEMPTS);
                this.logSecurityEvent('LOGIN_SUCCESS', 'SUCCESS', `Đăng nhập thành công với user "${username}"`);
                try {
                    const loginTime = Date.now();
                    const expiresAt = loginTime + (12 * 60 * 60 * 1000); // 12 hours absolute maximum
                    const signature = sha256(`THUHIEN_SESSION_${username.trim()}_${creds.hash}_${loginTime}_${creds.salt}`);
                    const sessionData = {
                        username: username.trim(),
                        loginTime: loginTime,
                        lastActive: loginTime,
                        expiresAt: expiresAt,
                        signature: signature
                    };
                    const sessionStr = JSON.stringify(sessionData);
                    sessionStorage.setItem('thuhien_admin_session', sessionStr);
                    sessionStorage.setItem('thuhien_admin_auth', 'true');
                    sessionStorage.setItem('thuhien_admin_auth_time', String(loginTime));
                    localStorage.setItem('thuhien_admin_session', sessionStr);
                    localStorage.setItem('thuhien_admin_auth', 'true');
                } catch (e) {}
                return { success: true };
            } else {
                let attempts = JSON.parse(localStorage.getItem(STORAGE_KEY_LOGIN_ATTEMPTS) || '{"count": 0, "lockUntil": 0}');
                attempts.count = (attempts.count || 0) + 1;
                
                if (attempts.count >= 5) {
                    attempts.lockUntil = Date.now() + 15 * 60 * 1000;
                    localStorage.setItem(STORAGE_KEY_LOGIN_ATTEMPTS, JSON.stringify(attempts));
                    this.logSecurityEvent('ACCOUNT_LOCKED_BRUTEFORCE', 'LOCKED', 'Đã nhập sai 5 lần. Kích hoạt khóa 15 phút.');
                    return {
                        success: false,
                        code: 'LOCKED',
                        message: 'Bạn đã nhập sai 5 lần liên tiếp. Hệ thống khóa đăng nhập 15 phút để phòng chống bot brute-force!'
                    };
                } else {
                    localStorage.setItem(STORAGE_KEY_LOGIN_ATTEMPTS, JSON.stringify(attempts));
                    this.logSecurityEvent('LOGIN_FAILED', 'FAILED', `Sai tài khoản hoặc mật khẩu (Lần ${attempts.count}/5)`);
                    return {
                        success: false,
                        code: 'INVALID_CREDENTIALS',
                        message: `Tài khoản hoặc mật khẩu không chính xác! (Còn ${5 - attempts.count} lần thử)`
                    };
                }
            }
        },

        changeAdminCredentials(currentPassword, newUsername, newPassword) {
            const creds = JSON.parse(localStorage.getItem(STORAGE_KEY_ADMIN_CRED) || JSON.stringify(DEFAULT_ADMIN_CRED));
            const currentHash = sha256(String(currentPassword).trim() + creds.salt);

            if (currentHash !== creds.hash) {
                this.logSecurityEvent('CHANGE_PASSWORD_FAILED', 'FAILED', 'Nhập sai mật khẩu hiện tại khi đổi thông tin');
                return { success: false, message: 'Mật khẩu hiện tại không đúng!' };
            }

            if (!newUsername || newUsername.trim().length < 3) {
                return { success: false, message: 'Tên đăng nhập mới phải có ít nhất 3 ký tự!' };
            }

            if (!newPassword || newPassword.trim().length < 6) {
                return { success: false, message: 'Mật khẩu mới phải có ít nhất 6 ký tự!' };
            }

            const newSalt = 'thuhien_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now();
            const newHash = sha256(String(newPassword).trim() + newSalt);

            const newCreds = {
                username: newUsername.trim(),
                salt: newSalt,
                hash: newHash
            };

            localStorage.setItem(STORAGE_KEY_ADMIN_CRED, JSON.stringify(newCreds));
            this.logSecurityEvent('CREDENTIALS_CHANGED', 'SUCCESS', `Đổi tài khoản thành công sang "${newCreds.username}"`);
            return { success: true, message: 'Đổi thông tin đăng nhập thành công!' };
        },

        // ====================================================================
        // FRONTEND INTEGRATIONS & SOCIAL LINK BINDINGS
        // ====================================================================
        applyIntegrations() {
            if (typeof document === 'undefined') return;
            const settings = this.getSettings();
            const integ = settings.integrations;

            // 1. Google Analytics (GA4)
            if (integ.google_analytics_id && !document.getElementById('ga-script-thuhien')) {
                const gaId = integ.google_analytics_id.trim();
                const s = document.createElement('script');
                s.id = 'ga-script-thuhien';
                s.async = true;
                s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
                document.head.appendChild(s);

                const inline = document.createElement('script');
                inline.innerHTML = `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${gaId}');
                `;
                document.head.appendChild(inline);
            }

            // 2. Google Tag Manager (GTM)
            if (integ.google_tag_manager_id && !document.getElementById('gtm-script-thuhien')) {
                const gtmId = integ.google_tag_manager_id.trim();
                const s = document.createElement('script');
                s.id = 'gtm-script-thuhien';
                s.innerHTML = `
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','${gtmId}');
                `;
                document.head.appendChild(s);
            }

            // 3. Meta (Facebook) Pixel
            if (integ.facebook_pixel_id && !document.getElementById('fb-pixel-thuhien')) {
                const pixelId = integ.facebook_pixel_id.trim();
                const s = document.createElement('script');
                s.id = 'fb-pixel-thuhien';
                s.innerHTML = `
                    !function(f,b,e,v,n,t,s)
                    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)}(window, document,'script',
                    'https://connect.facebook.net/en_US/fbevents.js');
                    fbq('init', '${pixelId}');
                    fbq('track', 'PageView');
                `;
                document.head.appendChild(s);
            }

            // 4. TikTok Pixel
            if (integ.tiktok_pixel_id && !document.getElementById('tt-pixel-thuhien')) {
                const ttId = integ.tiktok_pixel_id.trim();
                const s = document.createElement('script');
                s.id = 'tt-pixel-thuhien';
                s.innerHTML = `
                    !function (w, d, t) {
                    w.TiktokAnalyticsObject=t;var tt=w[t]=w[t]||[];tt.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],tt.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<tt.methods.length;i++)tt.setAndDefer(tt,tt.methods[i]);tt.instance=function(t){for(var e=tt._i[t]||[],n=0;n<tt.methods.length;n++)tt.setAndDefer(e,tt.methods[n]);return e},tt.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";tt._i=tt._i||{},tt._i[e]=[],tt._i[e]._u=i,s=d.createElement("script"),s.type="text/javascript",s.async=!0,s.src=i+"?sdkid="+e+"&lib="+t;var o=d.getElementsByTagName("script")[0];o.parentNode.insertBefore(s,o)};
                    tt.load('${ttId}');
                    tt.page();
                    }(window, document, 'ttq');
                `;
                document.head.appendChild(s);
            }

            // 5. Vercel Web Analytics
            if (integ.vercel_analytics_enabled && !document.getElementById('vercel-insights-thuhien')) {
                window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
                const s = document.createElement('script');
                s.id = 'vercel-insights-thuhien';
                s.defer = true;
                s.src = '/_vercel/insights/script.js';
                document.head.appendChild(s);
            }

            // 6. Custom Head Scripts
            if (integ.custom_head_scripts && !document.getElementById('custom-head-thuhien')) {
                const container = document.createElement('div');
                container.id = 'custom-head-thuhien';
                container.style.display = 'none';
                container.innerHTML = integ.custom_head_scripts;
                document.head.appendChild(container);
                container.querySelectorAll('script').forEach(sc => {
                    const run = document.createElement('script');
                    if (sc.src) run.src = sc.src;
                    else run.textContent = sc.textContent;
                    document.head.appendChild(run);
                });
            }

            // 7. Custom Body Scripts
            if (integ.custom_body_scripts && !document.getElementById('custom-body-thuhien')) {
                const container = document.createElement('div');
                container.id = 'custom-body-thuhien';
                container.style.display = 'none';
                container.innerHTML = integ.custom_body_scripts;
                document.body.appendChild(container);
                container.querySelectorAll('script').forEach(sc => {
                    const run = document.createElement('script');
                    if (sc.src) run.src = sc.src;
                    else run.textContent = sc.textContent;
                    document.body.appendChild(run);
                });
            }
        },

        applySocialLinks() {
            if (typeof document === 'undefined') return;
            const settings = this.getSettings();
            const soc = settings.social;

            // Update Zalo links
            if (soc.zalo_link || soc.zalo_number) {
                const zLink = soc.zalo_link || `https://zalo.me/${soc.zalo_number.replace(/[^0-9]/g, '')}`;
                document.querySelectorAll('a[href*="zalo.me"]').forEach(a => {
                    a.href = zLink;
                });
            }

            // Update Facebook links
            if (soc.facebook_url) {
                const fbUrl = soc.facebook_url.includes('sub_confirmation=1') 
                    ? soc.facebook_url 
                    : `${soc.facebook_url}${soc.facebook_url.includes('?') ? '&' : '?'}sub_confirmation=1`;
                document.querySelectorAll('a[href*="facebook.com"]').forEach(a => {
                    a.href = fbUrl;
                });
            }

            // Update TikTok links
            if (soc.tiktok_url) {
                const ttUrl = soc.tiktok_url.includes('sub_confirmation=1')
                    ? soc.tiktok_url
                    : `${soc.tiktok_url}${soc.tiktok_url.includes('?') ? '&' : '?'}is_from_webapp=1&sender_device=pc&sub_confirmation=1`;
                document.querySelectorAll('a[href*="tiktok.com"]').forEach(a => {
                    a.href = ttUrl;
                });
            }

            // Update YouTube links
            if (soc.youtube_url) {
                const ytUrl = soc.youtube_url.includes('sub_confirmation=1') 
                    ? soc.youtube_url 
                    : `${soc.youtube_url}${soc.youtube_url.includes('?') ? '&' : '?'}sub_confirmation=1`;
                document.querySelectorAll('a[href*="youtube.com"]').forEach(a => {
                    a.href = ytUrl;
                });
            }

            // Update Hotline tel: links & text
            if (soc.hotline) {
                const cleanPhone = soc.hotline.replace(/[^0-9]/g, '');
                document.querySelectorAll('a[href^="tel:"]').forEach(a => {
                    a.href = `tel:${cleanPhone}`;
                    if (a.dataset.dynamicPhone !== 'false' && a.innerText.match(/[0-9]{3}/)) {
                        a.innerText = soc.hotline_display || soc.hotline;
                    }
                });
            }
        },

        // ====================================================================
        // ADMIN AUTHENTICATION CHECK & PAGE STATUS ROUTER
        // ====================================================================
        escapeHtml(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },

        clearAdminSession() {
            try {
                if (typeof sessionStorage !== 'undefined') {
                    sessionStorage.removeItem('thuhien_admin_session');
                    sessionStorage.removeItem('thuhien_admin_auth');
                    sessionStorage.removeItem('thuhien_admin_auth_time');
                }
                if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('thuhien_admin_session');
                    localStorage.removeItem('thuhien_admin_auth');
                    localStorage.removeItem('thuhien_admin_auth_time');
                }
            } catch (e) {}
        },

        isAdminAuthenticated() {
            try {
                let sessionRaw = null;
                if (typeof sessionStorage !== 'undefined') {
                    sessionRaw = sessionStorage.getItem('thuhien_admin_session');
                }
                if (!sessionRaw && typeof localStorage !== 'undefined') {
                    sessionRaw = localStorage.getItem('thuhien_admin_session');
                }
                if (!sessionRaw) {
                    // Check if someone tried to manually fake thuhien_admin_auth without a signed session
                    if ((typeof sessionStorage !== 'undefined' && sessionStorage.getItem('thuhien_admin_auth')) ||
                        (typeof localStorage !== 'undefined' && localStorage.getItem('thuhien_admin_auth'))) {
                        this.clearAdminSession();
                    }
                    return false;
                }

                const session = JSON.parse(sessionRaw);
                if (!session || !session.username || !session.signature || !session.loginTime || !session.expiresAt) {
                    this.clearAdminSession();
                    return false;
                }

                const now = Date.now();
                // 1. Check absolute session expiration (12 hours)
                if (now > session.expiresAt) {
                    this.clearAdminSession();
                    return false;
                }

                // 2. Check inactivity timeout (30 minutes of idle)
                const lastActive = session.lastActive || session.loginTime;
                if (now - lastActive > 30 * 60 * 1000) {
                    this.clearAdminSession();
                    return false;
                }

                // 3. Cryptographically verify signature against salted admin credentials
                const creds = JSON.parse(localStorage.getItem(STORAGE_KEY_ADMIN_CRED) || JSON.stringify(DEFAULT_ADMIN_CRED));
                const expectedSig = sha256(`THUHIEN_SESSION_${session.username}_${creds.hash}_${session.loginTime}_${creds.salt}`);

                if (session.signature !== expectedSig || session.username !== creds.username) {
                    this.clearAdminSession();
                    this.logSecurityEvent('SESSION_TAMPERING_DETECTED', 'BLOCKED', 'Phát hiện chữ ký phiên không hợp lệ');
                    return false;
                }

                // 4. Slide inactivity window forward
                session.lastActive = now;
                const updatedStr = JSON.stringify(session);
                if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('thuhien_admin_session', updatedStr);
                if (typeof localStorage !== 'undefined') localStorage.setItem('thuhien_admin_session', updatedStr);

                return true;
            } catch (e) {
                this.clearAdminSession();
                return false;
            }
        },

        applyPageStatusControl() {
            if (typeof document === 'undefined' || typeof window === 'undefined') return;

            // Ensure realtime cross-tab listener is running
            this.initRealtimeListener();

            const currentPath = window.location.pathname;
            // Never restrict or insert bar inside the admin panel
            if (currentPath.includes('/admin')) return;

            // Automatically render unified global layout (Header, Mobile Drawer & Footer)
            if (typeof LayoutEngine !== 'undefined') {
                try {
                    LayoutEngine.renderGlobalHeader();
                    LayoutEngine.renderGlobalFooter();
                } catch (e) {}
            }

            const settings = this.getSettings();
            const pages = settings.pages || DEFAULT_SETTINGS.pages;
            const behavior = settings.pages_behavior || 'maintenance_screen';
            const maintenanceMsg = settings.pages_maintenance_message || DEFAULT_SETTINGS.pages_maintenance_message;
            const isAdmin = this.isAdminAuthenticated();

            // Helper to get relative URL from current location
            const getRelUrl = (targetPath) => {
                const isSubdir = currentPath.includes('/chuyen-gia') || 
                                 currentPath.includes('/dinh-duong') || 
                                 currentPath.includes('/cong-dong') || 
                                 currentPath.includes('/pricing') || 
                                 currentPath.includes('/dat-lich') ||
                                 (currentPath.replace(/^\/|\/$/g, '').split('/').length > 1);

                if (targetPath === '/') return isSubdir ? '../' : './';
                const clean = targetPath.replace(/^\//, '');
                return isSubdir ? '../' + clean : './' + clean;
            };

            // 1. Navigation links control for body links (outside unified header/drawer/footer)
            pages.forEach(p => {
                const isPageDisabled = (p.enabled === false && p.slug !== 'home');
                document.querySelectorAll('a').forEach(a => {
                    // Skip unified header, drawer and footer since LayoutEngine renders them directly
                    if (a.closest('.nav-island') || a.closest('footer') || a.closest('#globalMobileDrawer')) {
                        return;
                    }
                    const h = a.getAttribute('href') || '';
                    const matchesHref = p.slug && (h.includes('/' + p.slug) || h.includes(p.path));
                    if (matchesHref) {
                        const parentLi = a.closest('li');
                        const targetEl = parentLi || a;
                        if (!isAdmin) {
                            if (isPageDisabled) {
                                targetEl.style.display = 'none';
                            } else {
                                targetEl.style.display = '';
                            }
                        } else {
                            targetEl.style.display = '';
                        }
                    }
                });
            });

            // 2. Robustly identify the active page
            const cleanPath = (currentPath || window.location.pathname).toLowerCase().replace(/index\.html$/, '').replace(/\/+$/, '') || '/';
            let activePage = pages.find(p => {
                if (p.slug === 'home' || !p.slug) return false;
                const s = p.slug.toLowerCase();
                return cleanPath.includes('/' + s) || 
                       cleanPath.endsWith(s) || 
                       (document.body && document.body.dataset && document.body.dataset.page === s);
            });

            if (!activePage) {
                const isHome = cleanPath === '/' || 
                               cleanPath.endsWith('/thuhien') || 
                               (document.body && document.body.dataset && document.body.dataset.page === 'home');
                if (isHome) {
                    activePage = pages.find(p => p.slug === 'home');
                }
            }

            if (!activePage) {
                activePage = {
                    id: 'page_current',
                    title: 'Trang Hiện Tại',
                    path: currentPath,
                    slug: '',
                    enabled: true,
                    can_disable: false
                };
            }

            // 3. Visitor access check
            if (activePage && activePage.enabled === false && !isAdmin) {
                if (behavior === 'redirect_home') {
                    window.location.replace(getRelUrl('/'));
                    return;
                } else {
                    document.title = 'Trang Đang Được Hoàn Thiện | Thu Hiền';
                    document.body.innerHTML = `
                        <div id="thuhien-maintenance-screen" class="min-h-screen bg-[#FAF7F0] flex flex-col justify-between text-[#174C3B] selection:bg-[#F08A4B]/20 font-sans p-6 sm:p-12 relative overflow-hidden">
                            <div class="w-full max-w-2xl mx-auto my-auto py-12 text-center">
                                <div class="w-16 h-16 rounded-2xl bg-[#E7F0EB] text-[#174C3B] flex items-center justify-center mx-auto mb-6 shadow-xs border border-[#C5DCCF]/50">
                                    <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                                    </svg>
                                </div>
                                <span class="inline-block px-3 py-1 rounded-full bg-[#E7F0EB] text-[#174C3B] text-xs font-bold uppercase tracking-wider mb-4">
                                    Nội Dung Đang Hoàn Thiện
                                </span>
                                <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#174C3B] mb-4">
                                    ${activePage.title}
                                </h1>
                                <p class="text-sm sm:text-base text-[#5F6E66] max-w-lg mx-auto leading-relaxed mb-8">
                                    ${maintenanceMsg}
                                </p>
                                <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
                                    <a href="${getRelUrl('/')}" class="w-full sm:w-auto px-6 py-3 rounded-full bg-[#174C3B] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#133F31] transition-all flex items-center justify-center gap-2">
                                        <span>Quay Về Trang Chủ</span>
                                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-7-7 7 7-7 7"/>
                                        </svg>
                                    </a>
                                    <a href="${settings.social?.zalo_link || 'https://hieucontugoc.online/zalo'}" target="_blank" class="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-[#174C3B] border border-[#C5DCCF] text-xs sm:text-sm font-bold hover:bg-[#F4F8F5] transition-all">
                                        Liên Hệ Với Thu Hiền
                                    </a>
                                </div>
                            </div>
                            <div class="text-center text-xs text-[#8B9992] pt-6 border-t border-[#E7F0EB]">
                                © 2026 Thu Hiền – Cùng Mẹ Hiểu Con. Đồng hành cùng cha mẹ có con tự kỷ.
                            </div>
                        </div>
                    `;
                    return;
                }
            }

            // 4. If user is Admin -> Render or update the interactive Admin Top Bar
            if (isAdmin) {
                const adminUrl = getRelUrl('/admin/');
                const isCurrentDisabled = activePage.enabled === false;
                const isCorePage = activePage.can_disable === false;

                // Adjust body & floating nav island position
                document.body.style.paddingTop = '42px';
                document.querySelectorAll('.nav-island').forEach(el => {
                    el.style.top = '3.75rem';
                });

                let adminBar = document.getElementById('thuhien-admin-bar');
                if (!adminBar) {
                    adminBar = document.createElement('div');
                    adminBar.id = 'thuhien-admin-bar';
                    adminBar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:999999;height:42px;background:#18181b;color:#fafafa;font-family:Alata,system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.15);';
                    document.body.prepend(adminBar);
                }
                adminBar.className = isCurrentDisabled ? 'border-b-2 border-b-amber-500' : 'border-b border-zinc-800';

                adminBar.innerHTML = `
                    <div style="max-width:1200px;margin:0 auto;height:100%;padding:0 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                        
                        <!-- Left Group: Admin Logo + Current Page + Live Status + Toggle Button -->
                        <div style="display:flex;align-items:center;gap:10px;min-width:0;overflow:hidden;">
                            <a href="${adminUrl}?tab=settings-pages" title="Mở trang Quản trị" style="display:inline-flex;align-items:center;gap:6px;background:#27272a;color:#ffffff;padding:4px 8px;border-radius:6px;font-weight:700;text-decoration:none;flex-shrink:0;">
                                <svg style="width:14px;height:14px;color:#34d399;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                <span>Quản Trị</span>
                            </a>

                            <div style="height:14px;width:1px;background:#3f3f46;" class="hidden sm:block"></div>

                            <!-- Current Page & Status -->
                            <div style="display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                                <span style="color:#a1a1aa;font-size:11px;" class="hidden md:inline">Trang:</span>
                                <span style="font-weight:700;color:#ffffff;max-width:140px;overflow:hidden;text-overflow:ellipsis;" class="sm:max-w-none">${activePage.title}</span>
                                ${!isCurrentDisabled
                                    ? `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:9999px;font-size:10px;font-weight:700;background:#064e3b;color:#6ee7b7;border:1px solid #047857;flex-shrink:0;">
                                         <span style="width:6px;height:6px;border-radius:50%;background:#34d399;"></span>
                                         <span>Công Khai</span>
                                       </span>`
                                    : `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:9999px;font-size:10px;font-weight:700;background:#78350f;color:#fcd34d;border:1px solid #b45309;flex-shrink:0;">
                                         <span style="width:6px;height:6px;border-radius:50%;background:#fbbf24;"></span>
                                         <span>Tạm Ẩn (Khách không thấy)</span>
                                       </span>`
                                }
                            </div>

                            <!-- Direct Toggle Button for Current Page -->
                            ${isCorePage 
                                ? `<span style="font-size:10px;color:#71717a;background:#27272a;padding:2px 6px;border-radius:4px;" class="hidden lg:inline">Cố định</span>`
                                : (!isCurrentDisabled
                                    ? `<button id="adminBarBtnToggleCur" style="display:inline-flex;align-items:center;gap:4px;background:#27272a;color:#fcd34d;border:1px solid #52525b;padding:3px 8px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;flex-shrink:0;" title="Chuyển trang này sang chế độ Tạm Ẩn">
                                         <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>
                                         <span class="hidden sm:inline">Tạm Ẩn Trang</span>
                                         <span class="sm:hidden">Ẩn</span>
                                       </button>`
                                    : `<button id="adminBarBtnToggleCur" style="display:inline-flex;align-items:center;gap:4px;background:#059669;color:#ffffff;border:none;padding:3px 10px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;flex-shrink:0;box-shadow:0 1px 3px rgba(0,0,0,0.2);" title="Bật công khai trang này ngay cho khách xem">
                                         <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                         <span>Công Khai Ngay</span>
                                       </button>`
                                  )
                            }
                        </div>

                        <!-- Right Group: Pages Quick Dropdown + Edit in Admin + Logout -->
                        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                            
                            <!-- Pages Quick Dropdown Menu -->
                            <div style="position:relative;" id="adminBarDropdownWrapper">
                                <button id="adminBarBtnPagesDropdown" style="display:inline-flex;align-items:center;gap:6px;background:#27272a;color:#e4e4e7;border:1px solid #3f3f46;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">
                                    <svg style="width:13px;height:13px;color:#a1a1aa;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7"/></svg>
                                    <span class="hidden sm:inline">Các Trang (${pages.length})</span>
                                    <span class="sm:hidden">Trang</span>
                                    <svg id="adminBarDropdownArrow" style="width:11px;height:11px;color:#a1a1aa;transition:transform 0.15s ease;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                                </button>

                                <!-- Dropdown Popover -->
                                <div id="adminBarDropdownMenu" class="hidden" style="position:absolute;right:0;top:100%;margin-top:6px;width:340px;background:#18181b;border:1px solid #3f3f46;border-radius:10px;box-shadow:0 20px 25px -5px rgba(0,0,0,0.5);padding:10px;z-index:9999999;font-size:12px;color:#e4e4e7;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;margin-bottom:6px;border-bottom:1px solid #27272a;font-size:11px;">
                                        <span style="font-weight:700;color:#ffffff;">Trạng Thái Các Trang</span>
                                        <span style="color:#a1a1aa;font-family:monospace;">${pages.filter(p => p.enabled !== false).length}/${pages.length} công khai</span>
                                    </div>

                                    <div style="max-height:260px;overflow-y:auto;padding-right:2px;" class="space-y-1">
                                        ${pages.map(p => {
                                            const isCurr = p.id === activePage.id;
                                            const isPub = p.enabled !== false;
                                            return `
                                                <div style="padding:6px 8px;border-radius:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:${isCurr ? '#27272a' : 'transparent'};">
                                                    <div style="min-width:0;flex:1;">
                                                        <div style="display:flex;align-items:center;gap:4px;">
                                                            <a href="${getRelUrl(p.path)}" style="font-weight:600;color:${isCurr ? '#34d399' : '#ffffff'};text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;" title="Xem trang ${p.title}">
                                                                ${p.title}
                                                            </a>
                                                            ${isCurr ? '<span style="font-size:9px;background:#064e3b;color:#6ee7b7;padding:1px 4px;border-radius:4px;font-weight:700;flex-shrink:0;">Hiện tại</span>' : ''}
                                                        </div>
                                                        <div style="font-size:10px;color:#71717a;font-family:monospace;">${p.path}</div>
                                                    </div>
                                                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                                        ${isPub 
                                                            ? '<span style="font-size:10px;font-weight:700;color:#34d399;background:#064e3b;border:1px solid #047857;padding:1px 6px;border-radius:4px;">Bật</span>'
                                                            : '<span style="font-size:10px;font-weight:700;color:#fbbf24;background:#78350f;border:1px solid #b45309;padding:1px 6px;border-radius:4px;">Ẩn</span>'
                                                        }
                                                        ${p.can_disable === false
                                                            ? '<span style="font-size:10px;color:#71717a;width:38px;text-align:center;">Khóa</span>'
                                                            : `<button onclick="DB.togglePage('${p.id}', ${!isPub}); DB.applyPageStatusControl(); DB.showToast('Đã ' + (${!isPub} ? 'công khai' : 'tạm ẩn') + ' trang ${p.title}!', ${!isPub} ? 'success' : 'warning');" style="padding:2px 8px;border-radius:4px;font-size:10px;font-weight:700;cursor:pointer;border:none;background:${isPub ? '#3f3f46' : '#059669'};color:${isPub ? '#e4e4e7' : '#ffffff'};">
                                                                ${isPub ? 'Tắt' : 'Bật'}
                                                               </button>`
                                                        }
                                                    </div>
                                                </div>
                                            `;
                                        }).join('')}
                                    </div>

                                    <div style="padding-top:8px;margin-top:6px;border-top:1px solid #27272a;display:flex;align-items:center;justify-content:space-between;font-size:11px;">
                                        <span style="color:#71717a;font-size:10px;">Bấm Bật/Tắt cập nhật realtime</span>
                                        <a href="${adminUrl}?tab=settings-pages" style="color:#f08a4b;text-decoration:none;font-weight:700;display:inline-flex;align-items:center;gap:3px;">
                                            <span>Quản lý trong Admin</span>
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <!-- Edit in Admin Page Settings Button -->
                            <a href="${adminUrl}?tab=settings-pages" style="display:inline-flex;align-items:center;gap:4px;background:#174c3b;color:#ffffff;text-decoration:none;padding:4px 9px;border-radius:6px;font-size:11px;font-weight:700;flex-shrink:0;" title="Chỉnh sửa nội dung và bật tắt trang trong Quản Trị">
                                <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                <span>Chỉnh Sửa</span>
                            </a>

                            <!-- Logout Admin Button (Preview as public user) -->
                            <button id="adminBarBtnLogout" style="display:inline-flex;align-items:center;gap:4px;background:transparent;color:#a1a1aa;border:none;padding:4px 6px;border-radius:6px;font-size:11px;cursor:pointer;flex-shrink:0;" title="Đăng xuất để xem website như khách vãng lai bình thường">
                                <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                                <span class="hidden md:inline">Thoát Admin</span>
                            </button>

                            <!-- Collapse Button -->
                            <button id="adminBarBtnCollapse" style="background:transparent;color:#71717a;border:none;padding:3px;cursor:pointer;" title="Thu nhỏ thanh bar">
                                <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
                            </button>
                        </div>
                    </div>
                `;

                // Update or remove toast for hidden page
                let toast = document.getElementById('admin-hidden-page-toast');
                if (isCurrentDisabled) {
                    if (!toast) {
                        toast = document.createElement('div');
                        toast.id = 'admin-hidden-page-toast';
                        toast.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:999998;background:#78350f;color:#fef3c7;border:1px solid #b45309;padding:10px 14px;border-radius:10px;font-size:12px;box-shadow:0 10px 20px rgba(0,0,0,0.25);max-width:360px;line-height:1.4;display:flex;align-items:start;gap:8px;';
                        document.body.appendChild(toast);
                    }
                    toast.innerHTML = `
                        <span style="font-weight:700;color:#f59e0b;font-size:14px;line-height:1;">!</span>
                        <div style="flex:1;">
                            <strong style="color:#ffffff;display:block;">Trang Đang Tạm Ẩn</strong>
                            <span>Khách truy cập sẽ thấy thông báo bảo trì. Chỉ Quản trị viên mới thấy được toàn bộ trang này để tiếp tục chỉnh sửa.</span>
                        </div>
                        <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#fde68a;cursor:pointer;font-size:13px;padding:0 2px;">✕</button>
                    `;
                } else if (toast) {
                    toast.remove();
                }

                // Event listener: Toggle current page directly
                const btnToggleCur = document.getElementById('adminBarBtnToggleCur');
                if (btnToggleCur) {
                    btnToggleCur.onclick = (e) => {
                        e.preventDefault();
                        const nextState = isCurrentDisabled; // if currently disabled -> enable it (true)
                        DB.togglePage(activePage.id, nextState);
                        DB.applyPageStatusControl();
                        DB.showToast(`Đã ${nextState ? 'công khai' : 'tạm ẩn'} trang "${activePage.title}" thành công!`, nextState ? 'success' : 'warning');
                    };
                }

                // Event listener: Dropdown menu toggle
                const btnDd = document.getElementById('adminBarBtnPagesDropdown');
                const menuDd = document.getElementById('adminBarDropdownMenu');
                const arrowDd = document.getElementById('adminBarDropdownArrow');
                if (btnDd && menuDd) {
                    btnDd.onclick = (e) => {
                        e.stopPropagation();
                        const isHidden = menuDd.classList.contains('hidden');
                        if (isHidden) {
                            menuDd.classList.remove('hidden');
                            if (arrowDd) arrowDd.style.transform = 'rotate(180deg)';
                        } else {
                            menuDd.classList.add('hidden');
                            if (arrowDd) arrowDd.style.transform = 'rotate(0deg)';
                        }
                    };

                    document.addEventListener('click', (e) => {
                        if (menuDd && !menuDd.contains(e.target) && e.target !== btnDd) {
                            menuDd.classList.add('hidden');
                            if (arrowDd) arrowDd.style.transform = 'rotate(0deg)';
                        }
                    });
                }

                // Event listener: Logout admin
                const btnLogout = document.getElementById('adminBarBtnLogout');
                if (btnLogout) {
                    btnLogout.onclick = () => {
                        if (confirm('Đăng xuất phiên Admin để kiểm tra giao diện dưới góc nhìn của khách vãng lai?')) {
                            sessionStorage.removeItem('thuhien_admin_auth');
                            localStorage.removeItem('thuhien_admin_auth');
                            // Remove ?admin=1 from URL if present
                            try {
                                const url = new URL(window.location.href);
                                url.searchParams.delete('admin');
                                window.history.replaceState({}, '', url.pathname + url.search);
                            } catch (e) {}
                            window.location.reload();
                        }
                    };
                }

                // Event listener: Collapse & Expand Admin Bar
                const btnCollapse = document.getElementById('adminBarBtnCollapse');
                if (btnCollapse) {
                    btnCollapse.onclick = () => {
                        adminBar.style.display = 'none';
                        document.body.style.paddingTop = '0px';
                        document.querySelectorAll('.nav-island').forEach(el => {
                            el.style.top = '1.25rem';
                        });

                        // Create small floating expand button
                        if (!document.getElementById('adminBarFloatingExpand')) {
                            const expandBtn = document.createElement('button');
                            expandBtn.id = 'adminBarFloatingExpand';
                            expandBtn.style.cssText = 'position:fixed;top:10px;right:10px;z-index:999999;background:#18181b;color:#34d399;border:1px solid #3f3f46;padding:6px 12px;border-radius:9999px;font-size:11px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;display:flex;align-items:center;gap:5px;font-family:Alata,sans-serif;';
                            expandBtn.innerHTML = `
                                <svg style="width:13px;height:13px;" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                                <span>Mở Admin Bar</span>
                            `;
                            expandBtn.onclick = () => {
                                expandBtn.remove();
                                adminBar.style.display = 'block';
                                document.body.style.paddingTop = '42px';
                                document.querySelectorAll('.nav-island').forEach(el => {
                                    el.style.top = '3.75rem';
                                });
                            };
                            document.body.appendChild(expandBtn);
                        }
                    };
                }
            } else {
                const existingBar = document.getElementById('thuhien-admin-bar');
                if (existingBar) existingBar.remove();
                const existingToast = document.getElementById('admin-hidden-page-toast');
                if (existingToast) existingToast.remove();
                document.body.style.paddingTop = '0px';
                document.querySelectorAll('.nav-island').forEach(el => {
                    el.style.top = '1.25rem';
                });
            }
        }
    };
})();

// Auto-initialize page status and admin bar on load, plus sync remote Firebase & Vercel
if (typeof document !== 'undefined') {
    const runInitSync = () => {
        if (typeof DB !== 'undefined') {
            if (typeof DB.applyPageStatusControl === 'function') {
                DB.applyPageStatusControl();
            }
            if (typeof DB.initFirebase === 'function') {
                DB.initFirebase();
            }
            if (typeof DB.syncRemoteGlobalConfig === 'function') {
                DB.syncRemoteGlobalConfig();
            }
            if (typeof DB.autoTrack === 'function') {
                DB.autoTrack();
            }
            // Ensure LayoutEngine is hydrated
            if (typeof LayoutEngine !== 'undefined') {
                LayoutEngine.init();
            } else {
                const isSub = window.location.pathname !== '/' && !window.location.pathname.endsWith('/index.html') && !window.location.pathname.endsWith('/thuhien/');
                const prefix = isSub ? '../' : './';
                const s = document.createElement('script');
                s.src = `${prefix}assets/js/layout.js?v=1.0`;
                s.onload = () => {
                    if (typeof LayoutEngine !== 'undefined') {
                        LayoutEngine.init();
                    }
                };
                document.head.appendChild(s);
            }
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runInitSync);
    } else {
        setTimeout(runInitSync, 0);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = DB;
}
if (typeof window !== 'undefined') {
    window.DB = DB;
}

