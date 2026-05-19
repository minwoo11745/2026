// Shared data (localStorage). All user-facing strings are localized (en, ko, uz, mn, ne, vi).
function L(en, ko, uz, mn, ne, vi) {
    return { en, ko, uz, mn, ne, vi };
}

const INITIAL_PROGRAMS = [
    {
        id: 1,
        title: L(
            'Wonkwang Daedongje (campus festival) — buddy meetup',
            '원광대 대동제(축제) 같이 가요',
            'Wonkwang Daedongje festivali — uchrashuv',
            'Вонгван Дэдонже наадам — хамтрах уулзалт',
            'वोनक्वाङ देडोन्जे महोत्सव — सँगै जाने साथी',
            'Lễ hội trường Wonkwang (Daedongje) — hẹn đi cùng'
        ),
        date: L(
            'This Thu · meet 5:50 PM · parade ~6:30 PM',
            '이번주 목요일 · 17:50 집합 · 퍼레이드 약 18:30',
            'Shu juma · 17:50 da uchrashuv',
            'Энэ баасан · 17:50 цагт уулзалт',
            'यस बिहीबार · ५:५० मा भेट',
            'Thứ Năm tuần này · tập 17:50'
        ),
        tag: L('Culture', '문화·축제', 'Madaniyat', 'Соёл', 'संस्कृति', 'Văn hóa'),
        venue: L(
            'Main gate fountain — Daeshin-ro 460, Iksan',
            '정문 분수대 앞 — 전북 익산시 대신로 460',
            'Asosiy darvoza fontani — Daeshin-ro 460, Iksan',
            'Үндсэн хаалганы усан оргилуур — Иксан',
            'मुख्य गेट फाउन्टेन — इक्सान',
            'Đài phun nước cổng chính — Iksan'
        ),
        detail: L(
            'Bring student ID + T-money for buses. Loud music; earplugs optional. Check Wonkwang portal notices for rain location (often gym).',
            '학생증·교통카드 지참. 음량 큼—귀마개 선택. 우천 시 장소는 학교 포털 공지(체육관 등) 확인.',
            'Talaba guvohnomasi va transport kartasi. Yog\'g\'in bo\'lsa portal e\'lonlari.',
            'Оюутны үнэмлэх + карт. Бороо бол портал мэдэгдэл.',
            'विद्यार्थी परिचयपत्र र कार्ड. वर्षा भए पोर्टल सूचना.',
            'Mang thẻ SV + thẻ xe buýt. Mưa xem thông báo cổng trường.'
        ),
        liked: false
    },
    {
        id: 2,
        title: L(
            'JBNU Iksan campus — international student orientation Q&A',
            '전북대 익산캠퍼스 유학생 오리엔테이션 Q&A',
            'ChBNU Iksan — xalqaro talabalar suhbati',
            'ЖБНУ Иксан — олон улсын оюутны чиглүүлэлт',
            'जेबिएनयू इक्सान — अन्तर्राष्ट्रिय विद्यार्थी प्रश्नोत्तर',
            'ĐH Jeonbuk cơ sở Iksan — buổi Q&A sinh viên quốc tế'
        ),
        date: L(
            'Next Tue 2:00 PM (90 min)',
            '다음주 화요일 14:00 (약 90분)',
            'Keyingi seshanba 14:00 (90 daq)',
            'Дараагийн мягмар 14:00',
            'अर्को मंगलबार २:००',
            'Thứ Ba tuần sau 14:00 (~90 phút)'
        ),
        tag: L('Orientation', '오리엔테이션', 'Orientatsiya', 'Чиглүүлэлт', 'अभिमुखीकरण', 'Định hướng'),
        venue: L(
            'JBNU Iksan campus — confirm room on Kakao notice 1 day before',
            '전북대 익산캠퍼스(강의실은 유학생 카톡 공지 전날 확인)',
            'ChBNU Iksan — xona Kakao e\'lonida',
            'ЖБНУ Иксан — өрөөг Kakao-оор баталгаажуулна',
            'जेबिएनयू इक्सान — कोठा Kakao मा',
            'JBNU Iksan — phòng học xem thông báo Kakao'
        ),
        detail: L(
            'Bring passport + admission letter copy. Ask about course add/drop deadlines and attendance rules for D-2 holders.',
            '여권·입학허가서 사본 지참. 수강신청·출석(D-2) 규정 꼭 질문하세요.',
            'Pasport va qabul xati nusxasi. D-2 qoidalari.',
            'Паспорт + элсэлтийн бичиг. D-2 дүрэм.',
            'राहदानी र प्रवेश पत्र प्रतिलिपि.',
            'Hộ chiếu + bản sao nhập học; hỏi quy định D-2.'
        ),
        liked: false
    },
    {
        id: 3,
        title: L(
            'Iksan Mireuksaji UNESCO site — small group tour',
            '익산 미륵사지(유네스코) 소그룹 탐방',
            'Iksan Mireuksaji — kichik guruh sayohati',
            'Иксан Миреуксаджи — жижиг бүлгийн аялал',
            'इक्सान मिरेक्साजी — सानो समूह भ्रमण',
            'Di tích Mireuksaji Iksan — tour nhóm nhỏ'
        ),
        date: L(
            'This Sat 10:00 AM (about 3h)',
            '이번주 토요일 10:00 (약 3시간)',
            'Shu shanba 10:00 (3 soat)',
            'Энэ бямба 10:00',
            'यस शनिबार १०:००',
            'Thứ Bảy tuần này 10:00 (~3 giờ)'
        ),
        tag: L('Local tour', '지역관광', 'Sayohat', 'Аялал', 'भ्रमण', 'Du lịch'),
        venue: L(
            'Mireuksaji ticket office — 97 Baekje-ro, Iksan',
            '미륵사지 광장 매표소 — 익산시 백제로 97',
            'Mireuksaji kassa — Baekje-ro 97',
            'Миреуксаджи — Baekje-ro 97',
            'मिरेक्साजी — बेक्जे-रो ९७',
            'Quầy vé Mireuksaji — 97 Baekje-ro'
        ),
        detail: L(
            'Wear walking shoes; summer hat/sunscreen advised. Shared taxi (~4 people) from Wonkwang back gate often used — split fare on-site.',
            '걷기 편한 신발·모자/자외선 차단. 원광 후문 쪽은 택시 합승(4인 내) 흔함—현장에서 비용 나눔.',
            'Qulay poyabzal. Taksi bo\'lib borish mumkin.',
            'Аяллын гутал. Такси хуваалцах.',
            'हिँड्न जुत्ता। ट्याक्सी साझेदारी।',
            'Giày đi bộ; thường đi taxi ghép từ cổng sau.'
        ),
        liked: false
    },
    {
        id: 4,
        title: L(
            'Wonkwang language-exchange club — first session (sign-up)',
            '원광대 언어교환 동아리 1차 모임(사전 신청)',
            'Wonkwang til klubi — 1-sessiya (ro\'yxatdan o\'tish)',
            'Вонгван хэл солилцоо клуб — 1-р уулзалт',
            'वोनक्वाङ भाषा क्लब — पहिलो सत्र',
            'CLB trao đổi ngôn ngữ Wonkwang — buổi 1 (đăng ký trước)'
        ),
        date: L(
            'Wed 5:00 PM · Room TBA on club Kakao',
            '수요일 17:00 · 강의실은 동아리 카톡 공지',
            'Chorshanba 17:00 · xona Kakao',
            'Лхагва 17:00',
            'बुधबार १७:००',
            'Thứ Tư 17:00 · phòng xem Kakao CLB'
        ),
        tag: L('Language', '언어교환', 'Til', 'Хэл', 'भाषा', 'Ngôn ngữ'),
        venue: L(
            'Humanities building area — check club Kakao open chat',
            '인문대학 쪽(정확한 호실은 오픈채팅 확인)',
            'Gumanitar fakultet atrofi — Kakao',
            'Гуманитарын байр — Kakao',
            'मानविकी भवन — Kakao',
            'Khu nhân văn — xem Kakao CLB'
        ),
        detail: L(
            'Prepare 1-min self-intro in Korean + your language. No fee; bring your own water.',
            '한국어 1분 자기소개 + 모국어로 1분 준비. 참가비 없음·물은 개인 지참.',
            '1 daqiqa o\'zbekcha + 1 daqiqa koreyscha tanishtirish.',
            '1 мин солонгос + 1 мин өөрийн хэл.',
            '१ मिनेट कोरियाली + १ मिनेट आफ्नो भाषा.',
            'Chuẩn bị 1 phút tiếng Hàn + 1 phút tiếng mẹ đẻ.'
        ),
        liked: false
    },
    {
        id: 5,
        title: L(
            'National Health Insurance (NHIS) briefing for new foreign students',
            '국민건강보험(유학생) 안내 설명회',
            'Milliy sug\'urta (talabalar) ma\'lumot yig\'ilishi',
            'Эрүүл мэндийн даатгал — гадаад оюутанд зориулсан танилцуулга',
            'राष्ट्रिय स्वास्थ्य बीमा — नयाँ विद्यार्थी सत्र',
            'Bảo hiểm y tế quốc gia — buổi giới thiệu cho SV nước ngoài'
        ),
        date: L(
            'Fri 1:00 PM (semester start weeks only)',
            '금요일 13:00 (학기 초 몇 주만 진행)',
            'Juma 13:00 (faqat semestr boshida)',
            'Баасан 13:00',
            'शुक्रबार १३:००',
            'Thứ Sáu 13:00 (đầu kỳ học)'
        ),
        tag: L('Admin', '행정·보험', 'Ma\'muriyat', 'Захиргаа', 'प्रशासन', 'Hành chính'),
        venue: L(
            'Wonkwang — hall announced on international office website / email',
            '원광대 국제처 이메일·홈페이지 공지 강당',
            'Wonkwang xalqaro idora e\'loni',
            'Вонгван олон улсын алба мэдэгдэл',
            'वोनक्वाङ अन्तर्राष्ट्रिय कार्यालय सूचना',
            'Phòng hội trường theo thông báo Văn phòng quốc tế'
        ),
        detail: L(
            'Bring ARC (or receipt), bank book, and student ID. Ask how to pay monthly premium and how to choose a clinic (의원 vs 병원).',
            '외국인등록증(또는 접수증), 통장 사본, 학생증. 월 보험료 납부·의원 선택법 질문.',
            'ARC, bank kitobi, talaba guvohnomasi.',
            'ARC, дансны дэвтэр, үнэмлэх.',
            'ARC, बैंक पुस्तिका, परिचयपत्र.',
            'ARC, sổ ngân hàng, thẻ SV; hỏi phí hàng tháng.'
        ),
        liked: false
    },
    {
        id: 6,
        title: L(
            'Legal stay & part-time work rules (D-2) — campus talk',
            '체류·아르바이트(D-2) 법규 설명(교내)',
            'D-2 qonuni va ish qoidalari',
            'D-2 хууль, цагийн ажлын дүрэм',
            'D-2 बसाइ र पार्टटाइम नियम',
            'Quy định lưu trú & làm thêm D-2 — nói chuyện tại trường'
        ),
        date: L(
            'Mon 4:30 PM · 50 min + Q&A',
            '월요일 16:30 · 50분 + 질의응답',
            'Dushanba 16:30',
            'Даваа 16:30',
            'सोमबार १६:३०',
            'Thứ Hai 16:30'
        ),
        tag: L('Legal', '법률·체류', 'Huquq', 'Хууль', 'कानून', 'Pháp lý'),
        venue: L(
            'Wonkwang Law / student support building — check weekly poster',
            '원광대 법학관 또는 학생지원 층 포스터(주간 변경)',
            'Huquq binosi — haftalik afisha',
            'Хуулийн байр — долоо хоногийн зар',
            'कानून भवन — साप्ताहिक पोस्टर',
            'Tòa luật / hỗ trợ SV — xem poster trong tuần'
        ),
        detail: L(
            'Weekly cap for D-2 part-time without separate permit is limited — confirm latest hours on Hi Korea / immigration site. Bring questions written down.',
            'D-2 시간제 취업 한도는 시기별로 변동—하이코리아 최신 안내 확인. 질문은 메모 지참.',
            'Soat limiti o\'zgarishi mumkin — Hi Korea.',
            'Цагийн хязгаар өөрчлөгдөнө — албан ёсны сайт.',
            'समय सीमा परिवर्तन हुन सक्छ।',
            'Giờ làm thêm có thể đổi — xem Hi Korea.'
        ),
        liked: false
    }
];

