export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  category: 'Kanji & Từ vựng' | 'Ngữ pháp' | 'Nghe & Nói' | 'Đọc hiểu' | 'Chuyên ngành & BrSE';
}

export interface RoadmapPhase {
  id: PhaseId;
  order: number;
  code: string;
  jlptTarget: string;
  title: string;
  subtitle: string;
  monthRange: string;
  startMonth: number;
  endMonth: number;
  dailyHours: string;
  kpiVocab: number;
  kpiKanji: number;
  kpiSummary: string;
  coreMaterials: string[];
  methodTitle: string;
  methodFocus: string;
  checklist: ChecklistItem[];
}

export interface CorePlatform {
  id: string;
  order: number;
  goal: string;
  name: string;
  domain: string;
  url: string;
  rationale: string;
  bestPhases: string;
  metricLabel: string;
  metricPlaceholder: string;
  tag: string;
}

export interface DailyBlock {
  id: string;
  slot: string;
  timeWindow: string;
  durationMinutes: number;
  title: string;
  description: string;
  platformName: string;
  platformUrl: string;
  tips: string;
}

export interface TechTerm {
  id: string;
  kanji: string;
  kana: string;
  romaji: string;
  hanViet?: string;
  meaningVi: string;
  meaningEn: string;
  category: 'Spec & Thiết kế' | 'Embedded & Ô tô' | 'Kiểm thử & QA' | 'Giao tiếp BrSE';
  exampleJp: string;
  exampleVi: string;
  fromRoadmap?: boolean;
}

