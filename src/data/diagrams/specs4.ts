import type { DiagramSpec } from './schema';

export const DIAGRAMS_PART4: Record<string, DiagramSpec> = {
  // FIG. 16 — Agent Skills (SKILL.md)
  'agent-skills': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'state'],
    groups: [
      { id: 'lib', x: 22, y: 28, w: 204, h: 254, label: { vi: 'Thư viện skill', en: 'Skill library', ja: 'スキルライブラリ' }, tone: 'neutral' },
      { id: 'ctx', x: 274, y: 28, w: 332, h: 254, label: { vi: 'Cửa sổ ngữ cảnh', en: 'Context window', ja: 'コンテキスト窓' }, tone: 'blue' },
      { id: 'prog', x: 648, y: 28, w: 210, h: 254, label: { vi: 'Nạp dần', en: 'Progressive', ja: '段階的ロード' }, tone: 'green' },
    ],
    nodes: [
      { id: 'k1', shape: 'row', x: 38, y: 66, w: 172, h: 42, tone: 'neutral', label: { vi: 'SKILL.md · pdf reports', en: 'SKILL.md · pdf reports', ja: 'SKILL.md · pdf reports' } },
      { id: 'k2', shape: 'row', x: 38, y: 118, w: 172, h: 42, tone: 'primary', label: { vi: 'SKILL.md · deploys', en: 'SKILL.md · deploys', ja: 'SKILL.md · deploys' } },
      { id: 'k3', shape: 'row', x: 38, y: 170, w: 172, h: 42, tone: 'neutral', label: { vi: 'SKILL.md · data cleanup', en: 'SKILL.md · data cleanup', ja: 'SKILL.md · data cleanup' } },
      { id: 'k4', shape: 'row', x: 38, y: 222, w: 172, h: 42, tone: 'neutral', label: { vi: 'SKILL.md · incident', en: 'SKILL.md · incident', ja: 'SKILL.md · incident' } },

      { id: 'c_idx', shape: 'rect', x: 294, y: 66, w: 292, h: 52, tone: 'sand', label: { vi: 'system prompt + chỉ mục tên skill', en: 'system prompt + skill index', ja: 'system prompt + スキル索引' } },
      { id: 'c_load', shape: 'rect', x: 294, y: 134, w: 292, h: 66, tone: 'blue', label: { vi: 'đã nạp: deploys playbook', en: 'loaded: deploys playbook', ja: '読込済: deploys 手順書' }, sublabel: { vi: 'steps · checks · scripts', en: 'steps · checks · scripts', ja: '手順・検証・スクリプト' } },
      { id: 'c_disk', shape: 'rect', x: 294, y: 214, w: 292, h: 46, tone: 'neutral', dashed: true, label: { vi: 'các skill khác nằm yên trên đĩa', en: 'other skills stay on disk', ja: '他スキルはディスク上で待機' } },

      { id: 'p1', shape: 'rect', x: 668, y: 74, w: 170, h: 44, tone: 'neutral', label: { vi: '1. thấy tên & mô tả', en: '1. see names', ja: '1. 名前と概要を見る' } },
      { id: 'p2', shape: 'rect', x: 668, y: 140, w: 170, h: 44, tone: 'neutral', label: { vi: '2. nạp đúng 1 skill', en: '2. load one skill', ja: '2. 1スキルだけ読込' } },
      { id: 'p3', shape: 'rect', x: 668, y: 206, w: 170, h: 44, tone: 'neutral', label: { vi: '3. mở file phụ', en: '3. open its files', ja: '3. 補助ファイル参照' } },
    ],
    edges: [
      { id: 'e_load', d: 'M 210 139 L 294 166', tone: 'primary' },
      { id: 'e_p12', d: 'M 753 118 L 753 140', dashed: true, tone: 'ok' },
      { id: 'e_p23', d: 'M 753 184 L 753 206', dashed: true, tone: 'ok' },
    ],
    steps: [
      {
        activeNodes: ['k1', 'k2', 'k3', 'k4', 'c_idx', 'c_disk', 'p1'],
        dimNodes: ['c_load', 'p2', 'p3'],
        dimEdges: ['e_load'],
        spotlightIds: ['c_idx', 'p1'],
        hud: [{ label: { vi: 'Context', en: 'Overhead', ja: '初期負荷' }, value: { vi: 'Rất nhỏ (chỉ index)', en: 'Minimal (index only)', ja: '極小（索引のみ）' }, tone: 'ok' }],
      },
      {
        activeNodes: ['k2', 'c_idx', 'c_load', 'p2'],
        dimNodes: ['k1', 'k3', 'k4', 'p3'],
        activeEdges: ['e_load', 'e_p12'],
        spotlightIds: ['k2', 'c_load', 'p2'],
        packets: [{ edgeId: 'e_load', kind: 'req', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Đã nạp', en: 'Loaded', ja: '読込' }, value: { vi: 'deploys/SKILL.md', en: 'deploys/SKILL.md', ja: 'deploys/SKILL.md' }, tone: 'blue' }],
      },
      {
        activeNodes: ['c_load', 'p3'],
        dimNodes: ['k1', 'k3', 'k4'],
        activeEdges: ['e_p23'],
        spotlightIds: ['p3'],
        toneOverrides: { p3: 'orange' },
        packets: [{ edgeId: 'e_p23', kind: 'state', dur: 1.4 }],
        hud: [{ label: { vi: 'Theo nhu cầu', en: 'On demand', ja: '必要時' }, value: { vi: 'scripts/verify.sh', en: 'scripts/verify.sh', ja: 'scripts/verify.sh' }, tone: 'warn' }],
      },
      {
        activeNodes: ['k1', 'k2', 'k3', 'k4', 'c_idx', 'c_load', 'p1', 'p2', 'p3'],
        activeEdges: ['e_load', 'e_p12', 'e_p23'],
        toneOverrides: { p1: 'green', p2: 'green', p3: 'green', c_load: 'green' },
        hud: [{ label: { vi: 'Tái sử dụng', en: 'Reuse', ja: '再利用' }, value: { vi: 'Di động qua mọi repo', en: 'Portable folders', ja: '複数ツール間で共有' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 17 — Self-Improving Memory & Distillation
  'self-improving-memory': {
    viewBox: [880, 310],
    legendKeys: ['req', 'warn', 'ok', 'state'],
    groups: [
      { id: 'tr', x: 22, y: 50, w: 262, h: 230, label: { vi: 'Execution traces', en: 'Execution traces', ja: '実行トレース' }, tone: 'neutral' },
    ],
    nodes: [
      { id: 'r1', shape: 'row', x: 38, y: 84, w: 230, h: 38, tone: 'orange', label: { vi: 'run 104: retry 3 lần', en: 'run 104: retried 3x', ja: 'run 104: 3回再試行' } },
      { id: 'r2', shape: 'row', x: 38, y: 132, w: 230, h: 38, tone: 'red', label: { vi: 'run 105: mất ràng buộc', en: 'run 105: lost constraint', ja: 'run 105: 制約喪失' } },
      { id: 'r3', shape: 'row', x: 38, y: 180, w: 230, h: 38, tone: 'orange', label: { vi: 'run 106: sai tool', en: 'run 106: wrong tool', ja: 'run 106: ツール誤選択' } },
      { id: 'r4', shape: 'row', x: 38, y: 228, w: 230, h: 38, tone: 'green', label: { vi: 'run 107: đạt', en: 'run 107: passed', ja: 'run 107: 合格' } },

      { id: 'mine', shape: 'rect', x: 334, y: 120, w: 138, h: 86, tone: 'primary', label: { vi: 'Khai thác lỗi', en: 'Mine failures', ja: '失敗パターン抽出' } },
      { id: 'mem', shape: 'rect', x: 526, y: 66, w: 326, h: 84, tone: 'violet', label: { vi: 'Chính sách bộ nhớ (Memory Policy)', en: 'Memory Policy', ja: 'メモリ方針（Memory Policy）' }, sublabel: { vi: 'giữ ràng buộc & quyết định, bỏ tán gẫu', en: 'keep constraints & decisions, drop chatter', ja: '制約・決定を保持し雑談は破棄' } },
      { id: 'har', shape: 'rect', x: 526, y: 176, w: 326, h: 84, tone: 'green', label: { vi: 'Quy tắc Harness (Harness Rules)', en: 'Harness Rules', ja: 'ハーネス規約（Harness Rules）' }, sublabel: { vi: 'kiểm tra kết quả tool trước khi thử lại', en: 'check the tool result before retrying', ja: '再試行前にツール結果を必ず確認' } },
    ],
    edges: [
      { id: 'e1', d: 'M 268 103 L 334 148' },
      { id: 'e2', d: 'M 268 151 L 334 162' },
      { id: 'e3', d: 'M 268 199 L 334 176' },
      { id: 'em', d: 'M 472 146 L 526 108', tone: 'violet' },
      { id: 'eh', d: 'M 472 180 L 526 218', tone: 'ok' },
      { id: 'e_fb', d: 'M 688 66 L 688 28 L 152 28 L 152 50', dashed: true, tone: 'ok', label: { vi: 'quy tắc chắt lọc nuôi lượt chạy sau (nếu eval tăng)', en: 'distilled rules feed the next runs (gated by eval)', ja: '蒸留ルールを次回以降へ反映（評価通過後）' }, labelX: 420, labelY: 22 },
    ],
    steps: [
      {
        activeNodes: ['r1', 'r2', 'r3', 'r4'],
        dimNodes: ['mine', 'mem', 'har'],
        dimEdges: ['em', 'eh', 'e_fb'],
        spotlightIds: ['r1', 'r2', 'r3'],
        hud: [{ label: { vi: 'Tín hiệu', en: 'Signal', ja: '信号' }, value: { vi: '3 ca lỗi trong log', en: '3 trace failures', ja: '3件の失敗記録' }, tone: 'warn' }],
      },
      {
        activeNodes: ['r1', 'r2', 'r3', 'mine'],
        dimNodes: ['mem', 'har'],
        activeEdges: ['e1', 'e2', 'e3'],
        dimEdges: ['e_fb'],
        spotlightIds: ['mine'],
        packets: [{ edgeId: 'e1', kind: 'warn', dur: 1.5 }, { edgeId: 'e2', kind: 'fail', dur: 1.6, delay: 0.2 }, { edgeId: 'e3', kind: 'warn', dur: 1.7, delay: 0.4 }],
        hud: [{ label: { vi: 'Khai thác', en: 'Mining', ja: '分析' }, value: { vi: 'Gom nguyên nhân gốc', en: 'Cluster root causes', ja: '根本原因抽出' }, tone: 'blue' }],
      },
      {
        activeNodes: ['mine', 'mem', 'har'],
        activeEdges: ['em', 'eh'],
        dimEdges: ['e_fb'],
        spotlightIds: ['mem', 'har'],
        packets: [{ edgeId: 'em', kind: 'state', dur: 1.5 }, { edgeId: 'eh', kind: 'ok', dur: 1.5, delay: 0.3 }],
        hud: [{ label: { vi: 'Chắt lọc', en: 'Distilled', ja: '蒸留' }, value: { vi: '2 quy tắc ngắn gọn', en: '2 crisp rules', ja: '簡潔な2ルール' }, tone: 'violet' }],
      },
      {
        activeNodes: ['mem', 'har', 'r4'],
        activeEdges: ['e_fb'],
        spotlightIds: ['r4'],
        packets: [{ edgeId: 'e_fb', kind: 'ok', count: 2, dur: 2.3 }],
        hud: [{ label: { vi: 'Eval gate', en: 'Eval gate', ja: '評価ゲート' }, value: { vi: 'Cải thiện → áp dụng', en: 'Improved → ship', ja: '改善確認・採用' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 18 — Long-Horizon Reliability
  'long-horizon-reliability': {
    viewBox: [880, 310],
    legendKeys: ['ok', 'state', 'fail'],
    groups: [
      { id: 'run', x: 24, y: 26, w: 832, h: 256, label: { vi: 'Lượt chạy tự động nhiều giờ', en: 'Multi-hour autonomous run', ja: '数時間に及ぶ自律実行' }, tone: 'neutral' },
    ],
    nodes: [
      { id: 'cp1', shape: 'checkpoint', x: 326, y: 74, w: 30, h: 30, tone: 'primary', label: { vi: 'checkpoint: nhắc mục tiêu', en: 'checkpoint: restate goal', ja: 'CP: 目標再確認' } },
      { id: 'cp2', shape: 'checkpoint', x: 564, y: 74, w: 30, h: 30, tone: 'primary', label: { vi: 'checkpoint: xác minh thật', en: 'checkpoint: verify state', ja: 'CP: 実状態検証' } },
    ],
    edges: [
      { id: 'drop1', d: 'M 341 124 L 341 104', dashed: true, tone: 'primary' },
      { id: 'drop2', d: 'M 579 180 L 579 104', dashed: true, tone: 'primary' },
    ],
    overlays: [
      {
        type: 'drift',
        goalPath: 'M 70 89 L 810 89',
        driftPath: 'M 70 89 L 195 103 L 341 124 L 460 150 L 579 180 L 690 212 L 785 244',
        recoveredPath: 'M 70 89 L 195 103 L 341 124 L 365 92 L 460 100 L 579 112 L 605 90 L 690 94 L 785 92',
        points: [
          { x: 70, y: 89, tone: 'ok' },
          { x: 195, y: 103, tone: 'warn' },
          { x: 341, y: 124, tone: 'warn' },
          { x: 460, y: 150, tone: 'fail' },
          { x: 579, y: 180, tone: 'fail' },
          { x: 690, y: 212, tone: 'fail' },
          { x: 785, y: 244, tone: 'fail' },
        ],
        recoveredPoints: [
          { x: 70, y: 89, tone: 'ok' },
          { x: 195, y: 103, tone: 'blue' },
          { x: 341, y: 124, tone: 'blue' },
          { x: 365, y: 92, tone: 'ok' },
          { x: 460, y: 100, tone: 'blue' },
          { x: 579, y: 112, tone: 'blue' },
          { x: 605, y: 90, tone: 'ok' },
          { x: 690, y: 94, tone: 'ok' },
          { x: 785, y: 92, tone: 'ok' },
        ],
        labels: [
          { x: 804, y: 80, text: { vi: 'goal gốc', en: 'goal', ja: '本来の目標' }, tone: 'ok', anchor: 'end' },
          { x: 495, y: 170, text: { vi: 'trôi mục tiêu', en: 'goal drift', ja: '目標ドリフト' }, tone: 'fail', anchor: 'end' },
          { x: 785, y: 264, text: { vi: 'thất bại im lặng', en: 'silent failure', ja: 'サイレント失敗' }, tone: 'fail', anchor: 'end' },
        ],
      },
    ],
    steps: [
      {
        dimNodes: ['cp1', 'cp2'],
        dimEdges: ['drop1', 'drop2'],
        hud: [{ label: { vi: 'Tình trạng', en: 'Trend', ja: '傾向' }, value: { vi: 'Lỗi nhỏ cộng dồn', en: 'Errors compound', ja: '誤差が複利累積' }, tone: 'warn' }],
      },
      {
        activeNodes: ['cp1'],
        activeEdges: ['drop1'],
        spotlightIds: ['cp1'],
        showRecovered: true,
        packets: [{ edgeId: 'drop1', kind: 'state', dur: 1.4 }],
        hud: [{ label: { vi: 'Checkpoint 1', en: 'Checkpoint 1', ja: 'CP 1' }, value: { vi: 'Nhắc lại goal gốc', en: 'Goal restated', ja: '目標を再注入' }, tone: 'blue' }],
      },
      {
        dimNodes: ['cp1', 'cp2'],
        dimEdges: ['drop1', 'drop2'],
        showRecovered: false,
        hud: [{ label: { vi: 'Không kiểm chứng', en: 'Unverified', ja: '未検証時' }, value: { vi: 'Silent failure ở cuối', en: 'Silent failure!', ja: 'サイレント障害!' }, tone: 'fail' }],
      },
      {
        activeNodes: ['cp1', 'cp2'],
        activeEdges: ['drop1', 'drop2'],
        spotlightIds: ['cp2'],
        showRecovered: true,
        packets: [{ edgeId: 'drop2', kind: 'ok', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Kết quả', en: 'Outcome', ja: '結果' }, value: { vi: 'Bám sát mục tiêu', en: 'Held on target', ja: '軌道維持完了' }, tone: 'ok' }],
      },
    ],
    scenario: {
      labelNormal: { vi: 'Bật checkpoint', en: 'With checkpoints', ja: 'CP有効を表示' },
      labelAlt: { vi: 'Tắt checkpoint', en: 'Without checkpoints', ja: 'CP無効を表示' },
      altStepPatch: {
        0: { showRecovered: true, activeNodes: ['cp1', 'cp2'], activeEdges: ['drop1', 'drop2'] },
        1: { showRecovered: false },
        2: { showRecovered: true, activeNodes: ['cp1', 'cp2'], activeEdges: ['drop1', 'drop2'] },
        3: { showRecovered: false },
      },
    },
  },

  // FIG. 19 — Context Engineering & Compaction
  'context-engineering': {
    viewBox: [880, 310],
    legendKeys: ['req', 'state', 'warn', 'ok'],
    groups: [
      { id: 'ram', x: 24, y: 28, w: 530, h: 254, label: { vi: 'Ngữ cảnh như RAM (hạn chế & đắt đỏ)', en: 'Context as RAM', ja: 'RAMとしてのコンテキスト窓' }, tone: 'neutral' },
      { id: 'disk', x: 616, y: 58, w: 240, h: 194, label: { vi: 'Kho lưu ngoài (Outside Store)', en: 'Outside store', ja: '外部ストア（ディスク）' }, tone: 'blue' },
    ],
    nodes: [
      { id: 'pre', shape: 'row', x: 44, y: 66, w: 490, h: 36, tone: 'blue', label: { vi: 'cached prefix: system + tools', en: 'cached prefix: system + tools', ja: '先頭キャッシュ: system + tools' }, badge: { vi: 'prefix cache', en: 'prefix cache', ja: 'cache hit' }, badgeTone: 'primary' },
      { id: 'con', shape: 'row', x: 44, y: 110, w: 490, h: 36, tone: 'violet', label: { vi: 'constraints: bắt buộc giữ nguyên', en: 'constraints: must keep', ja: '制約条件: 必ず保持' }, badge: { vi: 'lossless', en: 'lossless', ja: '無損失' }, badgeTone: 'violet' },
      { id: 'old', shape: 'row', x: 44, y: 154, w: 490, h: 36, tone: 'orange', dashed: true, label: { vi: 'old tool output (15k tokens)', en: 'old tool output (15k tokens)', ja: '古いツール出力 (15k tokens)' }, badge: { vi: 'evict', en: 'evict', ja: '退避' }, badgeTone: 'red' },
      { id: 'rec', shape: 'row', x: 44, y: 198, w: 490, h: 34, tone: 'green', label: { vi: 'recent turns', en: 'recent turns', ja: '直近の会話ターン' }, badge: { vi: 'keep', en: 'keep', ja: '保持' }, badgeTone: 'green' },
      { id: 'cmp', shape: 'row', x: 44, y: 238, w: 490, h: 34, tone: 'sand', label: { vi: 'compacted summary', en: 'compacted summary', ja: '圧縮された履歴要約' }, badge: { vi: 'keep', en: 'keep', ja: '保持' }, badgeTone: 'sand' },

      { id: 'ev', shape: 'rect', x: 638, y: 102, w: 196, h: 56, tone: 'neutral', label: { vi: 'evicted outputs', en: 'evicted outputs', ja: '退避された出力' } },
      { id: 'files', shape: 'rect', x: 638, y: 174, w: 196, h: 56, tone: 'green', label: { vi: 'files, lấy lại được', en: 'files, retrievable', ja: '再取得可能ファイル' } },
    ],
    edges: [
      { id: 'e_ev', d: 'M 534 172 L 638 130', dashed: true, tone: 'warn', label: { vi: 'evict', en: 'evict', ja: '退避' }, labelX: 586, labelY: 140 },
      { id: 'e_get', d: 'M 638 202 L 534 214', dashed: true, tone: 'ok', label: { vi: 'fetch', en: 'fetch', ja: '再取得' }, labelX: 586, labelY: 222 },
    ],
    steps: [
      {
        activeNodes: ['pre'],
        dimNodes: ['con', 'old', 'rec', 'cmp', 'ev', 'files'],
        dimEdges: ['e_ev', 'e_get'],
        spotlightIds: ['pre'],
        hud: [{ label: { vi: 'Cache', en: 'Cache', ja: 'キャッシュ' }, value: { vi: 'Hit 85% prefix', en: 'Hit 85% prefix', ja: '先頭85%再利用' }, tone: 'blue' }],
      },
      {
        activeNodes: ['pre', 'con'],
        dimNodes: ['old', 'ev', 'files'],
        dimEdges: ['e_ev', 'e_get'],
        spotlightIds: ['con'],
        hud: [{ label: { vi: 'Ràng buộc', en: 'Constraints', ja: '制約保護' }, value: { vi: 'Nguyên văn (lossless)', en: 'Lossless verbatim', ja: '原文のまま保持' }, tone: 'violet' }],
      },
      {
        activeNodes: ['old', 'ev', 'files'],
        activeEdges: ['e_ev', 'e_get'],
        spotlightIds: ['old', 'ev'],
        packets: [{ edgeId: 'e_ev', kind: 'warn', count: 2, dur: 1.7 }],
        hud: [{ label: { vi: 'Eviction', en: 'Eviction', ja: '退避' }, value: { vi: '-15k token rác', en: '-15k stale tokens', ja: '-15k トークン削減' }, tone: 'warn' }],
      },
      {
        activeNodes: ['pre', 'con', 'rec', 'cmp', 'files'],
        activeEdges: ['e_get'],
        spotlightIds: ['rec', 'cmp'],
        packets: [{ edgeId: 'e_get', kind: 'ok', dur: 1.6 }],
        hud: [{ label: { vi: 'RAM còn lại', en: 'Context free', ja: '空き容量' }, value: { vi: 'Thoáng & sắc nét', en: 'Lean & high signal', ja: '高密度で快適' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 20 — Model & Token Routing
  'model-token-routing': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'warn', 'fail'],
    groups: [],
    nodes: [
      { id: 'in', shape: 'rect', x: 24, y: 118, w: 132, h: 74, tone: 'primary', label: { vi: 'Yêu cầu đến', en: 'Incoming requests', ja: '受信リクエスト' } },
      { id: 'router', shape: 'diamond', x: 194, y: 88, w: 148, h: 134, tone: 'neutral', label: { vi: 'Router', en: 'Router', ja: 'ルーター' }, sublabel: { vi: 'độ khó / rủi ro', en: 'difficulty', ja: '難易度・リスク' } },

      { id: 'm1', shape: 'rect', x: 438, y: 42, w: 224, h: 56, tone: 'green', label: { vi: 'Fast cheap model', en: 'Fast cheap model', ja: '高速・安価モデル' } },
      { id: 'm2', shape: 'rect', x: 438, y: 126, w: 224, h: 56, tone: 'blue', label: { vi: 'Mid model', en: 'Mid model', ja: '中量バランスモデル' } },
      { id: 'm3', shape: 'rect', x: 438, y: 210, w: 224, h: 56, tone: 'primary', label: { vi: 'Frontier model', en: 'Frontier model', ja: 'フロンティアモデル' } },

      { id: 'o1', shape: 'rect', x: 706, y: 42, w: 150, h: 56, tone: 'neutral', label: { vi: 'chi phí thấp', en: 'low cost', ja: '低コスト' } },
      { id: 'o2', shape: 'rect', x: 706, y: 126, w: 150, h: 56, tone: 'neutral', label: { vi: 'cân bằng', en: 'balanced', ja: 'バランス' } },
      { id: 'o3', shape: 'rect', x: 706, y: 210, w: 150, h: 56, tone: 'green', label: { vi: 'chính xác cao', en: 'high accuracy', ja: '高精度' } },
    ],
    edges: [
      { id: 'e_in', d: 'M 156 155 L 194 155' },
      { id: 'r_easy', d: 'M 342 134 C 386 134, 386 70, 438 70', tone: 'ok', label: { vi: 'dễ, nhiều', en: 'easy, high vol', ja: '易・大量' }, labelX: 392, labelY: 60 },
      { id: 'r_mid', d: 'M 342 155 L 438 155', tone: 'primary', label: { vi: 'vừa', en: 'medium', ja: '中難度' }, labelX: 390, labelY: 146 },
      { id: 'r_hard', d: 'M 342 176 C 386 176, 386 238, 438 238', tone: 'violet', label: { vi: 'phán đoán khó', en: 'hard judgment', ja: '難・高リスク' }, labelX: 388, labelY: 256 },
      { id: 'm1o', d: 'M 662 70 L 706 70', tone: 'ok' },
      { id: 'm2o', d: 'M 662 154 L 706 154', tone: 'primary' },
      { id: 'm3o', d: 'M 662 238 L 706 238', tone: 'ok' },
      { id: 'fb', d: 'M 550 98 L 550 210', dashed: true, tone: 'warn', label: { vi: 'fallback nếu trượt check', en: 'fallback on fail', ja: '失敗時は昇格' }, labelX: 558, labelY: 118, labelAnchor: 'start' },
    ],
    steps: [
      {
        activeNodes: ['in', 'router'],
        dimNodes: ['m1', 'm2', 'm3', 'o1', 'o2', 'o3'],
        activeEdges: ['e_in'],
        dimEdges: ['fb'],
        spotlightIds: ['router'],
        packets: [{ edgeId: 'e_in', kind: 'req', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Quyết định', en: 'Policy', ja: '方針' }, value: { vi: 'Theo độ khó & rủi ro', en: 'Difficulty + risk', ja: '難易度とリスク' }, tone: 'blue' }],
      },
      {
        activeNodes: ['router', 'm1', 'm2', 'm3', 'o1', 'o2', 'o3'],
        activeEdges: ['r_easy', 'r_mid', 'r_hard', 'm1o', 'm2o', 'm3o'],
        dimEdges: ['fb'],
        packets: [
          { edgeId: 'r_easy', kind: 'ok', count: 2, dur: 1.4 },
          { edgeId: 'r_mid', kind: 'req', dur: 1.7, delay: 0.2 },
          { edgeId: 'r_hard', kind: 'state', dur: 2.0, delay: 0.3 },
        ],
        hud: [
          { label: { vi: 'Lưu lượng rẻ', en: 'Cheap share', ja: '軽量比率' }, value: { vi: '~75% volume', en: '~75% volume', ja: '約75%' }, tone: 'ok' },
          { label: { vi: 'Tiết kiệm', en: 'Savings', ja: '削減' }, value: { vi: '-60% cost', en: '-60% cost', ja: '-60% 費用' }, tone: 'blue' },
        ],
      },
      {
        activeNodes: ['m1', 'm3'],
        activeEdges: ['fb'],
        spotlightIds: ['m1'],
        toneOverrides: { m1: 'orange' },
        packets: [{ edgeId: 'fb', kind: 'fail', count: 2, dur: 1.6 }],
        hud: [{ label: { vi: 'Cảnh báo', en: 'Gotcha', ja: '注意' }, value: { vi: 'Retry rẻ = đắt hơn!', en: 'Retries eat savings', ja: '再試行過多に注意' }, tone: 'warn' }],
      },
      {
        activeNodes: ['m1', 'm3', 'o3'],
        activeEdges: ['fb', 'm3o'],
        spotlightIds: ['m3', 'o3'],
        toneOverrides: { m1: 'sand', m3: 'green' },
        packets: [{ edgeId: 'fb', kind: 'warn', dur: 1.5 }, { edgeId: 'm3o', kind: 'ok', dur: 1.4, delay: 0.4 }],
        hud: [{ label: { vi: 'Cascade', en: 'Cascade', ja: '昇格完了' }, value: { vi: 'Rẻ trước → Frontier dự phòng', en: 'Cheap + Frontier net', ja: '安価＋上位保証' }, tone: 'ok' }],
      },
    ],
    scenario: {
      labelNormal: { vi: 'Tình huống fallback', en: 'Trigger fallback', ja: '昇格テスト' },
      labelAlt: { vi: 'Xem luồng chuẩn', en: 'Normal flow', ja: '通常フロー' },
      altStepPatch: {
        1: {
          toneOverrides: { m1: 'red', m3: 'green' },
          activeEdges: ['r_easy', 'fb', 'm3o'],
          packets: [
            { edgeId: 'r_easy', kind: 'fail', dur: 1.4 },
            { edgeId: 'fb', kind: 'warn', count: 2, dur: 1.5, delay: 0.3 },
            { edgeId: 'm3o', kind: 'ok', dur: 1.4, delay: 0.6 },
          ],
          hud: [{ label: { vi: 'Fallback', en: 'Escalated', ja: '昇格' }, value: { vi: 'Cheap trượt → Frontier', en: 'Cheap failed → Frontier', ja: '軽量失敗 → 上位へ' }, tone: 'warn' }],
        },
      },
    },
  },
};
