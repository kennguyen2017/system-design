import type { Lang, LText } from '../types';

export function t(text: LText, lang: Lang): string {
  return text[lang] ?? text.en;
}

export const LANG_META: Record<Lang, { code: string; name: string; native: string; short: string }> = {
  vi: { code: 'VI', name: 'Vietnamese', native: 'Tiếng Việt', short: 'VI' },
  en: { code: 'EN', name: 'English', native: 'English', short: 'EN' },
  ja: { code: 'JA', name: 'Japanese', native: '日本語', short: 'JA' },
};

export interface UIStrings {
  brandName: string;
  brandAccent: string;
  brandSub: string;
  navCourse: string;
  navMap: string;
  navQuiz: string;
  navResources: string;
  searchHint: string;
  searchTitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchJump: string;
  searchClose: string;
  themeToDark: string;
  themeToLight: string;
  langLabel: string;
  sidebarTitle: string;
  sidebarSortModule: string;
  sidebarSortSlide: string;
  progressTitle: string;
  progressDone: string;
  figPrefix: string;
  ofTotal: string;
  markDone: string;
  markedDone: string;
  play: string;
  pause: string;
  reset: string;
  originalSlide: string;
  backToDiagram: string;
  scenarioNormal: string;
  scenarioAlt: string;
  zoomReset: string;
  timelineTitle: string;
  stepWord: string;
  prevStep: string;
  nextStep: string;
  prevLesson: string;
  nextLesson: string;
  tabStep: string;
  tabNotes: string;
  tabQuiz: string;
  theIdea: string;
  whatToKnow: string;
  resourcesTitle: string;
  paperTitle: string;
  creditLabel: string;
  creditNote: string;
  quizCheck: string;
  quizCorrect: string;
  quizWrong: string;
  quizRetry: string;
  quizScoreLabel: string;
  quizFilterAll: string;
  quizFilterTodo: string;
  quizFilterWrong: string;
  quizResetAll: string;
  quizEmptyFilter: string;
  quizGoLesson: string;
  mapTitle: string;
  mapSubtitle: string;
  mapAllModules: string;
  mapCompletedStat: string;
  mapQuizzesStat: string;
  mapStepsStat: string;
  mapOpenLesson: string;
  mapDoneTag: string;
  mapInProgressTag: string;
  mapNewTag: string;
  resourcesPageTitle: string;
  resourcesPageSubtitle: string;
  resourcesSearchPlaceholder: string;
  resourcesPapersTab: string;
  resourcesGuidesTab: string;
  shortcutsHint: string;
  menuOpen: string;
  menuClose: string;
  calloutLabels: {
    key: string;
    warn: string;
    tip: string;
    pattern: string;
  };
  legendLabels: {
    req: string;
    ok: string;
    warn: string;
    fail: string;
    state: string;
    control: string;
  };
}

