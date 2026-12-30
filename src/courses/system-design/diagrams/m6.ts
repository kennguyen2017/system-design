import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

// Shared grid used by all five schematics (columns c1..c4, rows r1..r3).
//   c1 x=24 (w136) · c2 x=236 · c3 x=468 · c4 x=712 (w150)
//   r1 y=40 · r2 y=176 · r3 y=316 (h64)

const BOTTLENECK = { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' as const };
const SCALE_FIX = { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' as const };

export const SD_DIAGRAMS_M6: Record<string, DiagramSpec> = {
  // SD-26 — Dropbox-Style File Sync
  'file-sync': {
    viewBox: [900, 410],
    legendKeys: ['req', 'ok', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-data',
        x: 216,
        y: 14,
        w: 422,
        h: 104,
        label: L('Lớp block (byte)', 'Block plane (bytes)', 'ブロック層（バイト）'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-meta',
        x: 216,
        y: 150,
        w: 422,
        h: 104,
        label: L('Lớp metadata', 'Metadata plane', 'メタデータ層'),
        tone: 'violet',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'laptop', shape: 'pill', x: 24, y: 40, w: 136, h: 64, tone: 'neutral', label: S('Laptop'), sublabel: L('cắt chunk, hash', 'splits, hashes', '分割・ハッシュ') },
      { id: 'blockapi', shape: 'rect', x: 236, y: 40, w: 150, h: 64, tone: 'primary', label: S('Block API'), sublabel: L('có hay cần?', 'have or need?', '有る？要る？') },
      { id: 'blockstore', shape: 'rect', x: 468, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Block store'), sublabel: L('tên = hash', 'name = hash', '名前 = ハッシュ') },
      { id: 'gc', shape: 'rect', x: 712, y: 40, w: 150, h: 64, tone: 'neutral', label: S('GC job'), sublabel: L('block không dùng', 'unused blocks', '未使用ブロック') },
      { id: 'metaapi', shape: 'rect', x: 236, y: 176, w: 150, h: 64, tone: 'primary', label: S('Metadata API'), sublabel: L('commit', 'commits', 'コミット') },
      { id: 'metadb', shape: 'rect', x: 468, y: 176, w: 150, h: 64, tone: 'neutral', label: S('Metadata DB'), sublabel: L('theo namespace', 'by namespace', '名前空間ごと') },
      { id: 'versions', shape: 'rect', x: 712, y: 176, w: 150, h: 64, tone: 'neutral', label: L('Phiên bản', 'Versions', 'バージョン'), sublabel: L('undo 30 ngày', '30-day undo', '30日間の取消') },
      { id: 'feed', shape: 'rect', x: 468, y: 316, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Change feed'), sublabel: S('journal(ns_id, seq)') },
      { id: 'notifier', shape: 'rect', x: 236, y: 316, w: 150, h: 64, tone: 'neutral', label: S('Notifier'), sublabel: S('long poll') },
      { id: 'phone', shape: 'pill', x: 24, y: 316, w: 136, h: 64, tone: 'neutral', label: L('Điện thoại', 'Phone', 'スマホ'), sublabel: L('cùng tài khoản', 'same account', '同じアカウント') },
    ],
    edges: [
      { id: 'w1', d: 'M 160 72 L 236 72', arrow: true, label: S('W1'), labelX: 198, labelY: 64 },
      { id: 'w2', d: 'M 386 72 L 468 72', arrow: true, label: S('W2'), labelX: 427, labelY: 64 },
      { id: 'e-gc', d: 'M 712 72 L 618 72', arrow: true, dashed: true, tone: 'muted', label: S('refcount 0'), labelX: 665, labelY: 64 },
      { id: 'w3', d: 'M 74 104 L 74 196 L 236 196', arrow: true, label: S('W3'), labelX: 155, labelY: 189 },
      { id: 'r2', d: 'M 110 316 L 110 222 L 236 222', arrow: true, label: S('R2'), labelX: 155, labelY: 237 },
      { id: 'w4', d: 'M 386 208 L 468 208', arrow: true, label: S('W4'), labelX: 427, labelY: 200 },
      { id: 'ver', d: 'M 618 208 L 712 208', arrow: true },
      { id: 'e-feed', d: 'M 543 240 L 543 316', arrow: true, dashed: true, tone: 'muted', label: S('seq++'), labelX: 552, labelY: 282, labelAnchor: 'start' },
      { id: 'notify', d: 'M 468 348 L 386 348', arrow: true, dashed: true, tone: 'muted' },
      { id: 'r1', d: 'M 236 348 L 160 348', arrow: true, label: S('R1'), labelX: 198, labelY: 340 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['laptop', 'blockapi', 'metaapi'],
        dimNodes: ['gc', 'versions', 'feed', 'notifier', 'phone'],
        activeEdges: ['w1', 'w3'],
        dimEdges: ['e-gc', 'r2', 'ver', 'e-feed', 'notify', 'r1'],
        spotlightIds: ['blockapi', 'metaapi'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.6 },
          { edgeId: 'w3', kind: 'req', count: 2, dur: 1.8, delay: 0.4 },
        ],
        hud: [
          { label: S('Commits'), value: S('1,157/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('3,471/s'), tone: 'warn' },
          { label: L('Dữ liệu/năm', 'Data/yr', '年間データ'), value: S('36.5 → 25.6 PB') },
          { label: L('Metadata/năm', 'Metadata/yr', 'メタデータ/年'), value: S('18.3 TB') },
        ],
      },
      // 2 — Upload path
      {
        activeNodes: ['laptop', 'blockapi', 'blockstore', 'metaapi', 'metadb', 'versions'],
        dimNodes: ['gc', 'feed', 'notifier', 'phone'],
        activeEdges: ['w1', 'w2', 'w3', 'w4', 'ver'],
        dimEdges: ['e-gc', 'r2', 'e-feed', 'notify', 'r1'],
        spotlightIds: ['blockapi', 'metadb'],
        badgeOverrides: { blockapi: { text: L('delta 4 MB', 'delta 4 MB', '差分 4 MB'), tone: 'green' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.4 },
          { edgeId: 'w2', kind: 'state', dur: 1.2, delay: 0.5 },
          { edgeId: 'w3', kind: 'req', dur: 1.6, delay: 1.0 },
          { edgeId: 'w4', kind: 'ok', dur: 1.1, delay: 1.6 },
          { edgeId: 'ver', kind: 'state', dur: 1.1, delay: 2.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W4'), tone: 'blue' },
          { label: S('Upload'), value: L('4 MB, không phải 20 MB', '4 MB, not 20 MB', '20 MBでなく4 MB'), tone: 'ok' },
          { label: S('Commit'), value: L('nếu rev cha mới nhất', 'if parent rev current', '親revが最新なら') },
        ],
      },
      // 3 — Sync path
      {
        activeNodes: ['metadb', 'feed', 'notifier', 'phone', 'metaapi', 'blockstore'],
        dimNodes: ['laptop', 'blockapi', 'gc', 'versions'],
        activeEdges: ['e-feed', 'notify', 'r1', 'r2'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'ver', 'e-gc'],
        spotlightIds: ['notifier', 'phone'],
        packets: [
          { edgeId: 'e-feed', kind: 'state', dur: 1.2 },
          { edgeId: 'notify', kind: 'control', dur: 1.0, delay: 0.5 },
          { edgeId: 'r1', kind: 'control', dur: 1.0, delay: 0.9 },
          { edgeId: 'r2', kind: 'req', dur: 1.6, delay: 1.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2'), tone: 'ok' },
          { label: L('Hỏi', 'Ask', '問い合わせ'), value: L('thay đổi từ seq cuối', 'changes since last seq', '最後のseq以降'), tone: 'blue' },
          { label: L('Tải về', 'Fetch', '取得'), value: L('chỉ chunk thiếu', 'missing chunks only', '不足チャンクのみ') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['phone', 'notifier', 'metaapi', 'metadb'],
        dimNodes: ['laptop', 'blockapi', 'blockstore', 'gc', 'versions', 'feed'],
        activeEdges: ['r1', 'r2', 'w4'],
        dimEdges: ['w1', 'w2', 'w3', 'e-gc', 'ver', 'e-feed', 'notify'],
        spotlightIds: ['metadb'],
        toneOverrides: { metadb: 'red' },
        badgeOverrides: { metadb: BOTTLENECK },
        packets: [
          { edgeId: 'r1', kind: 'control', count: 5, dur: 0.9 },
          { edgeId: 'r2', kind: 'req', count: 6, dur: 1.0, delay: 0.2 },
          { edgeId: 'w4', kind: 'fail', count: 5, dur: 0.8, delay: 0.5 },
        ],
        hud: [
          { label: L('Thư mục chia sẻ', 'Shared folder', '共有フォルダ'), value: L('10.000 thiết bị → 1 shard', '10,000 devices → 1 shard', '1万台 → 1シャード'), tone: 'fail' },
          { label: L('Thời điểm', 'Timing', 'タイミング'), value: L('cùng một lúc', 'same moment', '同じ瞬間'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['notifier', 'phone', 'metaapi', 'metadb', 'blockstore', 'feed'],
        dimNodes: ['gc', 'versions', 'laptop'],
        activeEdges: ['notify', 'r1', 'r2', 'w4'],
        dimEdges: ['w1', 'w2', 'w3', 'e-gc', 'ver'],
        spotlightIds: ['metadb', 'notifier'],
        toneOverrides: { metadb: 'green', notifier: 'green' },
        badgeOverrides: {
          metadb: SCALE_FIX,
          notifier: { text: L('ping + jitter', 'ping + jitter', '通知 + ジッター'), tone: 'green' },
        },
        packets: [
          { edgeId: 'notify', kind: 'control', dur: 1.0 },
          { edgeId: 'r1', kind: 'control', count: 2, dur: 1.4, delay: 0.3 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 2.0, delay: 1.0 },
          { edgeId: 'w4', kind: 'ok', count: 2, dur: 1.2, delay: 1.8 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('SQL shard + S3', 'Sharded SQL + S3', 'シャードSQL + S3') },
          { label: L('Khóa', 'Key', 'キー'), value: L('ns_id (thư mục)', 'ns_id (folder)', 'ns_id（フォルダ）'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Chunk theo nội dung', 'Content-addressed chunks', 'コンテンツアドレス'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Ping + độ trễ ngẫu nhiên', 'Ping + random delay', '通知 + ランダム遅延'),
      labelAlt: L('10.000 thiết bị cùng poll', '10,000 devices poll at once', '1万台が一斉ポーリング'),
      altStepPatch: {
        2: {
          activeEdges: ['e-feed', 'notify', 'r1', 'r2', 'w4'],
          toneOverrides: { metadb: 'red' },
          badgeOverrides: { metadb: { text: L('! HERD', '! HERD', '! HERD'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'control', count: 5, dur: 0.9 },
            { edgeId: 'r2', kind: 'req', count: 6, dur: 0.9, delay: 0.2 },
            { edgeId: 'w4', kind: 'fail', count: 5, dur: 0.8, delay: 0.5 },
          ],
          hud: [{ label: S('Sync p95'), value: S('> 5 s ↑'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { metadb: 'red', notifier: 'neutral' },
          badgeOverrides: {
            metadb: BOTTLENECK,
            notifier: { text: L('ping, không jitter', 'ping, no jitter', 'ジッターなし'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r1', kind: 'control', count: 5, dur: 0.9 },
            { edgeId: 'r2', kind: 'req', count: 6, dur: 0.9, delay: 0.2 },
            { edgeId: 'w4', kind: 'fail', count: 5, dur: 0.8, delay: 0.4 },
          ],
          hud: [{ label: L('Shard metadata', 'Metadata shard', 'メタデータシャード'), value: S('10,000 req @ t=0'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-27 — Job Scheduler + Cron
  'job-scheduler': {
    viewBox: [900, 410],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-sched',
        x: 216,
        y: 14,
        w: 666,
        h: 104,
        label: L('Lên lịch', 'Schedule path', 'スケジュール経路'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-run',
        x: 216,
        y: 150,
        w: 666,
        h: 104,
        label: L('Chạy (lease 30 s)', 'Run path (30 s lease)', '実行経路（30秒リース）'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'app', shape: 'pill', x: 24, y: 40, w: 136, h: 64, tone: 'neutral', label: L('App của bạn', 'Your app', 'あなたのアプリ'), sublabel: L('cron hoặc một lần', 'cron or one-off', 'cronか単発') },
      { id: 'jobapi', shape: 'rect', x: 236, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Job API'), sublabel: L('kiểm tra hợp lệ', 'validates', '検証') },
      { id: 'jobdb', shape: 'rect', x: 468, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Job DB'), sublabel: S('due_at index') },
      { id: 'sched', shape: 'rect', x: 712, y: 40, w: 150, h: 64, tone: 'primary', label: S('Schedulers'), sublabel: L('giành dòng đến hạn', 'claim due rows', '期限行を取得') },
      { id: 'idem', shape: 'row', x: 24, y: 176, w: 136, h: 64, tone: 'neutral', label: L('Khóa run', 'Run key', '実行キー'), sublabel: S('job_id + sched_time') },
      { id: 'task', shape: 'rect', x: 236, y: 176, w: 150, h: 64, tone: 'neutral', dashed: true, label: L('Task của bạn', 'Your task', 'あなたのタスク'), sublabel: S('HTTP, container') },
      { id: 'workers', shape: 'rect', x: 468, y: 176, w: 150, h: 64, tone: 'primary', label: S('Workers'), sublabel: S('lease 30 s') },
      { id: 'queue', shape: 'rect', x: 712, y: 176, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Ready queue'), sublabel: L('run đã queued', 'queued runs', 'キュー済み実行') },
      { id: 'oncall', shape: 'pill', x: 236, y: 316, w: 150, h: 64, tone: 'neutral', label: S('On-call'), sublabel: L('xem, replay', 'inspect, replay', '確認・再実行') },
      { id: 'dlq', shape: 'rect', x: 468, y: 316, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Dead letters'), sublabel: L('sau 5 lần thử', 'after 5 tries', '5回失敗後') },
      { id: 'reaper', shape: 'rect', x: 712, y: 316, w: 150, h: 64, tone: 'neutral', label: S('Reaper'), sublabel: L('lease hết hạn', 'expired leases', '期限切れリース') },
    ],
    edges: [
      { id: 'w1', d: 'M 160 72 L 236 72', arrow: true, label: S('W1'), labelX: 198, labelY: 64 },
      { id: 'w2', d: 'M 386 72 L 468 72', arrow: true, label: S('W2'), labelX: 427, labelY: 64 },
      { id: 'r1', d: 'M 618 72 L 712 72', arrow: true, label: S('R1'), labelX: 665, labelY: 64 },
      { id: 'r2', d: 'M 787 104 L 787 176', arrow: true, label: S('R2'), labelX: 796, labelY: 144, labelAnchor: 'start' },
      { id: 'r3', d: 'M 712 208 L 618 208', arrow: true, label: S('R3'), labelX: 665, labelY: 200 },
      { id: 'r4', d: 'M 468 208 L 386 208', arrow: true, label: S('R4'), labelX: 427, labelY: 200 },
      { id: 'done', d: 'M 543 176 L 543 104', arrow: true, label: L('xong', 'done', '完了'), labelX: 552, labelY: 144, labelAnchor: 'start' },
      { id: 'chk', d: 'M 236 208 L 160 208', arrow: true, dashed: true, tone: 'muted', label: L('kiểm tra', 'check', '確認'), labelX: 198, labelY: 200 },
      { id: 'r5', d: 'M 543 240 L 543 316', arrow: true, dashed: true, tone: 'muted', label: S('R5'), labelX: 552, labelY: 282, labelAnchor: 'start' },
      { id: 'dl', d: 'M 468 348 L 386 348', arrow: true },
      { id: 'reap', d: 'M 787 316 L 787 240', arrow: true, label: L('trả về queue', 'requeue', '再投入'), labelX: 796, labelY: 282, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['app', 'jobapi', 'jobdb'],
        dimNodes: ['idem', 'task', 'oncall', 'dlq', 'reaper'],
        activeEdges: ['w1', 'w2'],
        dimEdges: ['r3', 'r4', 'done', 'chk', 'r5', 'dl', 'reap'],
        spotlightIds: ['jobdb'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.6 },
          { edgeId: 'w2', kind: 'req', count: 3, dur: 1.4, delay: 0.4 },
        ],
        hud: [
          { label: L('Lượt chạy', 'Runs', '実行'), value: S('1,157/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('3,471/s'), tone: 'warn' },
          { label: L('Nửa đêm', 'Midnight', '真夜中'), value: S('83.3K/s'), tone: 'fail' },
          { label: L('Slot (job 10 s)', 'Slots (10 s jobs)', 'スロット（10秒）'), value: S('34.7K') },
        ],
      },
      // 2 — Schedule path W1 → R2
      {
        activeNodes: ['app', 'jobapi', 'jobdb', 'sched', 'queue'],
        dimNodes: ['idem', 'task', 'workers', 'oncall', 'dlq', 'reaper'],
        activeEdges: ['w1', 'w2', 'r1', 'r2'],
        dimEdges: ['r3', 'r4', 'done', 'chk', 'r5', 'dl', 'reap'],
        spotlightIds: ['jobdb', 'sched'],
        badgeOverrides: { sched: { text: S('SKIP LOCKED'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.3 },
          { edgeId: 'w2', kind: 'ok', dur: 1.2, delay: 0.4 },
          { edgeId: 'r1', kind: 'state', count: 2, dur: 1.2, delay: 0.9 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.1, delay: 1.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → R1 → R2'), tone: 'blue' },
          { label: L('Mỗi lần quét', 'Per scan', '1回の走査'), value: S('LIMIT 500'), tone: 'ok' },
          { label: S('Index'), value: S('(shard, state, due_at)') },
        ],
      },
      // 3 — Run path R3 → R5
      {
        activeNodes: ['queue', 'workers', 'task', 'idem', 'dlq', 'oncall', 'reaper', 'jobdb'],
        dimNodes: ['app', 'jobapi', 'sched'],
        activeEdges: ['r3', 'r4', 'chk', 'done', 'r5', 'dl', 'reap'],
        dimEdges: ['w1', 'w2', 'r1', 'r2'],
        spotlightIds: ['workers', 'reaper'],
        toneOverrides: { workers: 'green' },
        badgeOverrides: { workers: { text: L('gia hạn lease', 'renewing lease', 'リース更新中'), tone: 'green' } },
        packets: [
          { edgeId: 'r3', kind: 'req', dur: 1.2 },
          { edgeId: 'r4', kind: 'req', dur: 1.1, delay: 0.5 },
          { edgeId: 'chk', kind: 'control', dur: 1.0, delay: 0.9 },
          { edgeId: 'done', kind: 'ok', dur: 1.0, delay: 1.4 },
          { edgeId: 'reap', kind: 'state', dur: 1.6, delay: 0.6 },
          { edgeId: 'r5', kind: 'warn', dur: 1.2, delay: 1.8 },
          { edgeId: 'dl', kind: 'warn', dur: 1.0, delay: 2.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R3 → R4 (→ R5)'), tone: 'ok' },
          { label: S('Lease'), value: L('30 s · gia hạn', '30 s · renewed', '30秒・更新'), tone: 'blue' },
          { label: L('Lần thử', 'Tries', '試行'), value: S('5 → dead letters'), tone: 'warn' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['app', 'jobapi', 'jobdb', 'sched'],
        dimNodes: ['idem', 'task', 'oncall', 'dlq', 'reaper', 'queue', 'workers'],
        activeEdges: ['w2', 'r1'],
        dimEdges: ['w1', 'r2', 'r3', 'r4', 'done', 'chk', 'r5', 'dl', 'reap'],
        spotlightIds: ['jobdb'],
        toneOverrides: { jobdb: 'red' },
        badgeOverrides: { jobdb: BOTTLENECK },
        packets: [
          { edgeId: 'w2', kind: 'req', count: 4, dur: 1.2 },
          { edgeId: 'r1', kind: 'fail', count: 6, dur: 0.9, delay: 0.3 },
        ],
        hud: [
          { label: S('0 0 * * *'), value: L('5M job lúc 00:00', '5M jobs at 00:00', '00:00に500万件'), tone: 'fail' },
          { label: L('Tải index', 'Index load', 'インデックス負荷'), value: S('83.3K/s'), tone: 'fail' },
          { label: L('Trễ bắt đầu', 'Start delay', '開始遅延'), value: S('~1 h'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['jobdb', 'sched', 'queue', 'workers', 'task'],
        dimNodes: ['app', 'jobapi', 'idem', 'oncall', 'dlq'],
        activeEdges: ['r1', 'r2', 'r3', 'r4', 'reap'],
        dimEdges: ['w1', 'w2', 'chk', 'r5', 'dl'],
        spotlightIds: ['jobdb', 'workers'],
        toneOverrides: { jobdb: 'green', workers: 'green' },
        badgeOverrides: {
          jobdb: SCALE_FIX,
          workers: { text: L('scale trước 0h', 'pre-scaled', '事前スケール'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'ok', count: 3, dur: 1.3 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.1, delay: 0.4 },
          { edgeId: 'r3', kind: 'req', count: 3, dur: 1.2, delay: 0.8 },
          { edgeId: 'r4', kind: 'ok', count: 2, dur: 1.1, delay: 1.2 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('PostgreSQL + queue') },
          { label: L('Khóa', 'Key', 'キー'), value: S('hash(job_id)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Lease + SKIP LOCKED', 'Leases + SKIP LOCKED', 'リース + SKIP LOCKED'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Có jitter 10 phút', '10 min jitter window', '10分のジッター'),
      labelAlt: L('Nửa đêm, không jitter', 'Midnight, no jitter', '真夜中・ジッターなし'),
      altStepPatch: {
        2: {
          toneOverrides: { workers: 'red', queue: 'red' },
          badgeOverrides: {
            workers: { text: L('hết slot', 'out of slots', 'スロット不足'), tone: 'red' },
            queue: { text: L('! TỒN ĐỌNG', '! BACKLOG', '! 滞留'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r3', kind: 'fail', count: 5, dur: 1.0 },
            { edgeId: 'reap', kind: 'warn', count: 3, dur: 1.2, delay: 0.4 },
            { edgeId: 'r5', kind: 'fail', count: 2, dur: 1.2, delay: 1.0 },
          ],
          hud: [{ label: L('Trễ bắt đầu', 'Start delay', '開始遅延'), value: S('~1 h'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { jobdb: 'red', workers: 'primary' },
          badgeOverrides: {
            jobdb: BOTTLENECK,
            workers: { text: L('chưa scale', 'not scaled', '未スケール'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r1', kind: 'fail', count: 6, dur: 0.9 },
            { edgeId: 'r3', kind: 'warn', count: 3, dur: 1.2, delay: 0.5 },
          ],
          hud: [{ label: L('Tải index', 'Index load', 'インデックス負荷'), value: S('83.3K/s'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-28 — Lock Service + Config Store
  'lock-service': {
    viewBox: [900, 430],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [],
    nodes: [
      { id: 'workerA', shape: 'rect', x: 24, y: 70, w: 140, h: 64, tone: 'neutral', label: S('Worker A'), sublabel: L('chủ lock cũ', 'old lock holder', '旧ロック保持者') },
      { id: 'workerB', shape: 'rect', x: 24, y: 310, w: 140, h: 64, tone: 'neutral', label: S('Worker B'), sublabel: L('chờ lock', 'waits for lock', 'ロック待ち') },
      { id: 'leader', shape: 'rect', x: 236, y: 190, w: 150, h: 64, tone: 'primary', label: S('Raft leader'), sublabel: L('sắp thứ tự ghi', 'orders writes', '書き込みを順序付け') },
      { id: 'f12', shape: 'rect', x: 468, y: 80, w: 150, h: 64, tone: 'neutral', label: S('Followers 1, 2'), sublabel: L('bản sao log', 'log copies', 'ログ複製') },
      { id: 'clients', shape: 'pill', x: 468, y: 190, w: 150, h: 64, tone: 'neutral', label: S('Config clients'), sublabel: S('watch /config') },
      { id: 'f34', shape: 'rect', x: 468, y: 300, w: 150, h: 64, tone: 'neutral', label: S('Followers 3, 4'), sublabel: L('bản sao log', 'log copies', 'ログ複製') },
      { id: 'store', shape: 'rect', x: 712, y: 190, w: 150, h: 64, tone: 'neutral', label: S('Protected store'), sublabel: L('kiểm tra token', 'checks token', 'トークンを確認') },
    ],
    edges: [
      { id: 'w1', d: 'M 164 102 L 200 102 L 200 210 L 236 210', arrow: true, label: S('W1'), labelX: 192, labelY: 160, labelAnchor: 'end' },
      { id: 'r1', d: 'M 164 342 L 200 342 L 200 238 L 236 238', arrow: true, label: S('R1'), labelX: 192, labelY: 295, labelAnchor: 'end' },
      { id: 'w2a', d: 'M 386 206 L 420 206 L 420 112 L 468 112', arrow: true, label: S('W2'), labelX: 428, labelY: 160, labelAnchor: 'start' },
      { id: 'w2b', d: 'M 386 238 L 420 238 L 420 332 L 468 332', arrow: true, label: S('W2'), labelX: 428, labelY: 290, labelAnchor: 'start' },
      { id: 'r2', d: 'M 386 222 L 468 222', arrow: true, dashed: true, tone: 'muted', label: S('R2'), labelX: 444, labelY: 216 },
      { id: 'w3', d: 'M 94 70 L 94 36 L 787 36 L 787 190', arrow: true, label: L('W3 · ghi với token 33', 'W3 · write with token 33', 'W3 · トークン33で書き込み'), labelX: 300, labelY: 30 },
      { id: 'r3', d: 'M 94 374 L 94 404 L 787 404 L 787 254', arrow: true, label: L('R3 · ghi với token 34', 'R3 · write with token 34', 'R3 · トークン34で書き込み'), labelX: 300, labelY: 398 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['leader', 'f12', 'f34'],
        dimNodes: ['workerA', 'workerB', 'store'],
        activeEdges: ['w2a', 'w2b'],
        dimEdges: ['w1', 'r1', 'w3', 'r3'],
        spotlightIds: ['leader'],
        packets: [
          { edgeId: 'w2a', kind: 'state', count: 3, dur: 1.4 },
          { edgeId: 'w2b', kind: 'state', count: 3, dur: 1.4, delay: 0.2 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.2, delay: 0.5 },
        ],
        hud: [
          { label: S('Keepalives'), value: S('5K/s'), tone: 'blue' },
          { label: L('Quorum', 'Quorum', 'クォーラム'), value: L('3 / 5 node', '3 of 5 nodes', '5台中3台'), tone: 'ok' },
          { label: L('Chịu lỗi', 'Survives', '耐障害'), value: L('2 node', '2 nodes', '2ノード') },
          { label: S('RAM'), value: S('100 MB') },
        ],
      },
      // 2 — Lock path W1 → W3
      {
        activeNodes: ['workerA', 'leader', 'f12', 'f34', 'store'],
        dimNodes: ['workerB', 'clients'],
        activeEdges: ['w1', 'w2a', 'w2b', 'w3'],
        dimEdges: ['r1', 'r2', 'r3'],
        spotlightIds: ['workerA', 'leader'],
        badgeOverrides: { workerA: { text: L('token 33', 'token 33', 'トークン33'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.3 },
          { edgeId: 'w2a', kind: 'state', dur: 1.1, delay: 0.5 },
          { edgeId: 'w2b', kind: 'state', dur: 1.1, delay: 0.5 },
          { edgeId: 'w3', kind: 'ok', dur: 2.2, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Fencing token'), value: S('rev 33'), tone: 'ok' },
          { label: L('Commit', 'Commit', 'コミット'), value: S('p99 < 20 ms') },
        ],
      },
      // 3 — Takeover + watch R1 → R3
      {
        activeNodes: ['workerB', 'leader', 'clients', 'store', 'f12', 'f34'],
        dimNodes: ['workerA'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'w3', 'w2a', 'w2b'],
        spotlightIds: ['workerB', 'clients'],
        toneOverrides: { workerB: 'green' },
        badgeOverrides: {
          workerB: { text: L('token 34', 'token 34', 'トークン34'), tone: 'green' },
          store: { text: L('max = 34', 'max = 34', '最大 = 34'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.3 },
          { edgeId: 'r2', kind: 'state', count: 3, dur: 1.0, delay: 0.5 },
          { edgeId: 'r3', kind: 'ok', dur: 2.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: S('Watch'), value: L('từ rev 1042', 'from rev 1042', 'rev 1042から'), tone: 'blue' },
          { label: L('1 thay đổi config', '1 config change', '設定変更1回'), value: S('50 MB sent') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['workerA', 'workerB', 'store'],
        dimNodes: ['leader', 'f12', 'f34', 'clients'],
        activeEdges: ['w3', 'r3'],
        dimEdges: ['w1', 'r1', 'w2a', 'w2b', 'r2'],
        spotlightIds: ['workerA'],
        toneOverrides: { workerA: 'red' },
        badgeOverrides: { workerA: BOTTLENECK },
        packets: [
          { edgeId: 'r3', kind: 'ok', dur: 2.0 },
          { edgeId: 'w3', kind: 'fail', count: 2, dur: 2.0, delay: 1.0 },
        ],
        hud: [
          { label: L('GC pause', 'GC pause', 'GC停止'), value: L('40 s > lease 30 s', '40 s > 30 s lease', '40秒 > リース30秒'), tone: 'fail' },
          { label: L('Ghi muộn', 'Late write', '遅れた書き込み'), value: L('token 33 sau 34', 'token 33 after 34', '34の後に33'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['workerA', 'workerB', 'store', 'leader'],
        dimNodes: ['f12', 'f34', 'clients'],
        activeEdges: ['w3', 'r3'],
        dimEdges: ['w1', 'r1', 'w2a', 'w2b', 'r2'],
        spotlightIds: ['store'],
        toneOverrides: { store: 'green' },
        badgeOverrides: {
          store: SCALE_FIX,
          workerA: { text: L('33 bị từ chối', '33 rejected', '33は拒否'), tone: 'red' },
        },
        packets: [
          { edgeId: 'r3', kind: 'ok', dur: 2.0 },
          { edgeId: 'w3', kind: 'fail', dur: 2.0, delay: 1.0 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('etcd / ZooKeeper') },
          { label: L('Khóa', 'Key', 'キー'), value: L('không, 1 Raft group', 'none, one Raft group', 'なし・Raft 1組'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Lease + fencing token', 'Leases + fencing tokens', 'リース + フェンシング'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Store kiểm tra token', 'Store checks token', 'ストアがトークン確認'),
      labelAlt: L('Không có fencing', 'No fencing check', 'フェンシングなし'),
      altStepPatch: {
        2: {
          activeNodes: ['workerB', 'leader', 'clients', 'store', 'workerA'],
          activeEdges: ['r1', 'r2', 'r3', 'w3'],
          toneOverrides: { store: 'red' },
          badgeOverrides: { store: { text: L('33 ghi đè 34', '33 overwrote 34', '33が34を上書き'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', dur: 1.3 },
            { edgeId: 'r3', kind: 'ok', dur: 2.0, delay: 0.6 },
            { edgeId: 'w3', kind: 'warn', dur: 2.0, delay: 1.6 },
          ],
          hud: [{ label: L('Dữ liệu', 'Data', 'データ'), value: L('bị hỏng', 'corrupted', '破損'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { store: 'red' },
          badgeOverrides: {
            store: { text: L('! nhận 33', '! accepts 33', '! 33を受理'), tone: 'red' },
            workerA: BOTTLENECK,
          },
          packets: [
            { edgeId: 'r3', kind: 'ok', dur: 2.0 },
            { edgeId: 'w3', kind: 'warn', dur: 2.0, delay: 1.0 },
          ],
          hud: [{ label: L('Chủ cũ', 'Stale owner', '古い所有者'), value: L('ghi thành công', 'write succeeded', '書き込み成功'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-29 — LLM Inference Gateway
  'llm-gateway': {
    viewBox: [900, 410],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-gpu',
        x: 696,
        y: 14,
        w: 182,
        h: 240,
        label: L('Pod GPU', 'GPU pods', 'GPU Pod'),
        tone: 'orange',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'client', shape: 'pill', x: 24, y: 176, w: 136, h: 64, tone: 'neutral', label: S('Client'), sublabel: S('SSE stream') },
      { id: 'gateway', shape: 'rect', x: 236, y: 176, w: 150, h: 64, tone: 'primary', label: S('LLM gateway'), sublabel: L('auth, giới hạn', 'auth, limits', '認証・制限') },
      { id: 'buckets', shape: 'rect', x: 236, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Token buckets'), sublabel: L('TPM theo key', 'TPM per key', 'キーごとのTPM') },
      { id: 'semcache', shape: 'rect', x: 236, y: 316, w: 150, h: 64, tone: 'neutral', label: S('Semantic cache'), sublabel: L('câu trả lời FAQ', 'FAQ answers', 'FAQの回答') },
      { id: 'admission', shape: 'rect', x: 468, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Admission'), sublabel: L('xếp hàng, shed', 'queue, shed', 'キュー・shed') },
      { id: 'router', shape: 'rect', x: 468, y: 176, w: 150, h: 64, tone: 'primary', label: S('Prefix router'), sublabel: L('hash của prefix', 'hash of prefix', 'プレフィックスのハッシュ') },
      { id: 'usage', shape: 'rect', x: 468, y: 316, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Usage events'), sublabel: S('tokens in / out') },
      { id: 'pod1', shape: 'rect', x: 712, y: 40, w: 150, h: 64, tone: 'neutral', label: S('GPU pod 1'), sublabel: L('prefix ấm', 'prefix warm', 'プレフィックス温') },
      { id: 'pod2', shape: 'rect', x: 712, y: 176, w: 150, h: 64, tone: 'neutral', label: S('GPU pod 2'), sublabel: L('bộ nhớ KV', 'KV memory', 'KVメモリ') },
      { id: 'backup', shape: 'rect', x: 712, y: 316, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('Backup model'), sublabel: L('nhà cung cấp khác', 'other provider', '別プロバイダー') },
    ],
    edges: [
      { id: 'q1', d: 'M 160 198 L 236 198', arrow: true, label: S('Q1'), labelX: 198, labelY: 190 },
      { id: 's2', d: 'M 236 220 L 160 220', arrow: true, label: S('S2'), labelX: 198, labelY: 236 },
      { id: 'q2', d: 'M 311 176 L 311 104', arrow: true, label: S('Q2'), labelX: 320, labelY: 144, labelAnchor: 'start' },
      { id: 'q3', d: 'M 311 240 L 311 316', arrow: true, label: S('Q3'), labelX: 320, labelY: 282, labelAnchor: 'start' },
      { id: 'gr', d: 'M 386 208 L 468 208', arrow: true },
      { id: 'adm', d: 'M 543 104 L 543 176', arrow: true },
      { id: 'q4', d: 'M 618 194 L 660 194 L 660 72 L 712 72', arrow: true, label: S('Q4'), labelX: 652, labelY: 140, labelAnchor: 'end' },
      { id: 's1', d: 'M 712 92 L 680 92 L 680 208 L 618 208', arrow: true, label: S('S1'), labelX: 688, labelY: 150, labelAnchor: 'start' },
      { id: 'hot', d: 'M 618 222 L 712 222', arrow: true },
      { id: 'bk', d: 'M 618 234 L 640 234 L 640 348 L 712 348', arrow: true, dashed: true, tone: 'muted', label: L('dự phòng', 'fallback', '予備'), labelX: 676, labelY: 340 },
      { id: 's3', d: 'M 543 240 L 543 316', arrow: true, dashed: true, tone: 'muted', label: S('S3'), labelX: 552, labelY: 282, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'gateway', 'pod1', 'pod2'],
        dimNodes: ['buckets', 'semcache', 'admission', 'usage', 'backup'],
        activeEdges: ['q1'],
        dimEdges: ['s2', 'q2', 'q3', 'adm', 's1', 'bk', 's3'],
        spotlightIds: ['gateway'],
        packets: [{ edgeId: 'q1', kind: 'req', count: 4, dur: 1.6 }],
        hud: [
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('348/s'), tone: 'warn' },
          { label: L('Output đỉnh', 'Peak output', 'ピーク出力'), value: S('174K tok/s'), tone: 'blue' },
          { label: L('Replica @5K tok/s', 'Replicas @5K tok/s', 'レプリカ @5K'), value: S('35') },
          { label: L('KV / token', 'KV / token', 'KV / トークン'), value: S('328 KB'), tone: 'violet' },
        ],
      },
      // 2 — Request path Q1 → Q4
      {
        activeNodes: ['client', 'gateway', 'buckets', 'semcache', 'admission', 'router', 'pod1'],
        dimNodes: ['usage', 'pod2', 'backup'],
        activeEdges: ['q1', 'q2', 'q3', 'gr', 'adm', 'q4'],
        dimEdges: ['s2', 's1', 'hot', 'bk', 's3'],
        spotlightIds: ['router', 'buckets'],
        packets: [
          { edgeId: 'q1', kind: 'req', dur: 1.2 },
          { edgeId: 'q2', kind: 'control', dur: 1.0, delay: 0.4 },
          { edgeId: 'q3', kind: 'req', dur: 1.0, delay: 0.8 },
          { edgeId: 'gr', kind: 'req', dur: 1.0, delay: 1.2 },
          { edgeId: 'q4', kind: 'req', dur: 1.3, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('Q1 → Q4'), tone: 'blue' },
          { label: L('Giữ chỗ', 'Reserve', '予約'), value: S('prompt + max_tokens') },
          { label: L('Định tuyến', 'Route', 'ルート'), value: S('hash(first 1,024 tok)'), tone: 'ok' },
        ],
      },
      // 3 — Stream path S1 → S3
      {
        activeNodes: ['pod1', 'router', 'gateway', 'client', 'usage'],
        dimNodes: ['buckets', 'semcache', 'admission', 'pod2', 'backup'],
        activeEdges: ['s1', 'gr', 's2', 's3'],
        dimEdges: ['q1', 'q2', 'q3', 'adm', 'q4', 'hot', 'bk'],
        spotlightIds: ['pod1'],
        toneOverrides: { pod1: 'green' },
        badgeOverrides: { pod1: { text: S('WARM'), tone: 'green' } },
        packets: [
          { edgeId: 's1', kind: 'ok', count: 3, dur: 1.4 },
          { edgeId: 's2', kind: 'ok', count: 4, dur: 1.0, delay: 0.5 },
          { edgeId: 's3', kind: 'state', dur: 1.2, delay: 1.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('S1 → S2 → S3'), tone: 'ok' },
          { label: S('Prefill'), value: L('bỏ qua (đã cache)', 'skipped (cached)', '省略（キャッシュ済）'), tone: 'ok' },
          { label: L('Cuối stream', 'Stream end', '終了時'), value: L('hoàn token thừa', 'refund unused', '未使用分を返却') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['router', 'pod1', 'pod2'],
        dimNodes: ['buckets', 'semcache', 'admission', 'usage', 'backup', 'client'],
        activeEdges: ['gr', 'q4', 'hot'],
        dimEdges: ['q1', 's2', 'q2', 'q3', 'adm', 's1', 'bk', 's3'],
        spotlightIds: ['pod2'],
        labelOverrides: { router: L('Round robin', 'Round robin', 'ラウンドロビン') },
        toneOverrides: { pod2: 'red', router: 'neutral' },
        badgeOverrides: {
          pod2: BOTTLENECK,
          pod1: { text: S('COLD'), tone: 'red' },
        },
        packets: [
          { edgeId: 'gr', kind: 'req', count: 4, dur: 1.2 },
          { edgeId: 'q4', kind: 'warn', count: 3, dur: 1.3, delay: 0.3 },
          { edgeId: 'hot', kind: 'fail', count: 4, dur: 1.0, delay: 0.4 },
        ],
        hud: [
          { label: L('Prompt 10K token', '10K-token prompt', '1万トークン'), value: L('tính lại ở mọi pod', 'recomputed on every pod', '全Podで再計算'), tone: 'fail' },
          { label: L('Bộ nhớ KV', 'KV memory', 'KVメモリ'), value: S('100%'), tone: 'fail' },
          { label: S('TTFT p95'), value: S('> 1 s ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['router', 'pod1', 'pod2', 'backup', 'admission'],
        dimNodes: ['buckets', 'semcache', 'usage', 'client'],
        activeEdges: ['gr', 'q4', 's1', 'adm', 'bk'],
        dimEdges: ['q1', 's2', 'q2', 'q3', 's3', 'hot'],
        spotlightIds: ['router', 'pod1'],
        toneOverrides: { router: 'green', pod1: 'green' },
        badgeOverrides: {
          router: SCALE_FIX,
          pod1: { text: S('WARM'), tone: 'green' },
        },
        packets: [
          { edgeId: 'gr', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'q4', kind: 'ok', count: 3, dur: 1.3, delay: 0.3 },
          { edgeId: 's1', kind: 'ok', count: 2, dur: 1.4, delay: 1.0 },
          { edgeId: 'adm', kind: 'control', dur: 1.2, delay: 0.6 },
          { edgeId: 'bk', kind: 'warn', dur: 1.6, delay: 1.5 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('Redis + bộ nhớ GPU', 'Redis + GPU memory', 'Redis + GPUメモリ') },
          { label: L('Khóa', 'Key', 'キー'), value: S('hash(prompt prefix)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: S('KV-cache affinity'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Định tuyến theo hash prefix', 'Prefix-hash routing', 'プレフィックスハッシュ'),
      labelAlt: L('Round robin', 'Round robin', 'ラウンドロビン'),
      altStepPatch: {
        2: {
          activeEdges: ['s1', 'gr', 's2', 's3', 'hot'],
          labelOverrides: { router: L('Round robin', 'Round robin', 'ラウンドロビン') },
          toneOverrides: { pod1: 'neutral', pod2: 'red' },
          badgeOverrides: {
            pod1: { text: S('COLD'), tone: 'red' },
            pod2: { text: L('tính lại', 'recompute', '再計算'), tone: 'red' },
          },
          packets: [
            { edgeId: 'hot', kind: 'fail', count: 3, dur: 1.0 },
            { edgeId: 's1', kind: 'warn', count: 2, dur: 2.2, delay: 0.6 },
            { edgeId: 's2', kind: 'warn', count: 2, dur: 1.4, delay: 1.4 },
          ],
          hud: [{ label: S('TTFT p95'), value: S('> 1 s ↑'), tone: 'fail' }],
        },
        4: {
          activeEdges: ['gr', 'q4', 'hot'],
          labelOverrides: { router: L('Round robin', 'Round robin', 'ラウンドロビン') },
          toneOverrides: { router: 'neutral', pod1: 'neutral', pod2: 'red' },
          badgeOverrides: {
            router: { text: L('không affinity', 'no affinity', '親和性なし'), tone: 'red' },
            pod1: { text: S('COLD'), tone: 'red' },
            pod2: BOTTLENECK,
          },
          packets: [
            { edgeId: 'q4', kind: 'warn', count: 3, dur: 1.3 },
            { edgeId: 'hot', kind: 'fail', count: 4, dur: 1.0, delay: 0.3 },
          ],
          hud: [{ label: L('Bộ nhớ KV', 'KV memory', 'KVメモリ'), value: S('100%'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-30 — Production RAG Platform
  'rag-platform': {
    viewBox: [900, 410],
    legendKeys: ['req', 'ok', 'fail', 'state'],
    groups: [
      {
        id: 'g-index',
        x: 16,
        y: 14,
        w: 856,
        h: 104,
        label: L('Đường index (bất đồng bộ)', 'Index path (async)', 'インデックス経路（非同期）'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-ask',
        x: 216,
        y: 150,
        w: 656,
        h: 244,
        label: L('Đường hỏi', 'Ask path', '質問経路'),
        sublabel: S('P95 < 300 ms'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'sources', shape: 'rect', x: 24, y: 40, w: 136, h: 64, tone: 'neutral', dashed: true, label: L('Nguồn', 'Sources', 'ソース'), sublabel: S('docs, wikis') },
      { id: 'queue', shape: 'rect', x: 236, y: 40, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Change queue'), sublabel: L('ID tài liệu', 'doc IDs', '文書ID') },
      { id: 'parse', shape: 'rect', x: 468, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Parse + chunk'), sublabel: S('~500 tokens') },
      { id: 'embed', shape: 'rect', x: 712, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Embed + index'), sublabel: L('batch trên GPU', 'batched on GPU', 'GPUでバッチ') },
      { id: 'user', shape: 'pill', x: 24, y: 176, w: 136, h: 64, tone: 'neutral', label: L('Người dùng', 'User', 'ユーザー'), sublabel: L('đặt câu hỏi', 'asks a question', '質問する') },
      { id: 'ragapi', shape: 'rect', x: 236, y: 176, w: 150, h: 64, tone: 'primary', label: S('RAG API'), sublabel: L('kiểm tra quyền', 'checks access', 'アクセス確認') },
      { id: 'hybrid', shape: 'rect', x: 468, y: 176, w: 150, h: 64, tone: 'primary', label: S('Hybrid search'), sublabel: L('gộp bằng RRF', 'merge with RRF', 'RRFで統合') },
      { id: 'hnsw', shape: 'rect', x: 712, y: 176, w: 150, h: 64, tone: 'neutral', label: S('HNSW index'), sublabel: L('vector trong RAM', 'vectors in RAM', 'RAM上のベクトル') },
      { id: 'llm', shape: 'rect', x: 236, y: 316, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('LLM'), sublabel: L('trả lời + trích dẫn', 'answer + cites', '回答 + 引用') },
      { id: 'reranker', shape: 'rect', x: 468, y: 316, w: 150, h: 64, tone: 'neutral', label: S('Reranker'), sublabel: S('100 → 5') },
      { id: 'bm25', shape: 'rect', x: 712, y: 316, w: 150, h: 64, tone: 'neutral', label: S('BM25 index'), sublabel: L('từ chính xác', 'exact words', '完全一致の語') },
    ],
    edges: [
      { id: 'w1', d: 'M 160 72 L 236 72', arrow: true, label: S('W1'), labelX: 198, labelY: 64 },
      { id: 'w2', d: 'M 386 72 L 468 72', arrow: true, label: S('W2'), labelX: 427, labelY: 64 },
      { id: 'pe', d: 'M 618 72 L 712 72', arrow: true },
      { id: 'w3', d: 'M 787 104 L 787 176', arrow: true, label: S('W3'), labelX: 796, labelY: 144, labelAnchor: 'start' },
      { id: 'w3b', d: 'M 862 84 L 882 84 L 882 348 L 862 348', arrow: true },
      { id: 'r1', d: 'M 160 208 L 236 208', arrow: true, label: S('R1'), labelX: 198, labelY: 200 },
      { id: 'ar', d: 'M 386 208 L 468 208', arrow: true },
      { id: 'r2', d: 'M 618 200 L 712 200', arrow: true, label: S('R2'), labelX: 665, labelY: 193 },
      { id: 'r2b', d: 'M 618 224 L 650 224 L 650 340 L 712 340', arrow: true },
      { id: 'r3', d: 'M 543 240 L 543 316', arrow: true, label: S('R3'), labelX: 552, labelY: 282, labelAnchor: 'start' },
      { id: 'r4', d: 'M 468 348 L 386 348', arrow: true, label: S('R4'), labelX: 427, labelY: 340 },
      { id: 'ans', d: 'M 311 316 L 311 240', arrow: true, label: L('trả lời', 'answer', '回答'), labelX: 320, labelY: 282, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['user', 'ragapi', 'hnsw', 'embed'],
        dimNodes: ['sources', 'queue', 'parse', 'llm', 'reranker', 'bm25'],
        activeEdges: ['r1', 'w3'],
        dimEdges: ['w1', 'w2', 'pe', 'w3b', 'r2b', 'r3', 'r4', 'ans'],
        spotlightIds: ['hnsw'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.6 },
          { edgeId: 'w3', kind: 'state', count: 3, dur: 1.2, delay: 0.4 },
        ],
        hud: [
          { label: L('Vector (10/tài liệu)', 'Vectors (10/doc)', 'ベクトル（10/文書）'), value: S('100M'), tone: 'blue' },
          { label: L('Thô, 768 float', 'Raw, 768 floats', '生、768 float'), value: S('307 GB'), tone: 'warn' },
          { label: L('Truy vấn', 'Queries', 'クエリ'), value: S('116/s → 348/s') },
        ],
      },
      // 2 — Index path W1 → W3
      {
        activeNodes: ['sources', 'queue', 'parse', 'embed', 'hnsw', 'bm25'],
        dimNodes: ['user', 'ragapi', 'hybrid', 'llm', 'reranker'],
        activeEdges: ['w1', 'w2', 'pe', 'w3', 'w3b'],
        dimEdges: ['r1', 'ar', 'r2', 'r2b', 'r3', 'r4', 'ans'],
        spotlightIds: ['parse', 'embed'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 1.1, delay: 0.4 },
          { edgeId: 'pe', kind: 'state', count: 3, dur: 1.1, delay: 0.8 },
          { edgeId: 'w3', kind: 'ok', count: 2, dur: 1.0, delay: 1.3 },
          { edgeId: 'w3b', kind: 'ok', count: 2, dur: 1.6, delay: 1.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Chunk'), value: L('~500 token / heading', '~500 tokens / heading', '見出しごと約500'), tone: 'ok' },
          { label: S('HNSW'), value: S('M=16 · ef=100') },
        ],
      },
      // 3 — Ask path R1 → R4
      {
        activeNodes: ['user', 'ragapi', 'hybrid', 'hnsw', 'bm25', 'reranker', 'llm'],
        dimNodes: ['sources', 'queue', 'parse', 'embed'],
        activeEdges: ['r1', 'ar', 'r2', 'r2b', 'r3', 'r4', 'ans'],
        dimEdges: ['w1', 'w2', 'pe', 'w3', 'w3b'],
        spotlightIds: ['hybrid', 'reranker'],
        badgeOverrides: { hybrid: { text: S('RRF k=60'), tone: 'blue' } },
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.0 },
          { edgeId: 'ar', kind: 'req', dur: 1.0, delay: 0.3 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.0, delay: 0.6 },
          { edgeId: 'r2b', kind: 'req', count: 2, dur: 1.2, delay: 0.6 },
          { edgeId: 'r3', kind: 'state', count: 3, dur: 1.0, delay: 1.2 },
          { edgeId: 'r4', kind: 'ok', dur: 1.0, delay: 1.7 },
          { edgeId: 'ans', kind: 'ok', dur: 1.0, delay: 2.1 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R4'), tone: 'ok' },
          { label: L('RRF hạng 1', 'RRF top', 'RRF 1位'), value: S('d2 0.0325'), tone: 'blue' },
          { label: L('Đưa cho LLM', 'To the LLM', 'LLMへ'), value: L('5 chunk', '5 chunks', '5チャンク') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['ragapi', 'hybrid', 'hnsw', 'reranker'],
        dimNodes: ['sources', 'queue', 'parse', 'embed', 'llm', 'bm25', 'user'],
        activeEdges: ['ar', 'r2', 'r3'],
        dimEdges: ['w1', 'w2', 'pe', 'w3', 'w3b', 'r1', 'r2b', 'r4', 'ans'],
        spotlightIds: ['hnsw'],
        toneOverrides: { hnsw: 'red' },
        badgeOverrides: { hnsw: BOTTLENECK },
        packets: [
          { edgeId: 'ar', kind: 'req', count: 3, dur: 1.1 },
          { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.0, delay: 0.3 },
          { edgeId: 'r3', kind: 'fail', dur: 1.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Vector thô trong RAM', 'Raw vectors in RAM', 'RAM上の生ベクトル'), value: S('307 GB'), tone: 'fail' },
          { label: L('Lọc ACL chặt', 'Strict ACL filter', '厳しいACL'), value: L('quá ít hàng xóm', 'too few neighbors', '近傍が不足'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['ragapi', 'hybrid', 'hnsw', 'bm25', 'reranker', 'llm'],
        dimNodes: ['sources', 'queue', 'parse', 'embed'],
        activeEdges: ['ar', 'r2', 'r2b', 'r3', 'r4'],
        dimEdges: ['w1', 'w2', 'pe', 'w3', 'w3b', 'r1', 'ans'],
        spotlightIds: ['hnsw'],
        labelOverrides: { hnsw: S('HNSW · int8') },
        toneOverrides: { hnsw: 'green', reranker: 'green' },
        badgeOverrides: {
          hnsw: SCALE_FIX,
          reranker: { text: L('top 100 → 5', 'top 100 → 5', '上位100 → 5'), tone: 'green' },
        },
        packets: [
          { edgeId: 'ar', kind: 'req', count: 2, dur: 1.1 },
          { edgeId: 'r2', kind: 'ok', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'r2b', kind: 'ok', count: 2, dur: 1.2, delay: 0.3 },
          { edgeId: 'r3', kind: 'state', count: 2, dur: 1.0, delay: 1.0 },
          { edgeId: 'r4', kind: 'ok', dur: 1.0, delay: 1.6 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('pgvector + BM25') },
          { label: L('Khóa', 'Key', 'キー'), value: S('tenant_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Hybrid search + rerank', 'Hybrid search + rerank', 'ハイブリッド + リランク'), tone: 'ok' },
          { label: S('int8'), value: S('76.8 GB'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('int8 + shard theo tenant', 'int8 + tenant shards', 'int8 + テナント分割'),
      labelAlt: L('Vector thô + lọc ACL chặt', 'Raw vectors + strict ACL', '生ベクトル + 厳しいACL'),
      altStepPatch: {
        2: {
          toneOverrides: { hnsw: 'red' },
          badgeOverrides: {
            hnsw: { text: L('ít hàng xóm', 'few neighbors', '近傍不足'), tone: 'red' },
            reranker: { text: L('5 chunk yếu', '5 weak chunks', '弱い5件'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r1', kind: 'req', dur: 1.0 },
            { edgeId: 'ar', kind: 'req', dur: 1.0, delay: 0.3 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.0, delay: 0.6 },
            { edgeId: 'r2b', kind: 'req', count: 2, dur: 1.2, delay: 0.6 },
            { edgeId: 'r3', kind: 'fail', dur: 1.0, delay: 1.2 },
            { edgeId: 'r4', kind: 'fail', dur: 1.0, delay: 1.7 },
          ],
          hud: [{ label: S('recall@5'), value: S('↓↓'), tone: 'fail' }],
        },
        4: {
          labelOverrides: { hnsw: S('HNSW index') },
          toneOverrides: { hnsw: 'red', reranker: 'neutral' },
          badgeOverrides: {
            hnsw: BOTTLENECK,
            reranker: { text: L('5 chunk yếu', '5 weak chunks', '弱い5件'), tone: 'red' },
          },
          packets: [
            { edgeId: 'ar', kind: 'req', count: 3, dur: 1.1 },
            { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.0, delay: 0.3 },
            { edgeId: 'r3', kind: 'fail', dur: 1.2, delay: 1.0 },
          ],
          hud: [{ label: L('RAM cần', 'RAM needed', '必要RAM'), value: S('307 GB'), tone: 'fail' }],
        },
      },
    },
  },
};
