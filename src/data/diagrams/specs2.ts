import type { DiagramSpec } from './schema';

export const DIAGRAMS_PART2: Record<string, DiagramSpec> = {
  // FIG. 06 — Cross-Session & A2A Coordination
  'cross-session-a2a': {
    viewBox: [880, 310],
    legendKeys: ['req', 'state', 'ok', 'control'],
    groups: [
      { id: 'sa', x: 22, y: 34, w: 204, h: 174, label: { vi: 'Phiên A: laptop', en: 'Session A: laptop', ja: 'セッションA: ノートPC' }, tone: 'blue' },
      { id: 'board', x: 274, y: 34, w: 332, h: 196, label: { vi: 'Bảng tác vụ chung', en: 'Shared task board', ja: '共有タスクボード' }, tone: 'neutral' },
      { id: 'sb', x: 654, y: 34, w: 204, h: 174, label: { vi: 'Phiên B: cloud, sau đó', en: 'Session B: cloud, later', ja: 'セッションB: クラウド（後日）' }, tone: 'green' },
    ],
    nodes: [
      { id: 'a1', shape: 'rect', x: 38, y: 74, w: 172, h: 48, tone: 'neutral', label: { vi: 'Agent A lập kế hoạch', en: 'Agent A plans', ja: 'Agent Aが計画' } },
      { id: 'a2', shape: 'rect', x: 38, y: 136, w: 172, h: 48, tone: 'blue', label: { vi: 'Ghi chú bàn giao', en: 'Writes handoff note', ja: '引き継ぎメモを作成' } },

      { id: 'r1', shape: 'row', x: 290, y: 66, w: 300, h: 34, tone: 'green', label: { vi: 'handoff: schema done', en: 'handoff: schema done', ja: 'handoff: schema done' }, badge: { vi: 'from A', en: 'from A', ja: 'from A' }, badgeTone: 'green' },
      { id: 'r2', shape: 'row', x: 290, y: 108, w: 300, h: 34, tone: 'primary', label: { vi: 'task: migrate API', en: 'task: migrate API', ja: 'task: migrate API' }, badge: { vi: 'claimed B', en: 'claimed B', ja: 'claimed B' }, badgeTone: 'primary' },
      { id: 'r3', shape: 'row', x: 290, y: 150, w: 300, h: 34, tone: 'neutral', label: { vi: 'task: write tests', en: 'task: write tests', ja: 'task: write tests' }, badge: { vi: 'open', en: 'open', ja: 'open' }, badgeTone: 'neutral' },
      { id: 'r4', shape: 'row', x: 290, y: 190, w: 300, h: 30, tone: 'violet', label: { vi: 'artifact: api_v2.diff', en: 'artifact: api_v2.diff', ja: 'artifact: api_v2.diff' }, badge: { vi: 'linked', en: 'linked', ja: 'linked' }, badgeTone: 'violet' },

      { id: 'b1', shape: 'rect', x: 670, y: 74, w: 172, h: 48, tone: 'green', label: { vi: 'Agent B thức dậy', en: 'Agent B wakes', ja: 'Agent Bが起動' } },
      { id: 'b2', shape: 'rect', x: 670, y: 136, w: 172, h: 48, tone: 'neutral', label: { vi: 'Đọc bảng & làm tiếp', en: 'Reads board, continues', ja: 'ボードを読み続行' } },
    ],
    edges: [
      { id: 'e_post', d: 'M 226 118 L 274 118', label: { vi: 'post', en: 'post', ja: '投稿' }, labelX: 250, labelY: 108 },
      { id: 'e_claim', d: 'M 606 118 L 654 118', label: { vi: 'claim', en: 'claim', ja: '取得' }, labelX: 630, labelY: 108 },
      { id: 'e_a2a', d: 'M 124 208 L 124 270 L 756 270 L 756 208', dashed: true, tone: 'warn', label: { vi: 'tin nhắn A2A: trigger từ xa', en: 'A2A message: remote trigger', ja: 'A2Aメッセージ: 遠隔トリガー' }, labelX: 440, labelY: 262 },
    ],
    steps: [
      {
        activeNodes: ['a1', 'a2', 'r1', 'r4'],
        dimNodes: ['b1', 'b2'],
        activeEdges: ['e_post'],
        dimEdges: ['e_claim', 'e_a2a'],
        spotlightIds: ['a2'],
        badgeOverrides: { r2: { text: { vi: 'open', en: 'open', ja: 'open' }, tone: 'neutral' } },
        toneOverrides: { r2: 'neutral' },
        packets: [{ edgeId: 'e_post', kind: 'req', count: 2, dur: 1.7 }],
        hud: [{ label: { vi: 'Phiên', en: 'Session', ja: 'セッション' }, value: { vi: 'A ghi bàn giao', en: 'A posts handoff', ja: 'A 引き継ぎ記録' }, tone: 'blue' }],
      },
      {
        activeNodes: ['r1', 'r2', 'r3', 'r4'],
        dimNodes: ['a1', 'a2', 'b1', 'b2'],
        spotlightIds: ['r1', 'r4'],
        badgeOverrides: { r2: { text: { vi: 'open', en: 'open', ja: 'open' }, tone: 'neutral' } },
        toneOverrides: { r2: 'neutral' },
        hud: [{ label: { vi: 'Bộ nhớ', en: 'State', ja: '状態' }, value: { vi: 'Lưu bền ngoài phiên', en: 'Persisted offline', ja: '永続保持中' }, tone: 'violet' }],
      },
      {
        activeNodes: ['a2', 'b1'],
        activeEdges: ['e_a2a'],
        spotlightIds: ['b1'],
        packets: [{ edgeId: 'e_a2a', kind: 'control', count: 2, dur: 2.3 }],
        hud: [{ label: { vi: 'Giao thức', en: 'Protocol', ja: '通信' }, value: { vi: 'A2A bất đồng bộ', en: 'Async A2A trigger', ja: '非同期A2A起動' }, tone: 'warn' }],
      },
      {
        activeNodes: ['r2', 'r4', 'b1', 'b2'],
        activeEdges: ['e_claim'],
        spotlightIds: ['r2', 'b2'],
        packets: [{ edgeId: 'e_claim', kind: 'ok', count: 2, dur: 1.6 }],
        hud: [{ label: { vi: 'Trạng thái', en: 'Status', ja: '状態' }, value: { vi: 'B đã nhận migrate API', en: 'B claimed migrate API', ja: 'B が続行開始' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 07 — Agent Sandboxes
  'agent-sandboxes': {
    viewBox: [880, 310],
    legendKeys: ['req', 'warn', 'ok', 'fail'],
    groups: [
      { id: 'vm', x: 204, y: 28, w: 400, h: 252, label: { vi: 'Sandbox dùng một lần', en: 'Ephemeral sandbox', ja: '使い捨てサンドボックス' }, sublabel: { vi: 'Firecracker, E2B, Modal', en: 'Firecracker, E2B, Modal', ja: 'Firecracker・E2B・Modal' }, tone: 'blue' },
      { id: 'snap', x: 648, y: 28, w: 208, h: 252, label: { vi: 'Snapshot / Rollback', en: 'Snapshot / Rollback', ja: 'スナップショット復元' }, tone: 'green' },
    ],
    nodes: [
      { id: 'agent', shape: 'rect', x: 22, y: 112, w: 146, h: 80, tone: 'primary', label: { vi: 'Agent viết', en: 'Agent writes', ja: 'エージェント' }, sublabel: { vi: 'code + tools', en: 'code + tools', ja: 'コード + ツール' } },
      { id: 'code', shape: 'rect', x: 222, y: 66, w: 174, h: 58, tone: 'primary', label: { vi: 'Code chạy tại đây', en: 'Arbitrary code runs', ja: '任意コードを実行' } },
      { id: 'tools', shape: 'rect', x: 410, y: 66, w: 176, h: 58, tone: 'neutral', label: { vi: 'Thực thi tool call', en: 'Tool calls execute', ja: 'ツール呼び出し実行' } },
      { id: 'fs', shape: 'rect', x: 222, y: 138, w: 174, h: 58, tone: 'neutral', label: { vi: 'Filesystem cô lập', en: 'Filesystem: isolated', ja: '隔離FSコピー' } },
      { id: 'net', shape: 'rect', x: 410, y: 138, w: 176, h: 58, tone: 'neutral', label: { vi: 'Mạng: chỉ allowlist', en: 'Network: allowlist', ja: '通信: 許可リストのみ' } },
      { id: 'nohost', shape: 'rect', x: 222, y: 212, w: 364, h: 48, tone: 'violet', label: { vi: 'Không secret host · không tiến trình host', en: 'No host secrets, no host processes', ja: 'ホスト機密なし・ホストプロセスなし' } },

      { id: 's_clean', shape: 'rect', x: 668, y: 66, w: 168, h: 48, tone: 'green', label: { vi: 'snapshot: clean', en: 'snapshot: clean', ja: 'snapshot: clean' } },
      { id: 's_break', shape: 'rect', x: 668, y: 134, w: 168, h: 48, tone: 'red', label: { vi: 'lượt chạy làm hỏng', en: 'run breaks state', ja: '実行で状態破損' } },
      { id: 's_roll', shape: 'rect', x: 668, y: 204, w: 168, h: 48, tone: 'green', label: { vi: 'rollback về sạch', en: 'rollback to clean', ja: 'クリーン状態へ復元' } },
    ],
    edges: [
      { id: 'e_in', d: 'M 168 152 L 204 152' },
      { id: 'e_out', d: 'M 604 152 L 648 152' },
      { id: 'e_sb1', d: 'M 752 114 L 752 134', dashed: true, tone: 'fail' },
      { id: 'e_sb2', d: 'M 752 182 L 752 204', dashed: true, tone: 'ok' },
    ],
    steps: [
      {
        activeNodes: ['agent', 'code', 'tools'],
        dimNodes: ['s_clean', 's_break', 's_roll'],
        activeEdges: ['e_in'],
        spotlightIds: ['agent'],
        packets: [{ edgeId: 'e_in', kind: 'warn', count: 2, dur: 1.6 }],
        hud: [{ label: { vi: 'Đầu vào', en: 'Input', ja: '入力' }, value: { vi: 'Code không tin cậy', en: 'Untrusted code', ja: '非信頼コード' }, tone: 'warn' }],
      },
      {
        activeNodes: ['code', 'tools', 'fs', 'net', 'nohost'],
        dimNodes: ['s_break', 's_roll'],
        spotlightIds: ['fs', 'net', 'nohost'],
        hud: [{ label: { vi: 'Ranh giới', en: 'Boundary', ja: '隔離' }, value: { vi: 'Kernel riêng (microVM)', en: 'Dedicated kernel', ja: '独立カーネル境界' }, tone: 'blue' }],
      },
      {
        activeNodes: ['code', 's_break'],
        activeEdges: ['e_out', 'e_sb1'],
        spotlightIds: ['s_break'],
        toneOverrides: { code: 'red' },
        packets: [
          { edgeId: 'e_out', kind: 'fail', dur: 1.5 },
          { edgeId: 'e_sb1', kind: 'fail', dur: 1.2, delay: 0.3 },
        ],
        hud: [{ label: { vi: 'Cảnh báo', en: 'Alert', ja: '警告' }, value: { vi: 'Hỏng FS / dependency', en: 'State corrupted', ja: '環境破損検知' }, tone: 'fail' }],
      },
      {
        activeNodes: ['s_clean', 's_roll'],
        activeEdges: ['e_sb2'],
        spotlightIds: ['s_roll'],
        toneOverrides: { code: 'green', fs: 'green' },
        packets: [{ edgeId: 'e_sb2', kind: 'ok', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Khôi phục', en: 'Restore', ja: '復元' }, value: { vi: 'Rollback < 1s', en: 'Clean snapshot < 1s', ja: '1秒未満で復元' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 08 — Test-Time Compute Scaling
  'test-time-compute': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'state'],
    groups: [
      { id: 'par', x: 184, y: 28, w: 180, h: 254, label: { vi: 'Lấy mẫu song song', en: 'Parallel samples', ja: '並列サンプリング' }, tone: 'blue', dashed: true },
      { id: 'loopg', x: 658, y: 28, w: 202, h: 254, label: { vi: 'Suy luận lặp', en: 'Looped reasoning', ja: '反復推論' }, sublabel: { vi: 'cùng trọng số', en: 'same weights', ja: '同一重み' }, tone: 'violet', dashed: true },
    ],
    nodes: [
      { id: 'prob', shape: 'rect', x: 22, y: 118, w: 128, h: 72, tone: 'primary', label: { vi: 'Bài toán khó', en: 'Hard problem', ja: '難問' } },
      { id: 'a1', shape: 'rect', x: 202, y: 60, w: 144, h: 40, tone: 'neutral', label: { vi: 'attempt 1', en: 'attempt 1', ja: 'attempt 1' } },
      { id: 'a2', shape: 'rect', x: 202, y: 112, w: 144, h: 40, tone: 'primary', label: { vi: 'attempt 2', en: 'attempt 2', ja: 'attempt 2' } },
      { id: 'a3', shape: 'rect', x: 202, y: 164, w: 144, h: 40, tone: 'neutral', label: { vi: 'attempt 3', en: 'attempt 3', ja: 'attempt 3' } },
      { id: 'a4', shape: 'rect', x: 202, y: 216, w: 144, h: 40, tone: 'neutral', label: { vi: 'attempt 4', en: 'attempt 4', ja: 'attempt 4' } },

      { id: 'ver', shape: 'diamond', x: 392, y: 94, w: 128, h: 122, tone: 'neutral', label: { vi: 'Verifier', en: 'Verifier', ja: '検証器' }, sublabel: { vi: 'xếp hạng', en: 'reranks', ja: '再ランク' } },
      { id: 'best', shape: 'rect', x: 540, y: 122, w: 98, h: 66, tone: 'green', label: { vi: 'Lời giải tốt nhất', en: 'Best attempt', ja: '最良解' } },

      { id: 's1', shape: 'rect', x: 678, y: 78, w: 72, h: 48, tone: 'neutral', label: { vi: 'step 1', en: 'step 1', ja: 'step 1' } },
      { id: 's2', shape: 'rect', x: 770, y: 78, w: 72, h: 48, tone: 'neutral', label: { vi: 'step 2', en: 'step 2', ja: 'step 2' } },
      { id: 's3', shape: 'rect', x: 678, y: 166, w: 72, h: 48, tone: 'neutral', label: { vi: 'step 3', en: 'step 3', ja: 'step 3' } },
      { id: 's4', shape: 'rect', x: 770, y: 166, w: 72, h: 48, tone: 'neutral', label: { vi: 'step 4', en: 'step 4', ja: 'step 4' } },
    ],
    edges: [
      { id: 'p1', d: 'M 150 134 C 176 134, 176 80, 202 80' },
      { id: 'p2', d: 'M 150 146 L 202 132' },
      { id: 'p3', d: 'M 150 160 L 202 184' },
      { id: 'p4', d: 'M 150 174 C 176 174, 176 236, 202 236' },
      { id: 'v1', d: 'M 346 80 L 392 132' },
      { id: 'v2', d: 'M 346 132 L 392 148' },
      { id: 'v3', d: 'M 346 184 L 392 162' },
      { id: 'v4', d: 'M 346 236 L 392 178' },
      { id: 'vb', d: 'M 520 155 L 540 155', tone: 'ok' },
      { id: 'l12', d: 'M 750 102 L 770 102' },
      { id: 'l24', d: 'M 806 126 L 806 166' },
      { id: 'l43', d: 'M 770 190 L 750 190' },
      { id: 'l31', d: 'M 714 166 L 714 126', dashed: true, tone: 'violet' },
    ],
    steps: [
      {
        activeNodes: ['prob'],
        dimNodes: ['ver', 'best', 's1', 's2', 's3', 's4'],
        spotlightIds: ['prob'],
        hud: [{ label: { vi: 'Đòn bẩy', en: 'Lever', ja: '戦略' }, value: { vi: 'Chi thêm compute', en: 'Inference budget', ja: '推論時予算配分' }, tone: 'blue' }],
      },
      {
        activeNodes: ['prob', 'a1', 'a2', 'a3', 'a4'],
        dimNodes: ['best', 's1', 's2', 's3', 's4'],
        activeEdges: ['p1', 'p2', 'p3', 'p4'],
        spotlightIds: ['a1', 'a2', 'a3', 'a4'],
        packets: [
          { edgeId: 'p1', kind: 'req', dur: 1.6 },
          { edgeId: 'p2', kind: 'req', dur: 1.4, delay: 0.1 },
          { edgeId: 'p3', kind: 'req', dur: 1.7, delay: 0.2 },
          { edgeId: 'p4', kind: 'req', dur: 1.9, delay: 0.3 },
        ],
        hud: [{ label: { vi: 'Mẫu', en: 'Samples', ja: 'サンプル' }, value: { vi: 'N = 4 song song', en: 'N = 4 parallel', ja: 'N = 4 並列' }, tone: 'violet' }],
      },
      {
        activeNodes: ['a2', 'ver', 'best'],
        dimNodes: ['s1', 's2', 's3', 's4'],
        activeEdges: ['v1', 'v2', 'v3', 'v4', 'vb'],
        spotlightIds: ['ver', 'best'],
        toneOverrides: { ver: 'blue', a2: 'green' },
        packets: [
          { edgeId: 'v2', kind: 'ok', count: 2, dur: 1.5 },
          { edgeId: 'vb', kind: 'ok', dur: 1.2, delay: 0.2 },
        ],
        hud: [{ label: { vi: 'Chọn lọc', en: 'Selected', ja: '採用' }, value: { vi: 'attempt 2 thắng', en: 'attempt 2 wins', ja: 'attempt 2 採用' }, tone: 'ok' }],
      },
      {
        activeNodes: ['s1', 's2', 's3', 's4'],
        dimNodes: ['a1', 'a3', 'a4'],
        activeEdges: ['l12', 'l24', 'l43', 'l31'],
        spotlightIds: ['s1', 's2', 's3', 's4'],
        toneOverrides: { s1: 'violet', s2: 'violet', s3: 'violet', s4: 'green' },
        packets: [
          { edgeId: 'l12', kind: 'state', dur: 1.2 },
          { edgeId: 'l24', kind: 'state', dur: 1.2, delay: 0.3 },
          { edgeId: 'l43', kind: 'state', dur: 1.2, delay: 0.6 },
          { edgeId: 'l31', kind: 'state', dur: 1.2, delay: 0.9 },
        ],
        hud: [{ label: { vi: 'Tham số', en: 'Params', ja: '重み' }, value: { vi: 'Không đổi, tinh chỉnh dần', en: 'Unchanged · refined', ja: '同一重みで反復洗練' }, tone: 'violet' }],
      },
    ],
  },

  // FIG. 09 — Agent Evals & Trajectory Grading
  'agent-evals': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'fail'],
    groups: [
      { id: 'traj', x: 22, y: 28, w: 540, h: 118, label: { vi: 'Một quỹ đạo thực thi', en: 'One trajectory', ja: '1つの実行軌跡' }, tone: 'neutral' },
      { id: 'gold', x: 586, y: 28, w: 272, h: 252, label: { vi: 'Golden set + hồi quy', en: 'Golden set + regression', ja: 'ゴールデンセット回帰' }, tone: 'sand' },
    ],
    nodes: [
      { id: 'p1', shape: 'rect', x: 38, y: 66, w: 84, h: 42, tone: 'green', label: { vi: 'plan', en: 'plan', ja: 'plan' } },
      { id: 'p2', shape: 'rect', x: 142, y: 66, w: 84, h: 42, tone: 'green', label: { vi: 'search', en: 'search', ja: 'search' } },
      { id: 'p3', shape: 'rect', x: 246, y: 66, w: 96, h: 42, tone: 'red', label: { vi: 'edit file', en: 'edit file', ja: 'edit file' }, sublabel: { vi: 'sai tệp!', en: 'wrong file', ja: '誤ファイル' } },
      { id: 'p4', shape: 'rect', x: 362, y: 66, w: 92, h: 42, tone: 'green', label: { vi: 'run tests', en: 'run tests', ja: 'run tests' } },
      { id: 'p5', shape: 'rect', x: 472, y: 66, w: 74, h: 42, tone: 'green', label: { vi: 'report', en: 'report', ja: 'report' } },

      { id: 'g1', shape: 'row', x: 604, y: 74, w: 236, h: 38, tone: 'green', label: { vi: 'refund flow', en: 'refund flow', ja: 'refund flow' }, badge: { vi: '✓ → ✓', en: '✓ → ✓', ja: '✓ → ✓' }, badgeTone: 'green' },
      { id: 'g2', shape: 'row', x: 604, y: 122, w: 236, h: 38, tone: 'red', label: { vi: 'csv export', en: 'csv export', ja: 'csv export' }, badge: { vi: '✓ → ✗', en: '✓ → ✗', ja: '✓ → ✗' }, badgeTone: 'red' },
      { id: 'g3', shape: 'row', x: 604, y: 170, w: 236, h: 38, tone: 'green', label: { vi: 'login retry', en: 'login retry', ja: 'login retry' }, badge: { vi: '✓ → ✓', en: '✓ → ✓', ja: '✓ → ✓' }, badgeTone: 'green' },
      { id: 'g4', shape: 'row', x: 604, y: 218, w: 236, h: 38, tone: 'blue', label: { vi: 'long ticket', en: 'long ticket', ja: 'long ticket' }, badge: { vi: '✗ → ✓', en: '✗ → ✓', ja: '✗ → ✓' }, badgeTone: 'green' },
    ],
    edges: [
      { id: 't12', d: 'M 122 87 L 142 87' },
      { id: 't23', d: 'M 226 87 L 246 87' },
      { id: 't34', d: 'M 342 87 L 362 87', tone: 'fail' },
      { id: 't45', d: 'M 454 87 L 472 87' },
    ],
    overlays: [
      {
        type: 'pass-matrix',
        x: 242,
        cellW: 48,
        cellH: 30,
        gap: 10,
        rows: [
          {
            y: 184,
            label: { vi: 'pass@k (ít nhất 1 đạt)', en: 'pass@k (any of k)', ja: 'pass@k (1回以上)' },
            cells: ['ok', 'fail', 'fail', 'fail'],
            note: { vi: 'ĐẠT', en: 'PASS', ja: '合格' },
          },
          {
            y: 230,
            label: { vi: 'pass^k (cả k đều đạt)', en: 'pass^k (all k runs)', ja: 'pass^k (全回成功)' },
            cells: ['ok', 'ok', 'fail', 'ok'],
            note: { vi: 'TRƯỢT', en: 'FAIL', ja: '不合格' },
          },
        ],
      },
    ],
    steps: [
      {
        activeNodes: ['p1', 'p2', 'p3', 'p4', 'p5'],
        dimNodes: ['g1', 'g2', 'g3', 'g4'],
        activeEdges: ['t12', 't23', 't34', 't45'],
        spotlightIds: ['p3'],
        packets: [{ edgeId: 't23', kind: 'fail', dur: 1.4 }, { edgeId: 't34', kind: 'fail', dur: 1.4, delay: 0.3 }],
        hud: [{ label: { vi: 'Lỗi quỹ đạo', en: 'Trajectory', ja: '軌跡異常' }, value: { vi: 'Bước 3 sửa sai tệp', en: 'Step 3 wrong file', ja: 'Step 3 誤編集' }, tone: 'fail' }],
      },
      {
        dimNodes: ['p1', 'p2', 'p4', 'p5', 'g1', 'g2', 'g3', 'g4'],
        hud: [
          { label: { vi: 'pass@4', en: 'pass@4', ja: 'pass@4' }, value: { vi: 'Đạt (1/4)', en: 'PASS (1/4)', ja: '合格 (1/4)' }, tone: 'ok' },
          { label: { vi: 'pass^4', en: 'pass^4', ja: 'pass^4' }, value: { vi: 'Trượt (3/4)', en: 'FAIL (3/4)', ja: '不合格 (3/4)' }, tone: 'fail' },
        ],
      },
      {
        activeNodes: ['g1', 'g2', 'g3', 'g4'],
        dimNodes: ['p1', 'p2', 'p3', 'p4', 'p5'],
        spotlightIds: ['g2', 'g4'],
        hud: [{ label: { vi: 'Hồi quy', en: 'Regression', ja: '回帰検出' }, value: { vi: 'csv export tụt!', en: 'csv export broke!', ja: 'csv export 劣化!' }, tone: 'fail' }],
      },
      {
        activeNodes: ['g1', 'g2', 'g3', 'g4', 'p1', 'p2', 'p3', 'p4', 'p5'],
        badgeOverrides: { g2: { text: { vi: '✓ → ✓', en: '✓ → ✓', ja: '✓ → ✓' }, tone: 'green' } },
        toneOverrides: { g2: 'green', p3: 'green' },
        hud: [{ label: { vi: 'CI Gate', en: 'CI Gate', ja: 'CIゲート' }, value: { vi: '4/4 ca xanh · phát hành', en: '4/4 green · ship', ja: '全通過・出荷OK' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 10 — RLVR, GRPO & PRM
  'rlvr-grpo-prm': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'fail', 'state'],
    groups: [
      { id: 'grp', x: 174, y: 36, w: 146, h: 234, label: { vi: 'Nhóm đầu ra', en: 'Group outputs', ja: '出力グループ' }, tone: 'blue' },
      { id: 'prm', x: 718, y: 54, w: 140, h: 196, label: { vi: 'Process Reward', en: 'Process Reward', ja: 'PRM 段階報酬' }, tone: 'violet' },
    ],
    nodes: [
      { id: 'prompt', shape: 'rect', x: 22, y: 118, w: 112, h: 70, tone: 'primary', label: { vi: 'Prompt', en: 'Prompt', ja: 'プロンプト' } },
      { id: 'o1', shape: 'rect', x: 188, y: 68, w: 118, h: 38, tone: 'neutral', label: { vi: 'output 1', en: 'output 1', ja: 'output 1' } },
      { id: 'o2', shape: 'rect', x: 188, y: 118, w: 118, h: 38, tone: 'neutral', label: { vi: 'output 2', en: 'output 2', ja: 'output 2' } },
      { id: 'o3', shape: 'rect', x: 188, y: 168, w: 118, h: 38, tone: 'neutral', label: { vi: 'output 3', en: 'output 3', ja: 'output 3' } },
      { id: 'o4', shape: 'rect', x: 188, y: 218, w: 118, h: 38, tone: 'neutral', label: { vi: 'output 4', en: 'output 4', ja: 'output 4' } },

      { id: 'r1', shape: 'pill', x: 344, y: 71, w: 88, h: 32, tone: 'green', label: { vi: 'reward 1', en: 'reward 1', ja: 'reward 1' } },
      { id: 'r2', shape: 'pill', x: 344, y: 121, w: 88, h: 32, tone: 'red', label: { vi: 'reward 0', en: 'reward 0', ja: 'reward 0' } },
      { id: 'r3', shape: 'pill', x: 344, y: 171, w: 88, h: 32, tone: 'green', label: { vi: 'reward 1', en: 'reward 1', ja: 'reward 1' } },
      { id: 'r4', shape: 'pill', x: 344, y: 221, w: 88, h: 32, tone: 'red', label: { vi: 'reward 0', en: 'reward 0', ja: 'reward 0' } },

      { id: 'grpo', shape: 'rect', x: 460, y: 108, w: 118, h: 90, tone: 'violet', label: { vi: 'Lợi thế nhóm', en: 'Group relative', ja: 'グループ相対' }, sublabel: { vi: 'không cần critic', en: 'no critic model', ja: 'Critic不要' } },
      { id: 'pol', shape: 'rect', x: 602, y: 116, w: 94, h: 74, tone: 'primary', label: { vi: 'Policy update', en: 'Policy update', ja: '方策更新' } },

      { id: 'ps1', shape: 'row', x: 734, y: 92, w: 108, h: 38, tone: 'green', label: { vi: 'step 1', en: 'step 1', ja: 'step 1' }, badge: { vi: '+', en: '+', ja: '+' }, badgeTone: 'green' },
      { id: 'ps2', shape: 'row', x: 734, y: 142, w: 108, h: 38, tone: 'green', label: { vi: 'step 2', en: 'step 2', ja: 'step 2' }, badge: { vi: '+', en: '+', ja: '+' }, badgeTone: 'green' },
      { id: 'ps3', shape: 'row', x: 734, y: 192, w: 108, h: 38, tone: 'red', label: { vi: 'step 3', en: 'step 3', ja: 'step 3' }, badge: { vi: '-', en: '-', ja: '-' }, badgeTone: 'red' },
    ],
    edges: [
      { id: 'eo1', d: 'M 134 134 L 188 87' },
      { id: 'eo2', d: 'M 134 146 L 188 137' },
      { id: 'eo3', d: 'M 134 158 L 188 187' },
      { id: 'eo4', d: 'M 134 170 L 188 237' },
      { id: 'er1', d: 'M 306 87 L 344 87', tone: 'ok' },
      { id: 'er2', d: 'M 306 137 L 344 137', tone: 'fail' },
      { id: 'er3', d: 'M 306 187 L 344 187', tone: 'ok' },
      { id: 'er4', d: 'M 306 237 L 344 237', tone: 'fail' },
      { id: 'eg1', d: 'M 432 87 L 460 132' },
      { id: 'eg2', d: 'M 432 137 L 460 146' },
      { id: 'eg3', d: 'M 432 187 L 460 162' },
      { id: 'eg4', d: 'M 432 237 L 460 176' },
      { id: 'epol', d: 'M 578 153 L 602 153', tone: 'primary' },
      { id: 'eprm', d: 'M 696 153 L 718 153', dashed: true, tone: 'violet' },
    ],
    steps: [
      {
        activeNodes: ['prompt', 'o1', 'o2', 'o3', 'o4'],
        dimNodes: ['r1', 'r2', 'r3', 'r4', 'grpo', 'pol', 'ps1', 'ps2', 'ps3'],
        activeEdges: ['eo1', 'eo2', 'eo3', 'eo4'],
        spotlightIds: ['prompt'],
        packets: [
          { edgeId: 'eo1', kind: 'req', dur: 1.5 },
          { edgeId: 'eo2', kind: 'req', dur: 1.6, delay: 0.1 },
          { edgeId: 'eo3', kind: 'req', dur: 1.7, delay: 0.2 },
          { edgeId: 'eo4', kind: 'req', dur: 1.8, delay: 0.3 },
        ],
        hud: [{ label: { vi: 'Nhóm', en: 'Group', ja: 'グループ' }, value: { vi: 'G = 4 đầu ra', en: 'G = 4 rollouts', ja: 'G = 4 サンプル' }, tone: 'blue' }],
      },
      {
        activeNodes: ['o1', 'o2', 'o3', 'o4', 'r1', 'r2', 'r3', 'r4'],
        dimNodes: ['grpo', 'pol', 'ps1', 'ps2', 'ps3'],
        activeEdges: ['er1', 'er2', 'er3', 'er4'],
        spotlightIds: ['r1', 'r2', 'r3', 'r4'],
        packets: [
          { edgeId: 'er1', kind: 'ok', dur: 1.4 },
          { edgeId: 'er2', kind: 'fail', dur: 1.4, delay: 0.2 },
          { edgeId: 'er3', kind: 'ok', dur: 1.4, delay: 0.4 },
          { edgeId: 'er4', kind: 'fail', dur: 1.4, delay: 0.6 },
        ],
        hud: [{ label: { vi: 'Mean reward', en: 'Mean reward', ja: '平均報酬' }, value: { vi: '0.50 (2/4)', en: '0.50 (2/4)', ja: '0.50 (2/4)' }, tone: 'warn' }],
      },
      {
        activeNodes: ['grpo', 'pol', 'r1', 'r2', 'r3', 'r4'],
        dimNodes: ['ps1', 'ps2', 'ps3'],
        activeEdges: ['eg1', 'eg2', 'eg3', 'eg4', 'epol'],
        spotlightIds: ['grpo', 'pol'],
        packets: [{ edgeId: 'epol', kind: 'state', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Critic model', en: 'Critic', ja: 'Critic' }, value: { vi: 'Không cần!', en: 'None needed!', ja: '不要!' }, tone: 'violet' }],
      },
      {
        activeNodes: ['pol', 'ps1', 'ps2', 'ps3'],
        activeEdges: ['eprm'],
        spotlightIds: ['ps3'],
        packets: [{ edgeId: 'eprm', kind: 'state', dur: 1.6 }],
        hud: [{ label: { vi: 'PRM', en: 'PRM', ja: 'PRM' }, value: { vi: 'Bắt lỗi tại step 3', en: 'Flags step 3', ja: 'step 3 の誤り特定' }, tone: 'fail' }],
      },
    ],
  },
};
