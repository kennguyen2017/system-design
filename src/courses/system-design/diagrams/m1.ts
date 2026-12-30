import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

export const SD_DIAGRAMS_M1: Record<string, DiagramSpec> = {
  // SD-01 — URL Shortener
  'url-shortener': {
    viewBox: [920, 352],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-write',
        x: 340,
        y: 22,
        w: 400,
        h: 96,
        label: L('Đường ghi', 'Write path', '書き込み経路'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-read',
        x: 340,
        y: 236,
        w: 400,
        h: 104,
        label: L('Đường đọc (10× nhiều hơn)', 'Read path (10× hotter)', '読み取り経路（10倍）'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'client', shape: 'pill', x: 20, y: 150, w: 124, h: 56, tone: 'neutral', label: S('Client'), sublabel: L('trình duyệt, app', 'browser, app', 'ブラウザ・アプリ') },
      { id: 'lb', shape: 'rect', x: 182, y: 150, w: 128, h: 56, tone: 'neutral', label: S('Load balancer'), sublabel: L('TLS, định tuyến', 'TLS, routing', 'TLS・ルーティング') },
      { id: 'shorten', shape: 'rect', x: 362, y: 46, w: 150, h: 56, tone: 'primary', label: S('Shorten API'), sublabel: L('mã hóa Base62', 'Base62 encode', 'Base62エンコード') },
      { id: 'idalloc', shape: 'rect', x: 572, y: 46, w: 150, h: 56, tone: 'neutral', label: S('ID allocator'), sublabel: L('dải 1.000 ID', 'ranges of 1,000', '1,000件単位の範囲') },
      { id: 'linkdb', shape: 'rect', x: 572, y: 148, w: 150, h: 64, tone: 'neutral', label: S('Link DB'), sublabel: L('shard theo code', 'shard: code', 'シャード: code') },
      { id: 'redirect', shape: 'rect', x: 362, y: 258, w: 150, h: 64, tone: 'primary', label: S('Redirect API'), sublabel: L('trả về 302', 'returns 302', '302を返す') },
      { id: 'redis', shape: 'rect', x: 572, y: 258, w: 150, h: 64, tone: 'neutral', label: S('Redis'), sublabel: L('code nóng · TTL 24h', 'hot codes · TTL 24h', 'ホットcode・TTL 24h') },
      { id: 'clicks', shape: 'rect', x: 182, y: 262, w: 128, h: 56, tone: 'sand', dashed: true, label: L('Sự kiện click', 'Click events', 'クリックイベント'), sublabel: L('queue bất đồng bộ', 'async queue', '非同期キュー') },
      { id: 'code', shape: 'rect', x: 770, y: 146, w: 132, h: 68, tone: 'neutral', label: S('2CRTGCG'), sublabel: L('7 ký tự · 62⁷ = 3,52T', '7 chars · 62⁷ = 3.52T', '7文字・62⁷ = 3.52兆') },
    ],
    edges: [
      { id: 'c-lb', d: 'M 144 178 L 182 178', arrow: true },
      { id: 'w1', d: 'M 310 168 L 334 168 L 334 74 L 362 74', arrow: true, label: S('W1'), labelX: 322, labelY: 120, labelAnchor: 'end' },
      { id: 'w2', d: 'M 512 74 L 572 74', arrow: true, label: S('W2'), labelX: 542, labelY: 66 },
      { id: 'w3', d: 'M 437 102 L 437 180 L 572 180', arrow: true, label: S('W3'), labelX: 505, labelY: 173 },
      { id: 'enc', d: 'M 722 74 L 836 74 L 836 140', dashed: true, arrow: true, label: L('÷ 62', '÷ 62', '÷ 62'), labelX: 780, labelY: 66, tone: 'muted' },
      { id: 'r1', d: 'M 310 190 L 334 190 L 334 290 L 362 290', arrow: true, label: S('R1'), labelX: 322, labelY: 244, labelAnchor: 'end' },
      { id: 'r2', d: 'M 512 290 L 572 290', arrow: true, label: S('R2'), labelX: 542, labelY: 282 },
      { id: 'r3', d: 'M 647 258 L 647 212', arrow: true, label: S('R3'), labelX: 656, labelY: 240, labelAnchor: 'start' },
      { id: 'ev', d: 'M 362 304 L 310 304', dashed: true, arrow: true, tone: 'muted' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'lb'],
        dimNodes: ['shorten', 'idalloc', 'linkdb', 'redirect', 'redis', 'clicks', 'code'],
        activeEdges: ['c-lb'],
        dimEdges: ['w1', 'w2', 'w3', 'enc', 'r1', 'r2', 'r3', 'ev'],
        spotlightIds: ['lb'],
        packets: [{ edgeId: 'c-lb', kind: 'req', count: 4, dur: 1.6 }],
        hud: [
          { label: L('Ghi', 'Writes', '書き込み'), value: S('1,157/s'), tone: 'blue' },
          { label: L('Đọc 10:1', 'Reads 10:1', '読み取り 10:1'), value: S('11.6K/s'), tone: 'ok' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('34.8K/s'), tone: 'warn' },
          { label: L('Lưu trữ/năm', 'Storage/yr', '年間容量'), value: S('18.3 TB') },
        ],
      },
      // 2 — Write path
      {
        activeNodes: ['lb', 'shorten', 'idalloc', 'linkdb', 'code'],
        dimNodes: ['redirect', 'redis', 'clicks'],
        activeEdges: ['w1', 'w2', 'w3', 'enc'],
        dimEdges: ['r1', 'r2', 'r3', 'ev'],
        spotlightIds: ['idalloc', 'code'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.6 },
          { edgeId: 'w2', kind: 'state', dur: 1.2, delay: 0.5 },
          { edgeId: 'w3', kind: 'ok', dur: 1.6, delay: 0.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Va chạm', 'Collisions', '衝突'), value: S('0'), tone: 'ok' },
          { label: L('Gọi DB cấp ID', 'ID DB calls', 'ID用DB呼出'), value: L('1 / 1.000 link', '1 per 1,000 links', '1,000件に1回') },
        ],
      },
      // 3 — Read path
      {
        activeNodes: ['lb', 'redirect', 'redis', 'clicks'],
        dimNodes: ['shorten', 'idalloc', 'code'],
        activeEdges: ['r1', 'r2', 'ev'],
        dimEdges: ['w1', 'w2', 'w3', 'enc'],
        spotlightIds: ['redis'],
        toneOverrides: { redis: 'green' },
        badgeOverrides: { redis: { text: L('HIT ~95%', 'HIT ~95%', 'HIT ~95%'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.5 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.1, delay: 0.4 },
          { edgeId: 'r3', kind: 'state', dur: 1.4, delay: 1.0 },
          { edgeId: 'ev', kind: 'warn', dur: 1.8, delay: 0.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 (→ R3)'), tone: 'ok' },
          { label: L('Redirect', 'Redirect', 'リダイレクト'), value: L('302 · đếm được click', '302 · clicks counted', '302・クリック計測可'), tone: 'blue' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['redirect', 'linkdb'],
        dimNodes: ['shorten', 'idalloc', 'code', 'clicks', 'redis'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'w2', 'w3', 'enc', 'ev'],
        spotlightIds: ['linkdb'],
        toneOverrides: { linkdb: 'red', redis: 'neutral' },
        badgeOverrides: {
          linkdb: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' },
          redis: { text: L('MISS', 'MISS', 'MISS'), tone: 'red' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.2 },
          { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.0, delay: 0.2 },
          { edgeId: 'r3', kind: 'fail', count: 4, dur: 0.9, delay: 0.4 },
        ],
        hud: [
          { label: L('Link viral', 'Viral link', 'バイラルリンク'), value: L('34.8K/s → 1 shard', '34.8K/s → 1 shard', '34.8K/s → 1シャード'), tone: 'fail' },
          { label: S('p99'), value: S('> 50 ms ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['redirect', 'redis', 'linkdb', 'idalloc'],
        dimNodes: ['clicks', 'code'],
        activeEdges: ['r1', 'r2', 'w2'],
        dimEdges: ['enc', 'ev', 'r3'],
        spotlightIds: ['redis', 'redirect'],
        toneOverrides: { redis: 'green', linkdb: 'neutral', redirect: 'green' },
        badgeOverrides: {
          redis: { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' },
          redirect: { text: L('cache 1s trong pod', '1 s in-pod cache', 'Pod内1秒キャッシュ'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 4, dur: 1.4 },
          { edgeId: 'r2', kind: 'ok', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'w2', kind: 'state', dur: 1.6, delay: 0.5 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('DynamoDB / SQL shard', 'DynamoDB / sharded SQL', 'DynamoDB / シャードSQL') },
          { label: L('Khóa', 'Key', 'キー'), value: S('code'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Cache-aside + dải ID', 'Cache-aside + ID ranges', 'Cache-aside + ID範囲'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Đã có cache', 'Cache on', 'キャッシュあり'),
      labelAlt: L('Link viral, không cache', 'Viral link, no cache', 'バイラル・キャッシュなし'),
      altStepPatch: {
        2: {
          toneOverrides: { redis: 'neutral', linkdb: 'red' },
          badgeOverrides: { redis: { text: L('MISS', 'MISS', 'MISS'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 5, dur: 1.2 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.0, delay: 0.2 },
            { edgeId: 'r3', kind: 'fail', count: 4, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: S('p99'), value: S('> 50 ms ↑'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { redis: 'neutral', linkdb: 'red', redirect: 'primary' },
          badgeOverrides: { linkdb: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' } },
          activeEdges: ['r1', 'r3'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 5, dur: 1.2 },
            { edgeId: 'r3', kind: 'fail', count: 5, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: L('Shard nóng', 'Hot shard', 'ホットシャード'), value: S('100%'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-02 — Distributed Rate Limiter
  'rate-limiter': {
    viewBox: [920, 404],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-control',
        x: 176,
        y: 14,
        w: 382,
        h: 106,
        label: L('Đường điều khiển', 'Control path', '制御経路'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'client', shape: 'pill', x: 20, y: 180, w: 128, h: 64, tone: 'neutral', label: S('Client'), sublabel: S('API key') },
      { id: 'gateway', shape: 'rect', x: 192, y: 180, w: 150, h: 64, tone: 'primary', label: S('API gateway'), sublabel: L('nhiều pod', 'many pods', '多数のPod') },
      { id: 'local', shape: 'rect', x: 192, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Local bucket'), sublabel: L('mỗi pod, 100 ms', 'per pod, 100 ms', 'Podごと・100 ms') },
      { id: 'backend', shape: 'rect', x: 192, y: 320, w: 150, h: 64, tone: 'neutral', label: S('Backend API'), sublabel: L('call được phép', 'allowed calls', '許可されたコール') },
      { id: 'limiter', shape: 'rect', x: 392, y: 180, w: 150, h: 64, tone: 'primary', label: S('Limiter'), sublabel: S('key + rule') },
      { id: 'rules', shape: 'rect', x: 392, y: 40, w: 150, h: 64, tone: 'neutral', label: S('Rules DB'), sublabel: L('hạn mức gói', 'plan limits', 'プラン上限') },
      { id: 'redis', shape: 'rect', x: 592, y: 180, w: 150, h: 64, tone: 'neutral', label: S('Redis'), sublabel: L('Lua, nguyên tử', 'Lua, atomic', 'Lua・アトミック') },
      { id: 'events', shape: 'rect', x: 592, y: 320, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Limit events'), sublabel: L('bất đồng bộ', 'async', '非同期') },
      { id: 'bucket', shape: 'rect', x: 772, y: 180, w: 132, h: 64, tone: 'neutral', label: S('Token bucket'), sublabel: S('cap 10 · 10/s') },
    ],
    edges: [
      { id: 'w1', d: 'M 148 200 L 192 200', arrow: true, label: S('W1'), labelX: 170, labelY: 192 },
      { id: 'deny', d: 'M 192 228 L 148 228', arrow: true, tone: 'fail', label: S('429'), labelX: 170, labelY: 244 },
      { id: 'w2', d: 'M 342 212 L 392 212', arrow: true, label: S('W2'), labelX: 367, labelY: 204 },
      { id: 'w3', d: 'M 542 212 L 592 212', arrow: true, label: S('W3'), labelX: 567, labelY: 204 },
      { id: 'lua', d: 'M 742 212 L 772 212', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 267 244 L 267 320', arrow: true, label: S('W4'), labelX: 276, labelY: 286, labelAnchor: 'start' },
      { id: 'r1', d: 'M 467 104 L 467 180', arrow: true, label: S('R1'), labelX: 476, labelY: 146, labelAnchor: 'start' },
      { id: 'r2', d: 'M 267 104 L 267 180', arrow: true, arrowStart: true, label: S('R2'), labelX: 276, labelY: 146, labelAnchor: 'start' },
      { id: 'ev', d: 'M 467 244 L 467 352 L 592 352', dashed: true, arrow: true, tone: 'muted' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'gateway'],
        dimNodes: ['local', 'backend', 'limiter', 'rules', 'redis', 'events', 'bucket'],
        activeEdges: ['w1'],
        dimEdges: ['deny', 'w2', 'w3', 'lua', 'w4', 'r1', 'r2', 'ev'],
        spotlightIds: ['gateway'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 4, dur: 1.4 }],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('11.6K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('34.8K/s'), tone: 'warn' },
          { label: S('Token buckets'), value: L('1 GB (log: 8 GB)', '1 GB (log: 8 GB)', '1 GB（ログ: 8 GB）'), tone: 'ok' },
          { label: L('Thêm latency', 'Added latency', '追加レイテンシ'), value: S('< 2 ms') },
        ],
      },
      // 2 — Request path W1–W4
      {
        activeNodes: ['client', 'gateway', 'limiter', 'redis', 'bucket', 'backend'],
        dimNodes: ['local', 'rules', 'events'],
        activeEdges: ['w1', 'w2', 'w3', 'lua', 'w4', 'deny'],
        dimEdges: ['r1', 'r2', 'ev'],
        spotlightIds: ['redis', 'bucket'],
        badgeOverrides: { bucket: { text: L('còn 6 → cho qua', '6 left → allow', '残り6 → 許可'), tone: 'green' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 1.0, delay: 0.4 },
          { edgeId: 'w3', kind: 'state', dur: 1.0, delay: 0.8 },
          { edgeId: 'w4', kind: 'ok', dur: 1.2, delay: 1.2 },
          { edgeId: 'deny', kind: 'fail', dur: 1.2, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: L('Redis', 'Redis', 'Redis'), value: L('1 lần gọi Lua', '1 Lua call', 'Lua 1回'), tone: 'ok' },
          { label: L('Từ chối', 'Denied', '拒否'), value: S('429 + Retry-After'), tone: 'fail' },
        ],
      },
      // 3 — Control path R1–R2
      {
        activeNodes: ['rules', 'limiter', 'local', 'gateway', 'events'],
        dimNodes: ['client', 'backend', 'bucket'],
        activeEdges: ['r1', 'r2', 'ev', 'w3'],
        dimEdges: ['w1', 'deny', 'w2', 'w4', 'lua'],
        spotlightIds: ['local', 'rules'],
        toneOverrides: { local: 'green' },
        badgeOverrides: { local: { text: L('batch 50 token', '50-token batch', '50トークン単位'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'control', dur: 1.6 },
          { edgeId: 'r2', kind: 'state', count: 2, dur: 1.2, delay: 0.4 },
          { edgeId: 'w3', kind: 'state', dur: 1.4, delay: 1.0 },
          { edgeId: 'ev', kind: 'warn', dur: 1.8, delay: 0.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2'), tone: 'ok' },
          { label: L('Nạp luật', 'Rule refresh', 'ルール再読込'), value: L('mỗi 60 s', 'every 60 s', '60秒ごと') },
          { label: L('Gọi Redis', 'Redis calls', 'Redis呼出'), value: S('34.8K ÷ 50 = 696/s'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['gateway', 'limiter', 'redis', 'backend'],
        dimNodes: ['local', 'rules', 'events', 'bucket', 'client'],
        activeEdges: ['w2', 'w3', 'w4'],
        dimEdges: ['w1', 'deny', 'lua', 'r1', 'r2', 'ev'],
        spotlightIds: ['redis'],
        toneOverrides: { redis: 'red' },
        badgeOverrides: { redis: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' } },
        packets: [
          { edgeId: 'w2', kind: 'req', count: 5, dur: 1.0 },
          { edgeId: 'w3', kind: 'fail', count: 4, dur: 0.9, delay: 0.2 },
          { edgeId: 'w4', kind: 'warn', count: 2, dur: 1.0, delay: 0.6 },
        ],
        hud: [
          { label: L('Race GET→SET', 'GET→SET race', 'GET→SET競合'), value: L('1 token, 2 lần cho qua', '1 token, 2 allows', '1トークンで2回許可'), tone: 'fail' },
          { label: L('Khách lớn', 'Huge customer', '大口顧客'), value: L('→ 1 shard Redis', '→ 1 Redis shard', '→ Redis 1シャード'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['gateway', 'local', 'limiter', 'redis', 'backend', 'bucket'],
        dimNodes: ['rules', 'events', 'client'],
        activeEdges: ['r2', 'w2', 'w3', 'lua', 'w4'],
        dimEdges: ['w1', 'deny', 'r1', 'ev'],
        spotlightIds: ['local', 'redis'],
        toneOverrides: { local: 'green', redis: 'green' },
        badgeOverrides: {
          local: { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' },
          redis: { text: L('Lua nguyên tử', 'atomic Lua', 'アトミックLua'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r2', kind: 'state', count: 3, dur: 1.0 },
          { edgeId: 'w3', kind: 'ok', dur: 1.4, delay: 0.4 },
          { edgeId: 'w4', kind: 'ok', count: 3, dur: 1.2, delay: 0.3 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Redis') },
          { label: L('Khóa', 'Key', 'キー'), value: S('api_key + route'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Lua nguyên tử + batch cục bộ', 'Atomic Lua + local batches', 'アトミックLua + ローカルバッチ'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Lua nguyên tử + batch', 'Atomic Lua + batches', 'アトミックLua + バッチ'),
      labelAlt: L('GET/SET, không batch', 'GET/SET, no batching', 'GET/SET・バッチなし'),
      altStepPatch: {
        1: {
          toneOverrides: { redis: 'red' },
          badgeOverrides: { bucket: { text: L('2 pod cùng cho qua', '2 pods both allow', '2 Podが両方許可'), tone: 'red' } },
          packets: [
            { edgeId: 'w2', kind: 'req', count: 2, dur: 1.0 },
            { edgeId: 'w3', kind: 'fail', count: 2, dur: 1.0, delay: 0.3 },
            { edgeId: 'w4', kind: 'warn', count: 2, dur: 1.2, delay: 0.8 },
          ],
          hud: [{ label: L('Vượt hạn mức', 'Over limit', '上限超過'), value: L('1 token → 2 call', '1 token → 2 calls', '1トークン → 2コール'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { local: 'neutral', redis: 'red' },
          badgeOverrides: { local: { text: L('TẮT', 'OFF', 'OFF'), tone: 'red' } },
          activeEdges: ['r1', 'w2', 'w3'],
          packets: [
            { edgeId: 'w2', kind: 'req', count: 5, dur: 1.0 },
            { edgeId: 'w3', kind: 'fail', count: 5, dur: 0.9, delay: 0.2 },
          ],
          hud: [{ label: L('Gọi Redis', 'Redis calls', 'Redis呼出'), value: S('34.8K/s (×50)'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { local: 'neutral', redis: 'red' },
          badgeOverrides: {
            local: { text: L('TẮT', 'OFF', 'OFF'), tone: 'red' },
            redis: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' },
          },
          packets: [
            { edgeId: 'w2', kind: 'req', count: 5, dur: 1.0 },
            { edgeId: 'w3', kind: 'fail', count: 5, dur: 0.9, delay: 0.2 },
            { edgeId: 'w4', kind: 'warn', count: 3, dur: 1.0, delay: 0.5 },
          ],
          hud: [{ label: L('Race GET→SET', 'GET→SET race', 'GET→SET競合'), value: L('vượt hạn mức', 'limit exceeded', '上限超過'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-03 — Distributed ID Generator
  'id-generator': {
    viewBox: [900, 404],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-boot',
        x: 464,
        y: 14,
        w: 424,
        h: 106,
        label: L('Phối hợp một lần lúc boot', 'Coordinate once at boot', '起動時に一度だけ調整'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'app', shape: 'rect', x: 24, y: 180, w: 150, h: 64, tone: 'neutral', label: S('App service'), sublabel: L('cần một ID', 'needs an ID', 'IDが必要') },
      { id: 'endpoint', shape: 'rect', x: 236, y: 180, w: 150, h: 64, tone: 'primary', label: S('ID endpoint'), sublabel: L('node nào cũng được', 'any node works', 'どのノードでも可') },
      { id: 'node17', shape: 'rect', x: 480, y: 40, w: 150, h: 64, tone: 'primary', label: S('ID node 17'), sublabel: L('seq trong bộ nhớ', 'in-memory seq', 'メモリ内seq') },
      { id: 'etcd', shape: 'rect', x: 716, y: 40, w: 160, h: 64, tone: 'neutral', label: S('etcd'), sublabel: L('lease số node', 'node ID leases', 'ノードIDリース') },
      { id: 'node18', shape: 'rect', x: 480, y: 180, w: 150, h: 64, tone: 'primary', label: S('ID node 18'), sublabel: L('đồng hồ trôi', 'clock drifts', '時計がずれる') },
      { id: 'ntp', shape: 'rect', x: 716, y: 180, w: 160, h: 64, tone: 'sand', dashed: true, label: S('NTP servers'), sublabel: L('nguồn thời gian', 'time source', '時刻ソース') },
      { id: 'ordersdb', shape: 'rect', x: 24, y: 320, w: 150, h: 64, tone: 'neutral', label: S('Orders DB'), sublabel: S('PK = id') },
      { id: 'feed', shape: 'rect', x: 236, y: 320, w: 150, h: 64, tone: 'neutral', label: S('Feed query'), sublabel: L('mới nhất trước', 'newest first', '新しい順') },
      { id: 'bits', shape: 'rect', x: 480, y: 320, w: 150, h: 64, tone: 'neutral', label: S('41 | 10 | 12'), sublabel: L('time · node · seq', 'time · node · seq', '時刻・ノード・seq') },
    ],
    edges: [
      { id: 'w1', d: 'M 630 72 L 716 72', arrow: true, label: S('W1'), labelX: 673, labelY: 64 },
      { id: 'w2', d: 'M 174 212 L 236 212', arrow: true, label: S('W2'), labelX: 205, labelY: 204 },
      { id: 'w3', d: 'M 386 200 L 432 200 L 432 72 L 480 72', arrow: true, label: S('W3'), labelX: 424, labelY: 140, labelAnchor: 'end' },
      { id: 'w3b', d: 'M 386 224 L 480 224', arrow: true },
      { id: 'ntp', d: 'M 716 212 L 630 212', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 99 244 L 99 320', arrow: true, label: S('W4'), labelX: 108, labelY: 286, labelAnchor: 'start' },
      { id: 'r1', d: 'M 236 352 L 174 352', arrow: true, label: S('R1'), labelX: 205, labelY: 344 },
      { id: 'pack', d: 'M 555 244 L 555 320', dashed: true, arrow: true, tone: 'muted', label: S('<< 22 | << 12'), labelX: 564, labelY: 286, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['app', 'endpoint'],
        dimNodes: ['node17', 'etcd', 'node18', 'ntp', 'ordersdb', 'feed', 'bits'],
        activeEdges: ['w2'],
        dimEdges: ['w1', 'w3', 'w3b', 'ntp', 'w4', 'r1', 'pack'],
        spotlightIds: ['endpoint'],
        packets: [{ edgeId: 'w2', kind: 'req', count: 5, dur: 1.2 }],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('116K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('348K/s'), tone: 'warn' },
          { label: L('Mỗi node', 'Per node', '1ノード'), value: S('4.1M/s'), tone: 'ok' },
          { label: L('Tuổi thọ 41 bit', '41-bit lifetime', '41ビット寿命'), value: L('69,7 năm', '69.7 years', '69.7年') },
        ],
      },
      // 2 — Issue path W1–W4
      {
        activeNodes: ['etcd', 'node17', 'node18', 'endpoint', 'app', 'ordersdb', 'bits'],
        dimNodes: ['ntp', 'feed'],
        activeEdges: ['w1', 'w2', 'w3', 'w3b', 'w4', 'pack'],
        dimEdges: ['ntp', 'r1'],
        spotlightIds: ['node17', 'bits'],
        badgeOverrides: { bits: { text: L('node 17 · seq 5', 'node 17 · seq 5', 'ノード17・seq 5'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'control', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 1.2, delay: 0.4 },
          { edgeId: 'w3', kind: 'req', dur: 1.4, delay: 0.8 },
          { edgeId: 'w3b', kind: 'req', dur: 1.0, delay: 0.9 },
          { edgeId: 'pack', kind: 'state', dur: 1.0, delay: 1.3 },
          { edgeId: 'w4', kind: 'ok', dur: 1.2, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: L('Round trip DB / ID', 'DB trips / ID', 'ID毎のDB往復'), value: S('0'), tone: 'ok' },
          { label: L('Lease etcd', 'etcd lease', 'etcdリース'), value: S('30 s') },
        ],
      },
      // 3 — Read path R1
      {
        activeNodes: ['feed', 'ordersdb', 'app'],
        dimNodes: ['node17', 'etcd', 'node18', 'ntp', 'bits', 'endpoint'],
        activeEdges: ['r1', 'w4'],
        dimEdges: ['w1', 'w2', 'w3', 'w3b', 'ntp', 'pack'],
        spotlightIds: ['ordersdb', 'feed'],
        toneOverrides: { ordersdb: 'green' },
        badgeOverrides: { ordersdb: { text: L('ORDER BY id DESC', 'ORDER BY id DESC', 'ORDER BY id DESC'), tone: 'green' } },
        packets: [
          { edgeId: 'w4', kind: 'req', count: 2, dur: 1.4 },
          { edgeId: 'r1', kind: 'ok', count: 3, dur: 1.2, delay: 0.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1'), tone: 'ok' },
          { label: L('Index created_at', 'created_at index', 'created_atインデックス'), value: L('không cần', 'not needed', '不要'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['node18', 'ntp', 'bits', 'endpoint'],
        dimNodes: ['node17', 'etcd', 'app', 'ordersdb', 'feed'],
        activeEdges: ['ntp', 'w3b', 'pack'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'r1'],
        spotlightIds: ['node18'],
        toneOverrides: { node18: 'red', bits: 'red' },
        badgeOverrides: {
          node18: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' },
          bits: { text: L('ID TRÙNG', 'DUPLICATE ID', 'ID重複'), tone: 'red' },
        },
        packets: [
          { edgeId: 'ntp', kind: 'warn', dur: 1.4 },
          { edgeId: 'w3b', kind: 'req', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'pack', kind: 'fail', count: 3, dur: 0.9, delay: 0.6 },
        ],
        hud: [
          { label: L('Đồng hồ', 'Clock', '時計'), value: S('t=12 → t=9'), tone: 'fail' },
          { label: L('Kết quả', 'Result', '結果'), value: L('cấp lại ID cũ', 'old IDs reissued', '古いIDを再発行'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['etcd', 'node17', 'node18', 'ntp', 'bits'],
        dimNodes: ['app', 'ordersdb', 'feed', 'endpoint'],
        activeEdges: ['w1', 'ntp', 'pack'],
        dimEdges: ['w2', 'w3', 'w3b', 'w4', 'r1'],
        spotlightIds: ['etcd', 'node18'],
        toneOverrides: { etcd: 'green', node18: 'green' },
        badgeOverrides: {
          etcd: { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' },
          node18: { text: L('chờ tới t=12', 'wait for t=12', 't=12まで待機'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'control', count: 2, dur: 1.4 },
          { edgeId: 'ntp', kind: 'warn', dur: 1.4, delay: 0.3 },
          { edgeId: 'pack', kind: 'ok', count: 2, dur: 1.0, delay: 0.8 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('bộ nhớ + lease etcd', 'In memory + etcd leases', 'メモリ + etcdリース') },
          { label: L('Khóa', 'Key', 'キー'), value: S('node_id (10 bits)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Ghép bit Snowflake', 'Snowflake bit packing', 'Snowflakeビット詰め'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Đồng hồ đơn điệu', 'Monotonic clock', '単調な時計'),
      labelAlt: L('Đồng hồ lùi lại', 'Clock steps back', '時計が戻る'),
      altStepPatch: {
        2: {
          toneOverrides: { ordersdb: 'red' },
          badgeOverrides: { ordersdb: { text: L('TRÙNG PK', 'DUPLICATE PK', 'PK重複'), tone: 'red' } },
          packets: [
            { edgeId: 'w4', kind: 'fail', count: 3, dur: 1.2 },
            { edgeId: 'r1', kind: 'warn', count: 2, dur: 1.2, delay: 0.4 },
          ],
          hud: [{ label: L('Insert', 'Inserts', '挿入'), value: L('vi phạm khóa chính', 'PK violations', '主キー違反'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { etcd: 'neutral', node18: 'red', bits: 'red' },
          badgeOverrides: {
            etcd: { text: L('trùng số node', 'shared node ID', 'ノードID共有'), tone: 'red' },
            node18: { text: L('không chờ', 'no wait', '待機なし'), tone: 'red' },
          },
          packets: [
            { edgeId: 'ntp', kind: 'warn', dur: 1.2 },
            { edgeId: 'pack', kind: 'fail', count: 4, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: L('Va chạm', 'Collisions', '衝突'), value: L('mỗi ms bận', 'every busy ms', '忙しいms毎'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-04 — Distributed Cache
  'distributed-cache': {
    viewBox: [900, 404],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-read',
        x: 10,
        y: 154,
        w: 604,
        h: 102,
        label: L('Đường đọc (95% hit)', 'Read path (95% hits)', '読み取り経路（95%ヒット）'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'app', shape: 'rect', x: 24, y: 180, w: 146, h: 64, tone: 'neutral', label: S('App pods'), sublabel: S('cache client') },
      { id: 'l1', shape: 'rect', x: 226, y: 180, w: 150, h: 64, tone: 'neutral', label: S('L1 in-process'), sublabel: S('1 s TTL') },
      { id: 'redis', shape: 'rect', x: 440, y: 180, w: 160, h: 64, tone: 'primary', label: S('Redis ring'), sublabel: S('consistent hash') },
      { id: 'coalescer', shape: 'rect', x: 440, y: 40, w: 160, h: 64, tone: 'neutral', label: S('Coalescer'), sublabel: L('1 lần nạp mỗi key', '1 load per key', 'キーごと1回読込') },
      { id: 'sf', shape: 'rect', x: 226, y: 40, w: 150, h: 64, tone: 'neutral', label: L('6 req → 1 query', '6 req → 1 query', '6 req → 1クエリ'), sublabel: S('single-flight') },
      { id: 'db', shape: 'rect', x: 700, y: 180, w: 166, h: 64, tone: 'neutral', label: S('Primary DB'), sublabel: L('nguồn sự thật', 'source of truth', '信頼できる情報源') },
      { id: 'writeapi', shape: 'rect', x: 700, y: 320, w: 166, h: 64, tone: 'primary', label: S('Write API'), sublabel: L('cập nhật dòng', 'updates rows', '行を更新') },
      { id: 'stream', shape: 'rect', x: 440, y: 320, w: 160, h: 64, tone: 'sand', dashed: true, label: S('Change stream'), sublabel: L('sự kiện commit', 'commit events', 'コミットイベント') },
    ],
    edges: [
      { id: 'r1', d: 'M 170 212 L 226 212', arrow: true, label: S('R1'), labelX: 198, labelY: 204 },
      { id: 'r2', d: 'M 376 212 L 440 212', arrow: true, label: S('R2'), labelX: 408, labelY: 204 },
      { id: 'r3', d: 'M 520 180 L 520 104', arrow: true, label: S('R3'), labelX: 529, labelY: 142, labelAnchor: 'start' },
      { id: 'r4', d: 'M 600 72 L 783 72 L 783 180', arrow: true, label: S('R4'), labelX: 690, labelY: 64 },
      { id: 'w1', d: 'M 783 320 L 783 244', arrow: true, label: S('W1'), labelX: 792, labelY: 286, labelAnchor: 'start' },
      { id: 'w2', d: 'M 700 228 L 650 228 L 650 352 L 600 352', dashed: true, arrow: true, tone: 'muted', label: S('W2'), labelX: 659, labelY: 296, labelAnchor: 'start' },
      { id: 'w3', d: 'M 520 320 L 520 244', dashed: true, arrow: true, tone: 'muted', label: S('W3'), labelX: 529, labelY: 286, labelAnchor: 'start' },
      { id: 'sfl', d: 'M 440 72 L 376 72', dashed: true, arrow: true, tone: 'muted' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['app', 'l1', 'redis'],
        dimNodes: ['coalescer', 'sf', 'db', 'writeapi', 'stream'],
        activeEdges: ['r1', 'r2'],
        dimEdges: ['r3', 'r4', 'w1', 'w2', 'w3', 'sfl'],
        spotlightIds: ['redis'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 4, dur: 1.4 },
          { edgeId: 'r2', kind: 'req', count: 3, dur: 1.2, delay: 0.4 },
        ],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('57.9K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('174K/s'), tone: 'warn' },
          { label: L('Tải DB @95%', 'DB load @95%', 'DB負荷 @95%'), value: S('8.7K/s'), tone: 'ok' },
          { label: S('Hot set'), value: L('200 GB · 8 node', '200 GB · 8 nodes', '200 GB・8ノード') },
        ],
      },
      // 2 — Write path W1–W3
      {
        activeNodes: ['writeapi', 'db', 'stream', 'redis'],
        dimNodes: ['app', 'l1', 'coalescer', 'sf'],
        activeEdges: ['w1', 'w2', 'w3'],
        dimEdges: ['r1', 'r2', 'r3', 'r4', 'sfl'],
        spotlightIds: ['stream'],
        badgeOverrides: { redis: { text: S('DEL user:42'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'state', dur: 1.6, delay: 0.5 },
          { edgeId: 'w3', kind: 'warn', dur: 1.0, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Khi ghi', 'On write', '書き込み時'), value: L('xóa key, không cập nhật', 'delete, not update', '更新せず削除'), tone: 'ok' },
          { label: S('TTL'), value: S('3600s + rand(0..300)') },
        ],
      },
      // 3 — Read path R1–R4
      {
        activeNodes: ['app', 'l1', 'redis', 'coalescer', 'sf', 'db'],
        dimNodes: ['writeapi', 'stream'],
        activeEdges: ['r1', 'r2', 'r3', 'r4', 'sfl'],
        dimEdges: ['w1', 'w2', 'w3'],
        spotlightIds: ['coalescer'],
        toneOverrides: { coalescer: 'green' },
        badgeOverrides: { coalescer: { text: L('1 lần nạp', '1 loader', '読込1回'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'r3', kind: 'req', dur: 1.0, delay: 0.8 },
          { edgeId: 'r4', kind: 'ok', dur: 1.6, delay: 1.1 },
          { edgeId: 'sfl', kind: 'state', dur: 1.0, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3 → R4'), tone: 'ok' },
          { label: L('Hết hạn, 6 req', 'Expiry, 6 reqs', '失効・6 req'), value: L('1 query DB', '1 DB query', 'DBクエリ1回'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['app', 'l1', 'redis', 'db'],
        dimNodes: ['coalescer', 'sf', 'writeapi', 'stream'],
        activeEdges: ['r1', 'r2', 'r4'],
        dimEdges: ['r3', 'w1', 'w2', 'w3', 'sfl'],
        spotlightIds: ['redis', 'db'],
        toneOverrides: { redis: 'red', db: 'red' },
        badgeOverrides: {
          redis: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' },
          db: { text: S('STAMPEDE'), tone: 'red' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.0 },
          { edgeId: 'r2', kind: 'fail', count: 5, dur: 0.9, delay: 0.2 },
          { edgeId: 'r4', kind: 'fail', count: 4, dur: 1.2, delay: 0.5 },
        ],
        hud: [
          { label: L('Hot key hết hạn', 'Hot key expires', 'ホットキー失効'), value: L('hàng nghìn miss', '1000s of misses', '数千のミス'), tone: 'fail' },
          { label: L('Tải DB', 'DB load', 'DB負荷'), value: S('8.7K/s ↑↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['app', 'l1', 'redis', 'coalescer', 'db'],
        dimNodes: ['sf', 'writeapi', 'stream'],
        activeEdges: ['r1', 'r2', 'r3', 'r4'],
        dimEdges: ['w1', 'w2', 'w3', 'sfl'],
        spotlightIds: ['l1', 'coalescer'],
        toneOverrides: { l1: 'green', coalescer: 'green' },
        badgeOverrides: {
          l1: { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' },
          coalescer: { text: L('1 lần nạp/key', '1 load/key', 'キー毎1回'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'ok', count: 4, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', dur: 1.2, delay: 0.5 },
          { edgeId: 'r3', kind: 'req', dur: 1.0, delay: 0.9 },
          { edgeId: 'r4', kind: 'ok', dur: 1.4, delay: 1.2 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Redis Cluster') },
          { label: L('Khóa', 'Key', 'キー'), value: L('hash(key) trên ring', 'hash(key) on a ring', 'リング上のhash(key)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('L1 + gộp request', 'L1 + request coalescing', 'L1 + リクエスト集約'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Có gộp miss', 'Coalescing on', '集約あり'),
      labelAlt: L('Stampede, không gộp', 'Stampede, no coalescing', 'スタンピード・集約なし'),
      altStepPatch: {
        2: {
          toneOverrides: { coalescer: 'neutral', db: 'red' },
          badgeOverrides: {
            coalescer: { text: L('TẮT', 'OFF', 'OFF'), tone: 'red' },
            db: { text: L('6 query', '6 queries', '6クエリ'), tone: 'red' },
          },
          activeEdges: ['r1', 'r2', 'r4'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 4, dur: 1.2 },
            { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.0, delay: 0.2 },
            { edgeId: 'r4', kind: 'fail', count: 5, dur: 1.2, delay: 0.5 },
          ],
          hud: [{ label: L('Hết hạn, 6 req', 'Expiry, 6 reqs', '失効・6 req'), value: L('6 query DB', '6 DB queries', 'DBクエリ6回'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { l1: 'neutral', coalescer: 'neutral', redis: 'red', db: 'red' },
          badgeOverrides: {
            l1: { text: L('không L1', 'no L1', 'L1なし'), tone: 'red' },
            coalescer: { text: L('TẮT', 'OFF', 'OFF'), tone: 'red' },
            db: { text: S('STAMPEDE'), tone: 'red' },
          },
          activeEdges: ['r1', 'r2', 'r4'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 5, dur: 1.0 },
            { edgeId: 'r2', kind: 'fail', count: 5, dur: 0.9, delay: 0.2 },
            { edgeId: 'r4', kind: 'fail', count: 5, dur: 1.1, delay: 0.4 },
          ],
          hud: [{ label: L('Miss chồng chất', 'Misses pile up', 'ミスが累積'), value: L('DB chậm dần', 'DB slowing', 'DB低速化'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-05 — API Gateway + Load Balancer
  'api-gateway': {
    viewBox: [900, 416],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-backends',
        x: 700,
        y: 14,
        w: 192,
        h: 384,
        label: S('Backends'),
        tone: 'neutral',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'dns', shape: 'rect', x: 24, y: 40, w: 140, h: 64, tone: 'neutral', label: S('Anycast DNS'), sublabel: L('region gần nhất', 'nearest region', '最寄りリージョン') },
      { id: 'client', shape: 'pill', x: 24, y: 180, w: 140, h: 64, tone: 'neutral', label: S('Client'), sublabel: S('web, mobile') },
      { id: 'l4', shape: 'rect', x: 214, y: 180, w: 150, h: 64, tone: 'neutral', label: S('L4 balancer'), sublabel: L('theo IP + port', 'by IP + port', 'IP + ポート') },
      { id: 'l7', shape: 'rect', x: 424, y: 180, w: 160, h: 64, tone: 'primary', label: S('L7 gateway'), sublabel: S('auth, route, retry') },
      { id: 'breaker', shape: 'rect', x: 424, y: 40, w: 160, h: 64, tone: 'neutral', label: S('CLOSED → OPEN'), sublabel: L('50% lỗi / 10 s', '50% errors / 10 s', '10秒で50%エラー') },
      { id: 'cp', shape: 'rect', x: 424, y: 320, w: 160, h: 64, tone: 'neutral', label: S('Control plane'), sublabel: S('routes, certs') },
      { id: 'orders', shape: 'rect', x: 716, y: 40, w: 160, h: 64, tone: 'neutral', label: S('Orders'), sublabel: L('khỏe', 'healthy', '正常') },
      { id: 'search', shape: 'rect', x: 716, y: 180, w: 160, h: 64, tone: 'neutral', label: S('Search'), sublabel: L('khỏe', 'healthy', '正常') },
      { id: 'reviews', shape: 'rect', x: 716, y: 320, w: 160, h: 64, tone: 'neutral', label: S('Reviews'), sublabel: L('chậm, lỗi', 'slow, failing', '遅延・失敗中') },
    ],
    edges: [
      { id: 'q1', d: 'M 94 180 L 94 104', arrow: true, label: S('Q1'), labelX: 103, labelY: 142, labelAnchor: 'start' },
      { id: 'q2', d: 'M 164 212 L 214 212', arrow: true, label: S('Q2'), labelX: 189, labelY: 204 },
      { id: 'q3', d: 'M 364 212 L 424 212', arrow: true, label: S('Q3'), labelX: 394, labelY: 204 },
      { id: 'q4', d: 'M 584 196 L 650 196 L 650 72 L 716 72', arrow: true, label: S('Q4'), labelX: 642, labelY: 134, labelAnchor: 'end' },
      { id: 'h1', d: 'M 584 212 L 716 212', arrow: true, label: S('H1'), labelX: 683, labelY: 204 },
      { id: 'h2', d: 'M 584 228 L 650 228 L 650 352 L 716 352', arrow: true, label: S('H2'), labelX: 642, labelY: 290, labelAnchor: 'end' },
      { id: 'h3', d: 'M 504 320 L 504 244', dashed: true, arrow: true, tone: 'muted', label: S('H3'), labelX: 513, labelY: 282, labelAnchor: 'start' },
      { id: 'brk', d: 'M 504 180 L 504 104', dashed: true, tone: 'muted' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'dns', 'l4'],
        dimNodes: ['l7', 'breaker', 'cp', 'orders', 'search', 'reviews'],
        activeEdges: ['q1', 'q2'],
        dimEdges: ['q3', 'q4', 'h1', 'h2', 'h3', 'brk'],
        spotlightIds: ['l4'],
        packets: [
          { edgeId: 'q1', kind: 'req', dur: 1.2 },
          { edgeId: 'q2', kind: 'req', count: 4, dur: 1.4, delay: 0.4 },
        ],
        hud: [
          { label: L('Trung bình', 'Average', '平均'), value: S('57.9K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('174K/s'), tone: 'warn' },
          { label: L('Egress đỉnh', 'Peak egress', 'ピーク送信'), value: S('13.9 Gb/s') },
          { label: L('Pod @5K/s', 'Pods @5K/s', 'Pod @5K/s'), value: S('35'), tone: 'ok' },
        ],
      },
      // 2 — Request path Q1–Q4
      {
        activeNodes: ['client', 'dns', 'l4', 'l7', 'orders'],
        dimNodes: ['breaker', 'cp', 'search', 'reviews'],
        activeEdges: ['q1', 'q2', 'q3', 'q4'],
        dimEdges: ['h1', 'h2', 'h3', 'brk'],
        spotlightIds: ['l7'],
        badgeOverrides: { orders: { text: S('least_request'), tone: 'blue' } },
        packets: [
          { edgeId: 'q1', kind: 'req', dur: 1.0 },
          { edgeId: 'q2', kind: 'req', dur: 1.0, delay: 0.4 },
          { edgeId: 'q3', kind: 'req', dur: 1.0, delay: 0.8 },
          { edgeId: 'q4', kind: 'ok', dur: 1.4, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('Q1 → Q2 → Q3 → Q4'), tone: 'blue' },
          { label: L('Overhead', 'Overhead', 'オーバーヘッド'), value: S('< 5 ms'), tone: 'ok' },
          { label: L('Retry budget', 'Retry budget', 'リトライ予算'), value: S('≤ 10%') },
        ],
      },
      // 3 — Health path H1–H3
      {
        activeNodes: ['l7', 'search', 'reviews', 'cp', 'breaker'],
        dimNodes: ['client', 'dns', 'l4', 'orders'],
        activeEdges: ['h1', 'h2', 'h3', 'brk'],
        dimEdges: ['q1', 'q2', 'q3', 'q4'],
        spotlightIds: ['breaker', 'reviews'],
        toneOverrides: { breaker: 'green', reviews: 'orange' },
        badgeOverrides: {
          breaker: { text: L('OPEN · fail fast', 'OPEN · fail fast', 'OPEN・即失敗'), tone: 'green' },
          reviews: { text: L('50% lỗi', '50% errors', 'エラー50%'), tone: 'orange' },
        },
        packets: [
          { edgeId: 'h1', kind: 'control', count: 2, dur: 1.4 },
          { edgeId: 'h2', kind: 'warn', dur: 1.4, delay: 0.4 },
          { edgeId: 'h3', kind: 'state', dur: 1.2, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('H1 → H2 → H3'), tone: 'ok' },
          { label: S('Probe'), value: L('mỗi 5 s, 3 lỗi = loại', 'every 5 s, 3 fails = out', '5秒毎・3回失敗で除外') },
          { label: S('Breaker'), value: L('mở 30 s', 'open 30 s', '30秒オープン'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['l7', 'orders', 'reviews', 'l4'],
        dimNodes: ['client', 'dns', 'breaker', 'cp', 'search'],
        activeEdges: ['q3', 'q4', 'h2'],
        dimEdges: ['q1', 'q2', 'h1', 'h3', 'brk'],
        spotlightIds: ['reviews', 'l7'],
        toneOverrides: { reviews: 'red', l7: 'orange' },
        badgeOverrides: {
          reviews: { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' },
          l7: { text: L('pool đầy', 'pool full', 'プール枯渇'), tone: 'red' },
        },
        packets: [
          { edgeId: 'q3', kind: 'req', count: 5, dur: 1.0 },
          { edgeId: 'h2', kind: 'fail', count: 4, dur: 2.0, delay: 0.2 },
          { edgeId: 'q4', kind: 'fail', count: 2, dur: 1.4, delay: 0.8 },
        ],
        hud: [
          { label: S('Reviews'), value: S('10 s'), tone: 'fail' },
          { label: L('Đang bay', 'In flight', '処理中'), value: S('17.4K × 100'), tone: 'fail' },
          { label: S('Orders'), value: S('timeout'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['l7', 'orders', 'search', 'reviews', 'breaker'],
        dimNodes: ['client', 'dns', 'l4', 'cp'],
        activeEdges: ['q4', 'h1', 'h2', 'brk'],
        dimEdges: ['q1', 'q2', 'q3', 'h3'],
        spotlightIds: ['l7', 'breaker'],
        toneOverrides: { l7: 'green', breaker: 'green' },
        badgeOverrides: {
          l7: { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' },
          breaker: { text: L('bulkhead mỗi backend', 'bulkhead per backend', 'バックエンド毎に隔離'), tone: 'green' },
          reviews: { text: L('fail fast', 'fail fast', '即失敗'), tone: 'neutral' },
        },
        packets: [
          { edgeId: 'q4', kind: 'ok', count: 3, dur: 1.2 },
          { edgeId: 'h1', kind: 'ok', count: 2, dur: 1.2, delay: 0.3 },
          { edgeId: 'h2', kind: 'warn', dur: 0.6, delay: 0.6 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('config trong etcd', 'Config in etcd', 'etcdの設定') },
          { label: L('Khóa', 'Key', 'キー'), value: L('không, pod không trạng thái', 'none, stateless pods', 'なし・ステートレス'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: S('Circuit breaker + bulkheads'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Breaker + bulkhead', 'Breaker + bulkheads', 'ブレーカー + バルクヘッド'),
      labelAlt: L('Pool chung, không breaker', 'Shared pool, no breaker', '共有プール・ブレーカーなし'),
      altStepPatch: {
        2: {
          toneOverrides: { breaker: 'red', reviews: 'red' },
          badgeOverrides: {
            breaker: { text: L('không có breaker', 'no breaker', 'ブレーカーなし'), tone: 'red' },
            reviews: { text: L('vẫn nhận call', 'still called', '呼ばれ続ける'), tone: 'red' },
          },
          packets: [
            { edgeId: 'h1', kind: 'control', dur: 1.4 },
            { edgeId: 'h2', kind: 'fail', count: 5, dur: 2.0, delay: 0.2 },
          ],
          hud: [{ label: S('Reviews'), value: L('thread chờ 10 s', 'threads wait 10 s', 'スレッドが10秒待機'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { l7: 'red', breaker: 'red', orders: 'red', reviews: 'red' },
          badgeOverrides: {
            l7: { text: L('pool đầy', 'pool full', 'プール枯渇'), tone: 'red' },
            breaker: { text: L('không có breaker', 'no breaker', 'ブレーカーなし'), tone: 'red' },
            orders: { text: S('timeout'), tone: 'red' },
            reviews: { text: L('10 s', '10 s', '10秒'), tone: 'red' },
          },
          packets: [
            { edgeId: 'q4', kind: 'fail', count: 4, dur: 1.4 },
            { edgeId: 'h1', kind: 'fail', count: 2, dur: 1.4, delay: 0.3 },
            { edgeId: 'h2', kind: 'fail', count: 5, dur: 2.0, delay: 0.2 },
          ],
          hud: [{ label: L('Route khỏe', 'Healthy routes', '正常ルート'), value: L('cũng timeout', 'timing out too', '同様にタイムアウト'), tone: 'fail' }],
        },
      },
    },
  },
};