const INITIAL_MATES = [
    {
        id: 1,
        name: 'Timur',
        country: '🇺🇿',
        major: L('Business Administration · Year 2', '경영학과 · 2학년', 'Biznes boshqaruvi · 2-kurs', 'Бизнес удирдлага · 2-р курс', 'व्यवसाय प्रशासन · वर्ष २', 'Quản trị kinh doanh · năm 2'),
        languages: L('Korean ~TOPIK III · English · Uzbek', '한국어 TOPIK 3급 수준 · 영어 · 우즈베크어', 'Koreys ~III · ingliz · o\'zbek', 'Солонгос III · англи', 'कोरियाली ~III · अंग्रेजी', 'Tiếng Hàn ~TOPIK III · Anh · Uzbek'),
        schedule: L('Free Tue/Thu after 6 PM · prefers campus café', '화·목 18시 이후 가능 · 만남은 교내 카페 선호', 'Seshanba/pem 18:00dan keyin', 'Мягмар/пүрэв 18 цагаас хойш', 'मंगल/बिहीबार साँझ ६ पछि', 'T3/T5 sau 18h · gặp quán cà trong trường'),
        looking: L('Weekly 1:1 Korean conversation + help with grocery apps', '주 1회 한국어 회화 + 마트 배달 앱 사용 도움', 'Haftada 1 marta suhbat + ilovalar', '7 хоногт 1 удаа яриа + апп', 'साप्ताहिक कुराकानी + एप मद्दत', 'Nói chuyện tiếng Hàn tuần 1 lần + hướng dẫn app đi chợ'),
        desc: L(
            'Wonkwang Business · loves football',
            '원광대 경영 · 축구 좋아해요',
            'Wonkwang biznes · futbol',
            'Вонгван бизнес · хөлбөмбөг',
            'वोनक्वाङ व्यवसाय · फुटबल',
            'Kinh doanh Wonkwang · bóng đá'
        ),
        avatar: 'https://i.pravatar.cc/150?u=timur'
    },
    {
        id: 2,
        name: 'Batbold',
        country: '🇲🇳',
        major: L('Engineering (JBNU Iksan) · Year 1', '전북대 공학계열(익산) · 1학년', 'Muhandislik (ChBNU Iksan) · 1-kurs', 'Инженерийн (ЖБНУ Иксан) · 1-р курс', 'इन्जिनियरिङ (जेबिएनयू) · वर्ष १', 'Kỹ thuật JBNU Iksan · năm 1'),
        languages: L('Korean beginner · Mongolian · English', '한국어 초급 · 몽골어 · 영어', 'Koreys boshlang\'ich · mongol · ingliz', 'Солонгос анхан · монгол · англи', 'कोरियाली सुरुवाती · मंगोलियाली', 'Hàn sơ cấp · Mông Cổ · Anh'),
        schedule: L('Lunch break 11:40–1:00 on campus weekdays', '평일 점심 11:40–13:00 캠퍼스 가능', 'Dushanba–juma tushlik', 'Даваа–баасан өдрийн цай', 'सप्ताहिक दिउँसो', 'Giờ trưa trong tuần'),
        looking: L('Lunch buddy near JBNU Iksan cafeteria · halal-friendly places', '전북대(익산) 학식 근처 점심 + 할랄 가능 식당 정보', 'Tushlik do\'sti + halal joylar', 'Хамт цай + halal газар', 'दिउँसो खाजा साथी', 'Bạn ăn trưa gần căn tin · quán halal'),
        desc: L(
            'JBNU specialized campus · looking for a lunch buddy',
            '전북대 특성화캠퍼스 · 점심 메이트',
            'ChBNU Iksan · tushlik',
            'ЖБНУ Иксан',
            'जेबिएनयू इक्सान',
            'JBNU Iksan'
        ),
        avatar: 'https://i.pravatar.cc/150?u=batbold'
    },
    {
        id: 3,
        name: 'Nischal',
        country: '🇳🇵',
        major: L('Computer Science · Year 3', '컴퓨터공학과 · 3학년', 'Kompyuter fanlari · 3-kurs', 'Компьютерийн ухаан · 3-р курс', 'कम्प्युटर विज्ञान · वर्ष ३', 'CNTT · năm 3'),
        languages: L('Nepali · English · Korean TOPIK IV', '네팔어 · 영어 · 한국어 TOPIK 4', 'Nepal · ingliz · koreys IV', 'Непали · англи · солонгос IV', 'नेपाली · अंग्रेजी · कोरियाली IV', 'Nepal · Anh · Hàn TOPIK IV'),
        schedule: L('Evenings after 7 PM except exam weeks', '시험 기간 제외 · 평일 19시 이후', 'Imtihon haftasidan tashqari kechqurun', 'Шалгалтын долоо хоногоос бусад орой', 'परीक्षा बाहेक साँझ', 'Trừ tuần thi · sau 19h'),
        looking: L('Study pairs for algorithms course · EN↔KO tech vocab swap', '알고리즘 수업 스터디 + IT 용어 한↔영 교환', 'Algoritm darsi juftligi', 'Алгоритм хичээлийн хос', 'एल्गोरिदम अध्ययन जोडी', 'Học nhóm môn thuật toán · từ vựng IT'),
        desc: L(
            'Wonkwang Computer Science · language exchange',
            '원광대 컴공 · 언어교환',
            'Wonkwang kompyuter',
            'Вонгван компьютер',
            'वोनक्वाङ कम्प्युटर',
            'CNTT Wonkwang'
        ),
        avatar: 'https://i.pravatar.cc/150?u=nischal'
    },
    {
        id: 4,
        name: 'Nguyen',
        country: '🇻🇳',
        major: L('Korean Language Institute · Level 4', '한국어학당 · 레벨 4', 'Koreys instituti · 4-daraja', 'Солонгос хэлний төв · 4-р түвшин', 'कोरियाली संस्थान · स्तर ४', 'Viện tiếng Hàn · cấp 4'),
        languages: L('Vietnamese · Korean · English', '베트남어 · 한국어 · 영어', 'Vyet · koreys · ingliz', 'Вьетнам · солонгос · англи', 'भियतनामी · कोरियाली', 'Việt · Hàn · Anh'),
        schedule: L('Weekend daytime for trips · weekday messages OK', '주말 낮 여행 가능 · 평일은 메시지 위주', 'Dam oshi kunlari sayohat', 'Амралтын өдөр аялал', 'सप्ताहान्त यात्रा', 'Cuối tuần đi chơi · ngày trong tuần nhắn tin'),
        looking: L('Weekend bus to Jeonju Hanok village · share KTX app tips', '주말 전주 한옥마을 버스 같이 + 코레일/카카오T 팁', 'Jeonju sayohati + transport ilovalari', 'Жонжу аялал + тээврийн апп', 'जोन्जु भ्रमण', 'Đi Jeonju cuối tuần + chia sẻ app đi lại'),
        desc: L(
            'Wonkwang KLI · Iksan travel mate',
            '원광 한어당 · 익산·전주 나들이',
            'Wonkwang KLI',
            'Вонгван KLI',
            'वोनक्वाङ KLI',
            'Học tiếng Hàn Wonkwang'
        ),
        avatar: 'https://i.pravatar.cc/150?u=nguyen'
    }
];