export interface HorensoTemplate {
  id: string;
  badge: string;
  title: string;
  scenario: string;
  subject: string;
  bodyJp: string;
  bodyVi: string;
  keyPhrases: { jp: string; vi: string }[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    order: 1,
    code: 'M01–M02',
    jlptTarget: 'N5',
    title: 'Giai đoạn 1: Khóa sổ N5',
    subtitle: 'Xây dựng "Hệ điều hành" Ngôn ngữ',
    monthRange: 'Tháng 1 – 2',
    startMonth: 1,
    endMonth: 2,
    dailyHours: '1.5 giờ / ngày',
    kpiVocab: 800,
    kpiKanji: 110,
    kpiSummary:
      'Nắm chắc 100% ngữ pháp 25 bài đầu, ~800 từ vựng, 110 Kanji N5. Nghe hiểu hội thoại cơ bản.',
    coreMaterials: ['Minna no Nihongo I', 'Kanji Look and Learn', 'WaniKani'],
    methodTitle: 'Tránh bẫy học ngữ pháp như giải toán nhưng thiếu phản xạ âm thanh',
    methodFocus:
      'Ưu tiên lặp lại ngắt quãng (SRS) cho Kanji, gõ câu chủ động thay vì trắc nghiệm, và shadowing không nhìn chữ mỗi ngày.',
    checklist: [
      {
        id: 'p1-1',
        title: 'Hoàn thành 25 bài Minna no Nihongo I',
        detail: 'Đọc nhanh phần giải thích ngữ pháp (15 phút), nắm chắc trợ từ, thể động từ cơ bản.',
        category: 'Ngữ pháp',
      },
      {
        id: 'p1-2',
        title: 'Gõ câu thực hành trên Bunpro + tự đặt 3 câu ví dụ',
        detail: 'Thực hành 45 phút trên Bunpro, tự đặt 3 câu ví dụ gắn với đời sống/lập trình cho mỗi mẫu câu mới.',
        category: 'Ngữ pháp',
      },
      {
        id: 'p1-3',
        title: 'Chinh phục 110 Kanji N5 & ~800 từ vựng bằng WaniKani',
        detail: 'Không chép phạt. Ghi nhớ theo công thức: Mặt chữ + Âm Hán Việt + 1 từ ghép phổ biến nhất.',
        category: 'Kanji & Từ vựng',
      },
      {
        id: 'p1-4',
        title: 'Shadowing audio 15 phút mỗi ngày',
        detail: 'Nghe file audio của sách và nhại lại ngay lập tức (không nhìn chữ) để quen ngữ điệu bản xứ.',
        category: 'Nghe & Nói',
      },
    ],
  },
  {
    id: 'phase-2',
    order: 2,
    code: 'M03–M05',
    jlptTarget: 'N4',
    title: 'Giai đoạn 2: Tăng tốc N4',
    subtitle: 'Hoàn thiện nền tảng & Bỏ dần Furigana',
    monthRange: 'Tháng 3 – 5',
    startMonth: 3,
    endMonth: 5,
    dailyHours: '1.5 – 2 giờ / ngày',
    kpiVocab: 1500,
    kpiKanji: 300,
    kpiSummary:
      'Hoàn thành 50 bài Minna, ~1.500 từ vựng, 300 Kanji. Bắt đầu đọc đoạn văn ngắn không cần phiên âm Hiragana.',
    coreMaterials: [
      'Minna no Nihongo II',
      'Shin Kanzen Master Nghe hiểu N4',
      'WaniKani',
      'Bunpro',
    ],
    methodTitle: 'Củng cố phản xạ cấu trúc & đọc không phụ thuộc phiên âm',
    methodFocus:
      'Hoàn tất toàn bộ ngữ pháp sơ cấp (bài 26–50), tăng cường nghe hiểu tốc độ tự nhiên và luyện đọc đoạn văn có Kanji trần.',
    checklist: [
      {
        id: 'p2-1',
        title: 'Hoàn thành bài 26 – 50 Minna no Nihongo II',
        detail: 'Làm chủ thể khả năng, điều kiện, bị động, sai khiến và kính ngữ cơ bản (bài 49–50).',
        category: 'Ngữ pháp',
      },
      {
        id: 'p2-2',
        title: 'Đạt mốc 300 Kanji & ~1.500 từ vựng',
        detail: 'Duy trì hàng đợi review WaniKani mỗi sáng không để tồn đọng quá 24 giờ.',
        category: 'Kanji & Từ vựng',
      },
      {
        id: 'p2-3',
        title: 'Luyện Shin Kanzen Master Nghe hiểu N4',
        detail: 'Kết hợp shadowing audio và bắt ý chính hội thoại trong công việc/đời sống.',
        category: 'Nghe & Nói',
      },
      {
        id: 'p2-4',
        title: 'Đọc đoạn văn ngắn không cần phiên âm Hiragana',
        detail: 'Tắt Furigana cho các Kanji đã học để mắt làm quen trực tiếp với mặt chữ Hán.',
        category: 'Đọc hiểu',
      },
    ],
  },
  {
    id: 'phase-3',
    order: 3,
    code: 'M06–M11',
    jlptTarget: 'N3',
    title: 'Giai đoạn 3: Bản lề N3',
    subtitle: 'Chuyển dịch sang "Đọc - Nghe chủ động"',
    monthRange: 'Tháng 6 – 11',
    startMonth: 6,
    endMonth: 11,
    dailyHours: '2 giờ / ngày',
    kpiVocab: 3750,
    kpiKanji: 650,
    kpiSummary:
      'Đạt trình độ N3 vững (~3.750 từ, 650 Kanji). Đọc hiểu email, báo cáo ngắn và giao tiếp được ý chính trong công việc.',
    coreMaterials: ['Sou Matome / Shinkanzen Master N3', 'Satori Reader', 'Podcast bản xứ'],
    methodTitle: 'Phân tích câu ghép phức tạp như đọc & trace cấu trúc code',
    methodFocus:
      'Đọc hiểu là kỹ năng sống còn của BrSE. Tách Chủ ngữ – Vị ngữ chính trước, lược bỏ mệnh đề bổ nghĩa phụ.',
    checklist: [
      {
        id: 'p3-1',
        title: 'Hoàn thành Shinkanzen Master Đọc hiểu N3 (hoặc Sou Matome)',
        detail: 'Rèn thói quen parse cú pháp: tìm Chủ ngữ – Vị ngữ chính trước khi dịch mệnh đề phụ.',
        category: 'Đọc hiểu',
      },
      {
        id: 'p3-2',
        title: 'Đọc truyện ngắn hàng ngày trên Satori Reader',
        detail: 'Đọc và phân tích 1–2 bài mỗi tối, bật chế độ tự ẩn Furigana với Kanji đã thuộc.',
        category: 'Đọc hiểu',
      },
      {
        id: 'p3-3',
        title: 'Nghe Podcast tốc độ tự nhiên mỗi ngày',
        detail: 'Nghe Nihongo con Teppei hoặc Bite Size Japanese trong lúc di chuyển hoặc tập thể dục.',
        category: 'Nghe & Nói',
      },
      {
        id: 'p3-4',
        title: 'Đạt mốc ~3.750 từ vựng & 650 Kanji N3 vững',
        detail: 'Đọc hiểu email công việc, báo cáo tiến độ ngắn và diễn đạt được ý chính khi trao đổi.',
        category: 'Kanji & Từ vựng',
      },
    ],
  },
  {
    id: 'phase-4',
    order: 4,
    code: 'M12–M18',
    jlptTarget: 'N2 + BrSE',
    title: 'Giai đoạn 4: Thực chiến N2 & IT/Automotive',
    subtitle: 'Chuyên biệt hóa Ngành & Giao tiếp Công việc',
    monthRange: 'Tháng 12 – 18',
    startMonth: 12,
    endMonth: 18,
    dailyHours: '2 – 2.5 giờ / ngày',
    kpiVocab: 6000,
    kpiKanji: 1000,
    kpiSummary:
      'Đạt N2 (~6.000 từ, 1.000 Kanji). Đọc hiểu Spec (tài liệu đặc tả kỹ thuật), viết báo cáo tiến độ (Horenso) và phỏng vấn kỹ thuật.',
    coreMaterials: [
      'Shinkanzen Master N2',
      'Tài liệu tiếng Nhật IT / Embedded / AUTOSAR',
      'Sổ tay thuật ngữ Mazii',
    ],
    methodTitle: 'Chuẩn bị sẵn sàng cho OJT & phỏng vấn doanh nghiệp Nhật Bản',
    methodFocus:
      'Kết hợp N2 học thuật với từ vựng kỹ thuật (Katakana & Hán tự chuyên ngành), Keigo/Horenso và dịch thực tế tài liệu thiết kế.',
    checklist: [
      {
        id: 'p4-1',
        title: 'Chinh phục Shinkanzen Master N2 (~6.000 từ, 1.000 Kanji)',
        detail: 'Luyện đề JLPT N2 định kỳ trên Mazii để kiểm tra tốc độ đọc hiểu và nghe hiểu.',
        category: 'Ngữ pháp',
      },
      {
        id: 'p4-2',
        title: 'Xây dựng sổ tay thuật ngữ IT / Embedded / Automotive',
        detail: 'Nắm vững 仕様書 (Spec), 設計 (Thiết kế), 結合テスト (Integration Test), 組み込み (Embedded) và lưu vào Mazii.',
        category: 'Chuyên ngành & BrSE',
      },
      {
        id: 'p4-3',
        title: 'Thành thạo Business Japanese (Keigo & Horenso)',
        detail: 'Viết email báo cáo tiến độ (報告・連絡・相談), mẫu câu xin lỗi trễ deadline và đặt câu hỏi Q&A sheet.',
        category: 'Chuyên ngành & BrSE',
      },
      {
        id: 'p4-4',
        title: 'Đầu ra thực tế: Tự dịch 1–2 tài liệu thiết kế hệ thống sang tiếng Nhật',
        detail: 'Dịch tài liệu đồ án môn học (hoặc thiết kế ECU/phần mềm) từ Việt/Anh sang Nhật và nhờ người có kinh nghiệm hoặc AI hiệu đính.',
        category: 'Chuyên ngành & BrSE',
      },
    ],
  },
];

