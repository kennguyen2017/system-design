import type { ModuleDef } from '../types';

export const MODULES: ModuleDef[] = [
  {
    id: 'multi-agent',
    num: '01',
    color: 'blue',
    title: {
      vi: 'Đa tác tử & Tự chủ',
      en: 'Multi-Agent & Autonomy',
      ja: 'マルチエージェントと自律性',
    },
    description: {
      vi: 'Cách nhiều agent phối hợp song song, duy trì trạng thái dài ngày, điều khiển GUI và bàn giao xuyên phiên.',
      en: 'How multiple agents coordinate in parallel, persist across days, operate GUIs, and hand off across sessions.',
      ja: '複数エージェントの並列協調、長期稼働、GUI操作、セッション横断の引き継ぎ。',
    },
    lessonIds: ['agent-swarms', 'persistent-agents', 'computer-use-agents', 'cross-session-a2a'],
  },
  {
    id: 'verification',
    num: '02',
    color: 'green',
    title: {
      vi: 'Xác minh & Đánh giá',
      en: 'Verification & Evals',
      ja: '検証と評価',
    },
    description: {
      vi: 'Chứng minh hình thức, grader tất định, siêu xác minh, chấm điểm quỹ đạo và hợp đồng nghiệm thu.',
      en: 'Formal proofs, deterministic graders, meta-verification, trajectory grading, and acceptance contracts.',
      ja: '形式検証、決定的グレーダー、メタ検証、軌跡評価、受け入れ契約。',
    },
    lessonIds: ['formal-verification', 'graders-meta-verification', 'agent-evals', 'spec-driven-engineering'],
  },
  {
    id: 'control',
    num: '03',
    color: 'orange',
    title: {
      vi: 'Cô lập & Điều khiển',
      en: 'Sandboxing & Control',
      ja: 'サンドボックスと制御',
    },
    description: {
      vi: 'MicroVM sandbox, nhà máy phần mềm 24/7, kỹ thuật harness và đồ thị điều khiển có giới hạn vòng lặp.',
      en: 'MicroVM sandboxes, 24/7 software factories, harness scaffolding, and bounded control graphs.',
      ja: 'MicroVM分離、24時間ソフトウェア工場、ハーネス設計、上限付き制御グラフ。',
    },
    lessonIds: ['agent-sandboxes', 'software-factories', 'harness-engineering', 'graph-loop-engineering'],
  },
  {
    id: 'compute',
    num: '04',
    color: 'violet',
    title: {
      vi: 'Tính toán & Huấn luyện',
      en: 'Compute, RL & Routing',
      ja: '推論計算・強化学習・ルーティング',
    },
    description: {
      vi: 'Mở rộng tính toán lúc suy luận, RLVR/GRPO/PRM, học liên tục sau triển khai và định tuyến mô hình.',
      en: 'Test-time compute scaling, RLVR/GRPO/PRM, post-deployment continual learning, and cost-aware routing.',
      ja: 'テスト時計算スケーリング、RLVR/GRPO/PRM、継続学習、モデルルーティング。',
    },
    lessonIds: ['test-time-compute', 'rlvr-grpo-prm', 'continual-learning', 'model-token-routing'],
  },
  {
    id: 'memory',
    num: '05',
    color: 'teal',
    title: {
      vi: 'Bộ nhớ & Ngữ cảnh',
      en: 'Memory, Context & Drift',
      ja: 'メモリ・コンテキスト・信頼性',
    },
    description: {
      vi: 'SKILL.md nạp dần, chắt lọc bộ nhớ từ trace, chống trôi mục tiêu tầm xa và nén ngữ cảnh như RAM.',
      en: 'Progressive SKILL.md playbooks, trace-mined memory, long-horizon drift control, and RAM-style compaction.',
      ja: '段階的SKILL.md、トレースからの蒸留、長期ドリフト防止、RAM的なコンテキスト圧縮。',
    },
    lessonIds: ['agent-skills', 'self-improving-memory', 'long-horizon-reliability', 'context-engineering'],
  },
];

export function getModuleById(id: string): ModuleDef {
  return MODULES.find((m) => m.id === id) ?? MODULES[0];
}
