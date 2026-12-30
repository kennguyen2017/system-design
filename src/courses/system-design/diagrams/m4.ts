import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

// Shared 4-column × 3-row grid (mirrors the PDF schematics).
// Columns x: 30 / 250 / 470 / 690 (w 150) · Rows y: 50 / 188 / 326 (h 64)
// Centers x: 105 / 325 / 545 / 765 · Centers y: 82 / 220 / 358

const BOTTLENECK = { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' as const };
const SCALE_FIX = { text: S('SCALE FIX'), tone: 'dark' as const };

export const SD_DIAGRAMS_M4: Record<string, DiagramSpec> = {
  // SD-16 — Stripe-Style Payments
  payments: {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-event',
        x: 236,
        y: 304,
        w: 620,
        h: 100,
        label: L('Đường sự kiện', 'Event path', 'イベント経路'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'merchant', shape: 'pill', x: 30, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Merchant'), sublabel: L('gửi key', 'sends key', 'キーを送る') },
      { id: 'api', shape: 'rect', x: 250, y: 50, w: 150, h: 64, tone: 'primary', label: S('Payment API'), sublabel: L('state machine', 'state machine', 'ステートマシン') },
      { id: 'card', shape: 'rect', x: 470, y: 50, w: 150, h: 64, tone: 'neutral', dashed: true, label: L('Mạng thẻ', 'Card network', 'カードネットワーク'), sublabel: L('có thể timeout', 'can time out', 'タイムアウトあり') },
      { id: 'recon', shape: 'rect', x: 690, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Reconciler'), sublabel: L('file hằng ngày', 'daily files', '日次ファイル') },
      { id: 'idem', shape: 'rect', x: 250, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Idempotency'), sublabel: L('key duy nhất', 'unique key', '一意キー') },
      { id: 'ledger', shape: 'rect', x: 470, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Ledger + outbox'), sublabel: L('một txn SQL', 'one SQL txn', '1つのSQL txn') },
      { id: 'webhooks', shape: 'rect', x: 250, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Webhooks'), sublabel: L('ký số, retry', 'signed, retried', '署名・再送') },
      { id: 'relay', shape: 'rect', x: 470, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Outbox relay'), sublabel: L('đọc dòng mới', 'reads new rows', '新しい行を読む') },
      { id: 'events', shape: 'rect', x: 690, y: 326, w: 150, h: 64, tone: 'sand', dashed: true, label: L('Sự kiện thanh toán', 'Payment events', '決済イベント'), sublabel: L('queue', 'queue', 'キュー') },
    ],
    edges: [
      { id: 'w1', d: 'M 180 82 L 250 82', arrow: true, label: S('W1'), labelX: 215, labelY: 74 },
      { id: 'w3', d: 'M 400 82 L 470 82', arrow: true, label: S('W3'), labelX: 435, labelY: 74 },
      { id: 'files', d: 'M 620 82 L 690 82', arrow: true, dashed: true, tone: 'muted' },
      { id: 'w2', d: 'M 325 114 L 325 188', arrow: true, label: S('W2'), labelX: 333, labelY: 156, labelAnchor: 'start' },
      { id: 'w4', d: 'M 400 100 L 435 100 L 435 220 L 470 220', arrow: true, label: S('W4'), labelX: 443, labelY: 162, labelAnchor: 'start' },
      { id: 'e3', d: 'M 765 114 L 765 220 L 620 220', arrow: true, label: S('E3'), labelX: 692, labelY: 212 },
      { id: 'e1', d: 'M 545 252 L 545 326', arrow: true, label: S('E1'), labelX: 553, labelY: 292, labelAnchor: 'start' },
      { id: 'hook', d: 'M 470 358 L 400 358', arrow: true, dashed: true, tone: 'muted' },
      { id: 'pub', d: 'M 620 358 L 690 358', arrow: true, dashed: true, tone: 'muted' },
      { id: 'e2', d: 'M 250 358 L 105 358 L 105 114', arrow: true, label: S('E2'), labelX: 97, labelY: 240, labelAnchor: 'end' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['merchant', 'api'],
        dimNodes: ['card', 'recon', 'idem', 'ledger', 'webhooks', 'relay', 'events'],
        activeEdges: ['w1'],
        dimEdges: ['w2', 'w3', 'w4', 'files', 'e1', 'e2', 'e3', 'hook', 'pub'],
        spotlightIds: ['api'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 4, dur: 1.6 }],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('116/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('348/s'), tone: 'warn' },
          { label: L('Ledger/năm', 'Ledger/yr', '台帳/年'), value: S('2.19 TB') },
          { label: L('Key giữ 24h', 'Keys kept 24 h', 'キー保持24h'), value: S('10 GB') },
        ],
      },
      // 2 — Charge path W1–W4
      {
        activeNodes: ['merchant', 'api', 'idem', 'card', 'ledger'],
        dimNodes: ['recon', 'webhooks', 'relay', 'events'],
        activeEdges: ['w1', 'w2', 'w3', 'w4'],
        dimEdges: ['files', 'e1', 'e2', 'e3', 'hook', 'pub'],
        spotlightIds: ['idem', 'ledger'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.4 },
          { edgeId: 'w2', kind: 'state', dur: 1.1, delay: 0.4 },
          { edgeId: 'w3', kind: 'req', dur: 1.2, delay: 0.8 },
          { edgeId: 'w4', kind: 'ok', dur: 1.6, delay: 1.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: S('Idempotency-Key'), value: S('(merchant_id, key)') },
          { label: L('Một txn', 'One txn', '1トランザクション'), value: L('state + ledger + outbox', 'state + ledger + outbox', 'state + ledger + outbox'), tone: 'ok' },
        ],
      },
      // 3 — Event path E1–E3
      {
        activeNodes: ['ledger', 'relay', 'webhooks', 'events', 'merchant', 'recon', 'card'],
        dimNodes: ['api', 'idem'],
        activeEdges: ['e1', 'hook', 'pub', 'e2', 'files', 'e3'],
        dimEdges: ['w1', 'w2', 'w3', 'w4'],
        spotlightIds: ['relay', 'recon'],
        packets: [
          { edgeId: 'e1', kind: 'state', dur: 1.2 },
          { edgeId: 'pub', kind: 'ok', dur: 1.0, delay: 0.5 },
          { edgeId: 'hook', kind: 'req', dur: 1.0, delay: 0.6 },
          { edgeId: 'e2', kind: 'ok', dur: 1.6, delay: 1.1 },
          { edgeId: 'files', kind: 'warn', dur: 1.2, delay: 0.3 },
          { edgeId: 'e3', kind: 'state', dur: 1.5, delay: 0.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('E1 → E2 → E3'), tone: 'ok' },
          { label: L('Sự kiện', 'Events', 'イベント'), value: L('trễ/lặp, không mất', 'late/repeated, never lost', '遅延・重複OK、消失なし'), tone: 'ok' },
          { label: S('Webhook'), value: L('retry tới khi 2xx', 'retried until 2xx', '2xxまで再送'), tone: 'blue' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['merchant', 'api', 'card'],
        dimNodes: ['recon', 'idem', 'ledger', 'webhooks', 'relay', 'events'],
        activeEdges: ['w1', 'w3'],
        dimEdges: ['w2', 'w4', 'files', 'e1', 'e2', 'e3', 'hook', 'pub'],
        spotlightIds: ['card'],
        toneOverrides: { card: 'red' },
        badgeOverrides: { card: BOTTLENECK },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.3 },
          { edgeId: 'w3', kind: 'fail', count: 3, dur: 1.1, delay: 0.4 },
        ],
        hud: [
          { label: L('Mạng timeout', 'Network timeout', 'ネットワークTO'), value: L('đã trừ? không rõ', 'charged? unknown', '請求済み？不明'), tone: 'fail' },
          { label: L('Retry mù, key mới', 'Blind retry, new key', '新キーで再試行'), value: L('trừ 2 lần', '2 charges', '二重請求'), tone: 'fail' },
          { label: L('Trùng 0,01%', '0.01% double', '0.01%二重'), value: S('1,000/day'), tone: 'warn' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['merchant', 'api', 'idem', 'card', 'ledger', 'recon'],
        dimNodes: ['webhooks', 'relay', 'events'],
        activeEdges: ['w1', 'w2', 'w3', 'files', 'e3'],
        dimEdges: ['w4', 'e1', 'e2', 'hook', 'pub'],
        spotlightIds: ['idem', 'recon'],
        toneOverrides: { idem: 'green', card: 'neutral', recon: 'green' },
        badgeOverrides: {
          idem: SCALE_FIX,
          recon: { text: L('bắt phần còn lại', 'catches the rest', '残りを検出'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.4 },
          { edgeId: 'w2', kind: 'ok', count: 2, dur: 1.0, delay: 0.4 },
          { edgeId: 'w3', kind: 'req', dur: 1.2, delay: 0.9 },
          { edgeId: 'files', kind: 'state', dur: 1.2, delay: 0.6 },
          { edgeId: 'e3', kind: 'ok', dur: 1.5, delay: 1.2 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('PostgreSQL') },
          { label: L('Khóa', 'Key', 'キー'), value: S('merchant_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Idempotency key + outbox', 'Idempotency key + outbox', '冪等キー + outbox'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Retry cùng key', 'Retry with same key', '同じキーで再試行'),
      labelAlt: L('Retry mù, key mới', 'Blind retry, new key', '新キーで盲目的に再試行'),
      altStepPatch: {
        1: {
          toneOverrides: { card: 'red' },
          badgeOverrides: { idem: { text: L('KEY MỚI', 'NEW KEY', '新しいキー'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 2, dur: 1.3 },
            { edgeId: 'w2', kind: 'warn', count: 2, dur: 1.0, delay: 0.3 },
            { edgeId: 'w3', kind: 'fail', count: 2, dur: 1.1, delay: 0.7 },
            { edgeId: 'w4', kind: 'fail', count: 2, dur: 1.4, delay: 1.1 },
          ],
          hud: [{ label: L('Thẻ bị trừ', 'Card charged', 'カード請求'), value: S('×2'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { recon: 'red' },
          badgeOverrides: { recon: { text: L('LỆCH SỔ', 'GAP FOUND', '差異あり'), tone: 'red' } },
          packets: [
            { edgeId: 'e1', kind: 'state', count: 2, dur: 1.2 },
            { edgeId: 'e2', kind: 'warn', count: 2, dur: 1.6, delay: 0.8 },
            { edgeId: 'files', kind: 'fail', count: 2, dur: 1.2, delay: 0.3 },
            { edgeId: 'e3', kind: 'fail', count: 2, dur: 1.5, delay: 0.9 },
          ],
          hud: [{ label: L('Trừ tiền 2 lần', 'Double charges', '二重請求'), value: S('1,000/day'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { idem: 'neutral', card: 'red', recon: 'neutral' },
          badgeOverrides: {
            idem: { text: L('KEY MỚI', 'NEW KEY', '新しいキー'), tone: 'red' },
            card: { text: L('TRỪ ×2', 'CHARGED ×2', '二重請求'), tone: 'red' },
            recon: { text: L('phát hiện muộn', 'found too late', '発覚が遅い'), tone: 'red' },
          },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 2, dur: 1.3 },
            { edgeId: 'w2', kind: 'warn', count: 2, dur: 1.0, delay: 0.3 },
            { edgeId: 'w3', kind: 'fail', count: 3, dur: 1.1, delay: 0.6 },
          ],
          hud: [{ label: L('Trừ tiền 2 lần', 'Double charges', '二重請求'), value: S('1,000/day'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-17 — Ticketmaster-Style Flash Sale
  'flash-sale': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'fail', 'state'],
    groups: [],
    nodes: [
      { id: 'cdn', shape: 'rect', x: 250, y: 50, w: 150, h: 64, tone: 'neutral', label: S('CDN'), sublabel: L('trang sự kiện tĩnh', 'static event page', '静的イベントページ') },
      { id: 'seatmap', shape: 'rect', x: 470, y: 50, w: 150, h: 64, tone: 'neutral', label: L('Sơ đồ ghế', 'Seat map', '座席マップ'), sublabel: L('trễ ≤ 1 s', '1 s stale', '最大1秒古い') },
      { id: 'holds', shape: 'rect', x: 690, y: 50, w: 150, h: 64, tone: 'neutral', label: L('Giữ ghế', 'Seat holds', '座席ホールド'), sublabel: L('Redis · TTL 5 phút', 'Redis · 5 min TTL', 'Redis・TTL 5分') },
      { id: 'fans', shape: 'pill', x: 30, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Fans'), sublabel: L('tất cả lúc 10:00', 'all at 10:00', '全員10:00に') },
      { id: 'waiting', shape: 'rect', x: 250, y: 188, w: 150, h: 64, tone: 'primary', label: L('Phòng chờ', 'Waiting room', '待合室'), sublabel: L('vé vào có ký', 'signed pass', '署名付きパス') },
      { id: 'booking', shape: 'rect', x: 470, y: 188, w: 150, h: 64, tone: 'primary', label: S('Booking API'), sublabel: L('chỉ người được vào', 'admitted only', '入場者のみ') },
      { id: 'seatsdb', shape: 'rect', x: 690, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Seats DB'), sublabel: L('ghế là duy nhất', 'unique seat', '座席は一意') },
      { id: 'queue', shape: 'rect', x: 250, y: 326, w: 150, h: 64, tone: 'neutral', label: L('Thứ tự hàng', 'Queue order', '待ち順'), sublabel: L('sorted set', 'sorted set', 'ソート済みセット') },
      { id: 'payments', shape: 'rect', x: 690, y: 326, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('Payments'), sublabel: L('retry cùng key', 'same key on retry', '再試行も同じキー') },
    ],
    edges: [
      { id: 'r1', d: 'M 105 188 L 105 82 L 250 82', arrow: true, label: S('R1'), labelX: 178, labelY: 74 },
      { id: 'r2', d: 'M 400 82 L 470 82', arrow: true, label: S('R2'), labelX: 435, labelY: 74 },
      { id: 'sync', d: 'M 690 82 L 620 82', arrow: true, dashed: true, tone: 'muted' },
      { id: 'w1', d: 'M 180 220 L 250 220', arrow: true, label: S('W1'), labelX: 215, labelY: 212 },
      { id: 'w2', d: 'M 400 220 L 470 220', arrow: true, label: S('W2'), labelX: 435, labelY: 212 },
      { id: 'zadd', d: 'M 325 252 L 325 326', arrow: true, arrowStart: true, label: S('ZADD NX'), labelX: 333, labelY: 292, labelAnchor: 'start' },
      { id: 'w3', d: 'M 620 204 L 655 204 L 655 98 L 690 98', arrow: true, label: S('W3'), labelX: 647, labelY: 156, labelAnchor: 'end' },
      { id: 'w5', d: 'M 620 226 L 690 226', arrow: true, label: S('W5'), labelX: 673, labelY: 219 },
      { id: 'w4', d: 'M 620 240 L 655 240 L 655 358 L 690 358', arrow: true, label: S('W4'), labelX: 647, labelY: 302, labelAnchor: 'end' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['fans', 'waiting'],
        dimNodes: ['cdn', 'seatmap', 'holds', 'booking', 'seatsdb', 'queue', 'payments'],
        activeEdges: ['w1'],
        dimEdges: ['r1', 'r2', 'sync', 'w2', 'w3', 'w4', 'w5', 'zadd'],
        spotlightIds: ['fans'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 6, dur: 1.2 }],
        hud: [
          { label: L('Đổ vào (1 phút)', 'Arrivals (1 min)', '到着（1分）'), value: S('83.3K/s'), tone: 'warn' },
          { label: L('Cầu / cung', 'Demand / supply', '需要/供給'), value: S('200×'), tone: 'fail' },
          { label: L('Bán hết, 500/phút', 'Sellout, 500/min', '完売 500/分'), value: S('50 min') },
          { label: L('Key giữ ghế', 'Hold keys', 'ホールドキー'), value: S('5 MB') },
        ],
      },
      // 2 — Buy path W1–W5
      {
        activeNodes: ['fans', 'waiting', 'queue', 'booking', 'holds', 'payments', 'seatsdb'],
        dimNodes: ['cdn', 'seatmap'],
        activeEdges: ['w1', 'zadd', 'w2', 'w3', 'w4', 'w5'],
        dimEdges: ['r1', 'r2', 'sync'],
        spotlightIds: ['holds', 'seatsdb'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'zadd', kind: 'state', dur: 1.0, delay: 0.3 },
          { edgeId: 'w2', kind: 'req', dur: 1.2, delay: 0.7 },
          { edgeId: 'w3', kind: 'state', dur: 1.3, delay: 1.1 },
          { edgeId: 'w4', kind: 'req', dur: 1.3, delay: 1.5 },
          { edgeId: 'w5', kind: 'ok', dur: 1.0, delay: 1.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W5'), tone: 'blue' },
          { label: L('Cho vào', 'Admit', '入場'), value: L('500 người/phút', '500 buyers/min', '500人/分') },
          { label: L('Giữ ghế', 'Hold', 'ホールド'), value: S('SET NX EX 300'), tone: 'ok' },
        ],
      },
      // 3 — Browse path R1–R2
      {
        activeNodes: ['fans', 'cdn', 'seatmap', 'holds'],
        dimNodes: ['waiting', 'booking', 'seatsdb', 'queue', 'payments'],
        activeEdges: ['r1', 'r2', 'sync'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'w5', 'zadd'],
        spotlightIds: ['cdn'],
        toneOverrides: { cdn: 'green' },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.4 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.0, delay: 0.5 },
          { edgeId: 'sync', kind: 'state', dur: 1.2, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2'), tone: 'ok' },
          { label: L('Đợt đầu', 'First wave', '第一波'), value: L('CDN đỡ', 'absorbed by CDN', 'CDNが吸収'), tone: 'ok' },
          { label: L('Sơ đồ ghế', 'Seat map', '座席マップ'), value: L('trễ ≤ 1 s', '≤ 1 s stale', '最大1秒古い') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['fans', 'waiting', 'booking', 'seatsdb'],
        dimNodes: ['cdn', 'seatmap', 'holds', 'queue', 'payments'],
        activeEdges: ['w1', 'w2', 'w5'],
        dimEdges: ['r1', 'r2', 'sync', 'w3', 'w4', 'zadd'],
        spotlightIds: ['seatsdb'],
        toneOverrides: { seatsdb: 'red', waiting: 'neutral' },
        badgeOverrides: {
          seatsdb: BOTTLENECK,
          waiting: { text: L('KHÔNG CỔNG', 'NO GATE', 'ゲートなし'), tone: 'red' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
          { edgeId: 'w2', kind: 'req', count: 6, dur: 1.0, delay: 0.2 },
          { edgeId: 'w5', kind: 'fail', count: 5, dur: 0.9, delay: 0.4 },
        ],
        hud: [
          { label: L('Lúc 10:00', 'At 10:00', '10:00に'), value: L('5M người refresh', '5M refreshes', '500万回リロード'), tone: 'fail' },
          { label: L('Hàng ghế đầu', 'Front rows', '前方の列'), value: L('cùng bị lock', 'all locked', '全員がロック'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['fans', 'waiting', 'queue', 'booking', 'holds', 'seatsdb'],
        dimNodes: ['cdn', 'seatmap', 'payments'],
        activeEdges: ['w1', 'zadd', 'w2', 'w3', 'w5'],
        dimEdges: ['r1', 'r2', 'sync', 'w4'],
        spotlightIds: ['waiting', 'seatsdb'],
        toneOverrides: { waiting: 'green', seatsdb: 'neutral' },
        badgeOverrides: {
          waiting: SCALE_FIX,
          seatsdb: { text: L('PK = sự thật', 'PK = truth', 'PK = 真実'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.3 },
          { edgeId: 'zadd', kind: 'state', count: 2, dur: 1.0, delay: 0.3 },
          { edgeId: 'w2', kind: 'ok', dur: 2.0, delay: 0.6 },
          { edgeId: 'w3', kind: 'state', dur: 1.3, delay: 1.2 },
          { edgeId: 'w5', kind: 'ok', dur: 1.0, delay: 1.7 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('PostgreSQL + Redis') },
          { label: L('Khóa', 'Key', 'キー'), value: S('event_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Phòng chờ + giữ ghế', 'Waiting room + seat hold', '待合室 + 座席ホールド'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Có phòng chờ', 'Waiting room on', '待合室あり'),
      labelAlt: L('Không cổng lúc 10:00', 'No gate at 10:00', '10:00にゲートなし'),
      altStepPatch: {
        1: {
          toneOverrides: { waiting: 'neutral', booking: 'red' },
          badgeOverrides: { waiting: { text: L('KHÔNG CỔNG', 'NO GATE', 'ゲートなし'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 6, dur: 1.0, delay: 0.2 },
            { edgeId: 'w5', kind: 'fail', count: 4, dur: 0.9, delay: 0.5 },
          ],
          hud: [{ label: S('Booking API'), value: L('83.3K/s dồn vào', '83.3K/s pile in', '83.3K/sが殺到'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { cdn: 'neutral', seatmap: 'red' },
          badgeOverrides: { seatmap: { text: L('QUERY TRỰC TIẾP', 'LIVE QUERY', '直接クエリ'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 6, dur: 1.1 },
            { edgeId: 'r2', kind: 'fail', count: 4, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: L('5M lượt refresh', '5M refreshes', '500万回リロード'), value: L('bỏ qua cache', 'cache bypassed', 'キャッシュ素通り'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { waiting: 'neutral', seatsdb: 'red' },
          badgeOverrides: {
            waiting: { text: L('KHÔNG CỔNG', 'NO GATE', 'ゲートなし'), tone: 'red' },
            seatsdb: BOTTLENECK,
          },
          activeEdges: ['w1', 'w2', 'w5'],
          packets: [
            { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 6, dur: 1.0, delay: 0.2 },
            { edgeId: 'w5', kind: 'fail', count: 5, dur: 0.9, delay: 0.4 },
          ],
          hud: [{ label: S('Seats DB'), value: L('dừng với mọi người', 'stalls for everyone', '全員に対して停止'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-18 — Uber-Style Ride Dispatch
  'ride-dispatch': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-driver',
        x: 16,
        y: 28,
        w: 838,
        h: 100,
        label: L('Đường tài xế', 'Driver path', 'ドライバー経路'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'driver', shape: 'pill', x: 30, y: 50, w: 150, h: 64, tone: 'neutral', label: L('App tài xế', 'Driver app', 'ドライバーアプリ'), sublabel: L('ping mỗi 4 s', 'ping every 4 s', '4秒ごとにping') },
      { id: 'ws', shape: 'rect', x: 250, y: 50, w: 150, h: 64, tone: 'neutral', label: S('WS gateway'), sublabel: L('sticky', 'sticky', 'スティッキー') },
      { id: 'drvsvc', shape: 'rect', x: 470, y: 50, w: 150, h: 64, tone: 'primary', label: S('Driver service'), sublabel: L('vị trí, offer', 'location, offers', '位置・オファー') },
      { id: 'geo', shape: 'rect', x: 690, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Geo index'), sublabel: L('cell → tài xế', 'cell → drivers', 'セル → ドライバー') },
      { id: 'trail', shape: 'rect', x: 250, y: 188, w: 150, h: 64, tone: 'sand', dashed: true, label: L('Lịch sử vị trí', 'Location trail', '位置履歴'), sublabel: L('queue', 'queue', 'キュー') },
      { id: 'eta', shape: 'rect', x: 690, y: 188, w: 150, h: 64, tone: 'neutral', label: S('ETA service'), sublabel: L('đồ thị đường', 'road graph', '道路グラフ') },
      { id: 'rider', shape: 'pill', x: 30, y: 326, w: 150, h: 64, tone: 'neutral', label: L('App khách', 'Rider app', '乗客アプリ'), sublabel: L('điểm đón', 'pickup point', '乗車地点') },
      { id: 'rideapi', shape: 'rect', x: 250, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Ride API'), sublabel: L('tạo chuyến', 'creates trip', 'トリップ作成') },
      { id: 'matcher', shape: 'rect', x: 470, y: 326, w: 150, h: 64, tone: 'primary', label: S('Matcher'), sublabel: L('mỗi thành phố một', 'one per city', '都市ごとに1つ') },
      { id: 'tripdb', shape: 'rect', x: 690, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Trip DB'), sublabel: L('theo city_id', 'by city_id', 'city_id別') },
    ],
    edges: [
      { id: 'w1', d: 'M 180 82 L 250 82', arrow: true, label: S('W1'), labelX: 215, labelY: 74 },
      { id: 'w2', d: 'M 400 82 L 470 82', arrow: true, label: S('W2'), labelX: 435, labelY: 74 },
      { id: 'w3', d: 'M 620 82 L 690 82', arrow: true, label: S('W3'), labelX: 655, labelY: 74 },
      { id: 'trail', d: 'M 510 114 L 510 220 L 400 220', arrow: true, dashed: true, tone: 'muted' },
      { id: 'r1', d: 'M 180 358 L 250 358', arrow: true, label: S('R1'), labelX: 215, labelY: 350 },
      { id: 'trip', d: 'M 400 358 L 470 358', arrow: true },
      { id: 'r3', d: 'M 560 326 L 560 114', arrow: true, label: S('R3'), labelX: 568, labelY: 164, labelAnchor: 'start' },
      { id: 'r2', d: 'M 620 338 L 645 338 L 645 104 L 690 104', arrow: true, label: S('R2'), labelX: 637, labelY: 164, labelAnchor: 'end' },
      { id: 'eta', d: 'M 620 352 L 665 352 L 665 236 L 690 236', arrow: true },
      { id: 'r4', d: 'M 620 374 L 690 374', arrow: true, label: S('R4'), labelX: 655, labelY: 388 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['driver', 'ws'],
        dimNodes: ['drvsvc', 'geo', 'trail', 'eta', 'rider', 'rideapi', 'matcher', 'tripdb'],
        activeEdges: ['w1'],
        dimEdges: ['w2', 'w3', 'trail', 'r1', 'trip', 'r2', 'r3', 'eta', 'r4'],
        spotlightIds: ['ws'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 }],
        hud: [
          { label: L('Ping vị trí', 'Location pings', '位置ping'), value: S('250K/s'), tone: 'blue' },
          { label: L('Chuyến (đỉnh)', 'Rides (peak)', '配車（ピーク）'), value: S('116/s (348/s)'), tone: 'ok' },
          { label: L('Ingest', 'Ping ingest', '取り込み'), value: S('200 Mb/s') },
          { label: L('Lịch sử/ngày', 'Trail/day', '履歴/日'), value: S('2.16 TB') },
        ],
      },
      // 2 — Driver path W1–W3
      {
        activeNodes: ['driver', 'ws', 'drvsvc', 'geo', 'trail'],
        dimNodes: ['eta', 'rider', 'rideapi', 'matcher', 'tripdb'],
        activeEdges: ['w1', 'w2', 'w3', 'trail'],
        dimEdges: ['r1', 'trip', 'r2', 'r3', 'eta', 'r4'],
        spotlightIds: ['drvsvc', 'geo'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'req', count: 2, dur: 1.0, delay: 0.4 },
          { edgeId: 'w3', kind: 'state', dur: 1.0, delay: 1.0 },
          { edgeId: 'trail', kind: 'warn', dur: 1.6, delay: 0.7 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Khóa', 'Key', 'キー'), value: S('cell:{h3_res8}') },
          { label: L('Ghi cell', 'Cell write', 'セル書込'), value: L('chỉ khi đổi cell', 'only on cell change', 'セル移動時のみ'), tone: 'ok' },
        ],
      },
      // 3 — Rider path R1–R4
      {
        activeNodes: ['rider', 'rideapi', 'matcher', 'geo', 'eta', 'drvsvc', 'tripdb'],
        dimNodes: ['driver', 'ws', 'trail'],
        activeEdges: ['r1', 'trip', 'r2', 'eta', 'r3', 'r4'],
        dimEdges: ['w1', 'w2', 'w3', 'trail'],
        spotlightIds: ['matcher'],
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.0 },
          { edgeId: 'trip', kind: 'req', dur: 0.9, delay: 0.3 },
          { edgeId: 'r2', kind: 'state', dur: 1.3, delay: 0.7 },
          { edgeId: 'eta', kind: 'state', dur: 1.0, delay: 1.0 },
          { edgeId: 'r3', kind: 'req', dur: 1.2, delay: 1.4 },
          { edgeId: 'r4', kind: 'ok', dur: 0.9, delay: 1.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R4'), tone: 'ok' },
          { label: L('Tìm', 'Search', '検索'), value: L('7 cell', '7 cells', '7セル'), tone: 'blue' },
          { label: L('Offer', 'Offer', 'オファー'), value: L('1 tài xế · 10 s', '1 driver · 10 s', '1人・10秒') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['drvsvc', 'geo', 'matcher'],
        dimNodes: ['driver', 'ws', 'trail', 'eta', 'rider', 'rideapi', 'tripdb'],
        activeEdges: ['w3', 'r2'],
        dimEdges: ['w1', 'w2', 'trail', 'r1', 'trip', 'r3', 'eta', 'r4'],
        spotlightIds: ['geo'],
        toneOverrides: { geo: 'red' },
        badgeOverrides: { geo: BOTTLENECK },
        packets: [
          { edgeId: 'w3', kind: 'fail', count: 6, dur: 0.8 },
          { edgeId: 'r2', kind: 'fail', count: 2, dur: 1.4, delay: 0.5 },
        ],
        hud: [
          { label: L('Index geo SQL', 'SQL geo index', 'SQL地理索引'), value: L('250K ghi/s', '250K writes/s', '250K書込/s'), tone: 'fail' },
          { label: L('Ghép P95', 'Match P95', 'マッチP95'), value: S('> 5 s ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['drvsvc', 'geo', 'matcher', 'trail', 'eta', 'tripdb'],
        dimNodes: ['driver', 'ws', 'rider', 'rideapi'],
        activeEdges: ['w3', 'trail', 'r2', 'eta', 'r4'],
        dimEdges: ['w1', 'w2', 'r1', 'trip', 'r3'],
        spotlightIds: ['matcher', 'geo'],
        toneOverrides: { geo: 'green', matcher: 'green' },
        badgeOverrides: {
          matcher: SCALE_FIX,
          geo: { text: L('RAM · TTL 15 s', 'RAM · TTL 15 s', 'RAM・TTL 15秒'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w3', kind: 'state', count: 3, dur: 1.0 },
          { edgeId: 'trail', kind: 'warn', count: 2, dur: 1.6, delay: 0.3 },
          { edgeId: 'r2', kind: 'ok', dur: 1.2, delay: 0.6 },
          { edgeId: 'eta', kind: 'state', dur: 1.0, delay: 0.9 },
          { edgeId: 'r4', kind: 'ok', dur: 0.9, delay: 1.4 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('Redis + SQL shard', 'Redis + sharded SQL', 'Redis + シャードSQL') },
          { label: L('Khóa', 'Key', 'キー'), value: S('H3 cell / city_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Cell geo trong RAM', 'In-memory geo cells', 'インメモリ地理セル'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Cell trong RAM', 'In-memory cells', 'インメモリセル'),
      labelAlt: L('Index geo SQL', 'SQL geo index', 'SQL地理インデックス'),
      altStepPatch: {
        1: {
          toneOverrides: { geo: 'red' },
          badgeOverrides: { geo: { text: L('GHI LẠI TRANG', 'PAGE REWRITES', 'ページ書換'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
            { edgeId: 'w2', kind: 'req', count: 3, dur: 1.0, delay: 0.3 },
            { edgeId: 'w3', kind: 'fail', count: 5, dur: 0.8, delay: 0.6 },
          ],
          hud: [{ label: L('Index geo SQL', 'SQL geo index', 'SQL地理索引'), value: L('250K ghi/s', '250K writes/s', '250K書込/s'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { geo: 'red' },
          badgeOverrides: { geo: { text: L('INDEX SQL', 'SQL INDEX', 'SQL索引'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', dur: 1.0 },
            { edgeId: 'trip', kind: 'req', dur: 0.9, delay: 0.3 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.4, delay: 0.6 },
            { edgeId: 'r3', kind: 'warn', dur: 1.4, delay: 1.6 },
          ],
          hud: [{ label: L('Ghép P95', 'Match P95', 'マッチP95'), value: S('> 5 s ↑'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { geo: 'red', matcher: 'primary' },
          badgeOverrides: {
            geo: BOTTLENECK,
            matcher: { text: L('MỘT CHO CẢ NƯỚC', 'ONE GLOBAL', 'グローバルに1つ'), tone: 'red' },
          },
          packets: [
            { edgeId: 'w3', kind: 'fail', count: 6, dur: 0.8 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.4, delay: 0.5 },
          ],
          hud: [{ label: L('Ghép P95', 'Match P95', 'マッチP95'), value: S('> 5 s ↑'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-19 — Yelp-Style Nearby Search
  'nearby-search': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-edit',
        x: 16,
        y: 304,
        w: 838,
        h: 100,
        label: L('Đường sửa', 'Edit path', '編集経路'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'nearby', shape: 'rect', x: 470, y: 50, w: 150, h: 64, tone: 'primary', label: S('Nearby service'), sublabel: L('9 cell, lọc', '9 cells, filter', '9セル・絞り込み') },
      { id: 'geo', shape: 'rect', x: 690, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Geo index'), sublabel: S('read replicas') },
      { id: 'client', shape: 'pill', x: 30, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Client'), sublabel: S('lat, lng, radius') },
      { id: 'lb', shape: 'rect', x: 250, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Load balancer'), sublabel: L('định tuyến vùng', 'region routing', 'リージョン振分') },
      { id: 'placesvc', shape: 'rect', x: 470, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Place service'), sublabel: L('tên, giờ mở cửa', 'name, hours', '名前・営業時間') },
      { id: 'cache', shape: 'rect', x: 690, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Place cache'), sublabel: L('theo place_id', 'by place_id', 'place_id別') },
      { id: 'owner', shape: 'pill', x: 30, y: 326, w: 150, h: 64, tone: 'neutral', label: L('Chủ quán', 'Owner', 'オーナー'), sublabel: L('sửa địa điểm', 'edits a place', 'スポットを編集') },
      { id: 'bizapi', shape: 'rect', x: 250, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Business API'), sublabel: L('kiểm tra hợp lệ', 'validates', '検証') },
      { id: 'placesdb', shape: 'rect', x: 470, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Places DB'), sublabel: L('nguồn sự thật', 'source of truth', '正のデータ源') },
      { id: 'stream', shape: 'rect', x: 690, y: 326, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Change stream'), sublabel: S('CDC') },
    ],
    edges: [
      { id: 'r1', d: 'M 180 220 L 250 220', arrow: true, label: S('R1'), labelX: 215, labelY: 212 },
      { id: 'r2', d: 'M 400 206 L 435 206 L 435 82 L 470 82', arrow: true, label: S('R2'), labelX: 427, labelY: 150, labelAnchor: 'end' },
      { id: 'r3', d: 'M 620 82 L 690 82', arrow: true, label: S('R3'), labelX: 655, labelY: 74 },
      { id: 'lbp', d: 'M 400 234 L 470 234', arrow: true },
      { id: 'r4', d: 'M 620 220 L 690 220', arrow: true, label: S('R4'), labelX: 655, labelY: 212 },
      { id: 'w1', d: 'M 180 358 L 250 358', arrow: true, label: S('W1'), labelX: 215, labelY: 350 },
      { id: 'w2', d: 'M 400 358 L 470 358', arrow: true, label: S('W2'), labelX: 435, labelY: 350 },
      { id: 'cdc', d: 'M 620 358 L 690 358', arrow: true, dashed: true, tone: 'muted' },
      { id: 'w3', d: 'M 840 358 L 866 358 L 866 98 L 840 98', arrow: true, dashed: true, tone: 'muted', label: S('W3'), labelX: 858, labelY: 290, labelAnchor: 'end' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'lb'],
        dimNodes: ['nearby', 'geo', 'placesvc', 'cache', 'owner', 'bizapi', 'placesdb', 'stream'],
        activeEdges: ['r1'],
        dimEdges: ['r2', 'r3', 'lbp', 'r4', 'w1', 'w2', 'cdc', 'w3'],
        spotlightIds: ['lb'],
        packets: [{ edgeId: 'r1', kind: 'req', count: 5, dur: 1.3 }],
        hud: [
          { label: L('Tìm trung bình', 'Avg searches', '平均検索'), value: S('5.79K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('17.4K/s'), tone: 'warn' },
          { label: L('Index geo', 'Geo index', '地理索引'), value: S('6 GB'), tone: 'ok' },
          { label: L('Dữ liệu địa điểm', 'Place data', 'スポットデータ'), value: S('200 GB') },
        ],
      },
      // 2 — Edit path W1–W3
      {
        activeNodes: ['owner', 'bizapi', 'placesdb', 'stream', 'geo'],
        dimNodes: ['client', 'lb', 'nearby', 'placesvc', 'cache'],
        activeEdges: ['w1', 'w2', 'cdc', 'w3'],
        dimEdges: ['r1', 'r2', 'r3', 'lbp', 'r4'],
        spotlightIds: ['placesdb', 'stream'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.0 },
          { edgeId: 'w2', kind: 'req', dur: 1.0, delay: 0.4 },
          { edgeId: 'cdc', kind: 'warn', dur: 1.0, delay: 0.9 },
          { edgeId: 'w3', kind: 'state', dur: 1.8, delay: 1.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Lượt sửa', 'Edits', '編集'), value: S('11.6/s') },
          { label: L('Độ trễ index', 'Index lag', '索引の遅延'), value: L('vài giây', 'seconds', '数秒'), tone: 'ok' },
        ],
      },
      // 3 — Search path R1–R4
      {
        activeNodes: ['client', 'lb', 'nearby', 'geo', 'placesvc', 'cache'],
        dimNodes: ['owner', 'bizapi', 'placesdb', 'stream'],
        activeEdges: ['r1', 'r2', 'r3', 'lbp', 'r4'],
        dimEdges: ['w1', 'w2', 'cdc', 'w3'],
        spotlightIds: ['nearby'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', dur: 1.2, delay: 0.4 },
          { edgeId: 'r3', kind: 'ok', count: 2, dur: 0.9, delay: 0.9 },
          { edgeId: 'lbp', kind: 'req', dur: 0.9, delay: 1.2 },
          { edgeId: 'r4', kind: 'ok', dur: 0.9, delay: 1.5 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R4'), tone: 'ok' },
          { label: L('Cell', 'Cells', 'セル'), value: L('cell + 8 lân cận', 'cell + 8 neighbours', 'セル + 隣接8'), tone: 'blue' },
          { label: S('P99'), value: S('< 100 ms'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['client', 'lb', 'nearby', 'geo'],
        dimNodes: ['placesvc', 'cache', 'owner', 'bizapi', 'placesdb', 'stream'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['lbp', 'r4', 'w1', 'w2', 'cdc', 'w3'],
        spotlightIds: ['geo'],
        toneOverrides: { geo: 'red' },
        badgeOverrides: { geo: BOTTLENECK },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 4, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', count: 4, dur: 1.2, delay: 0.2 },
          { edgeId: 'r3', kind: 'fail', count: 5, dur: 0.9, delay: 0.5 },
        ],
        hud: [
          { label: L('Cell Tokyo', 'Tokyo cell', '東京のセル'), value: L('≫ cell sa mạc', '≫ desert cell', '≫ 砂漠のセル'), tone: 'fail' },
          { label: S('P99'), value: S('> 100 ms ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['client', 'lb', 'nearby', 'geo', 'placesvc', 'cache'],
        dimNodes: ['owner', 'bizapi', 'placesdb', 'stream'],
        activeEdges: ['r1', 'r2', 'r3', 'lbp', 'r4'],
        dimEdges: ['w1', 'w2', 'cdc', 'w3'],
        spotlightIds: ['nearby', 'geo'],
        toneOverrides: { nearby: 'green', geo: 'green' },
        badgeOverrides: {
          nearby: SCALE_FIX,
          geo: { text: L('geohash6 / quadtree', 'geohash6 / quadtree', 'geohash6 / quadtree'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.2, delay: 0.3 },
          { edgeId: 'r3', kind: 'ok', count: 3, dur: 0.9, delay: 0.7 },
          { edgeId: 'r4', kind: 'ok', dur: 0.9, delay: 1.2 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('PostGIS / SQL + replicas') },
          { label: L('Khóa', 'Key', 'キー'), value: S('geohash prefix'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Read replica + 9 cell', 'Read replicas + 9 cells', 'リードレプリカ + 9セル'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Cell thích ứng', 'Adaptive cells', '適応セル'),
      labelAlt: L('Cell cố định 4,9 km ở phố đông', 'Fixed 4.9 km cells, dense city', '固定4.9kmセル・密集都市'),
      altStepPatch: {
        2: {
          toneOverrides: { geo: 'red' },
          badgeOverrides: { geo: { text: L('CELL NÓNG', 'HOT CELL', 'ホットセル'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
            { edgeId: 'r2', kind: 'req', count: 3, dur: 1.2, delay: 0.3 },
            { edgeId: 'r3', kind: 'fail', count: 4, dur: 1.0, delay: 0.7 },
            { edgeId: 'r4', kind: 'warn', dur: 1.0, delay: 1.4 },
          ],
          hud: [{ label: S('P99'), value: S('> 100 ms ↑'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { nearby: 'primary', geo: 'red' },
          badgeOverrides: {
            nearby: { text: L('quét hàng nghìn dòng', 'scans thousands', '数千行を走査'), tone: 'red' },
            geo: BOTTLENECK,
          },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 4, dur: 1.2 },
            { edgeId: 'r2', kind: 'req', count: 4, dur: 1.2, delay: 0.2 },
            { edgeId: 'r3', kind: 'fail', count: 5, dur: 0.9, delay: 0.5 },
          ],
          hud: [{ label: L('Cell 4,9 km', '4.9 km cell', '4.9kmセル'), value: L('quá đông', 'too dense', '過密'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-20 — E-Commerce Checkout
  checkout: {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [],
    nodes: [
      { id: 'cartsvc', shape: 'rect', x: 250, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Cart service'), sublabel: L('gộp khi đăng nhập', 'merge on login', 'ログイン時に統合') },
      { id: 'cartstore', shape: 'rect', x: 470, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Cart store'), sublabel: L('TTL 30 ngày', 'TTL 30 days', 'TTL 30日') },
      { id: 'catalog', shape: 'rect', x: 690, y: 50, w: 150, h: 64, tone: 'neutral', label: S('Catalog cache'), sublabel: L('nhãn tồn kho', 'stock label', '在庫表示') },
      { id: 'shopper', shape: 'pill', x: 30, y: 188, w: 150, h: 64, tone: 'neutral', label: L('Người mua', 'Shopper', '買い物客'), sublabel: L('giỏ, checkout', 'cart, checkout', 'カート・購入') },
      { id: 'saga', shape: 'rect', x: 250, y: 188, w: 150, h: 64, tone: 'primary', label: S('Checkout saga'), sublabel: L('state machine', 'state machine', 'ステートマシン') },
      { id: 'inventory', shape: 'rect', x: 470, y: 188, w: 150, h: 64, tone: 'neutral', label: S('Inventory'), sublabel: L('dòng có version', 'versioned rows', 'バージョン付き行') },
      { id: 'stockev', shape: 'rect', x: 690, y: 188, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Stock events'), sublabel: L('queue', 'queue', 'キュー') },
      { id: 'orders', shape: 'rect', x: 250, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Orders DB'), sublabel: L('theo user_id', 'by user_id', 'user_id別') },
      { id: 'payments', shape: 'rect', x: 470, y: 326, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('Payments'), sublabel: S('idempotent') },
      { id: 'fulfil', shape: 'rect', x: 690, y: 326, w: 150, h: 64, tone: 'neutral', label: S('Fulfilment'), sublabel: L('nhặt hàng, giao', 'pick, ship', 'ピッキング・出荷') },
    ],
    edges: [
      { id: 'r1', d: 'M 105 188 L 105 82 L 250 82', arrow: true, label: S('R1'), labelX: 178, labelY: 74 },
      { id: 'r2', d: 'M 400 82 L 470 82', arrow: true, label: S('R2'), labelX: 435, labelY: 74 },
      { id: 'w1', d: 'M 180 220 L 250 220', arrow: true, label: S('W1'), labelX: 215, labelY: 212 },
      { id: 'w2', d: 'M 400 220 L 470 220', arrow: true, label: S('W2'), labelX: 435, labelY: 212 },
      { id: 'evt', d: 'M 620 220 L 690 220', arrow: true, dashed: true, tone: 'muted' },
      { id: 'r3', d: 'M 765 188 L 765 114', arrow: true, dashed: true, tone: 'muted', label: S('R3'), labelX: 773, labelY: 156, labelAnchor: 'start' },
      { id: 'w5', d: 'M 765 252 L 765 326', arrow: true, dashed: true, tone: 'muted', label: S('W5'), labelX: 773, labelY: 294, labelAnchor: 'start' },
      { id: 'w4', d: 'M 325 252 L 325 326', arrow: true, label: S('W4'), labelX: 333, labelY: 294, labelAnchor: 'start' },
      { id: 'w3', d: 'M 400 238 L 435 238 L 435 358 L 470 358', arrow: true, label: S('W3'), labelX: 427, labelY: 302, labelAnchor: 'end' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['shopper', 'saga'],
        dimNodes: ['cartsvc', 'cartstore', 'catalog', 'inventory', 'stockev', 'orders', 'payments', 'fulfil'],
        activeEdges: ['w1'],
        dimEdges: ['r1', 'r2', 'r3', 'w2', 'w3', 'w4', 'w5', 'evt'],
        spotlightIds: ['saga'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 }],
        hud: [
          { label: L('Đơn hàng', 'Orders', '注文'), value: S('11.6/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('34.8/s'), tone: 'warn' },
          { label: L('Đọc catalog', 'Catalog reads', 'カタログ読取'), value: S('11.6K/s'), tone: 'ok' },
          { label: L('1 dòng nóng', '1 hot row', 'ホット行1つ'), value: S('200/s max') },
        ],
      },
      // 2 — Order path W1–W5
      {
        activeNodes: ['shopper', 'saga', 'inventory', 'payments', 'orders', 'stockev', 'fulfil'],
        dimNodes: ['cartsvc', 'cartstore', 'catalog'],
        activeEdges: ['w1', 'w2', 'w3', 'w4', 'evt', 'w5'],
        dimEdges: ['r1', 'r2', 'r3'],
        spotlightIds: ['saga', 'inventory'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.0 },
          { edgeId: 'w2', kind: 'state', dur: 1.0, delay: 0.4 },
          { edgeId: 'w3', kind: 'req', dur: 1.3, delay: 0.9 },
          { edgeId: 'w4', kind: 'ok', dur: 1.0, delay: 1.4 },
          { edgeId: 'evt', kind: 'warn', dur: 1.0, delay: 1.5 },
          { edgeId: 'w5', kind: 'warn', dur: 1.0, delay: 1.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W5'), tone: 'blue' },
          { label: L('Kiểm tra version', 'Version check', 'バージョン確認'), value: S('version = :v') },
          { label: L('Hoàn tác', 'Undo', '取り消し'), value: L('release · refund · cancel', 'release · refund · cancel', 'release・refund・cancel'), tone: 'warn' },
        ],
      },
      // 3 — Browse path R1–R3
      {
        activeNodes: ['shopper', 'cartsvc', 'cartstore', 'catalog', 'stockev'],
        dimNodes: ['saga', 'inventory', 'payments', 'orders', 'fulfil'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'w5', 'evt'],
        spotlightIds: ['cartstore', 'catalog'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.4 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.0, delay: 0.5 },
          { edgeId: 'r3', kind: 'state', dur: 1.0, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('Giỏ hàng', 'Cart', 'カート'), value: L('KV theo user_id', 'KV by user_id', 'user_id別KV') },
          { label: L('Nhãn tồn kho', 'Stock label', '在庫表示'), value: L('từ cache', 'from cache', 'キャッシュから'), tone: 'blue' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['shopper', 'saga', 'inventory'],
        dimNodes: ['cartsvc', 'cartstore', 'catalog', 'stockev', 'orders', 'payments', 'fulfil'],
        activeEdges: ['w1', 'w2'],
        dimEdges: ['r1', 'r2', 'r3', 'w3', 'w4', 'w5', 'evt'],
        spotlightIds: ['inventory'],
        toneOverrides: { inventory: 'red' },
        badgeOverrides: { inventory: BOTTLENECK },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
          { edgeId: 'w2', kind: 'fail', count: 5, dur: 0.9, delay: 0.3 },
        ],
        hud: [
          { label: L('1 dòng · lock 5 ms', '1 row · 5 ms lock', '1行・5msロック'), value: S('200/s max'), tone: 'fail' },
          { label: L('Người mua khác', 'Other buyers', '他の購入者'), value: L('phải chờ', 'waiting', '待機'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['shopper', 'saga', 'inventory', 'payments', 'orders'],
        dimNodes: ['cartsvc', 'cartstore', 'catalog', 'stockev', 'fulfil'],
        activeEdges: ['w1', 'w2', 'w3', 'w4'],
        dimEdges: ['r1', 'r2', 'r3', 'w5', 'evt'],
        spotlightIds: ['inventory', 'saga'],
        toneOverrides: { inventory: 'green', saga: 'green' },
        badgeOverrides: {
          inventory: SCALE_FIX,
          saga: { text: L('lưu state mỗi bước', 'state saved per step', '各ステップで保存'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.2 },
          { edgeId: 'w2', kind: 'ok', count: 4, dur: 0.9, delay: 0.3 },
          { edgeId: 'w3', kind: 'req', dur: 1.3, delay: 0.8 },
          { edgeId: 'w4', kind: 'ok', dur: 1.0, delay: 1.3 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('PostgreSQL + Redis') },
          { label: L('Khóa', 'Key', 'キー'), value: S('user_id / sku'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Saga + bucket tồn kho', 'Saga + stock buckets', 'Saga + 在庫バケット'), tone: 'ok' },
          { label: L('20 bucket', '20 buckets', '20バケット'), value: S('4,000/s'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('20 bucket tồn kho', '20 stock buckets', '在庫バケット20個'),
      labelAlt: L('Một dòng nóng', 'One hot row', 'ホット行1つ'),
      altStepPatch: {
        1: {
          toneOverrides: { inventory: 'red' },
          badgeOverrides: { inventory: { text: L('LOCK 5 ms', '5 ms LOCK', '5msロック'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 5, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 4, dur: 0.9, delay: 0.3 },
            { edgeId: 'w3', kind: 'warn', dur: 1.3, delay: 1.0 },
          ],
          hud: [{ label: L('0 dòng', '0 rows', '0行'), value: L('thử lại liên tục', 'retry storm', '再試行の嵐'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { catalog: 'orange', inventory: 'red' },
          badgeOverrides: { catalog: { text: L('CŨ', 'STALE', '古い'), tone: 'orange' } },
          activeEdges: ['r1', 'r2', 'r3', 'w2'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 3, dur: 1.4 },
            { edgeId: 'r3', kind: 'warn', dur: 1.0, delay: 0.5 },
            { edgeId: 'w2', kind: 'fail', count: 4, dur: 0.9, delay: 0.8 },
          ],
          hud: [{ label: L('Nhãn: còn hàng', 'Label: in stock', '表示：在庫あり'), value: L('dòng đang bị lock', 'row is locked', '行はロック中'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { inventory: 'red', saga: 'primary' },
          badgeOverrides: {
            inventory: BOTTLENECK,
            saga: { text: L('ĐANG CHỜ', 'WAITING', '待機中'), tone: 'red' },
          },
          activeEdges: ['w1', 'w2'],
          packets: [
            { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 6, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: L('1 dòng nóng', '1 hot row', 'ホット行1つ'), value: S('200/s max'), tone: 'fail' }],
        },
      },
    },
  },
};