const INITIAL_GUIDES = [
    {
        id: 1,
        category: 'arrival',
        title: L(
            'Alien registration (ARC) — first 90 days',
            '외국인등록증(ARC) — 입국 후 90일 이내',
            'ARC — kelganidan keyin 90 kun ichida',
            'ARC — ирэхээс хойш 90 хоногт',
            'ARC — आगमनपछि ९० दिन भित्र',
            'Đăng ký người nước ngoài (ARC) — trong 90 ngày'
        ),
        desc: L(
            'Book on hikorea.go.kr (Visit reservation). Bring passport, admission letter, lease or dorm contract, passport photo, fee (~₩30,000–40,000 varies). Jeonbuk immigration offices may be Jeonju or Iksan branch — check your appointment address.',
            '하이코리아 방문예약 후 방문. 여권, 입학허가서, 임대·기숙사 계약서, 여권용 사진, 수수료(약 3~4만 원대) 지참. 전북 출입국 창구는 예약지 주소(전주/익산 등)를 반드시 확인.',
            'hikorea.go.kr bron. Pasport, shartnoma, surat, to\'lov. Manzilni tekshiring.',
            'hikorea.go.kr. Паспорт, гэрээ, зураг, төлбөр. Салбарыг шалгана уу.',
            'hikorea.go.kr. राहदानी, करार, फोटो, शुल्क।',
            'Đặt lịch hikorea.go.kr. Mang hộ chiếu, hợp đồng nhà, ảnh, phí. Xem đúng chi nhánh trên giấy hẹn.'
        ),
        checked: false
    },
    {
        id: 2,
        category: 'arrival',
        title: L(
            'Multilingual helpline 1345 (immigration / daily life)',
            '다국어 콜센터 1345 (체류·생활)',
            '1345 yordam chizig\'i',
            '1345 тусламжийн шугам',
            '१३४५ बहुभाषिक हेल्पलाइन',
            'Đường dây 1345 (đa ngôn ngữ)'
        ),
        desc: L(
            'Free Korean + several languages for visa rules, lost ARC, re-entry permit questions. Not for emergencies — use 112/119.',
            '비자·외국인등록·재입국허가 등 상담(한국어 등). 긴급 신고는 112/119.',
            'Viza savollari bepul. favqulodda 112/119.',
            'Визийн асуулт. Яаралтай 112/119.',
            'भिसा सल्लाह। आपतकालीन ११२/११९।',
            'Tư vấn visa, ARC. Khẩn cấp gọi 112/119.'
        ),
        checked: false
    },
    {
        id: 3,
        category: 'arrival',
        title: L(
            'Wonkwang Office of International Affairs — start here',
            '원광대 국제교류처(출발점)',
            'Wonkwang xalqaro aloqalar bo\'limi',
            'Вонгван олон улсын харилцааны алба',
            'वोनक्वाङ अन्तर्राष्ट्रिय कार्यालय',
            'Phòng hợp tác quốc tế Wonkwang'
        ),
        desc: L(
            'Confirm orientation schedule, dorm contract, insurance group signup, and D-2 documents checklist. Keep their email and Kakao channel saved.',
            '오리엔테이션 일정, 기숙사 계약, 단체 보험 가입, D-2 서류 체크리스트를 여기서 확정. 공식 이메일·카카오 채널 저장.',
            'Jadval, turar joy, sug\'urta ro\'yxati — rasmiy email.',
            'Хуваарь, дотуур байр, даатгал — албан ёсны хаяг.',
            'अनुसूची, छात्रावास, बीमा — आधिकारिक इमेल।',
            'Lịch nhập học, ký túc, bảo hiểm — lưu email/Kakao chính thức.'
        ),
        checked: false
    },
    {
        id: 4,
        category: 'arrival',
        title: L(
            'Student ID card + campus portal login',
            '학생증 발급 + 종합정보시스템(포털) 로그인',
            'Talaba kartasi + portallogin',
            'Оюутны карт + портал нэвтрэлт',
            'विद्यार्थी परिचयपत्र + पोर्टल',
            'Thẻ SV + đăng nhập cổng thông tin'
        ),
        desc: L(
            'Upload a clear ID-style photo on the portal (no hats). Pick up card at the office window stated in the notice. Portal = course registration, grades, and dorm fee.',
            '포털에 증명사진 규격(모자 X) 업로드 후 창구 수령 일정 확인. 수강신청·성적·기숙사비도 동일 포털.',
            'Surat talabiga mos yuklash. Kurs tanlash shu yerda.',
            'Зураг шаардлага. Хичээл бүртгэл.',
            'फोटो मापदण्ड। पोर्टलबाट पढाइ।',
            'Ảnh thẻ đúng quy định. Đăng ký môn, điểm, ký túc trên cùng cổng.'
        ),
        checked: false
    },
    {
        id: 5,
        category: 'arrival',
        title: L(
            'Mobile SIM or eSIM + bank app timing',
            '유심/eSIM + 은행 앱 개통 순서',
            'SIM/eSIM + bank ilovasi ketma-ketligi',
            'SIM + банкны апп дараалал',
            'सिम/ईसिम + बैंक एप',
            'SIM/eSIM + thứ tự mở app ngân hàng'
        ),
        desc: L(
            'Passport-only prepaid SIMs exist at airports; campus area shops may ask for ARC for postpaid. Many banks need an active Korean phone number before full app verification.',
            '공항 선불 유심은 여권만 가능한 경우 많음. 익산 시내는 ARC 요구할 수 있음. 은행 앱 본인확인에 한국 번호가 필요한 경우가 많음.',
            'Aeroportda pasport bilan SIM. ARC talab qilinishi mumkin.',
            'Нисэх буудалд SIM. ARC шаардлагатай.',
            'विमानस्थलमा सिम। ARC चाहिन सक्छ।',
            'SIM sân bay chỉ cần hộ chiếu; sau khi có ARC mở tài khoản đầy đủ hơn.'
        ),
        checked: false
    },
    {
        id: 6,
        category: 'living',
        title: L(
            'National Health Insurance premium & student discount',
            '국민건강보험료·유학생 감면',
            'Milliy sug\'urta to\'lovi va chegirma',
            'ЭМД төлбөр, оюутны хөнгөлөлт',
            'राष्ट्रिय स्वास्थ्य बीमा शुल्क',
            'Bảo hiểm y tế & mức phí sinh viên'
        ),
        desc: L(
            'After ARC, NHIS mails a bill monthly. Ask international office if group enrollment applies. Small clinics (의원) are cheaper for minor issues; ER (응급실) has higher copay.',
            'ARC 후 건보 가입 고지가 월별로 옴. 단체 가입 여부는 국제처 확인. 가벼운 증상은 의원, 응급실은 본인부담 큼.',
            'ARC dan keyin hisob-faktura. Guruh sug\'urtasi.',
            'ARC-ийн дараа төлбөр. Бүлгийн даатгал.',
            'ARC पछि बिल। समूह बीमा कार्यालयमा सोध्नुहोस्।',
            'Sau khi có ARC sẽ có hóa đơn hàng tháng. Hỏi phòng QT về đóng nhóm.'
        ),
        checked: false
    },
    {
        id: 7,
        category: 'living',
        title: L(
            'Emergencies: 119 (fire/ambulance) · 112 (police)',
            '긴급: 119(화재·구급) · 112(경찰)',
            'Favqulodda: 119 va 112',
            'Яаралтай: 119, 112',
            'आपतकालीन: ११९, ११२',
            'Khẩn cấp: 119 · 112'
        ),
        desc: L(
            'Say your address in Korean slowly or show it written. Campus security office number is on your student handbook — save it in contacts.',
            '주소를 한국어로 천천히 말하거나 메모 보여주기. 교내 안전(경비)실 번호는 학생안내책자에 있음—연락처에 저장.',
            'Manzilni ko\'rsating. Kampus xavfsizlik raqami qo\'llanmada.',
            'Хаягийг харуулна. Кампусын аюулгүй байдлын дугаар.',
            'ठेगाना देखाउनुहोस्। क्याम्पस सुरक्षा।',
            'Đọc địa chỉ từ từ hoặc đưa giấy ghi địa chỉ. Lưu số an ninh trường.'
        ),
        checked: false
    },
    {
        id: 8,
        category: 'living',
        title: L(
            'Transport: KTX Iksan station ↔ campus buses',
            '교통: 익산역 KTX ↔ 셔틀·버스',
            'Transport: Iksan KTX ↔ kampus',
            'Тээвэр: Иксан KTX ↔ автобус',
            'यातायात: इक्सान KTX',
            'Di chuyển: ga Iksan KTX ↔ xe buýt/trường'
        ),
        desc: L(
            'Check Naver Map / KakaoMap for live bus routes (numbers change). Late-night taxi from station: use Kakao T; share rides with classmates when possible.',
            '노선은 네이버·카카오맵 실시간 확인(번호 변경 가능). 역에서 늦은 밤은 카카오T, 가능하면 학우와 합승.',
            'Naver/Kakao xaritada marshrut. Kechasi Kakao T.',
            'Naver/Kakao газар зураг. Орой такси.',
            'नक्सा एप। राति ट्याक्सी।',
            'Bản đồ Naver/Kakao. Đêm khuya dùng Kakao T, đi chung cho an toàn.'
        ),
        checked: false
    },
    {
        id: 9,
        category: 'living',
        title: L(
            'Part-time work (D-2) — hours & where to report',
            '시간제 취업(D-2) — 시간·신고처',
            'D-2 bilan qisman ish',
            'D-2 цагийн ажил',
            'D-2 पार्टटाइम काम',
            'Làm thêm D-2 — giờ & nơi khai báo'
        ),
        desc: L(
            'Standard cap is often 20h/week during term (confirm current law). Work-study on campus may have different rules. Illegal work risks visa cancellation — get advice from international office before signing contracts.',
            '통상 학기 중 주당 20시간(법 개정 시 하이코리아 확인). 교내 근로는 별도 규정. 불법·현금만 지급 계약은 위험—계약 전 국제처 상담.',
            'Odatda haftasiga 20 soat. Huquqiy maslahat oling.',
            '7 хоногт 20 цаг орчим. Албан зөвлөгөө.',
            'प्रायः २० घण्टा/हप्ता। कार्यालयमा सोध्नुहोस्।',
            'Thường 20h/tuần trong học kỳ — xác nhận trên Hi Korea. Ký hợp đồng rõ ràng.'
        ),
        checked: false
    },
    {
        id: 10,
        category: 'living',
        title: L(
            'Bank account: real-name match + overseas transfers',
            '은행 계좌: 실명 일치·해외송금',
            'Bank hisobi: ism va pul o\'tkazmalari',
            'Банкны данс: нэр тааруулалт',
            'बैंक खाता: नाम मिल्दो',
            'Tài khoản: khớp tên thật & chuyển quốc tế'
        ),
        desc: L(
            'Passport name must match phone carrier + bank records. For family support, ask for SWIFT/IBAN fees and FX rate timing. Keep a paper copy of your ARC for counter visits.',
            '여권·통신사·은행 실명이 같아야 함. 부모 송금은 SWIFT 수수료·환율 시각 확인. 창구 방문 시 ARC 사본 지참.',
            'Pasport ismi bir xil bo\'lishi kerak. SWIFT komissiyasi.',
            'Паспортын нэр ижил байх. SWIFT шимтгэл.',
            'पासपोर्ट नाम मिल्नुपर्छ।',
            'Tên hộ chiếu = tên SIM = tên ngân hàng. Hỏi phí chuyển quốc tế.'
        ),
        checked: false
    },
    {
        id: 11,
        category: 'cafeteria',
        title: L(
            'Wonkwang student cafeteria (Haedong Hall) — typical flow',
            '원광대 학생식당(해동관) 이용 순서',
            'Wonkwang talaba oshxonasi (Haedong)',
            'Вонгван оюутны цайны газар (Хэдон)',
            'वोनक्वाङ क्याफेटेरिया (हेडोंग)',
            'Căn tin sinh viên Wonkwang (Haedong)'
        ),
        desc: L(
            'Lunch rush ~11:30–13:00. Trays near entrance; return to belt. Separate food waste (일반/음식물) bins — fines if wrong. Check if meal plan QR is required this semester.',
            '점심 러시 약 11:30–13:00. 트레이는 입구·반납대. 일반쓰레기/음식물 분리 위반 시 과태료. 학기별로 식권/QR 방식이 바뀔 수 있음—게시판 확인.',
            'Tushlik vaqti. Tabletkalarni qaytarish. chiqindi alohida.',
            'Цайны цаг. Хогийн ангилал.',
            'दिउँसो भीड। फोहोर छुट्याउनुहोस्।',
            'Giờ cao điểm trưa. Phân loại rác. Xem bảng thông báo về thẻ/QR học kỳ này.'
        ),
        checked: false
    },
    {
        id: 12,
        category: 'cafeteria',
        title: L(
            'Dietary needs: vegetarian / halal / allergies',
            '식단: 채식·할랄·알레르기',
            'Ovqat: vegetarian / halal',
            'Хоолны хязгаар: веган / halal',
            'आहार: शाकाहारी / हलाल',
            'Ăn chay / halal / dị ứng'
        ),
        desc: L(
            'Labels on packaged items are most reliable. For halal, ask international office for the updated nearby restaurant list (options change). Carry allergy translation card in Korean.',
            '포장지 알레르기 표시가 가장 정확. 할랄 식당 목록은 국제처 최신 리스트 요청. 알레르기는 한국어 카드 지참 권장.',
            'Halal ro\'yxati idoradan. allergiya kartochkasi.',
            'Halal жагсаалтыг албанаас. Харшлын карт.',
            'हलाल सूची कार्यालयमा।',
            'Danh sách quán halal hỏi phòng QT. Mang thẻ dị ứng bằng tiếng Hàn.'
        ),
        checked: false
    },
    {
        id: 13,
        category: 'cafeteria',
        title: L(
            'Low-cost meals: convenience stores & back-street kimbap',
            '저렴한 한 끼: 편의점·김밥집',
            'Arzon ovqat: do\'kon va kimbap',
            'Хямд хоол: дэлгүүр, кимбап',
            'सस्तो खाना: सुविधा पसल',
            'Bữa rẻ: cửa hàng tiện lợi & quán kimbap'
        ),
        desc: L(
            'GS25/CU microwavable rice bowls ~₩3,000–5,000. Kimbap shops often open early; ask "덜 맵게" if you want less spicy. Hot water pots are in store corners for ramyeon.',
            '편의점 도시락·컵밥 약 3~5천 원대. 김밥집은 이른 아침 영업 많음. "덜 맵게"로 맵기 조절 요청 가능. 라면은 매장 끓는 물 사용.',
            'Dukonlarda tayyor ovqat. Achchiqni kamaytirishni so\'rang.',
            'Дэлгүүрт бэлэн хоол. "Долооворхой" гэж хэлнэ үү.',
            'सुविधा पसल। कम मसालेदार भन्नुहोस्।',
            'Cơm hộp tiện lợi. Nói "덜 맵게" nếu không ăn cay. Ramen dùng nước sôi tại chỗ.'
        ),
        checked: false
    }
];

