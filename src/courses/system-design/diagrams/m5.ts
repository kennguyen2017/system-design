import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

const BOTTLENECK = L('! NGHẼN', '! BOTTLENECK', '! ボトルネック');
const SCALE_FIX = S('SCALE FIX');

export const SD_DIAGRAMS_M5: Record<string, DiagramSpec> = {
  // SD-21 — Kafka-Style Message Log
  'message-log': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-topic',
        x: 372,
        y: 20,
        w: 160,
        h: 366,
        label: L('Topic: orders', 'Topic: orders', 'Topic: orders'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-billing',
        x: 552,
        y: 20,
        w: 160,
        h: 366,
        label: L('Group: billing', 'Group: billing', 'Group: billing'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'producers', shape: 'pill', x: 24, y: 178, w: 136, h: 64, tone: 'neutral', label: S('Producers'), sublabel: L('gom batch, nén', 'batch, compress', 'バッチ・圧縮') },
      { id: 'partitioner', shape: 'rect', x: 204, y: 178, w: 136, h: 64, tone: 'primary', label: S('Partitioner'), sublabel: S('hash(key)') },
      { id: 'followers', shape: 'rect', x: 204, y: 48, w: 136, h: 64, tone: 'neutral', label: S('Followers'), sublabel: L('trên 2 broker', 'on 2 brokers', '2台のbroker上') },
      { id: 'kraft', shape: 'rect', x: 204, y: 308, w: 136, h: 64, tone: 'neutral', label: S('KRaft quorum'), sublabel: L('leader, config', 'leaders, config', 'リーダー・設定') },
      { id: 'p0', shape: 'rect', x: 384, y: 48, w: 136, h: 64, tone: 'neutral', label: S('Partition 0'), sublabel: S('leader: broker 1') },
      { id: 'p1', shape: 'rect', x: 384, y: 178, w: 136, h: 64, tone: 'neutral', label: S('Partition 1'), sublabel: S('leader: broker 2') },
      { id: 'p2', shape: 'rect', x: 384, y: 308, w: 136, h: 64, tone: 'neutral', label: S('Partition 2'), sublabel: S('leader: broker 3') },
      { id: 'c1', shape: 'rect', x: 564, y: 48, w: 136, h: 64, tone: 'neutral', label: S('Consumer 1'), sublabel: S('group billing') },
      { id: 'c2', shape: 'rect', x: 564, y: 178, w: 136, h: 64, tone: 'neutral', label: S('Consumer 2'), sublabel: S('group billing') },
      { id: 'c3', shape: 'rect', x: 564, y: 308, w: 136, h: 64, tone: 'neutral', label: S('Consumer 3'), sublabel: S('group billing') },
      { id: 'offsets', shape: 'rect', x: 744, y: 178, w: 136, h: 64, tone: 'sand', label: S('Offset store'), sublabel: S('(group, partition)') },
    ],
    edges: [
      { id: 'w1', d: 'M 160 210 L 204 210', arrow: true, label: S('W1'), labelX: 182, labelY: 202 },
      { id: 'w2a', d: 'M 340 196 L 354 196 L 354 96 L 384 96', arrow: true },
      { id: 'w2', d: 'M 340 210 L 384 210', arrow: true, label: S('W2'), labelX: 370, labelY: 203 },
      { id: 'w2c', d: 'M 340 224 L 354 224 L 354 324 L 384 324', arrow: true },
      { id: 'w3', d: 'M 384 72 L 340 72', arrow: true, label: S('W3'), labelX: 366, labelY: 64 },
      { id: 'meta', d: 'M 340 354 L 384 354', dashed: true, arrow: true, tone: 'muted' },
      { id: 'r1', d: 'M 520 80 L 564 80', arrow: true, label: S('R1'), labelX: 542, labelY: 72 },
      { id: 'r2', d: 'M 520 210 L 564 210', arrow: true, label: S('R2'), labelX: 542, labelY: 202 },
      { id: 'r3', d: 'M 520 340 L 564 340', arrow: true, label: S('R3'), labelX: 542, labelY: 332 },
      { id: 'rebal', d: 'M 632 308 L 632 242', dashed: true, arrow: true, tone: 'muted', label: L('rebalance', 'rebalance', 'リバランス'), labelX: 640, labelY: 280, labelAnchor: 'start' },
      { id: 'commit', d: 'M 700 210 L 744 210', arrow: true, label: S('commit'), labelX: 722, labelY: 202 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['producers', 'partitioner'],
        dimNodes: ['followers', 'kraft', 'p0', 'p1', 'p2', 'c1', 'c2', 'c3', 'offsets'],
        activeEdges: ['w1'],
        dimEdges: ['w2a', 'w2', 'w2c', 'w3', 'meta', 'r1', 'r2', 'r3', 'rebal', 'commit'],
        spotlightIds: ['producers'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 4, dur: 1.4 }],
        hud: [
          { label: L('Ghi vào', 'Ingest', '取り込み'), value: S('1 GB/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('3 GB/s'), tone: 'warn' },
          { label: L('7 ngày × 3 bản', '7 days × 3 copies', '7日 × 3コピー'), value: S('1.82 PB') },
          { label: L('Partition @10 MB/s', 'Partitions @10 MB/s', 'パーティション @10 MB/s'), value: S('300'), tone: 'ok' },
        ],
      },
      // 2 — Produce path
      {
        activeNodes: ['producers', 'partitioner', 'p0', 'p1', 'p2', 'followers', 'kraft'],
        dimNodes: ['c1', 'c2', 'c3', 'offsets'],
        activeEdges: ['w1', 'w2a', 'w2', 'w2c', 'w3', 'meta'],
        dimEdges: ['r1', 'r2', 'r3', 'rebal', 'commit'],
        spotlightIds: ['partitioner', 'p0'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.4 },
          { edgeId: 'w2a', kind: 'req', dur: 1.4, delay: 0.4 },
          { edgeId: 'w2', kind: 'req', dur: 1.0, delay: 0.5 },
          { edgeId: 'w2c', kind: 'req', dur: 1.4, delay: 0.6 },
          { edgeId: 'w3', kind: 'state', dur: 1.0, delay: 1.1 },
          { edgeId: 'meta', kind: 'control', dur: 1.8, delay: 0.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Partition'), value: S('murmur2(key) % 300') },
          { label: S('Ack'), value: S('acks=all · min.insync=2'), tone: 'ok' },
        ],
      },
      // 3 — Consume path
      {
        activeNodes: ['p0', 'p1', 'p2', 'c1', 'c2', 'c3', 'offsets'],
        dimNodes: ['producers', 'partitioner', 'followers', 'kraft'],
        activeEdges: ['r1', 'r2', 'r3', 'commit', 'rebal'],
        dimEdges: ['w1', 'w2a', 'w2', 'w2c', 'w3', 'meta'],
        spotlightIds: ['offsets'],
        badgeOverrides: { offsets: { text: L('next 6 · lag 4', 'next 6 · lag 4', 'next 6 · lag 4'), tone: 'sand' } },
        packets: [
          { edgeId: 'r1', kind: 'ok', count: 2, dur: 1.2 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.2, delay: 0.2 },
          { edgeId: 'r3', kind: 'ok', count: 2, dur: 1.2, delay: 0.4 },
          { edgeId: 'commit', kind: 'state', dur: 1.0, delay: 1.0 },
          { edgeId: 'rebal', kind: 'control', dur: 1.6, delay: 1.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('Giao hàng', 'Delivery', '配信'), value: S('at-least-once'), tone: 'blue' },
          { label: L('Đọc có xóa?', 'Read deletes?', '読むと消える？'), value: L('Không', 'No', 'いいえ') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['partitioner', 'p1', 'c2'],
        dimNodes: ['followers', 'kraft', 'offsets', 'producers'],
        activeEdges: ['w2', 'r2'],
        dimEdges: ['w1', 'w3', 'meta', 'commit', 'rebal', 'w2a', 'w2c', 'r1', 'r3'],
        spotlightIds: ['p1'],
        toneOverrides: { p1: 'red', c2: 'red' },
        badgeOverrides: {
          p1: { text: BOTTLENECK, tone: 'red' },
          c2: { text: L('LAG ↑', 'LAG ↑', 'LAG ↑'), tone: 'red' },
          c1: { text: L('RẢNH', 'IDLE', 'アイドル'), tone: 'neutral' },
          c3: { text: L('RẢNH', 'IDLE', 'アイドル'), tone: 'neutral' },
        },
        packets: [
          { edgeId: 'w2', kind: 'req', count: 6, dur: 0.9 },
          { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.6, delay: 0.3 },
        ],
        hud: [
          { label: L('Key nóng', 'Hot key', 'ホットキー'), value: L('1 khách → 1 partition', '1 customer → 1 partition', '1顧客 → 1パーティション'), tone: 'fail' },
          { label: S('Consumer lag'), value: S('↑↑'), tone: 'fail' },
          { label: L('Thêm consumer', 'More consumers', 'コンシューマー追加'), value: L('vô ích', 'no help', '効果なし'), tone: 'warn' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['partitioner', 'p0', 'p1', 'p2', 'c1', 'c2', 'c3'],
        dimNodes: ['followers', 'kraft', 'offsets'],
        activeEdges: ['w1', 'w2a', 'w2', 'w2c', 'r1', 'r2', 'r3'],
        dimEdges: ['w3', 'meta', 'commit', 'rebal'],
        spotlightIds: ['partitioner'],
        toneOverrides: { partitioner: 'green' },
        badgeOverrides: {
          partitioner: { text: SCALE_FIX, tone: 'dark' },
          p1: { text: S('customer#0..9'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 },
          { edgeId: 'w2a', kind: 'ok', count: 2, dur: 1.4, delay: 0.4 },
          { edgeId: 'w2', kind: 'ok', count: 2, dur: 1.0, delay: 0.4 },
          { edgeId: 'w2c', kind: 'ok', count: 2, dur: 1.4, delay: 0.4 },
          { edgeId: 'r1', kind: 'ok', dur: 1.0, delay: 1.0 },
          { edgeId: 'r2', kind: 'ok', dur: 1.0, delay: 1.0 },
          { edgeId: 'r3', kind: 'ok', dur: 1.0, delay: 1.0 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('Log append-only trên đĩa', 'Append-only log on disk', 'ディスク上の追記専用ログ') },
          { label: L('Khóa', 'Key', 'キー'), value: S('record key'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Partition + consumer group', 'Partitions + groups', 'パーティション + グループ'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Key dàn đều', 'Keys spread evenly', 'キーが均等に分散'),
      labelAlt: L('Một khách hàng khổng lồ', 'One huge customer key', '巨大顧客の1キー'),
      altStepPatch: {
        2: {
          toneOverrides: { p1: 'red', c2: 'red' },
          badgeOverrides: {
            p1: { text: BOTTLENECK, tone: 'red' },
            c2: { text: L('LAG ↑', 'LAG ↑', 'LAG ↑'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r1', kind: 'ok', dur: 1.6 },
            { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.8, delay: 0.2 },
            { edgeId: 'r3', kind: 'ok', dur: 1.6, delay: 0.4 },
            { edgeId: 'commit', kind: 'warn', dur: 1.4, delay: 1.0 },
          ],
          hud: [{ label: S('Consumer 2 lag'), value: L('tăng mãi', 'growing', '増え続ける'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { partitioner: 'primary', p1: 'red', c2: 'red' },
          badgeOverrides: {
            partitioner: { text: S('hash(customer)'), tone: 'neutral' },
            p1: { text: BOTTLENECK, tone: 'red' },
          },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 },
            { edgeId: 'w2', kind: 'req', count: 6, dur: 0.9, delay: 0.3 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.6, delay: 0.6 },
          ],
          hud: [{ label: L('Partition nóng', 'Hot partition', 'ホットパーティション'), value: S('1 / 300'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-22 — Dynamo-Style Key-Value Store
  'kv-store': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-owners',
        x: 470,
        y: 20,
        w: 178,
        h: 366,
        label: L('3 owner trên ring', '3 owners on the ring', 'リング上の3オーナー'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-lsm',
        x: 700,
        y: 20,
        w: 178,
        h: 366,
        label: L('LSM-tree mỗi node', 'LSM-tree per node', '各ノードのLSM-tree'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'client', shape: 'pill', x: 24, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Client'), sublabel: L('key bất kỳ', 'any key', '任意のキー') },
      { id: 'coord', shape: 'rect', x: 254, y: 178, w: 150, h: 64, tone: 'primary', label: S('Coordinator'), sublabel: L('node bất kỳ', 'any node', '任意のノード') },
      { id: 'hint', shape: 'rect', x: 254, y: 308, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Hinted handoff'), sublabel: L('giữ hộ, phát lại', 'keep, replay later', '保持して後で再送') },
      { id: 'ra', shape: 'rect', x: 484, y: 48, w: 150, h: 64, tone: 'neutral', label: S('Replica A'), sublabel: L('chủ của key', 'key owner', 'キーのオーナー') },
      { id: 'rb', shape: 'rect', x: 484, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Replica B'), sublabel: L('kế tiếp trên ring', 'next on ring', 'リング上の次') },
      { id: 'rc', shape: 'rect', x: 484, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Replica C'), sublabel: L('sập 5 phút', 'down 5 min', '5分間ダウン') },
      { id: 'memtable', shape: 'rect', x: 714, y: 48, w: 150, h: 64, tone: 'neutral', label: S('Memtable'), sublabel: L('RAM + WAL', 'RAM, plus a WAL', 'RAM + WAL') },
      { id: 'sst', shape: 'rect', x: 714, y: 178, w: 150, h: 64, tone: 'neutral', label: S('SSTables'), sublabel: L('file đã sắp xếp', 'sorted files', 'ソート済みファイル') },
      { id: 'compact', shape: 'rect', x: 714, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Compaction'), sublabel: L('gộp file', 'merge files', 'ファイル統合') },
    ],
    edges: [
      { id: 'w1', d: 'M 174 198 L 254 198', arrow: true, label: S('W1'), labelX: 214, labelY: 190 },
      { id: 'r1', d: 'M 174 222 L 254 222', arrow: true, label: S('R1'), labelX: 214, labelY: 238 },
      { id: 'c-a', d: 'M 404 196 L 444 196 L 444 80 L 484 80', arrow: true, label: S('W2'), labelX: 436, labelY: 140, labelAnchor: 'end' },
      { id: 'c-b', d: 'M 404 212 L 484 212', arrow: true, label: S('R2'), labelX: 466, labelY: 205 },
      { id: 'c-c', d: 'M 404 230 L 456 230 L 456 324 L 484 324', arrow: true, label: L('đọc C', 'read C', 'Cを読む'), labelX: 464, labelY: 284, labelAnchor: 'start' },
      { id: 'c-h', d: 'M 329 242 L 329 308', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 404 354 L 484 354', dashed: true, arrow: true, label: S('W4'), labelX: 434, labelY: 347 },
      { id: 'w3', d: 'M 634 80 L 714 80', arrow: true, label: S('W3'), labelX: 674, labelY: 72 },
      { id: 'flush', d: 'M 789 112 L 789 178', dashed: true, arrow: true, tone: 'muted', label: S('flush'), labelX: 797, labelY: 150, labelAnchor: 'start' },
      { id: 'r3', d: 'M 634 210 L 714 210', arrow: true, label: S('R3'), labelX: 674, labelY: 202 },
      { id: 'merge', d: 'M 789 308 L 789 242', dashed: true, arrow: true, tone: 'muted' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'coord'],
        dimNodes: ['hint', 'ra', 'rb', 'rc', 'memtable', 'sst', 'compact'],
        activeEdges: ['w1', 'r1'],
        dimEdges: ['c-a', 'c-b', 'c-c', 'c-h', 'w4', 'w3', 'flush', 'r3', 'merge'],
        spotlightIds: ['coord'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 },
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.4, delay: 0.3 },
        ],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('116K ops/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('348K ops/s'), tone: 'warn' },
          { label: L('Dữ liệu × 3', 'Data × 3', 'データ × 3'), value: S('30 TB') },
          { label: L('Node 2 TB', 'Nodes @2 TB', 'ノード @2 TB'), value: S('15'), tone: 'ok' },
        ],
      },
      // 2 — Put path
      {
        activeNodes: ['client', 'coord', 'ra', 'rb', 'rc', 'hint', 'memtable', 'sst'],
        dimNodes: ['compact'],
        activeEdges: ['w1', 'c-a', 'c-b', 'c-h', 'w4', 'w3', 'flush'],
        dimEdges: ['r1', 'c-c', 'r3', 'merge'],
        spotlightIds: ['coord', 'memtable'],
        badgeOverrides: { rc: { text: L('DOWN', 'DOWN', 'DOWN'), tone: 'red' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'c-a', kind: 'req', dur: 1.4, delay: 0.4 },
          { edgeId: 'c-b', kind: 'req', dur: 1.0, delay: 0.4 },
          { edgeId: 'c-h', kind: 'state', dur: 1.0, delay: 0.6 },
          { edgeId: 'w3', kind: 'ok', dur: 1.0, delay: 1.4 },
          { edgeId: 'flush', kind: 'state', dur: 1.2, delay: 2.0 },
          { edgeId: 'w4', kind: 'warn', dur: 1.4, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W4'), tone: 'blue' },
          { label: S('Quorum'), value: L('N=3 · trả về sau 2 ack', 'N=3 · return after 2 acks', 'N=3・2 ackで応答'), tone: 'ok' },
          { label: S('Token'), value: S('md5(key)') },
        ],
      },
      // 3 — Get path
      {
        activeNodes: ['client', 'coord', 'ra', 'rb', 'sst', 'memtable'],
        dimNodes: ['hint', 'rc', 'compact'],
        activeEdges: ['r1', 'c-a', 'c-b', 'r3'],
        dimEdges: ['w1', 'c-c', 'c-h', 'w4', 'w3', 'flush', 'merge'],
        spotlightIds: ['sst'],
        badgeOverrides: { sst: { text: L('Bloom filter', 'Bloom filter', 'Bloom filter'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.2 },
          { edgeId: 'c-a', kind: 'ok', dur: 1.4, delay: 0.4 },
          { edgeId: 'c-b', kind: 'ok', dur: 1.0, delay: 0.4 },
          { edgeId: 'r3', kind: 'state', dur: 1.0, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: S('W + R > N'), value: S('2 + 2 > 3'), tone: 'blue' },
          { label: L('Kết quả', 'Result', '結果'), value: L('giữ version mới nhất', 'keep newest version', '最新バージョンを採用') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['coord', 'rc'],
        dimNodes: ['ra', 'rb', 'hint', 'memtable', 'sst', 'compact'],
        activeEdges: ['r1', 'c-c'],
        dimEdges: ['w1', 'c-a', 'c-b', 'c-h', 'w4', 'w3', 'flush', 'r3', 'merge'],
        spotlightIds: ['rc'],
        toneOverrides: { rc: 'red' },
        badgeOverrides: { rc: { text: BOTTLENECK, tone: 'red' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'c-c', kind: 'fail', count: 3, dur: 1.2, delay: 0.3 },
        ],
        hud: [
          { label: L('Đọc chỉ C (R=1)', 'Read only C (R=1)', 'Cだけ読む (R=1)'), value: L('giá trị cũ', 'stale value', '古い値'), tone: 'fail' },
          { label: L('Ghi đã ack', 'Acked write', 'ack済み書き込み'), value: L('bị mất khi đọc', 'invisible', '見えない'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['coord', 'ra', 'rb', 'rc', 'hint'],
        dimNodes: ['memtable', 'sst', 'compact'],
        activeEdges: ['c-a', 'c-b', 'c-h', 'w4'],
        dimEdges: ['c-c', 'w3', 'flush', 'r3', 'merge'],
        spotlightIds: ['hint'],
        toneOverrides: { hint: 'green', rc: 'neutral' },
        badgeOverrides: {
          hint: { text: SCALE_FIX, tone: 'dark' },
          rc: { text: L('đã sửa', 'repaired', '修復済み'), tone: 'green' },
        },
        packets: [
          { edgeId: 'c-a', kind: 'ok', dur: 1.4 },
          { edgeId: 'c-b', kind: 'ok', dur: 1.0 },
          { edgeId: 'c-h', kind: 'state', dur: 1.0, delay: 0.4 },
          { edgeId: 'w4', kind: 'ok', count: 2, dur: 1.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('LSM-tree trên SSD', 'LSM-tree on local SSD', 'ローカルSSD上のLSM-tree') },
          { label: L('Khóa', 'Key', 'キー'), value: L('hash(key) trên ring', 'hash(key) on a ring', 'リング上のhash(key)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Quorum + hinted handoff', 'Quorum + hinted handoff', 'クォーラム + hinted handoff'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Quorum W + R > N', 'Quorum W + R > N', 'クォーラム W + R > N'),
      labelAlt: L('Chỉ đọc C (R=1)', 'Read only C (R=1)', 'Cだけ読む (R=1)'),
      altStepPatch: {
        2: {
          activeNodes: ['client', 'coord', 'rc'],
          dimNodes: ['hint', 'ra', 'rb', 'memtable', 'sst', 'compact'],
          activeEdges: ['r1', 'c-c'],
          dimEdges: ['w1', 'c-a', 'c-b', 'c-h', 'w4', 'w3', 'flush', 'merge', 'r3'],
          toneOverrides: { rc: 'red' },
          badgeOverrides: { rc: { text: L('STALE', 'STALE', 'STALE'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', dur: 1.2 },
            { edgeId: 'c-c', kind: 'fail', count: 2, dur: 1.2, delay: 0.4 },
          ],
          hud: [{ label: S('W + R'), value: S('2 + 1 = 3 → stale'), tone: 'fail' }],
        },
        4: {
          activeEdges: ['c-c', 'c-a'],
          dimEdges: ['c-b', 'c-h', 'w4', 'w3', 'flush', 'r3', 'merge'],
          toneOverrides: { hint: 'sand', rc: 'red' },
          badgeOverrides: { rc: { text: BOTTLENECK, tone: 'red' }, hint: { text: L('không replay', 'no replay', '再送なし'), tone: 'red' } },
          packets: [
            { edgeId: 'c-a', kind: 'ok', dur: 1.4 },
            { edgeId: 'c-c', kind: 'fail', count: 3, dur: 1.2, delay: 0.3 },
          ],
          hud: [{ label: L('Replica C', 'Replica C', 'Replica C'), value: L('trả giá trị đã bị ghi đè', 'returns overwritten value', '上書き済みの値を返す'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-23 — Real-Time Top-K Trending
  'top-k-trending': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-count',
        x: 240,
        y: 20,
        w: 638,
        h: 104,
        label: L('Đường đếm', 'Count path', 'カウント経路'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-read',
        x: 12,
        y: 150,
        w: 636,
        h: 104,
        label: L('Đường đọc', 'Read path', '読み取り経路'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'users', shape: 'pill', x: 24, y: 48, w: 150, h: 64, tone: 'neutral', label: S('Users'), sublabel: L('xem, like, share', 'view, like, share', '視聴・いいね・共有') },
      { id: 'api', shape: 'rect', x: 254, y: 48, w: 150, h: 64, tone: 'primary', label: S('Event API'), sublabel: L('gom batch', 'batches', 'バッチ化') },
      { id: 'stream', shape: 'rect', x: 484, y: 48, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Event stream'), sublabel: L('chia partition', 'partitioned', 'パーティション分割') },
      { id: 'workers', shape: 'rect', x: 714, y: 48, w: 150, h: 64, tone: 'primary', label: S('Sketch workers'), sublabel: L('đếm cục bộ', 'count locally', 'ローカルで集計') },
      { id: 'merger', shape: 'rect', x: 714, y: 178, w: 150, h: 64, tone: 'primary', label: S('Top-K merger'), sublabel: L('mỗi 5 s', 'every 5 s', '5秒ごと') },
      { id: 'zset', shape: 'rect', x: 484, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Sorted set'), sublabel: S('top 1,000') },
      { id: 'trends', shape: 'rect', x: 254, y: 178, w: 150, h: 64, tone: 'primary', label: S('Trends API'), sublabel: S('cache 5 s') },
      { id: 'viewer', shape: 'pill', x: 24, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Viewer'), sublabel: L('trang trending', 'trending page', 'トレンドページ') },
      { id: 'cms', shape: 'rect', x: 254, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Count-min sketch'), sublabel: S('5 × 2,718 · 54.4 KB') },
      { id: 'recount', shape: 'rect', x: 484, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Nightly recount'), sublabel: L('đếm chính xác', 'exact', '正確な集計') },
      { id: 'raw', shape: 'rect', x: 714, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Raw events'), sublabel: S('Parquet · S3') },
    ],
    edges: [
      { id: 'u-api', d: 'M 174 80 L 254 80', arrow: true },
      { id: 'w1', d: 'M 404 80 L 484 80', arrow: true, label: S('W1'), labelX: 444, labelY: 72 },
      { id: 'w2', d: 'M 634 80 L 714 80', arrow: true, label: S('W2'), labelX: 674, labelY: 72 },
      { id: 'w3', d: 'M 789 112 L 789 178', arrow: true, label: S('W3'), labelX: 797, labelY: 150, labelAnchor: 'start' },
      { id: 'w4', d: 'M 714 210 L 634 210', arrow: true, label: S('W4'), labelX: 674, labelY: 202 },
      { id: 'r1', d: 'M 174 210 L 254 210', arrow: true, label: S('R1'), labelX: 214, labelY: 202 },
      { id: 'r2', d: 'M 404 210 L 484 210', arrow: true, label: S('R2'), labelX: 444, labelY: 202 },
      { id: 'r3', d: 'M 559 308 L 559 242', arrow: true, label: S('R3'), labelX: 567, labelY: 280, labelAnchor: 'start' },
      { id: 'archive', d: 'M 864 80 L 882 80 L 882 340 L 864 340', dashed: true, arrow: true, tone: 'muted' },
      { id: 'raw-re', d: 'M 714 340 L 634 340', arrow: true },
      { id: 'sk', d: 'M 404 340 L 484 340', dashed: true, arrow: false, tone: 'muted', label: L('≈ vs chính xác', '≈ vs exact', '≈ と正確'), labelX: 444, labelY: 333 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['users', 'api', 'cms'],
        dimNodes: ['stream', 'workers', 'merger', 'zset', 'trends', 'viewer', 'recount', 'raw'],
        activeEdges: ['u-api'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'r1', 'r2', 'r3', 'archive', 'raw-re', 'sk'],
        spotlightIds: ['cms'],
        packets: [{ edgeId: 'u-api', kind: 'req', count: 5, dur: 1.3 }],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('57.9K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('174K/s'), tone: 'warn' },
          { label: L('Map chính xác', 'Exact map', '正確なマップ'), value: S('5 GB'), tone: 'fail' },
          { label: S('Sketch'), value: S('54.4 KB'), tone: 'ok' },
        ],
      },
      // 2 — Count path
      {
        activeNodes: ['api', 'stream', 'workers', 'merger', 'zset', 'raw'],
        dimNodes: ['users', 'trends', 'viewer', 'recount', 'cms'],
        activeEdges: ['w1', 'w2', 'w3', 'w4', 'archive'],
        dimEdges: ['u-api', 'r1', 'r2', 'r3', 'raw-re', 'sk'],
        spotlightIds: ['workers', 'merger'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'req', count: 2, dur: 1.2, delay: 0.4 },
          { edgeId: 'w3', kind: 'state', dur: 1.0, delay: 1.0 },
          { edgeId: 'w4', kind: 'ok', dur: 1.0, delay: 1.6 },
          { edgeId: 'archive', kind: 'state', dur: 2.2, delay: 0.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W4'), tone: 'blue' },
          { label: L('Gửi sketch', 'Sketch flush', 'sketch送信'), value: L('mỗi 5 s + top 1.000', 'every 5 s + top 1,000', '5秒ごと + top 1,000') },
          { label: L('Sai số', 'Error', '誤差'), value: S('≤ 0.1% of N'), tone: 'ok' },
        ],
      },
      // 3 — Read path
      {
        activeNodes: ['viewer', 'trends', 'zset', 'recount', 'raw'],
        dimNodes: ['users', 'api', 'stream', 'workers', 'merger', 'cms'],
        activeEdges: ['r1', 'r2', 'r3', 'raw-re'],
        dimEdges: ['u-api', 'w1', 'w2', 'w3', 'w4', 'archive', 'sk'],
        spotlightIds: ['zset'],
        badgeOverrides: { trends: { text: L('HIT cache 5 s', 'cache HIT 5 s', 'キャッシュHIT 5 s'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'r2', kind: 'ok', dur: 1.0, delay: 0.5 },
          { edgeId: 'raw-re', kind: 'state', dur: 1.6, delay: 0.3 },
          { edgeId: 'r3', kind: 'state', dur: 1.2, delay: 1.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('Truy vấn', 'Query', 'クエリ'), value: S('ZREVRANGE … 0 9'), tone: 'blue' },
          { label: L('Độ tươi', 'Freshness', '鮮度'), value: S('< 10 s'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['api', 'stream', 'workers'],
        dimNodes: ['users', 'merger', 'zset', 'trends', 'viewer', 'recount', 'raw', 'cms'],
        activeEdges: ['w1', 'w2'],
        dimEdges: ['u-api', 'w3', 'w4', 'r1', 'r2', 'r3', 'archive', 'raw-re', 'sk'],
        spotlightIds: ['stream'],
        toneOverrides: { stream: 'red', workers: 'red' },
        badgeOverrides: {
          stream: { text: BOTTLENECK, tone: 'red' },
          workers: { text: L('1 worker ngộp', '1 worker drowns', '1ワーカーが溺れる'), tone: 'red' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 6, dur: 0.9 },
          { edgeId: 'w2', kind: 'fail', count: 4, dur: 1.4, delay: 0.3 },
        ],
        hud: [
          { label: L('Video viral', 'Viral video', 'バイラル動画'), value: L('1 key → 1 partition', '1 key → 1 partition', '1キー → 1パーティション'), tone: 'fail' },
          { label: L('Worker khác', 'Other workers', '他のワーカー'), value: L('rảnh', 'idle', 'アイドル'), tone: 'warn' },
          { label: L('Độ tươi', 'Freshness', '鮮度'), value: S('> 10 s ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['stream', 'workers', 'merger', 'zset'],
        dimNodes: ['users', 'trends', 'viewer', 'recount', 'raw', 'cms'],
        activeEdges: ['w1', 'w2', 'w3', 'w4'],
        dimEdges: ['u-api', 'r1', 'r2', 'r3', 'archive', 'raw-re', 'sk'],
        spotlightIds: ['workers'],
        toneOverrides: { workers: 'green', merger: 'green' },
        badgeOverrides: {
          workers: { text: SCALE_FIX, tone: 'dark' },
          merger: { text: L('cộng sketch', 'sum sketches', 'sketchを合算'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'ok', count: 3, dur: 1.2, delay: 0.3 },
          { edgeId: 'w3', kind: 'state', count: 2, dur: 1.0, delay: 0.9 },
          { edgeId: 'w4', kind: 'ok', dur: 1.0, delay: 1.5 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Redis ZSET + S3') },
          { label: L('Khóa', 'Key', 'キー'), value: L('ngẫu nhiên, rồi gộp', 'random, then merge', 'ランダム後にマージ'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: S('Count-min sketch'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Rải ngẫu nhiên + gộp', 'Random spread + merge', 'ランダム分散 + マージ'),
      labelAlt: L('Partition theo video_id', 'Partition by video_id', 'video_idでパーティション'),
      altStepPatch: {
        2: {
          toneOverrides: { zset: 'red' },
          badgeOverrides: { zset: { text: L('CŨ', 'STALE', '古い'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
            { edgeId: 'r2', kind: 'warn', dur: 1.0, delay: 0.5 },
          ],
          hud: [{ label: L('Độ tươi', 'Freshness', '鮮度'), value: L('> 10 s, chậm dần', '> 10 s and falling behind', '> 10 s で遅延拡大'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { stream: 'red', workers: 'red', merger: 'primary' },
          badgeOverrides: {
            stream: { text: BOTTLENECK, tone: 'red' },
            workers: { text: S('hash(video_id)'), tone: 'red' },
          },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 6, dur: 0.9 },
            { edgeId: 'w2', kind: 'fail', count: 4, dur: 1.4, delay: 0.3 },
          ],
          hud: [{ label: L('Worker nóng', 'Hot worker', 'ホットワーカー'), value: S('1 / 100'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-24 — Ad Click Aggregator
  'ad-click-aggregator': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-click',
        x: 12,
        y: 20,
        w: 866,
        h: 104,
        label: L('Đường click', 'Click path', 'クリック経路'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'user', shape: 'pill', x: 24, y: 48, w: 150, h: 64, tone: 'neutral', label: S('User'), sublabel: L('click quảng cáo', 'clicks an ad', '広告をクリック') },
      { id: 'clickapi', shape: 'rect', x: 254, y: 48, w: 150, h: 64, tone: 'primary', label: S('Click API'), sublabel: L('302 tới site', '302 to the site', 'サイトへ302') },
      { id: 'stream', shape: 'rect', x: 484, y: 48, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Click stream'), sublabel: L('log bền vững', 'durable log', '永続ログ') },
      { id: 'flink', shape: 'rect', x: 714, y: 48, w: 150, h: 64, tone: 'primary', label: S('Flink job'), sublabel: L('cửa sổ 1 phút', '1-min windows', '1分ウィンドウ') },
      { id: 'ckpt', shape: 'rect', x: 714, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Checkpoints'), sublabel: L('state + offset', 'state + offsets', 'state + offset') },
      { id: 'ch', shape: 'rect', x: 484, y: 178, w: 150, h: 64, tone: 'neutral', label: S('ClickHouse'), sublabel: S('ad × minute') },
      { id: 'reports', shape: 'rect', x: 254, y: 178, w: 150, h: 64, tone: 'primary', label: S('Reports API'), sublabel: L('cộng các dòng', 'sums rows', '行を合計') },
      { id: 'adv', shape: 'pill', x: 24, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Advertiser'), sublabel: S('dashboard') },
      { id: 'billing', shape: 'rect', x: 254, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Billing'), sublabel: L('hóa đơn', 'invoices', '請求書') },
      { id: 'reconcile', shape: 'rect', x: 484, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Reconcile'), sublabel: L('đếm lại hằng đêm', 'nightly recount', '夜間再集計') },
      { id: 'raw', shape: 'rect', x: 714, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Raw clicks'), sublabel: L('giữ 1 năm · S3', 'kept 1 year · S3', '1年保持・S3') },
    ],
    edges: [
      { id: 'w1', d: 'M 174 80 L 254 80', arrow: true, label: S('W1'), labelX: 214, labelY: 72 },
      { id: 'w2', d: 'M 404 80 L 484 80', arrow: true, label: S('W2'), labelX: 444, labelY: 72 },
      { id: 'w3', d: 'M 634 80 L 714 80', arrow: true, label: S('W3'), labelX: 674, labelY: 72 },
      { id: 'w4', d: 'M 789 112 L 789 178', arrow: true, arrowStart: true, label: S('W4'), labelX: 797, labelY: 150, labelAnchor: 'start' },
      { id: 'w5', d: 'M 714 100 L 674 100 L 674 210 L 634 210', arrow: true, label: S('W5'), labelX: 666, labelY: 160, labelAnchor: 'end' },
      { id: 'r1', d: 'M 174 210 L 254 210', arrow: true, label: S('R1'), labelX: 214, labelY: 202 },
      { id: 'r2', d: 'M 404 210 L 484 210', arrow: true, label: S('R2'), labelX: 444, labelY: 202 },
      { id: 'r3', d: 'M 559 308 L 559 242', arrow: true, label: S('R3'), labelX: 567, labelY: 280, labelAnchor: 'start' },
      { id: 'archive', d: 'M 864 80 L 882 80 L 882 340 L 864 340', dashed: true, arrow: true, tone: 'muted' },
      { id: 'raw-rec', d: 'M 714 340 L 634 340', arrow: true },
      { id: 'invoice', d: 'M 484 340 L 404 340', arrow: true },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['user', 'clickapi'],
        dimNodes: ['stream', 'flink', 'ckpt', 'ch', 'reports', 'adv', 'billing', 'reconcile', 'raw'],
        activeEdges: ['w1'],
        dimEdges: ['w2', 'w3', 'w4', 'w5', 'r1', 'r2', 'r3', 'archive', 'raw-rec', 'invoice'],
        spotlightIds: ['clickapi'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 4, dur: 1.4 }],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('11.6K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('34.8K/s'), tone: 'warn' },
          { label: L('Raw / năm', 'Raw / year', 'Raw / 年'), value: S('73 TB') },
          { label: L('Sai 0,1%', '0.1% error', '誤差0.1%'), value: S('$100K/day'), tone: 'fail' },
        ],
      },
      // 2 — Click path
      {
        activeNodes: ['user', 'clickapi', 'stream', 'flink', 'ckpt', 'ch', 'raw'],
        dimNodes: ['reports', 'adv', 'billing', 'reconcile'],
        activeEdges: ['w1', 'w2', 'w3', 'w4', 'w5', 'archive'],
        dimEdges: ['r1', 'r2', 'r3', 'raw-rec', 'invoice'],
        spotlightIds: ['flink', 'ckpt'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 1.2, delay: 0.4 },
          { edgeId: 'w3', kind: 'req', count: 2, dur: 1.2, delay: 0.8 },
          { edgeId: 'w4', kind: 'state', dur: 1.0, delay: 1.4 },
          { edgeId: 'w5', kind: 'ok', dur: 1.4, delay: 1.8 },
          { edgeId: 'archive', kind: 'state', dur: 2.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W5'), tone: 'blue' },
          { label: L('Khóa dedupe', 'Dedupe key', '重複排除キー'), value: L('click_id có ký', 'signed click_id', '署名付きclick_id') },
          { label: S('Checkpoint'), value: L('mỗi 30 s', 'every 30 s', '30秒ごと'), tone: 'ok' },
        ],
      },
      // 3 — Report path
      {
        activeNodes: ['adv', 'reports', 'ch', 'reconcile', 'raw', 'billing'],
        dimNodes: ['user', 'clickapi', 'stream', 'flink', 'ckpt'],
        activeEdges: ['r1', 'r2', 'r3', 'raw-rec', 'invoice'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'w5', 'archive'],
        spotlightIds: ['ch'],
        badgeOverrides: { ch: { text: L('≤ 1.440 dòng/ad/ngày', '≤ 1,440 rows/ad/day', '≤ 1,440行/広告/日'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'r2', kind: 'ok', dur: 1.0, delay: 0.5 },
          { edgeId: 'raw-rec', kind: 'state', dur: 1.4, delay: 0.4 },
          { edgeId: 'r3', kind: 'state', dur: 1.2, delay: 1.2 },
          { edgeId: 'invoice', kind: 'ok', dur: 1.2, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('Báo cáo', 'Reports', 'レポート'), value: L('< 2 phút tuổi', '< 2 min old', '遅延 < 2分'), tone: 'blue' },
          { label: L('Hóa đơn', 'Invoices', '請求'), value: L('sau khi đếm lại', 'after recount', '再集計後') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['stream', 'flink', 'ch'],
        dimNodes: ['user', 'clickapi', 'reports', 'adv', 'billing', 'reconcile', 'raw', 'ckpt'],
        activeEdges: ['w3', 'w5'],
        dimEdges: ['w1', 'w2', 'w4', 'r1', 'r2', 'r3', 'archive', 'raw-rec', 'invoice'],
        spotlightIds: ['flink'],
        toneOverrides: { flink: 'red', ch: 'red' },
        badgeOverrides: {
          flink: { text: BOTTLENECK, tone: 'red' },
          ch: { text: L('ĐẾM 2 LẦN', 'COUNTED 2×', '二重計上'), tone: 'red' },
        },
        packets: [
          { edgeId: 'w3', kind: 'warn', count: 3, dur: 1.2 },
          { edgeId: 'w5', kind: 'fail', count: 3, dur: 1.2, delay: 0.5 },
        ],
        hud: [
          { label: L('Sập', 'Crash', 'クラッシュ'), value: L('sau khi ghi, trước offset', 'after write, before offset', '書き込み後・offset保存前'), tone: 'fail' },
          { label: L('Sink cộng dồn', 'Additive sink', '加算型シンク'), value: L('click × 2', 'clicks × 2', 'クリック × 2'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['stream', 'flink', 'ckpt', 'ch'],
        dimNodes: ['user', 'clickapi', 'reports', 'adv', 'billing', 'reconcile', 'raw'],
        activeEdges: ['w3', 'w4', 'w5'],
        dimEdges: ['w1', 'w2', 'r1', 'r2', 'r3', 'archive', 'raw-rec', 'invoice'],
        spotlightIds: ['ckpt'],
        toneOverrides: { ckpt: 'green', ch: 'green' },
        badgeOverrides: {
          ckpt: { text: SCALE_FIX, tone: 'dark' },
          ch: { text: L('ghi đè (ad, minute)', 'overwrite (ad, minute)', '(ad, minute)で上書き'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w3', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'w4', kind: 'state', count: 2, dur: 1.0, delay: 0.5 },
          { edgeId: 'w5', kind: 'ok', count: 2, dur: 1.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('ClickHouse + S3') },
          { label: L('Khóa', 'Key', 'キー'), value: S('ad_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Checkpoint + sink idempotent', 'Checkpoints + idempotent sink', 'チェックポイント + 冪等シンク'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Checkpoint + ghi đè', 'Checkpoint + overwrite sink', 'チェックポイント + 上書き'),
      labelAlt: L('Sập, sink cộng dồn', 'Crash with additive sink', 'クラッシュ・加算型シンク'),
      altStepPatch: {
        2: {
          toneOverrides: { ch: 'red' },
          badgeOverrides: { ch: { text: L('ĐẾM 2 LẦN', 'COUNTED 2×', '二重計上'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 2, dur: 1.2 },
            { edgeId: 'r2', kind: 'fail', count: 2, dur: 1.0, delay: 0.5 },
            { edgeId: 'raw-rec', kind: 'state', dur: 1.4, delay: 0.4 },
            { edgeId: 'r3', kind: 'warn', dur: 1.2, delay: 1.2 },
          ],
          hud: [{ label: L('Báo cáo', 'Report', 'レポート'), value: L('đếm dư click', 'overcounts clicks', 'クリックを過大計上'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { ckpt: 'neutral', flink: 'red', ch: 'red' },
          badgeOverrides: {
            ckpt: { text: L('offset cũ', 'stale offset', '古いoffset'), tone: 'red' },
            ch: { text: L('cộng dồn +=', 'additive +=', '加算 +='), tone: 'red' },
          },
          packets: [
            { edgeId: 'w3', kind: 'warn', count: 3, dur: 1.2 },
            { edgeId: 'w5', kind: 'fail', count: 3, dur: 1.2, delay: 0.5 },
          ],
          hud: [{ label: L('Hóa đơn', 'Invoice', '請求'), value: L('tính tiền 2 lần', 'billed twice', '二重請求'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-25 — Datadog-Style Monitoring
  monitoring: {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-write',
        x: 12,
        y: 20,
        w: 866,
        h: 104,
        label: L('Đường ghi', 'Write path', '書き込み経路'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'agents', shape: 'pill', x: 24, y: 48, w: 150, h: 64, tone: 'neutral', label: S('Host agents'), sublabel: L('mỗi 10 s', 'every 10 s', '10秒ごと') },
      { id: 'gateway', shape: 'rect', x: 254, y: 48, w: 150, h: 64, tone: 'primary', label: S('Ingest gateway'), sublabel: L('giới hạn label', 'label limits', 'ラベル上限') },
      { id: 'stream', shape: 'rect', x: 484, y: 48, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Points stream'), sublabel: L('đệm bất đồng bộ', 'async buffer', '非同期バッファ') },
      { id: 'writers', shape: 'rect', x: 714, y: 48, w: 150, h: 64, tone: 'primary', label: S('TSDB writers'), sublabel: L('theo series hash', 'by series hash', 'series hash単位') },
      { id: 'hot', shape: 'rect', x: 714, y: 178, w: 150, h: 64, tone: 'neutral', label: S('Hot TSDB'), sublabel: L('raw, 30 ngày', 'raw, 30 days', 'raw・30日') },
      { id: 'query', shape: 'rect', x: 484, y: 178, w: 150, h: 64, tone: 'primary', label: S('Query API'), sublabel: L('chọn độ phân giải', 'picks resolution', '解像度を選択') },
      { id: 'alert', shape: 'rect', x: 254, y: 178, w: 150, h: 64, tone: 'primary', label: S('Alert engine'), sublabel: L('rule mỗi 15 s', 'rule every 15 s', '15秒ごとにルール') },
      { id: 'oncall', shape: 'pill', x: 24, y: 178, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('On-call'), sublabel: S('page, Slack') },
      { id: 'dash', shape: 'rect', x: 254, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Dashboards'), sublabel: L('biểu đồ', 'charts', 'チャート') },
      { id: 'cold', shape: 'rect', x: 484, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Cold store'), sublabel: L('điểm 1 h · S3', '1 h points · S3', '1時間粒度・S3') },
      { id: 'rollup', shape: 'rect', x: 714, y: 308, w: 150, h: 64, tone: 'neutral', label: S('Rollup job'), sublabel: S('1 min, 1 h') },
    ],
    edges: [
      { id: 'w1', d: 'M 174 80 L 254 80', arrow: true, label: S('W1'), labelX: 214, labelY: 72 },
      { id: 'w2', d: 'M 404 80 L 484 80', arrow: true, label: S('W2'), labelX: 444, labelY: 72 },
      { id: 's-w', d: 'M 634 80 L 714 80', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w3', d: 'M 789 112 L 789 178', arrow: true, label: S('W3'), labelX: 797, labelY: 150, labelAnchor: 'start' },
      { id: 'q-hot', d: 'M 634 210 L 714 210', arrow: true },
      { id: 'r1', d: 'M 404 210 L 484 210', arrow: true, label: S('R1'), labelX: 444, labelY: 202 },
      { id: 'r2', d: 'M 254 210 L 174 210', arrow: true, label: S('R2'), labelX: 214, labelY: 202 },
      { id: 'r3', d: 'M 404 340 L 444 340 L 444 228 L 484 228', arrow: true, label: S('R3'), labelX: 452, labelY: 296, labelAnchor: 'start' },
      { id: 'q-cold', d: 'M 559 242 L 559 308', arrow: true },
      { id: 'roll', d: 'M 789 242 L 789 308', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 714 340 L 634 340', dashed: true, arrow: true, tone: 'muted', label: S('W4'), labelX: 674, labelY: 332 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['agents', 'gateway'],
        dimNodes: ['stream', 'writers', 'hot', 'query', 'alert', 'oncall', 'dash', 'cold', 'rollup'],
        activeEdges: ['w1'],
        dimEdges: ['w2', 's-w', 'w3', 'q-hot', 'r1', 'r2', 'r3', 'q-cold', 'roll', 'w4'],
        spotlightIds: ['agents'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 5, dur: 1.3 }],
        hud: [
          { label: S('Live series'), value: S('10M'), tone: 'blue' },
          { label: L('Điểm ghi', 'Points', '書き込み点'), value: S('1M/s'), tone: 'warn' },
          { label: L('Raw 30 ngày', 'Raw 30 days', 'Raw 30日'), value: S('3.9 TB') },
          { label: L('Mỗi điểm', 'Per point', '1点あたり'), value: S('~1.5 B'), tone: 'ok' },
        ],
      },
      // 2 — Write path
      {
        activeNodes: ['agents', 'gateway', 'stream', 'writers', 'hot', 'rollup', 'cold'],
        dimNodes: ['query', 'alert', 'oncall', 'dash'],
        activeEdges: ['w1', 'w2', 's-w', 'w3', 'roll', 'w4'],
        dimEdges: ['q-hot', 'r1', 'r2', 'r3', 'q-cold'],
        spotlightIds: ['writers'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'w2', kind: 'req', count: 2, dur: 1.2, delay: 0.4 },
          { edgeId: 's-w', kind: 'req', dur: 1.2, delay: 0.8 },
          { edgeId: 'w3', kind: 'ok', dur: 1.0, delay: 1.3 },
          { edgeId: 'roll', kind: 'state', dur: 1.2, delay: 1.8 },
          { edgeId: 'w4', kind: 'state', dur: 1.2, delay: 2.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W4'), tone: 'blue' },
          { label: L('Trong RAM', 'In RAM', 'RAM内'), value: S('2 h + WAL') },
          { label: L('Nén', 'Compression', '圧縮'), value: S('16 B → 1.5 B'), tone: 'ok' },
        ],
      },
      // 3 — Query + alert path
      {
        activeNodes: ['alert', 'query', 'hot', 'oncall', 'dash', 'cold'],
        dimNodes: ['agents', 'gateway', 'stream', 'writers', 'rollup'],
        activeEdges: ['r1', 'q-hot', 'r2', 'r3', 'q-cold'],
        dimEdges: ['w1', 'w2', 's-w', 'w3', 'roll', 'w4'],
        spotlightIds: ['alert'],
        badgeOverrides: { alert: { text: L('fail 2 phút → page', 'fail 2 min → page', '2分失敗 → 呼出'), tone: 'sand' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 2, dur: 1.0 },
          { edgeId: 'q-hot', kind: 'ok', dur: 1.0, delay: 0.4 },
          { edgeId: 'r2', kind: 'warn', dur: 1.2, delay: 1.2 },
          { edgeId: 'r3', kind: 'req', dur: 1.4, delay: 0.6 },
          { edgeId: 'q-cold', kind: 'ok', dur: 1.0, delay: 1.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: S('Rule'), value: S('avg(err_rate, 5m) > 2%'), tone: 'blue' },
          { label: L('Cảnh báo', 'Alert', 'アラート'), value: S('< 60 s'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['gateway', 'writers', 'hot', 'query'],
        dimNodes: ['agents', 'stream', 'alert', 'oncall', 'dash', 'cold', 'rollup'],
        activeEdges: ['w2', 's-w', 'w3', 'q-hot'],
        dimEdges: ['w1', 'r1', 'r2', 'r3', 'q-cold', 'roll', 'w4'],
        spotlightIds: ['hot'],
        toneOverrides: { hot: 'red' },
        badgeOverrides: {
          hot: { text: BOTTLENECK, tone: 'red' },
          gateway: { text: L('cho qua user_id', 'lets user_id in', 'user_idを通す'), tone: 'red' },
        },
        packets: [
          { edgeId: 'w2', kind: 'req', count: 5, dur: 1.0 },
          { edgeId: 's-w', kind: 'req', count: 4, dur: 1.0, delay: 0.3 },
          { edgeId: 'w3', kind: 'fail', count: 4, dur: 1.0, delay: 0.6 },
          { edgeId: 'q-hot', kind: 'fail', count: 2, dur: 1.2, delay: 1.0 },
        ],
        hud: [
          { label: S('Series'), value: S('1,000 → 1B'), tone: 'fail' },
          { label: S('Label index'), value: L('vượt RAM', 'outgrows RAM', 'RAMを超過'), tone: 'fail' },
          { label: S('TSDB'), value: L('ngừng hoạt động', 'stops', '停止'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['agents', 'gateway', 'stream', 'writers', 'hot'],
        dimNodes: ['query', 'alert', 'oncall', 'dash', 'cold', 'rollup'],
        activeEdges: ['w1', 'w2', 's-w', 'w3'],
        dimEdges: ['q-hot', 'r1', 'r2', 'r3', 'q-cold', 'roll', 'w4'],
        spotlightIds: ['gateway'],
        toneOverrides: { gateway: 'green', hot: 'neutral' },
        badgeOverrides: {
          gateway: { text: SCALE_FIX, tone: 'dark' },
          hot: { text: L('series có giới hạn', 'series capped', 'series数に上限'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'ok', count: 2, dur: 1.2, delay: 0.4 },
          { edgeId: 's-w', kind: 'ok', dur: 1.2, delay: 0.8 },
          { edgeId: 'w3', kind: 'ok', dur: 1.0, delay: 1.3 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('TSDB + S3') },
          { label: L('Khóa', 'Key', 'キー'), value: S('series_id hash'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Rollup + giới hạn label', 'Rollups + label limits', 'ロールアップ + ラベル上限'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Có giới hạn label', 'Label limits on', 'ラベル上限あり'),
      labelAlt: L('Thêm label user_id', 'user_id label added', 'user_idラベル追加'),
      altStepPatch: {
        2: {
          toneOverrides: { hot: 'red', alert: 'red' },
          badgeOverrides: {
            hot: { text: BOTTLENECK, tone: 'red' },
            alert: { text: L('timeout', 'timeout', 'タイムアウト'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 2, dur: 1.0 },
            { edgeId: 'q-hot', kind: 'fail', count: 2, dur: 1.0, delay: 0.4 },
            { edgeId: 'r3', kind: 'req', dur: 1.4, delay: 0.6 },
          ],
          hud: [{ label: L('Cảnh báo', 'Alerts', 'アラート'), value: L('không tới on-call', 'never reach on-call', 'オンコールに届かない'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { gateway: 'primary', hot: 'red' },
          badgeOverrides: {
            gateway: { text: L('không giới hạn', 'no limits', '上限なし'), tone: 'red' },
            hot: { text: BOTTLENECK, tone: 'red' },
          },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
            { edgeId: 'w2', kind: 'req', count: 5, dur: 1.0, delay: 0.3 },
            { edgeId: 'w3', kind: 'fail', count: 4, dur: 1.0, delay: 0.8 },
          ],
          hud: [{ label: S('Series'), value: S('1B ↑'), tone: 'fail' }],
        },
      },
    },
  },
};