export const CORE_PLATFORMS: CorePlatform[] = [
  {
    id: 'wanikani',
    order: 1,
    goal: 'Kanji & Từ vựng',
    name: 'WaniKani',
    domain: 'wanikani.com',
    url: 'https://www.wanikani.com',
    rationale:
      'Hệ thống hóa ~2.000 Kanji và ~6.000 từ vựng theo thuật toán lặp lại ngắt quãng (SRS). Không cần tốn thời gian tự tạo thẻ flashcard, chỉ cần đăng nhập và giải quyết hàng đợi ôn tập mỗi ngày.',
    bestPhases: 'Giai đoạn 1 → 4',
    metricLabel: 'Level hiện tại',
    metricPlaceholder: 'VD: Level 8 / 60',
    tag: 'SRS Kanji',
  },
  {
    id: 'bunpro',
    order: 2,
    goal: 'Ngữ pháp',
    name: 'Bunpro',
    domain: 'bunpro.jp',
    url: 'https://bunpro.jp',
    rationale:
      'Phân chia ngữ pháp từ N5 đến N1 bám sát giáo trình (Minna no Nihongo, Shinkanzen Master). Ép người học phải tự gõ cấu trúc ngữ pháp vào ngữ cảnh thực tế thay vì chọn trắc nghiệm thụ động.',
    bestPhases: 'Giai đoạn 1 → 4',
    metricLabel: 'Điểm ngữ pháp đã học',
    metricPlaceholder: 'VD: 85 / 128 điểm N5',
    tag: 'Active Recall',
  },
  {
    id: 'satori',
    order: 3,
    goal: 'Luyện Đọc hiểu',
    name: 'Satori Reader',
    domain: 'satorireader.com',
    url: 'https://www.satorireader.com',
    rationale:
      'Cầu nối hoàn hảo để đọc hiểu văn bản dài. Cho phép bấm vào bất kỳ từ/cấu trúc nào để xem giải thích ngữ pháp chi tiết, kèm giọng đọc bản xứ và tự động ẩn Furigana với các Kanji bạn đã thuộc.',
    bestPhases: 'Giai đoạn 2 → 4',
    metricLabel: 'Series / Bài đang đọc',
    metricPlaceholder: 'VD: Kona\'s Big Adventure #12',
    tag: 'Deep Reading',
  },
  {
    id: 'language-reactor',
    order: 4,
    goal: 'Luyện Nghe thực tế',
    name: 'Language Reactor',
    domain: 'languagereactor.com',
    url: 'https://www.languagereactor.com',
    rationale:
      'Tiện ích mở rộng trên trình duyệt Chrome/Edge biến YouTube thành công cụ học tiếng Nhật với phụ đề song ngữ (Nhật - Việt/Anh), tra nghĩa tức thì khi di chuột và lặp lại từng câu thoại.',
    bestPhases: 'Giai đoạn 2 → 4',
    metricLabel: 'Kênh / Podcast đang theo',
    metricPlaceholder: 'VD: Nihongo con Teppei #45',
    tag: 'Immersion',
  },
  {
    id: 'mazii',
    order: 5,
    goal: 'Từ điển & Luyện đề',
    name: 'Mazii',
    domain: 'mazii.net',
    url: 'https://mazii.net',
    rationale:
      'Từ điển Nhật - Việt trực tuyến toàn diện nhất: tra cứu cấu trúc ngữ pháp, phân tích Hán tự, lưu sổ tay từ vựng chuyên ngành và tích hợp sẵn kho đề thi thử JLPT từ N5 đến N1.',
    bestPhases: 'Giai đoạn 1 → 4',
    metricLabel: 'Điểm thi thử JLPT gần nhất',
    metricPlaceholder: 'VD: N4 Mock Test 132/180',
    tag: 'Dict & JLPT',
  },
];