function migrateLocalizedField(value, legacyKo) {
    if (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value) {
        return value;
    }
    if (typeof value === 'string') {
        return L(value, value, value, value, value, value);
    }
    return legacyKo ? L(legacyKo, legacyKo, legacyKo, legacyKo, legacyKo, legacyKo) : value;
}

function seedProgramById(id) {
    return INITIAL_PROGRAMS.find(x => x.id === id);
}

function seedMateById(id) {
    return INITIAL_MATES.find(x => x.id === id);
}

function seedGuideById(id) {
    return INITIAL_GUIDES.find(x => x.id === id);
}

function migrateProgram(p) {
    const seed = seedProgramById(p.id);
    if (seed && (typeof p.title === 'string' || !p.venue)) {
        return { ...seed, liked: !!p.liked };
    }
    if (!seed) {
        return {
            ...p,
            title: migrateLocalizedField(p.title, p.title),
            date: migrateLocalizedField(p.date, p.date),
            tag: migrateLocalizedField(p.tag, p.tag),
            venue: p.venue ? migrateLocalizedField(p.venue, p.venue) : L('', '', '', '', '', ''),
            detail: p.detail ? migrateLocalizedField(p.detail, p.detail) : L('', '', '', '', '', '')
        };
    }
    return {
        ...p,
        title: migrateLocalizedField(p.title, p.title),
        date: migrateLocalizedField(p.date, p.date),
        tag: migrateLocalizedField(p.tag, p.tag),
        venue: migrateLocalizedField(p.venue, p.venue),
        detail: migrateLocalizedField(p.detail, p.detail)
    };
}