export const UI: Record<Lang, UIStrings> = {
  vi: {
    brandName: 'AI',
    brandAccent: 'Engineering',
    brandSub: '20 khái niệm cốt lõi',
    navCourse: 'Khóa học',
    navMap: 'Bản đồ',
    navQuiz: 'Kiểm tra',
    navResources: 'Tài liệu',
    searchHint: 'Tìm khái niệm, bài báo...',
    searchTitle: 'Tìm kiếm nhanh',
    searchPlaceholder: 'Gõ tên khái niệm (Việt, Anh, Nhật), tag hoặc tài liệu...',
    searchEmpty: 'Không tìm thấy kết quả phù hợp.',
    searchJump: 'Mở',
    searchClose: 'Đóng',
    themeToDark: 'Chuyển sang giao diện tối',
    themeToLight: 'Chuyển sang giao diện sáng',
    langLabel: 'Ngôn ngữ',
    sidebarTitle: 'Lộ trình học',
    sidebarSortModule: 'Theo nhóm',
    sidebarSortSlide: '01 → 20',
    progressTitle: 'Tiến độ học',
    progressDone: 'hoàn thành',
    figPrefix: 'FIG.',
    ofTotal: '/ 20',
    markDone: 'Đánh dấu đã học',
    markedDone: 'Đã hoàn thành',
    play: 'Tự chạy',
    pause: 'Tạm dừng',
    reset: 'Đặt lại',
    originalSlide: 'Slide gốc',
    backToDiagram: 'Sơ đồ động',
    scenarioNormal: 'Luồng chuẩn',
    scenarioAlt: 'Tình huống lỗi',
    zoomReset: 'Vừa khung',
    timelineTitle: 'Các bước mô phỏng',
    stepWord: 'BƯỚC',
    prevStep: 'Bước trước',
    nextStep: 'Bước sau',
    prevLesson: 'Bài trước',
    nextLesson: 'Bài tiếp',
    tabStep: 'Từng bước',
    tabNotes: 'Trọng tâm',
    tabQuiz: 'Câu hỏi',
    theIdea: 'Ý tưởng cốt lõi',
    whatToKnow: '3 điều cần biết',
    resourcesTitle: 'Tài liệu miễn phí tốt nhất',
    paperTitle: 'Bài báo nền tảng',
    creditLabel: 'Nguồn nội dung gốc:',
    creditNote: 'Bản học tương tác không chính thức, Việt · Anh · Nhật',
    quizCheck: 'Kiểm tra đáp án',
    quizCorrect: 'Chính xác!',
    quizWrong: 'Chưa đúng — xem giải thích bên dưới.',
    quizRetry: 'Thử lại',
    quizScoreLabel: 'Điểm hiện tại',
    quizFilterAll: 'Tất cả (20)',
    quizFilterTodo: 'Chưa làm',
    quizFilterWrong: 'Làm sai',
    quizResetAll: 'Làm lại tất cả',
    quizEmptyFilter: 'Không còn câu hỏi nào trong bộ lọc này.',
    quizGoLesson: 'Xem lại bài',
    mapTitle: 'Bản đồ 20 khái niệm AI Engineering',
    mapSubtitle: 'Mỗi chủ đề là một sơ đồ động tương tác từng bước, đi kèm trọng tâm, câu hỏi kiểm tra và tài liệu gốc.',
    mapAllModules: 'Tất cả nhóm',
    mapCompletedStat: 'Bài đã học',
    mapQuizzesStat: 'Quiz đạt',
    mapStepsStat: 'Bước đã xem',
    mapOpenLesson: 'Học ngay',
    mapDoneTag: 'Đã học',
    mapInProgressTag: 'Đang học',
    mapNewTag: 'Mới',
    resourcesPageTitle: 'Thư viện Tài liệu & Bài báo',
    resourcesPageSubtitle: 'Tổng hợp tài liệu miễn phí và bài báo nền tảng từ cả 20 chủ đề của @Av1dlive.',
    resourcesSearchPlaceholder: 'Lọc theo tên tài liệu, tác giả hoặc chủ đề...',
    resourcesPapersTab: 'Bài báo',
    resourcesGuidesTab: 'Tài liệu & Hướng dẫn',
    shortcutsHint: '←/→ chuyển bước · Space tự chạy · [ / ] đổi bài · Ctrl+K tìm nhanh',
    menuOpen: 'Mở danh sách bài học',
    menuClose: 'Đóng',
    calloutLabels: {
      key: 'ĐIỂM MẤU CHỐT',
      warn: 'LƯU Ý RỦI RO',
      tip: 'MẸO THỰC TẾ',
      pattern: 'MẪU THIẾT KẾ',
    },
    legendLabels: {
      req: 'Tác vụ / Yêu cầu',
      ok: 'Thành công / Đạt',
      warn: 'Cảnh báo / Thử lại',
      fail: 'Lỗi / Chặn',
      state: 'Trạng thái / Bộ nhớ',
      control: 'Vòng phản hồi',
    },
  },
  en: {
    brandName: 'AI',
    brandAccent: 'Engineering',
    brandSub: '20 core concepts',
    navCourse: 'Course',
    navMap: 'Map',
    navQuiz: 'Quiz',
    navResources: 'Resources',
    searchHint: 'Search concepts, papers...',
    searchTitle: 'Quick Search',
    searchPlaceholder: 'Search by title (VI, EN, JA), tag, or resource...',
    searchEmpty: 'No matching concepts found.',
    searchJump: 'Open',
    searchClose: 'Close',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    langLabel: 'Language',
    sidebarTitle: 'Curriculum',
    sidebarSortModule: 'Modules',
    sidebarSortSlide: '01 → 20',
    progressTitle: 'Progress',
    progressDone: 'completed',
    figPrefix: 'FIG.',
    ofTotal: '/ 20',
    markDone: 'Mark complete',
    markedDone: 'Completed',
    play: 'Auto-play',
    pause: 'Pause',
    reset: 'Reset',
    originalSlide: 'Original slide',
    backToDiagram: 'Live diagram',
    scenarioNormal: 'Normal flow',
    scenarioAlt: 'Failure mode',
    zoomReset: 'Reset view',
    timelineTitle: 'Walkthrough steps',
    stepWord: 'STEP',
    prevStep: 'Prev step',
    nextStep: 'Next step',
    prevLesson: 'Previous',
    nextLesson: 'Next',
    tabStep: 'Step Guide',
    tabNotes: 'Key Points',
    tabQuiz: 'Quick Quiz',
    theIdea: 'The Idea',
    whatToKnow: 'What to Know',
    resourcesTitle: 'Best Free Resources',
    paperTitle: 'Foundational Paper',
    creditLabel: 'Original concepts:',
    creditNote: 'Unofficial interactive study app · VI / EN / JA',
    quizCheck: 'Check answer',
    quizCorrect: 'Correct!',
    quizWrong: 'Not quite — check the explanation below.',
    quizRetry: 'Try again',
    quizScoreLabel: 'Score',
    quizFilterAll: 'All (20)',
    quizFilterTodo: 'Unanswered',
    quizFilterWrong: 'Missed',
    quizResetAll: 'Reset quiz',
    quizEmptyFilter: 'No questions left in this filter.',
    quizGoLesson: 'Open lesson',
    mapTitle: 'Map of 20 AI Engineering Concepts',
    mapSubtitle: 'Each topic is an animated step-through diagram paired with key takeaways, a comprehension check, and primary readings.',
    mapAllModules: 'All modules',
    mapCompletedStat: 'Lessons done',
    mapQuizzesStat: 'Quizzes passed',
    mapStepsStat: 'Steps visited',
    mapOpenLesson: 'Study',
    mapDoneTag: 'Done',
    mapInProgressTag: 'In progress',
    mapNewTag: 'New',
    resourcesPageTitle: 'Resources & Papers Library',
    resourcesPageSubtitle: 'All free documentation links and foundational papers referenced across @Av1dlive’s 20 slides.',
    resourcesSearchPlaceholder: 'Filter by title, author, or concept...',
    resourcesPapersTab: 'Papers',
    resourcesGuidesTab: 'Guides & Docs',
    shortcutsHint: '←/→ step · Space play · [ / ] lesson · Ctrl+K search',
    menuOpen: 'Open curriculum drawer',
    menuClose: 'Close',
    calloutLabels: {
      key: 'KEY INSIGHT',
      warn: 'FAILURE MODE',
      tip: 'PRACTICAL TIP',
      pattern: 'DESIGN PATTERN',
    },
    legendLabels: {
      req: 'Task / Input',
      ok: 'Passed / Result',
      warn: 'Retry / Guard',
      fail: 'Error / Blocked',
      state: 'State / Memory',
      control: 'Feedback loop',
    },
  },
  ja: {
    brandName: 'AI',
    brandAccent: 'Engineering',
    brandSub: '20の重要概念',
    navCourse: 'コース',
    navMap: 'マップ',
    navQuiz: 'クイズ',
    navResources: '資料',
    searchHint: '概念・論文を検索...',
    searchTitle: 'クイック検索',
    searchPlaceholder: 'タイトル（越・英・日）、タグ、資料名で検索...',
    searchEmpty: '該当するトピックが見つかりません。',
    searchJump: '開く',
    searchClose: '閉じる',
    themeToDark: 'ダークモードへ切替',
    themeToLight: 'ライトモードへ切替',
    langLabel: '言語',
    sidebarTitle: 'カリキュラム',
    sidebarSortModule: '章ごと',
    sidebarSortSlide: '01 → 20',
    progressTitle: '学習進捗',
    progressDone: '完了',
    figPrefix: 'FIG.',
    ofTotal: '/ 20',
    markDone: '完了にする',
    markedDone: '完了済み',
    play: '自動再生',
    pause: '一時停止',
    reset: 'リセット',
    originalSlide: '元スライド',
    backToDiagram: '動く図解',
    scenarioNormal: '通常フロー',
    scenarioAlt: '障害ケース',
    zoomReset: '表示リセット',
    timelineTitle: 'ステップ解説',
    stepWord: 'STEP',
    prevStep: '前のステップ',
    nextStep: '次のステップ',
    prevLesson: '前のトピック',
    nextLesson: '次のトピック',
    tabStep: '解説',
    tabNotes: '要点・資料',
    tabQuiz: 'クイズ',
    theIdea: 'コアアイデア',
    whatToKnow: '押さえるべき3点',
    resourcesTitle: 'おすすめの無料資料',
    paperTitle: '基礎論文',
    creditLabel: '原案・出典:',
    creditNote: '非公式インタラクティブ学習アプリ（越・英・日）',
    quizCheck: '回答を確認',
    quizCorrect: '正解！',
    quizWrong: '不正解 — 下の解説を確認しましょう。',
    quizRetry: 'もう一度',
    quizScoreLabel: 'スコア',
    quizFilterAll: 'すべて (20)',
    quizFilterTodo: '未回答',
    quizFilterWrong: '要復習',
    quizResetAll: '全リセット',
    quizEmptyFilter: 'この条件に該当する問題はありません。',
    quizGoLesson: 'トピックを開く',
    mapTitle: 'AI Engineering 20概念マップ',
    mapSubtitle: '各トピックをアニメーション図解・重要ポイント・確認クイズ・原典論文とともに段階的に学べます。',
    mapAllModules: 'すべて',
    mapCompletedStat: '完了トピック',
    mapQuizzesStat: '正解クイズ',
    mapStepsStat: '閲覧ステップ',
    mapOpenLesson: '学ぶ',
    mapDoneTag: '完了',
    mapInProgressTag: '学習中',
    mapNewTag: '未学習',
    resourcesPageTitle: '参考資料・論文ライブラリ',
    resourcesPageSubtitle: '@Av1dlive の20枚のスライドで紹介された無料資料と主要論文の一覧です。',
    resourcesSearchPlaceholder: '資料名・著者・トピックで絞り込み...',
    resourcesPapersTab: '論文',
    resourcesGuidesTab: 'ガイド・公式文書',
    shortcutsHint: '←/→ ステップ · Space 再生 · [ / ] 前後 · Ctrl+K 検索',
    menuOpen: 'メニューを開く',
    menuClose: '閉じる',
    calloutLabels: {
      key: '重要ポイント',
      warn: '注意・失敗例',
      tip: '実践のコツ',
      pattern: '設計パターン',
    },
    legendLabels: {
      req: 'タスク・入力',
      ok: '成功・採用',
      warn: '再試行・警戒',
      fail: 'エラー・遮断',
      state: '状態・メモリ',
      control: 'フィードバック',
    },
  },
};