export const DAILY_BLOCKS: DailyBlock[] = [
  {
    id: 'morning-wk',
    slot: 'Buổi sáng',
    timeWindow: 'Lúc não tỉnh táo nhất',
    durationMinutes: 30,
    title: 'Dọn hàng đợi Kanji & Từ vựng (SRS)',
    description:
      'Mở WaniKani giải quyết toàn bộ lượt ôn tập Kanji + từ vựng cũ và nạp thêm 15–20 mục mới theo bộ thủ.',
    platformName: 'WaniKani',
    platformUrl: 'https://www.wanikani.com',
    tips: 'Quy tắc ghi nhớ: Mặt chữ + Âm Hán Việt + 1 từ ghép phổ biến nhất.',
  },
  {
    id: 'noon-listen',
    slot: 'Buổi trưa / Giữa giờ nghỉ',
    timeWindow: 'Tranh thủ di chuyển hoặc nghỉ trưa',
    durationMinutes: 20,
    title: 'Nghe thụ động Podcast / Video song ngữ',
    description:
      'Nghe Podcast tiếng Nhật (Nihongo con Teppei, Bite Size Japanese) hoặc xem 1 video ngắn trên YouTube với Language Reactor để luyện phản xạ nghe.',
    platformName: 'Language Reactor',
    platformUrl: 'https://www.languagereactor.com',
    tips: 'Dùng phím lặp lại từng câu và nhại theo (Shadowing) 5 phút cuối.',
  },
  {
    id: 'evening-bunpro',
    slot: 'Buổi tối — Phiên 1',
    timeWindow: 'Sau khi hoàn thành bài tập chuyên ngành',
    durationMinutes: 30,
    title: 'Luyện ngữ pháp gõ câu chủ động',
    description:
      'Ôn tập và học điểm ngữ pháp mới trên Bunpro bám sát Minna no Nihongo / Shinkanzen Master, tự đặt 3 câu ví dụ gắn với lập trình.',
    platformName: 'Bunpro',
    platformUrl: 'https://bunpro.jp',
    tips: 'Đọc nhanh lý thuyết 10 phút, dành 20 phút tự gõ câu trực tiếp.',
  },
  {
    id: 'evening-satori',
    slot: 'Buổi tối — Phiên 2',
    timeWindow: 'Kết thúc phiên học 70 phút buổi tối',
    durationMinutes: 40,
    title: 'Đọc hiểu & Phân tích cú pháp',
    description:
      'Đọc và phân tích 1–2 bài trên Satori Reader. Tập tìm Chủ ngữ – Vị ngữ chính trước, lược bỏ mệnh đề bổ nghĩa phụ như đọc code.',
    platformName: 'Satori Reader',
    platformUrl: 'https://www.satorireader.com',
    tips: 'Giai đoạn 4: Dành 15 phút cuối dịch đoạn ngắn trong Spec kỹ thuật.',
  },
];

