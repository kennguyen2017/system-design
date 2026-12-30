import type { DiagramSpec } from './schema';

export const DIAGRAMS_PART3: Record<string, DiagramSpec> = {
  // FIG. 11 — Continual Learning
  'continual-learning': {
    viewBox: [880, 300],
    legendKeys: ['req', 'ok', 'fail'],
    groups: [
      { id: 'dep', x: 24, y: 28, w: 832, h: 126, label: { vi: 'Agent theo thời gian sau triển khai', en: 'Deployed agent over time', ja: 'デプロイ後のエージェント推移' }, tone: 'blue' },
      { id: 'ret', x: 24, y: 174, w: 832, h: 102, label: { vi: 'Kiểm thử lại kỹ năng cũ', en: 'Retest old skills', ja: '既存スキルの再テスト' }, tone: 'green' },
    ],
    nodes: [
      { id: 'v1', shape: 'rect', x: 46, y: 66, w: 162, h: 58, tone: 'blue', label: { vi: 'v1 shipped', en: 'v1 shipped', ja: 'v1 出荷' }, sublabel: { vi: 'có kỹ năng A', en: 'skill A live', ja: 'スキルA搭載' } },
      { id: 'lb', shape: 'rect', x: 256, y: 66, w: 162, h: 58, tone: 'neutral', label: { vi: 'học kỹ năng B', en: 'learn skill B', ja: 'スキルB学習' } },
      { id: 'lc', shape: 'rect', x: 466, y: 66, w: 162, h: 58, tone: 'neutral', label: { vi: 'học kỹ năng C', en: 'learn skill C', ja: 'スキルC学習' } },
      { id: 'ld', shape: 'rect', x: 676, y: 66, w: 162, h: 58, tone: 'neutral', label: { vi: 'học kỹ năng D', en: 'learn skill D', ja: 'スキルD学習' } },

      { id: 'ra1', shape: 'rect', x: 312, y: 206, w: 50, h: 36, tone: 'green', label: { vi: 'A', en: 'A', ja: 'A' } },
      { id: 'rb1', shape: 'rect', x: 492, y: 206, w: 50, h: 36, tone: 'green', label: { vi: 'A', en: 'A', ja: 'A' } },
      { id: 'rb2', shape: 'rect', x: 552, y: 206, w: 50, h: 36, tone: 'red', label: { vi: 'B', en: 'B', ja: 'B' } },
      { id: 'rc1', shape: 'rect', x: 676, y: 206, w: 46, h: 36, tone: 'green', label: { vi: 'A', en: 'A', ja: 'A' } },
      { id: 'rc2', shape: 'rect', x: 734, y: 206, w: 46, h: 36, tone: 'green', label: { vi: 'B', en: 'B', ja: 'B' } },
      { id: 'rc3', shape: 'rect', x: 792, y: 206, w: 46, h: 36, tone: 'green', label: { vi: 'C', en: 'C', ja: 'C' } },
    ],
    edges: [
      { id: 'e12', d: 'M 208 95 L 256 95' },
      { id: 'e23', d: 'M 418 95 L 466 95' },
      { id: 'e34', d: 'M 628 95 L 676 95' },
      { id: 't_b', d: 'M 337 124 L 337 206', dashed: true, tone: 'ok' },
      { id: 't_c', d: 'M 547 124 L 547 206', dashed: true, tone: 'fail', label: { vi: 'B suy giảm — chặn trước release!', en: 'skill B regressed, caught!', ja: 'B劣化をリリース前に検出!' }, labelX: 547, labelY: 262 },
      { id: 't_d', d: 'M 757 124 L 757 206', dashed: true, tone: 'ok' },
    ],
    steps: [
      {
        activeNodes: ['v1', 'ra1'],
        dimNodes: ['lc', 'ld', 'rb1', 'rb2', 'rc1', 'rc2', 'rc3'],
        activeEdges: ['e12', 't_b'],
        spotlightIds: ['v1', 'ra1'],
        packets: [{ edgeId: 't_b', kind: 'ok', dur: 1.6 }],
        hud: [{ label: { vi: 'Mốc chuẩn', en: 'Baseline', ja: '基準' }, value: { vi: 'v1 · suite [A]', en: 'v1 · suite [A]', ja: 'v1 · 検証[A]' }, tone: 'blue' }],
      },
      {
        activeNodes: ['lb', 'lc', 'rb1', 'rb2'],
        dimNodes: ['ld', 'rc1', 'rc2', 'rc3'],
        activeEdges: ['e23', 't_c'],
        spotlightIds: ['rb2'],
        packets: [{ edgeId: 't_c', kind: 'fail', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Cảnh báo', en: 'Alert', ja: '警告' }, value: { vi: 'Quên kỹ năng B!', en: 'Skill B regressed!', ja: 'スキルB劣化!' }, tone: 'fail' }],
      },
      {
        activeNodes: ['lc', 'rb1', 'rb2'],
        dimNodes: ['v1'],
        toneOverrides: { lb: 'violet', lc: 'violet', rb2: 'orange' },
        hud: [{ label: { vi: 'Khắc phục', en: 'Fix', ja: '対策' }, value: { vi: 'Tách memory/skill', en: 'Decouple memory', ja: 'メモリ/スキル分離' }, tone: 'violet' }],
      },
      {
        activeNodes: ['ld', 'rc1', 'rc2', 'rc3'],
        activeEdges: ['e34', 't_d'],
        spotlightIds: ['ld', 'rc1', 'rc2', 'rc3'],
        toneOverrides: { ld: 'green', rb2: 'green' },
        packets: [{ edgeId: 'e34', kind: 'ok', dur: 1.4 }, { edgeId: 't_d', kind: 'ok', count: 2, dur: 1.6 }],
        hud: [{ label: { vi: 'Phát hành', en: 'Release', ja: '出荷' }, value: { vi: '[A, B, C] đều xanh', en: '[A, B, C] all pass', ja: '[A, B, C] 全合格' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 12 — Software Factories (Dark Factories)
  'software-factories': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'fail', 'control'],
    groups: [
      { id: 'pipe', x: 24, y: 26, w: 832, h: 256, label: { vi: 'Pipeline 24/7 từ đặc tả đến PR', en: '24/7 spec-to-PR pipeline', ja: '24時間 仕様→PR パイプライン' }, tone: 'neutral' },
      { id: 'av', x: 344, y: 158, w: 334, h: 100, label: { vi: 'Xác minh tự động', en: 'Automated verification', ja: '自動検証ゲート' }, tone: 'blue' },
    ],
    nodes: [
      { id: 'spec', shape: 'rect', x: 46, y: 68, w: 122, h: 58, tone: 'neutral', label: { vi: 'spec', en: 'spec', ja: '仕様書' } },
      { id: 'plan', shape: 'rect', x: 204, y: 68, w: 122, h: 58, tone: 'neutral', label: { vi: 'plan', en: 'plan', ja: '計画' } },
      { id: 'build', shape: 'rect', x: 362, y: 68, w: 132, h: 58, tone: 'primary', label: { vi: 'agents build', en: 'agents build', ja: 'エージェント実装' } },
      { id: 'verify', shape: 'rect', x: 530, y: 68, w: 122, h: 58, tone: 'neutral', label: { vi: 'verify', en: 'verify', ja: '検証' } },
      { id: 'pr', shape: 'rect', x: 688, y: 68, w: 142, h: 58, tone: 'green', label: { vi: 'pull request', en: 'pull request', ja: 'Pull Request' } },

      { id: 'vt', shape: 'rect', x: 360, y: 192, w: 68, h: 48, tone: 'neutral', label: { vi: 'tests', en: 'tests', ja: 'tests' } },
      { id: 'vty', shape: 'rect', x: 436, y: 192, w: 68, h: 48, tone: 'neutral', label: { vi: 'types', en: 'types', ja: 'types' } },
      { id: 'vl', shape: 'rect', x: 512, y: 192, w: 62, h: 48, tone: 'neutral', label: { vi: 'lint', en: 'lint', ja: 'lint' } },
      { id: 'vr', shape: 'rect', x: 582, y: 192, w: 80, h: 48, tone: 'violet', label: { vi: 'review agent', en: 'review agent', ja: 'レビューAI' } },
    ],
    edges: [
      { id: 'e1', d: 'M 168 97 L 204 97' },
      { id: 'e2', d: 'M 326 97 L 362 97' },
      { id: 'e3', d: 'M 494 97 L 530 97' },
      { id: 'e4', d: 'M 652 97 L 688 97', tone: 'ok' },
      { id: 'e_up', d: 'M 591 158 L 591 126', tone: 'primary' },
      { id: 'e_fail', d: 'M 344 218 L 265 218 L 265 126', dashed: true, tone: 'fail', label: { vi: 'lỗi: quay lại build', en: 'fail: back to build', ja: '失敗: 実装へ差し戻し' }, labelX: 280, labelY: 244 },
    ],
    steps: [
      {
        activeNodes: ['spec', 'plan'],
        dimNodes: ['build', 'verify', 'pr', 'vt', 'vty', 'vl', 'vr'],
        activeEdges: ['e1'],
        spotlightIds: ['spec'],
        packets: [{ edgeId: 'e1', kind: 'req', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Đầu vào', en: 'Input', ja: '入力' }, value: { vi: 'Đặc tả rõ tiêu chí', en: 'Spec + criteria', ja: '受け入れ条件付仕様' }, tone: 'blue' }],
      },
      {
        activeNodes: ['plan', 'build'],
        dimNodes: ['pr', 'vt', 'vty', 'vl', 'vr'],
        activeEdges: ['e2', 'e3'],
        spotlightIds: ['build'],
        packets: [{ edgeId: 'e2', kind: 'req', dur: 1.4 }, { edgeId: 'e3', kind: 'control', dur: 1.4, delay: 0.4 }],
        hud: [{ label: { vi: 'Nhà máy', en: 'Floor', ja: '工場' }, value: { vi: 'Agent xây dựng 24/7', en: 'Agents building 24/7', ja: '24時間自動実装' }, tone: 'violet' }],
      },
      {
        activeNodes: ['verify', 'vt', 'vty', 'vl', 'vr'],
        dimNodes: ['pr'],
        activeEdges: ['e_up', 'e_fail'],
        spotlightIds: ['vt', 'vty', 'vl', 'vr'],
        toneOverrides: { vt: 'green', vty: 'green', vl: 'red', vr: 'orange' },
        packets: [{ edgeId: 'e_fail', kind: 'fail', count: 2, dur: 2.0 }],
        hud: [{ label: { vi: 'Nút thắt', en: 'Bottleneck', ja: 'ボトルネック' }, value: { vi: 'Lint fail → trả về', en: 'Lint fail → loop back', ja: 'Lint失敗 → 差戻し' }, tone: 'fail' }],
      },
      {
        activeNodes: ['verify', 'vt', 'vty', 'vl', 'vr', 'pr'],
        activeEdges: ['e_up', 'e4'],
        dimEdges: ['e_fail'],
        spotlightIds: ['pr'],
        toneOverrides: { vt: 'green', vty: 'green', vl: 'green', vr: 'green', verify: 'green' },
        packets: [{ edgeId: 'e4', kind: 'ok', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Đầu ra', en: 'Output', ja: '出力' }, value: { vi: 'PR sẵn sàng merge', en: 'Review-ready PR', ja: '承認待ちPR完成' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 13 — Harness Engineering
  'harness-engineering': {
    viewBox: [880, 300],
    legendKeys: ['req', 'warn', 'ok'],
    groups: [
      { id: 'har', x: 22, y: 28, w: 836, h: 244, label: { vi: 'Harness: cùng model nền, giàn giáo tốt hơn', en: 'Harness: same base model, better scaffolding', ja: 'ハーネス: 同一モデル＋優れた足場' }, tone: 'neutral' },
      { id: 'erg', x: 678, y: 64, w: 162, h: 186, label: { vi: 'Công thái học tool', en: 'Tool ergonomics', ja: 'ツール設計' }, tone: 'green' },
    ],
    nodes: [
      { id: 'model', shape: 'rect', x: 46, y: 108, w: 132, h: 74, tone: 'primary', label: { vi: 'Base model', en: 'Base model', ja: '基盤モデル' } },
      { id: 'plan', shape: 'rect', x: 218, y: 118, w: 94, h: 52, tone: 'neutral', label: { vi: 'plan', en: 'plan', ja: 'plan' } },
      { id: 'act', shape: 'rect', x: 334, y: 118, w: 94, h: 52, tone: 'blue', label: { vi: 'act', en: 'act', ja: 'act' } },
      { id: 'chk', shape: 'rect', x: 450, y: 118, w: 94, h: 52, tone: 'sand', label: { vi: 'check', en: 'check', ja: 'check' } },
      { id: 'done', shape: 'rect', x: 566, y: 118, w: 90, h: 52, tone: 'green', label: { vi: 'done', en: 'done', ja: 'done' } },

      { id: 't1', shape: 'rect', x: 692, y: 98, w: 134, h: 38, tone: 'neutral', label: { vi: 'tên tool rõ ràng', en: 'clear tool names', ja: '明確なツール名' } },
      { id: 't2', shape: 'rect', x: 692, y: 148, w: 134, h: 38, tone: 'neutral', label: { vi: 'đầu ra ngắn gọn', en: 'short outputs', ja: '短い出力' } },
      { id: 't3', shape: 'rect', x: 692, y: 198, w: 134, h: 38, tone: 'neutral', label: { vi: 'lỗi có kiểu rõ', en: 'typed errors', ja: '型付きエラー' } },
    ],
    edges: [
      { id: 'em', d: 'M 178 144 L 218 144' },
      { id: 'epa', d: 'M 312 144 L 334 144' },
      { id: 'eac', d: 'M 428 144 L 450 144' },
      { id: 'ecd', d: 'M 544 144 L 566 144', tone: 'ok' },
      { id: 'eret', d: 'M 497 170 L 497 224 L 265 224 L 265 170', dashed: true, tone: 'warn', label: { vi: 'thử lại tối đa 3 lần, rồi dừng', en: 'retry, max 3, then stop', ja: '最大3回再試行して停止' }, labelX: 381, labelY: 217 },
    ],
    steps: [
      {
        activeNodes: ['model'],
        dimNodes: ['t1', 't2', 't3'],
        activeEdges: ['em'],
        spotlightIds: ['model'],
        packets: [{ edgeId: 'em', kind: 'req', dur: 1.5 }],
        hud: [{ label: { vi: 'Model', en: 'Model', ja: 'モデル' }, value: { vi: 'Giữ nguyên 100%', en: 'Unchanged', ja: '変更なし' }, tone: 'blue' }],
      },
      {
        activeNodes: ['plan', 'act', 'chk', 'done'],
        dimNodes: ['t1', 't2', 't3'],
        activeEdges: ['epa', 'eac', 'ecd'],
        spotlightIds: ['plan', 'act', 'chk'],
        packets: [{ edgeId: 'epa', kind: 'req', dur: 1.2 }, { edgeId: 'eac', kind: 'req', dur: 1.2, delay: 0.4 }, { edgeId: 'ecd', kind: 'ok', dur: 1.2, delay: 0.8 }],
        hud: [{ label: { vi: 'Luồng', en: 'Flow', ja: '遷移' }, value: { vi: 'Máy trạng thái rõ ràng', en: 'Explicit state machine', ja: '明示的な状態機械' }, tone: 'violet' }],
      },
      {
        activeNodes: ['chk', 'plan'],
        activeEdges: ['eret'],
        spotlightIds: ['chk'],
        toneOverrides: { chk: 'orange' },
        packets: [{ edgeId: 'eret', kind: 'warn', count: 2, dur: 2.0 }],
        hud: [{ label: { vi: 'Giới hạn', en: 'Cap', ja: '上限' }, value: { vi: 'max 3 → stop', en: 'max 3 → stop', ja: '最大3回 → 停止' }, tone: 'warn' }],
      },
      {
        activeNodes: ['t1', 't2', 't3', 'act', 'done'],
        activeEdges: ['eac', 'ecd'],
        spotlightIds: ['t1', 't2', 't3'],
        toneOverrides: { t1: 'green', t2: 'green', t3: 'green' },
        hud: [{ label: { vi: 'Tool UX', en: 'Ergonomics', ja: '使いやすさ' }, value: { vi: 'Ít bước lỗi hơn', en: 'Fewer wasted steps', ja: '無駄な手順を削減' }, tone: 'ok' }],
      },
    ],
  },

  // FIG. 14 — Spec-Driven / Brief Engineering
  'spec-driven-engineering': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'fail'],
    groups: [
      { id: 'sp', x: 24, y: 30, w: 302, h: 250, label: { vi: 'Đặc tả thực thi được', en: 'Executable spec', ja: '実行可能な仕様書' }, tone: 'blue' },
      { id: 'ac', x: 540, y: 30, w: 316, h: 250, label: { vi: 'Hợp đồng nghiệm thu', en: 'Acceptance contract', ja: '受け入れ契約' }, tone: 'green' },
    ],
    nodes: [
      { id: 's1', shape: 'row', x: 40, y: 66, w: 270, h: 34, tone: 'neutral', label: { vi: 'goal: xuất hóa đơn', en: 'goal: export invoices', ja: 'goal: 請求書エクスポート' } },
      { id: 's2', shape: 'row', x: 40, y: 108, w: 270, h: 34, tone: 'neutral', label: { vi: 'inputs: khoảng ngày', en: 'inputs: date range', ja: 'inputs: 日付範囲' } },
      { id: 's3', shape: 'row', x: 40, y: 150, w: 270, h: 34, tone: 'blue', label: { vi: 'must: khớp sổ cái', en: 'must: totals match ledger', ja: 'must: 元帳合計と一致' } },
      { id: 's4', shape: 'row', x: 40, y: 192, w: 270, h: 34, tone: 'orange', label: { vi: 'must not: lộ email', en: 'must not: leak emails', ja: 'must not: メール漏洩禁止' } },
      { id: 's5', shape: 'row', x: 40, y: 234, w: 270, h: 34, tone: 'neutral', label: { vi: 'done when: pass checks', en: 'done when: checks pass', ja: 'done when: 全検証合格' } },

      { id: 'agent', shape: 'rect', x: 374, y: 118, w: 120, h: 74, tone: 'primary', label: { vi: 'Agent xây dựng', en: 'Agent builds', ja: 'エージェント実装' } },

      { id: 'c1', shape: 'row', x: 556, y: 74, w: 284, h: 40, tone: 'green', label: { vi: '✓ khớp tổng sổ cái', en: '✓ totals match ledger', ja: '✓ 元帳合計と一致' } },
      { id: 'c2', shape: 'row', x: 556, y: 124, w: 284, h: 40, tone: 'green', label: { vi: '✓ không lộ email', en: '✓ no emails in output', ja: '✓ メール出力なし' } },
      { id: 'c3', shape: 'row', x: 556, y: 174, w: 284, h: 40, tone: 'green', dashed: true, label: { vi: '✓ ẩn: biên múi giờ', en: '✓ hidden: timezone edge', ja: '✓ 隠し: タイムゾーン境界' } },
      { id: 'c4', shape: 'row', x: 556, y: 224, w: 284, h: 40, tone: 'red', dashed: true, label: { vi: '✗ ẩn: khoảng rỗng', en: '✗ hidden: empty range', ja: '✗ 隠し: 空範囲エラー' } },
    ],
    edges: [
      { id: 'e_in', d: 'M 326 155 L 374 155' },
      { id: 'e_out', d: 'M 494 155 L 540 155' },
    ],
    steps: [
      {
        activeNodes: ['s1', 's2', 's3', 's4', 's5'],
        dimNodes: ['agent', 'c1', 'c2', 'c3', 'c4'],
        activeEdges: ['e_in'],
        spotlightIds: ['s3', 's4'],
        packets: [{ edgeId: 'e_in', kind: 'req', count: 2, dur: 1.6 }],
        hud: [{ label: { vi: 'Đầu vào', en: 'Brief', ja: '仕様' }, value: { vi: 'Must + Must-not rõ', en: 'Must + must-not', ja: '必須＋禁止事項' }, tone: 'blue' }],
      },
      {
        activeNodes: ['agent'],
        dimNodes: ['c3', 'c4'],
        activeEdges: ['e_in', 'e_out'],
        spotlightIds: ['agent'],
        packets: [{ edgeId: 'e_out', kind: 'req', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Bảo mật', en: 'Blind', ja: '分離' }, value: { vi: 'Ẩn test edge case', en: 'Hidden checks sealed', ja: '隠し検証は非公開' }, tone: 'violet' }],
      },
      {
        activeNodes: ['c1', 'c2'],
        dimNodes: ['c3', 'c4'],
        spotlightIds: ['c1', 'c2'],
        hud: [{ label: { vi: 'Công khai', en: 'Public', ja: '公開検証' }, value: { vi: '2 / 2 đạt', en: '2 / 2 passed', ja: '2 / 2 合格' }, tone: 'ok' }],
      },
      {
        activeNodes: ['c3', 'c4'],
        spotlightIds: ['c4'],
        packets: [{ edgeId: 'e_out', kind: 'fail', dur: 1.5 }],
        hud: [{ label: { vi: 'Kiểm tra ẩn', en: 'Hidden', ja: '隠し検証' }, value: { vi: 'Bắt lỗi empty range!', en: 'Empty range failed!', ja: '空範囲バグ捕捉!' }, tone: 'fail' }],
      },
    ],
  },

  // FIG. 15 — Graph & Loop Engineering
  'graph-loop-engineering': {
    viewBox: [880, 310],
    legendKeys: ['req', 'ok', 'warn', 'fail'],
    groups: [
      { id: 'cg', x: 22, y: 26, w: 626, h: 256, label: { vi: 'Đồ thị điều khiển', en: 'Control graph', ja: '制御グラフ' }, tone: 'neutral' },
      { id: 'bud', x: 672, y: 66, w: 186, h: 196, label: { vi: 'Ngân sách vòng lặp', en: 'Loop budget', ja: 'ループ予算' }, tone: 'sand' },
    ],
    nodes: [
      { id: 'intake', shape: 'rect', x: 42, y: 126, w: 98, h: 56, tone: 'neutral', label: { vi: 'intake', en: 'intake', ja: 'intake' } },
      { id: 'llm', shape: 'rect', x: 174, y: 120, w: 146, h: 68, tone: 'primary', label: { vi: 'Model call', en: 'Model call', ja: 'モデル呼出' }, sublabel: { vi: 'xác suất', en: 'probabilistic', ja: '確率的処理' } },
      { id: 'ver', shape: 'diamond', x: 356, y: 92, w: 138, h: 124, tone: 'neutral', label: { vi: 'Verify', en: 'Verify', ja: '検証' }, sublabel: { vi: 'tất định', en: 'deterministic', ja: '決定的' } },
      { id: 'esc', shape: 'rect', x: 356, y: 38, w: 138, h: 36, tone: 'red', label: { vi: 'escalate', en: 'escalate', ja: 'エスカレーション' } },
      { id: 'ship', shape: 'rect', x: 534, y: 126, w: 94, h: 56, tone: 'green', label: { vi: 'ship', en: 'ship', ja: 'ship' } },

      { id: 'b1', shape: 'row', x: 690, y: 102, w: 150, h: 40, tone: 'neutral', label: { vi: 'lần 1: fail', en: 'attempt 1: fail', ja: '1回目: 失敗' } },
      { id: 'b2', shape: 'row', x: 690, y: 154, w: 150, h: 40, tone: 'orange', label: { vi: 'lần 2: fail', en: 'attempt 2: fail', ja: '2回目: 失敗' } },
      { id: 'b3', shape: 'row', x: 690, y: 206, w: 150, h: 40, tone: 'red', label: { vi: 'lần 3: stop', en: 'attempt 3: stop', ja: '3回目: 停止' } },
    ],
    edges: [
      { id: 'e1', d: 'M 140 154 L 174 154' },
      { id: 'e2', d: 'M 320 154 L 356 154' },
      { id: 'e_pass', d: 'M 494 154 L 534 154', tone: 'ok', label: { vi: 'pass', en: 'pass', ja: 'pass' }, labelX: 514, labelY: 145 },
      { id: 'e_esc', d: 'M 425 92 L 425 74', tone: 'fail' },
      { id: 'e_fail', d: 'M 425 216 L 425 250 L 247 250 L 247 188', dashed: true, tone: 'warn', label: { vi: 'fail: loop, giới hạn 3', en: 'fail: loop, bound 3', ja: 'fail: 上限3回ループ' }, labelX: 336, labelY: 243 },
    ],
    steps: [
      {
        activeNodes: ['intake', 'llm'],
        dimNodes: ['ship', 'esc', 'b1', 'b2', 'b3'],
        activeEdges: ['e1'],
        spotlightIds: ['llm'],
        packets: [{ edgeId: 'e1', kind: 'req', count: 2, dur: 1.5 }],
        hud: [{ label: { vi: 'Kiến trúc', en: 'Pattern', ja: '構成' }, value: { vi: 'Cạnh tất định', en: 'Code edges', ja: '決定的エッジ' }, tone: 'blue' }],
      },
      {
        activeNodes: ['llm', 'ver', 'ship'],
        dimNodes: ['esc', 'b1', 'b2', 'b3'],
        activeEdges: ['e2', 'e_pass'],
        spotlightIds: ['ship'],
        toneOverrides: { ver: 'green' },
        packets: [{ edgeId: 'e2', kind: 'req', dur: 1.4 }, { edgeId: 'e_pass', kind: 'ok', dur: 1.3, delay: 0.4 }],
        hud: [{ label: { vi: 'Đường xanh', en: 'Happy path', ja: '正常系' }, value: { vi: 'Verify pass → ship', en: 'Pass → ship', ja: '合格 → 出荷' }, tone: 'ok' }],
      },
      {
        activeNodes: ['llm', 'ver', 'b1', 'b2'],
        dimNodes: ['ship', 'esc'],
        activeEdges: ['e_fail'],
        spotlightIds: ['b1', 'b2'],
        toneOverrides: { ver: 'orange' },
        packets: [{ edgeId: 'e_fail', kind: 'warn', count: 2, dur: 2.0 }],
        hud: [{ label: { vi: 'Vòng lặp', en: 'Loop', ja: '再試行' }, value: { vi: '2 / 3 lần thử', en: '2 / 3 attempts', ja: '2 / 3 回目' }, tone: 'warn' }],
      },
      {
        activeNodes: ['ver', 'esc', 'b3'],
        dimNodes: ['ship'],
        activeEdges: ['e_esc'],
        spotlightIds: ['esc', 'b3'],
        toneOverrides: { ver: 'red' },
        packets: [{ edgeId: 'e_esc', kind: 'fail', count: 2, dur: 1.2 }],
        hud: [{ label: { vi: 'Chạm trần', en: 'Bound hit', ja: '上限到達' }, value: { vi: 'Dừng & Escalate', en: 'Stop & escalate', ja: '停止 → 委譲' }, tone: 'fail' }],
      },
    ],
  },
};