function migrateMate(m) {
    const seed = seedMateById(m.id);
    if (seed && (typeof m.desc === 'string' || !m.major)) {
        return { ...seed, avatar: m.avatar || seed.avatar };
    }
    if (!seed) {
        return {
            ...m,
            desc: migrateLocalizedField(m.desc, m.desc),
            major: m.major ? migrateLocalizedField(m.major, m.major) : L('', '', '', '', '', ''),
            languages: m.languages ? migrateLocalizedField(m.languages, m.languages) : L('', '', '', '', '', ''),
            schedule: m.schedule ? migrateLocalizedField(m.schedule, m.schedule) : L('', '', '', '', '', ''),
            looking: m.looking ? migrateLocalizedField(m.looking, m.looking) : L('', '', '', '', '', '')
        };
    }
    return {
        ...m,
        desc: migrateLocalizedField(m.desc, m.desc),
        major: migrateLocalizedField(m.major, m.major),
        languages: migrateLocalizedField(m.languages, m.languages),
        schedule: migrateLocalizedField(m.schedule, m.schedule),
        looking: migrateLocalizedField(m.looking, m.looking)
    };
}

function migrateGuide(g) {
    const seed = seedGuideById(g.id);
    if (seed && (typeof g.title === 'string' || !g.category)) {
        return { ...seed, checked: !!g.checked };
    }
    if (!seed) {
        return {
            ...g,
            category: g.category || 'arrival',
            title: migrateLocalizedField(g.title, g.title),
            desc: migrateLocalizedField(g.desc, g.desc)
        };
    }
    return {
        ...g,
        category: g.category || seed.category,
        title: migrateLocalizedField(g.title, g.title),
        desc: migrateLocalizedField(g.desc, g.desc)
    };
}