export const INITIAL_TECH_TERMS: TechTerm[] = [
  {
    id: 'term-shiyousho',
    kanji: '仕様書',
    kana: 'しようしょ',
    romaji: 'Shiyousho',
    hanViet: 'Sĩ Dạng Thư',
    meaningVi: 'Tài liệu đặc tả kỹ thuật (Spec)',
    meaningEn: 'Technical Specification Document',
    category: 'Spec & Thiết kế',
    exampleJp: '最新の仕様書を確認してから実装を始めます。',
    exampleVi: 'Tôi sẽ kiểm tra tài liệu đặc tả mới nhất rồi mới bắt đầu lập trình.',
    fromRoadmap: true,
  },
  {
    id: 'term-sekkei',
    kanji: '設計',
    kana: 'せっけい',
    romaji: 'Sekkei',
    hanViet: 'Thiết Kế',
    meaningVi: 'Thiết kế hệ thống / Thiết kế phần mềm',
    meaningEn: 'System / Software Design',
    category: 'Spec & Thiết kế',
    exampleJp: '詳細設計書のレビューをお願いします。',
    exampleVi: 'Nhờ anh/chị review tài liệu thiết kế chi tiết giúp tôi.',
    fromRoadmap: true,
  },
  {
    id: 'term-ketsugou',
    kanji: '結合テスト',
    kana: 'けつごうテスト',
    romaji: 'Ketsugou Tesuto',
    hanViet: 'Kết Hợp + Test',
    meaningVi: 'Kiểm thử tích hợp (Integration Test)',
    meaningEn: 'Integration Testing',
    category: 'Kiểm thử & QA',
    exampleJp: '来週からCAN通信モジュールの結合テストを実施します。',
    exampleVi: 'Từ tuần sau sẽ tiến hành kiểm thử tích hợp cho module giao tiếp CAN.',
    fromRoadmap: true,
  },
  {
    id: 'term-kumikomi',
    kanji: '組み込み',
    kana: 'くみこみ',
    romaji: 'Kumikomi',
    hanViet: 'Tổ Nhập',
    meaningVi: 'Hệ thống nhúng (Embedded)',
    meaningEn: 'Embedded Systems',
    category: 'Embedded & Ô tô',
    exampleJp: '車載向けの組み込みソフトウェアを開発しています。',
    exampleVi: 'Tôi đang phát triển phần mềm nhúng dành cho ô tô.',
    fromRoadmap: true,
  },
  {
    id: 'term-youken',
    kanji: '要件定義',
    kana: 'ようけんていぎ',
    romaji: 'Youken Teigi',
    hanViet: 'Yếu Kiện Định Nghĩa',
    meaningVi: 'Định nghĩa yêu cầu hệ thống (Requirement Definition)',
    meaningEn: 'Requirements Definition',
    category: 'Spec & Thiết kế',
    exampleJp: 'お客様と要件定義の認識合わせを行いました。',
    exampleVi: 'Chúng tôi đã thống nhất nhận thức về định nghĩa yêu cầu với khách hàng.',
  },
  {
    id: 'term-tantai',
    kanji: '単体テスト',
    kana: 'たんたいテスト',
    romaji: 'Tantai Tesuto',
    hanViet: 'Đơn Thể + Test',
    meaningVi: 'Kiểm thử đơn vị (Unit Test)',
    meaningEn: 'Unit Testing',
    category: 'Kiểm thử & QA',
    exampleJp: '単体テストのカバレッジは90%以上を達成しました。',
    exampleVi: 'Độ phủ kiểm thử đơn vị (Unit Test) đã đạt trên 90%.',
  },
  {
    id: 'term-fuguai',
    kanji: '不具合',
    kana: 'ふぐあい',
    romaji: 'Fuguai',
    hanViet: 'Bất Cụ Hợp',
    meaningVi: 'Lỗi phần mềm / Sự cố (Bug / Defect)',
    meaningEn: 'Bug / Malfunction / Defect',
    category: 'Kiểm thử & QA',
    exampleJp: '現在、発生した不具合の原因を調査中です。',
    exampleVi: 'Hiện tại đang điều tra nguyên nhân của lỗi vừa phát sinh.',
  },
  {
    id: 'term-shasai',
    kanji: '車載',
    kana: 'しゃさい',
    romaji: 'Shasai',
    hanViet: 'Xa Tải',
    meaningVi: 'Gắn trên xe / Hệ thống trên ô tô (Automotive / In-vehicle)',
    meaningEn: 'In-vehicle / Automotive',
    category: 'Embedded & Ô tô',
    exampleJp: '車載ECUの通信仕様を確認する必要があります。',
    exampleVi: 'Cần xác nhận đặc tả truyền thông của ECU trên ô tô.',
  },
  {
    id: 'term-seigyo',
    kanji: '制御',
    kana: 'せいぎょ',
    romaji: 'Seigyo',
    hanViet: 'Chế Ngự',
    meaningVi: 'Điều khiển (Control — vd: điều khiển phanh, động cơ)',
    meaningEn: 'Control (e.g. Brake/Engine Control)',
    category: 'Embedded & Ô tô',
    exampleJp: '自動ブレーキ制御のロジックを修正しました。',
    exampleVi: 'Tôi đã chỉnh sửa logic điều khiển phanh tự động.',
  },
  {
    id: 'term-shinchoku',
    kanji: '進捗報告',
    kana: 'しんちょくほうこく',
    romaji: 'Shinchoku Houkoku',
    hanViet: 'Tiến Trắc Báo Cáo',
    meaningVi: 'Báo cáo tiến độ công việc',
    meaningEn: 'Progress Report',
    category: 'Giao tiếp BrSE',
    exampleJp: '本日の進捗報告をお送りいたします。',
    exampleVi: 'Tôi xin gửi báo cáo tiến độ công việc ngày hôm nay.',
  },
  {
    id: 'term-nouki',
    kanji: '納期',
    kana: 'のうき',
    romaji: 'Nouki',
    hanViet: 'Nạp Kỳ',
    meaningVi: 'Thời hạn bàn giao (Deadline / Delivery Date)',
    meaningEn: 'Delivery Date / Deadline',
    category: 'Giao tiếp BrSE',
    exampleJp: '納期に間に合うよう、スケジュールを調整しています。',
    exampleVi: 'Chúng tôi đang điều chỉnh lịch trình để kịp thời hạn bàn giao.',
  },
  {
    id: 'term-shiyouhenkou',
    kanji: '仕様変更',
    kana: 'しようへんこう',
    romaji: 'Shiyou Henkou',
    hanViet: 'Sĩ Dạng Biến Canh',
    meaningVi: 'Thay đổi đặc tả / Yêu cầu (Spec Change)',
    meaningEn: 'Specification Change',
    category: 'Spec & Thiết kế',
    exampleJp: '仕様変更に伴う影響範囲を洗い出しました。',
    exampleVi: 'Tôi đã rà soát toàn bộ phạm vi ảnh hưởng kèm theo việc thay đổi đặc tả.',
  },
];

export const HORENSO_TEMPLATES: HorensoTemplate[] = [
  {
    id: 'horenso-progress',
    badge: '報告 • Báo cáo tiến độ',
    title: 'Email Báo cáo Tiến độ Hàng ngày (Horenso)',
    scenario: 'Gửi Leader hoặc khách hàng Nhật cuối ngày để cập nhật tiến độ task và vấn đề phát sinh.',
    subject: '【進捗報告】ECU通信モジュール開発（2026/11/30）',
    bodyJp: `〇〇様

お疲れ様です。〇〇です。
本日の作業進捗をご報告いたします。

■ 本日の完了事項
・CAN受信フィルタの実装（完了率：100%）
・単体テストケースの作成（完了率：80%）

■ 明日の予定
・単体テストの実施および結果のレビュー依頼

■ 課題・相談事項
・仕様書P.12のタイムアウト値について、確認したい点がございます。
　別途Q&Aシートに記入いたしましたので、ご確認いただけますと幸いです。

以上、よろしくお願いいたします。`,
    bodyVi: `Kính gửi anh/chị [Tên],

Cảm ơn anh/chị đã vất vả làm việc. Tôi là [Tên bạn].
Tôi xin phép báo cáo tiến độ công việc ngày hôm nay như sau:

■ Công việc đã hoàn thành hôm nay
・Triển khai bộ lọc nhận CAN (Hoàn thành: 100%)
・Tạo test case cho kiểm thử đơn vị (Hoàn thành: 80%)

■ Kế hoạch ngày mai
・Thực hiện Unit Test và gửi yêu cầu review kết quả

■ Vấn đề / Điểm cần thảo luận
・Về giá trị timeout ở trang 12 tài liệu Spec, có điểm tôi muốn xác nhận thêm.
  Tôi đã ghi vào Q&A sheet riêng, rất mong anh/chị xem qua.

Trân trọng cảm ơn.`,
    keyPhrases: [
      { jp: 'お疲れ様です (Otsukaresama desu)', vi: 'Câu chào mở đầu chuẩn công sở Nhật' },
      { jp: 'ご報告いたします (Gohoukoku itashimasu)', vi: 'Tôi xin phép báo cáo (Khiêm nhường ngữ)' },
      { jp: 'ご確認いただけますと幸いです', vi: 'Rất mong nhận được sự xác nhận từ anh/chị' },
    ],
  },
  {
    id: 'horenso-delay',
    badge: '連絡 • Cảnh báo trễ Deadline',
    title: 'Mẫu câu Xin lỗi & Báo sớm khi có nguy cơ trễ hạn',
    scenario: 'Nguyên tắc vàng tại công ty Nhật: Báo ngay khi thấy rủi ro trễ hạn, kèm nguyên nhân & phương án khắc phục.',
    subject: '【お詫び・ご相談】結合テスト完了予定日の変更について',
    bodyJp: `〇〇様

お疲れ様です。〇〇です。
現在対応中の結合テストにつきまして、納期遅延の恐れがあるため早急にご連絡いたします。

■ 状況と原因
・想定外の不具合（通信エラー）が発生し、原因調査に工数がかかっております。

■ 修正後の完了予定
・変更前：12月2日（水）
・変更後：12月4日（金）17:00

■ 今後の対策
・再現手順を特定済みのため、明日午前中に修正パッチを適用し、再テストを実施いたします。

ご迷惑をおかけし誠に申し訳ございません。
上記スケジュールにて進めてよろしいでしょうか。ご確認のほどよろしくお願いいたします。`,
    bodyVi: `Kính gửi anh/chị [Tên],

Tôi xin liên lạc gấp vì phần Kiểm thử tích hợp đang thực hiện có nguy cơ trễ thời hạn bàn giao.

■ Tình hình và nguyên nhân
・Phát sinh lỗi ngoài dự kiến (lỗi truyền thông), việc điều tra nguyên nhân đang tốn thêm công sức.

■ Dự kiến hoàn thành sau điều chỉnh
・Trước thay đổi: Thứ Tư 02/12
・Sau thay đổi: 17:00 Thứ Sáu 04/12

■ Đối sách tiếp theo
・Đã xác định được các bước tái hiện lỗi, sáng mai sẽ áp dụng bản vá và chạy test lại.

Thành thật xin lỗi vì đã gây phiền phức.
Xin hỏi tôi có thể tiến hành theo lịch trình trên không ạ?`,
    keyPhrases: [
      { jp: '納期遅延の恐れがある', vi: 'Có nguy cơ trễ thời hạn bàn giao' },
      { jp: 'ご迷惑をおかけし誠に申し訳ございません', vi: 'Thành thật xin lỗi vì đã gây phiền phức' },
      { jp: '再現手順を特定済み', vi: 'Đã xác định được các bước tái hiện lỗi' },
    ],
  },
  {
    id: 'horenso-qa',
    badge: '相談 • Q&A Spec Sheet',
    title: 'Đặt câu hỏi xác nhận Spec (Q&A Sheet) chuẩn BrSE',
    scenario: 'Khi tài liệu đặc tả bị mơ hồ, luôn đưa ra giả định (Phương án đề xuất) để khách hàng chỉ cần chọn Yes/No.',
    subject: '【仕様確認】異常検出時の動作仕様について（Q&A #14）',
    bodyJp: `■ 対象ドキュメント
・AEB制御_詳細設計書_v1.2.pdf（P.24 異常処理フロー）

■ 質問内容
センサー信号が3回連続で途絶えた場合、警告灯を点灯させる仕様となっておりますが、
その際、既存のエラーログは上書き保存する認識でよろしいでしょうか。

■ 開発側からの提案（仮説）
・案A：最新のエラーログで上書きする（メモリ節約のため推奨）
・案B：過去5件までリングバッファに保持する

特段のご指定がなければ、【案A】にて実装を進めたく存じます。
ご教示のほどよろしくお願いいたします。`,
    bodyVi: `■ Tài liệu liên quan
・Tài liệu thiết kế chi tiết điều khiển AEB v1.2 (Trang 24 — Luồng xử lý bất thường)

■ Nội dung câu hỏi
Khi tín hiệu cảm biến mất 3 lần liên tiếp thì đèn cảnh báo sẽ bật sáng.
Trong trường hợp đó, hiểu rằng hệ thống sẽ ghi đè lên error log cũ có đúng không ạ?

■ Đề xuất từ phía team dev (Giả định)
・Phương án A: Ghi đè bằng error log mới nhất (Khuyến nghị để tiết kiệm bộ nhớ)
・Phương án B: Lưu tối đa 5 bản ghi gần nhất bằng ring buffer

Nếu không có chỉ định đặc biệt nào khác, tôi xin phép triển khai theo [Phương án A].
Rất mong nhận được chỉ dẫn từ anh/chị.`,
    keyPhrases: [
      { jp: '〜という認識でよろしいでしょうか', vi: 'Hiểu như vậy có đúng không ạ?' },
      { jp: '特段のご指定がなければ', vi: 'Nếu không có chỉ định đặc biệt nào' },
      { jp: 'ご教示のほどよろしくお願いいたします', vi: 'Mong nhận được sự chỉ dẫn (dùng khi hỏi Spec)' },
    ],
  },
];