function saveData(key, data) {
    localStorage.setItem(`gcm_${key}`, JSON.stringify(data));
}

function mergeWithInitialList(initialList, savedRaw, migrateItem, userKeys) {
    const byId = {};
    (savedRaw || []).forEach(raw => {
        byId[raw.id] = raw;
    });
    return initialList.map(seed => {
        const raw = byId[seed.id];
        if (!raw) return { ...seed };
        const base = migrateItem(raw);
        const out = { ...base };
        userKeys.forEach(k => {
            if (raw[k] !== undefined) out[k] = raw[k];
        });
        return out;
    });
}

function loadProgramsMerged() {
    const saved = localStorage.getItem('gcm_programs');
    const parsed = saved ? JSON.parse(saved) : [];
    const merged = mergeWithInitialList(INITIAL_PROGRAMS, parsed, migrateProgram, ['liked']);
    if (JSON.stringify(parsed) !== JSON.stringify(merged)) {
        saveData('programs', merged);
    }
    return merged;
}

function loadMatesMerged() {
    const saved = localStorage.getItem('gcm_mates');
    const parsed = saved ? JSON.parse(saved) : [];
    const merged = mergeWithInitialList(INITIAL_MATES, parsed, migrateMate, []);
    if (JSON.stringify(parsed) !== JSON.stringify(merged)) {
        saveData('mates', merged);
    }
    return merged;
}

function loadGuidesMerged() {
    const saved = localStorage.getItem('gcm_guides');
    const parsed = saved ? JSON.parse(saved) : [];
    const merged = mergeWithInitialList(INITIAL_GUIDES, parsed, migrateGuide, ['checked']);
    if (JSON.stringify(parsed) !== JSON.stringify(merged)) {
        saveData('guides', merged);
    }
    return merged;
}

const DataManager = {
    getPrograms: () => loadProgramsMerged(),
    savePrograms: programs => saveData('programs', programs),

    getMates: () => loadMatesMerged(),
    saveMates: mates => saveData('mates', mates),

    getGuides: () => loadGuidesMerged(),
    saveGuides: guides => saveData('guides', guides)
};

function pickLocale(obj, lang, fallback = 'en') {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj[fallback] || Object.values(obj).find(Boolean) || '';
}
