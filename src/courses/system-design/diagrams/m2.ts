import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

const BOTTLENECK = L('! NGHẼN', '! BOTTLENECK', '! ボトルネック');
const SCALE_FIX = S('SCALE FIX');

export const SD_DIAGRAMS_M2: Record<string, DiagramSpec> = {
  // SD-06 — WhatsApp-style chat
  'chat-messaging': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-send',
        x: 180,
        y: 26,
        w: 572,
        h: 96,
        label: L('Đường gửi', 'Send path', '送信経路'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-deliver',
        x: 180,
        y: 292,
        w: 572,
        h: 100,
        label: L('Đường giao tin', 'Delivery path', '配信経路'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'sender', shape: 'pill', x: 24, y: 52, w: 128, h: 60, tone: 'neutral', label: S('Sender A'), sublabel: L('điện thoại', 'phone', 'スマホ') },
      { id: 'gw1', shape: 'rect', x: 196, y: 52, w: 140, h: 60, tone: 'neutral', label: S('WS gateway 1'), sublabel: L('giữ socket của A', 'holds A', 'Aを保持') },
      { id: 'chat', shape: 'rect', x: 388, y: 52, w: 150, h: 60, tone: 'primary', label: S('Chat service'), sublabel: L('xếp thứ tự theo chat', 'orders per chat', 'チャットごとに順序付け') },
      { id: 'msgdb', shape: 'rect', x: 588, y: 52, w: 150, h: 60, tone: 'neutral', label: S('Message DB'), sublabel: L('theo chat_id', 'by chat_id', 'chat_id単位') },
      { id: 'ticks', shape: 'rect', x: 764, y: 52, w: 120, h: 60, tone: 'neutral', label: S('✓ → ✓✓ → ✓✓'), sublabel: L('lưu · nhận · đọc', 'stored · got · read', '保存・受信・既読') },
      { id: 'registry', shape: 'rect', x: 388, y: 172, w: 150, h: 64, tone: 'neutral', label: S('Session registry'), sublabel: L('user → gateway', 'user → gateway', 'user → gateway') },
      { id: 'offline', shape: 'rect', x: 588, y: 172, w: 150, h: 64, tone: 'sand', dashed: true, label: L('Hàng đợi offline', 'Offline queue', 'オフラインキュー'), sublabel: L('chờ B online', 'waits for B', 'Bの復帰待ち') },
      { id: 'receiver', shape: 'pill', x: 24, y: 320, w: 128, h: 60, tone: 'neutral', label: S('Receiver B'), sublabel: L('điện thoại', 'phone', 'スマホ') },
      { id: 'gw2', shape: 'rect', x: 196, y: 318, w: 140, h: 64, tone: 'neutral', label: S('WS gateway 2'), sublabel: L('giữ socket của B', 'holds B', 'Bを保持') },
      { id: 'apns', shape: 'rect', x: 588, y: 318, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('APNs / FCM'), sublabel: L('đánh thức máy', 'wake the phone', '端末を起こす') },
    ],
    edges: [
      { id: 'w1', d: 'M 152 82 L 196 82', arrow: true, label: S('W1'), labelX: 174, labelY: 74 },
      { id: 'w2', d: 'M 336 82 L 388 82', arrow: true, label: S('W2'), labelX: 362, labelY: 74 },
      { id: 'w3', d: 'M 538 82 L 588 82', arrow: true, label: S('W3'), labelX: 563, labelY: 74 },
      { id: 'tick', d: 'M 738 82 L 764 82', dashed: true, arrow: true, tone: 'muted' },
      { id: 'r1', d: 'M 463 112 L 463 172', arrow: true, label: S('R1'), labelX: 472, labelY: 146, labelAnchor: 'start' },
      { id: 'r2', d: 'M 388 100 L 362 100 L 362 350 L 336 350', arrow: true, label: S('R2'), labelX: 354, labelY: 250, labelAnchor: 'end' },
      { id: 'r3', d: 'M 196 350 L 152 350', arrow: true, arrowStart: true, label: S('R3'), labelX: 174, labelY: 342 },
      { id: 'offq', d: 'M 538 204 L 588 204', dashed: true, arrow: true, tone: 'muted', label: S('offline'), labelX: 563, labelY: 196 },
      { id: 'push', d: 'M 663 236 L 663 318', dashed: true, arrow: true, tone: 'muted', label: S('push'), labelX: 672, labelY: 281, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['sender', 'gw1', 'gw2', 'receiver'],
        dimNodes: ['chat', 'msgdb', 'ticks', 'registry', 'offline', 'apns'],
        activeEdges: ['w1', 'r3'],
        dimEdges: ['w2', 'w3', 'tick', 'r1', 'r2', 'offq', 'push'],
        spotlightIds: ['gw1', 'gw2'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.4 },
          { edgeId: 'r3', kind: 'ok', count: 2, dur: 1.4, delay: 0.5 },
        ],
        hud: [
          { label: L('Tin TB', 'Avg msgs', '平均メッセージ'), value: S('231K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('693K/s'), tone: 'warn' },
          { label: L('Socket mở', 'Open sockets', '接続中ソケット'), value: S('100M') },
          { label: L('Gateway', 'Gateways', 'ゲートウェイ'), value: S('1,000 pods'), tone: 'ok' },
        ],
      },
      // 2 — Send path
      {
        activeNodes: ['sender', 'gw1', 'chat', 'msgdb', 'ticks'],
        dimNodes: ['registry', 'offline', 'apns', 'gw2', 'receiver'],
        activeEdges: ['w1', 'w2', 'w3', 'tick'],
        dimEdges: ['r1', 'r2', 'r3', 'offq', 'push'],
        spotlightIds: ['msgdb', 'chat'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 1.1, delay: 0.4 },
          { edgeId: 'w3', kind: 'state', dur: 1.1, delay: 0.8 },
          { edgeId: 'tick', kind: 'ok', dur: 0.8, delay: 1.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Tick ✓', 'Tick ✓', '✓'), value: L('chỉ sau khi đã lưu', 'only after save', '保存後のみ'), tone: 'ok' },
          { label: L('Khóa', 'Key', 'キー'), value: S('(chat_id), msg_id') },
        ],
      },
      // 3 — Delivery path
      {
        activeNodes: ['chat', 'registry', 'gw2', 'receiver', 'offline', 'apns'],
        dimNodes: ['sender', 'gw1', 'ticks'],
        activeEdges: ['r1', 'r2', 'r3', 'offq', 'push'],
        dimEdges: ['w1', 'w2', 'tick'],
        spotlightIds: ['registry'],
        packets: [
          { edgeId: 'r1', kind: 'state', dur: 1.0 },
          { edgeId: 'r2', kind: 'req', dur: 1.8, delay: 0.4 },
          { edgeId: 'r3', kind: 'ok', dur: 1.0, delay: 1.4 },
          { edgeId: 'offq', kind: 'warn', dur: 1.2, delay: 0.6 },
          { edgeId: 'push', kind: 'warn', dur: 1.2, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: S('Registry'), value: S('sess:{user_id} · TTL 60s'), tone: 'blue' },
          { label: L('Mục tiêu', 'Target', '目標'), value: S('p99 < 500 ms') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['gw2', 'receiver', 'registry', 'msgdb'],
        dimNodes: ['sender', 'gw1', 'ticks', 'offline', 'apns'],
        activeEdges: ['r3', 'r2', 'r1'],
        dimEdges: ['w1', 'w2', 'w3', 'tick', 'offq', 'push'],
        spotlightIds: ['gw2', 'registry'],
        toneOverrides: { gw2: 'red', registry: 'orange' },
        badgeOverrides: {
          gw2: { text: BOTTLENECK, tone: 'red' },
          registry: { text: L('QUÁ TẢI', 'OVERLOADED', '過負荷'), tone: 'orange' },
        },
        packets: [
          { edgeId: 'r3', kind: 'fail', count: 6, dur: 0.8, reverse: true },
          { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.2, reverse: true, delay: 0.2 },
          { edgeId: 'r1', kind: 'warn', count: 3, dur: 0.9, reverse: true, delay: 0.4 },
        ],
        hud: [
          { label: L('Gateway chết', 'Gateway dies', 'GW停止'), value: L('100K máy nối lại / 1 s', '100K reconnects / 1 s', '1秒で10万再接続'), tone: 'fail' },
          { label: L('Đồng loạt', 'All at once', '同時に'), value: L('login + registry + lịch sử', 'login + registry + history', 'ログイン+registry+履歴'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['registry', 'gw1', 'gw2', 'receiver', 'chat', 'msgdb'],
        dimNodes: ['ticks', 'offline', 'apns'],
        activeEdges: ['r1', 'r2', 'r3', 'w3'],
        dimEdges: ['tick', 'offq', 'push'],
        spotlightIds: ['registry', 'gw2'],
        toneOverrides: { registry: 'green', gw2: 'green' },
        badgeOverrides: {
          registry: { text: SCALE_FIX, tone: 'dark' },
          gw2: { text: L('backoff + jitter', 'backoff + jitter', 'backoff + jitter'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r3', kind: 'req', count: 2, dur: 1.6, reverse: true },
          { edgeId: 'r1', kind: 'state', dur: 1.2, delay: 0.4 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.8, delay: 0.8 },
          { edgeId: 'w3', kind: 'ok', dur: 1.2, delay: 0.3 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Cassandra / ScyllaDB') },
          { label: L('Khóa', 'Key', 'キー'), value: S('chat_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Session registry + lưu trước', 'Session registry + store first', 'Session registry + 先に保存'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Nối lại có jitter', 'Jittered reconnect', 'ジッター付き再接続'),
      labelAlt: L('Gateway sập, bão reconnect', 'Gateway crash, reconnect storm', 'GW障害・再接続の嵐'),
      altStepPatch: {
        2: {
          toneOverrides: { gw2: 'red', registry: 'orange' },
          badgeOverrides: { gw2: { text: L('SẬP', 'DOWN', '停止'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'state', dur: 1.0 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.4, delay: 0.3 },
            { edgeId: 'r3', kind: 'fail', count: 5, dur: 0.8, reverse: true, delay: 0.5 },
          ],
          hud: [
            { label: L('Socket mất', 'Sockets lost', '切断ソケット'), value: S('100K'), tone: 'fail' },
            { label: L('Giao tin', 'Delivery', '配信'), value: S('p99 > 500 ms ↑'), tone: 'fail' },
          ],
        },
        4: {
          toneOverrides: { registry: 'red', gw2: 'red' },
          badgeOverrides: {
            registry: { text: BOTTLENECK, tone: 'red' },
            gw2: { text: L('nối lại cùng lúc', 'reconnect in sync', '一斉再接続'), tone: 'red' },
          },
          packets: [
            { edgeId: 'r3', kind: 'fail', count: 6, dur: 0.8, reverse: true },
            { edgeId: 'r2', kind: 'fail', count: 4, dur: 1.2, reverse: true, delay: 0.2 },
            { edgeId: 'r1', kind: 'fail', count: 4, dur: 0.9, reverse: true, delay: 0.4 },
          ],
          hud: [
            { label: L('Không jitter', 'No jitter', 'ジッターなし'), value: L('100K req trong 1 s', '100K req in 1 s', '1秒で10万リクエスト'), tone: 'fail' },
            { label: S('Login'), value: S('timeout ↑'), tone: 'fail' },
          ],
        },
      },
    },
  },

  // SD-07 — X / Twitter news feed
  'news-feed': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-push',
        x: 196,
        y: 146,
        w: 670,
        h: 108,
        label: L('Push khi ghi (< 10K follower)', 'Push on write (< 10K followers)', '書き込み時push（1万人未満）'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-read',
        x: 420,
        y: 296,
        w: 446,
        h: 104,
        label: L('Đọc: gộp + xếp hạng', 'Read: merge + rank', '読み取り：マージ＋ランク'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'author', shape: 'pill', x: 24, y: 48, w: 128, h: 60, tone: 'neutral', label: S('Author'), sublabel: L('bài mới', 'new post', '新規投稿') },
      { id: 'post', shape: 'rect', x: 210, y: 48, w: 150, h: 60, tone: 'primary', label: S('Post service'), sublabel: L('ghi một lần', 'write once', '1回だけ書く') },
      { id: 'postdb', shape: 'rect', x: 440, y: 48, w: 150, h: 60, tone: 'neutral', label: S('Post DB'), sublabel: L('theo post_id', 'by post_id', 'post_id単位') },
      { id: 'follow', shape: 'rect', x: 690, y: 48, w: 160, h: 60, tone: 'neutral', label: S('Follow graph'), sublabel: L('theo author_id', 'by author_id', 'author_id単位') },
      { id: 'queue', shape: 'rect', x: 210, y: 176, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Fan-out queue'), sublabel: L('author không phải chờ', 'author never waits', '投稿者は待たない') },
      { id: 'workers', shape: 'rect', x: 440, y: 174, w: 150, h: 68, tone: 'primary', label: S('Fan-out workers'), sublabel: L('chỉ < 10K', 'under 10K only', '1万未満のみ') },
      { id: 'timeline', shape: 'rect', x: 690, y: 174, w: 160, h: 68, tone: 'neutral', label: S('Timeline cache'), sublabel: L('800 ID/user', '800 IDs/user', '800 ID/ユーザー') },
      { id: 'reader', shape: 'pill', x: 24, y: 322, w: 128, h: 60, tone: 'neutral', label: S('Reader'), sublabel: L('mở app', 'opens app', 'アプリを開く') },
      { id: 'feed', shape: 'rect', x: 440, y: 318, w: 150, h: 68, tone: 'primary', label: S('Feed service'), sublabel: L('gộp + xếp hạng', 'merge + rank', 'マージ＋ランク') },
      { id: 'celeb', shape: 'rect', x: 690, y: 318, w: 160, h: 68, tone: 'neutral', label: S('Celebrity posts'), sublabel: L('kéo khi đọc', 'pulled on read', '読み取り時にpull') },
    ],
    edges: [
      { id: 'w1', d: 'M 152 78 L 210 78', arrow: true, label: S('W1'), labelX: 181, labelY: 70 },
      { id: 'save', d: 'M 360 78 L 440 78', arrow: true, label: S('post_id'), labelX: 400, labelY: 70 },
      { id: 'w2', d: 'M 285 108 L 285 176', arrow: true, label: S('W2'), labelX: 294, labelY: 146, labelAnchor: 'start' },
      { id: 'deq', d: 'M 360 208 L 440 208', dashed: true, arrow: true, tone: 'muted' },
      { id: 'graph', d: 'M 590 196 L 640 196 L 640 78 L 690 78', arrow: true, label: L('đọc follower', 'read followers', 'フォロワー取得'), labelX: 648, labelY: 132, labelAnchor: 'start' },
      { id: 'w3', d: 'M 590 222 L 690 222', arrow: true, label: S('W3'), labelX: 666, labelY: 214 },
      { id: 'r1', d: 'M 152 352 L 440 352', arrow: true, label: S('R1 · GET /feed'), labelX: 296, labelY: 344 },
      { id: 'r2', d: 'M 560 318 L 560 278 L 740 278 L 740 242', arrow: true, label: S('R2'), labelX: 650, labelY: 270 },
      { id: 'r3', d: 'M 590 352 L 690 352', arrow: true, label: S('R3'), labelX: 640, labelY: 344 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['author', 'post', 'reader', 'feed'],
        dimNodes: ['postdb', 'follow', 'queue', 'workers', 'timeline', 'celeb'],
        activeEdges: ['w1', 'r1'],
        dimEdges: ['save', 'w2', 'deq', 'graph', 'w3', 'r2', 'r3'],
        spotlightIds: ['feed'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 1, dur: 1.4 },
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.8 },
        ],
        hud: [
          { label: L('Bài mới', 'New posts', '新規投稿'), value: S('1,157/s'), tone: 'blue' },
          { label: L('Đọc feed', 'Feed reads', 'フィード読込'), value: S('23.1K/s'), tone: 'ok' },
          { label: L('Đỉnh đọc', 'Peak reads', 'ピーク読込'), value: S('69.3K/s'), tone: 'warn' },
          { label: L('Chèn feed', 'Feed inserts', 'フィード挿入'), value: S('231K/s') },
        ],
      },
      // 2 — Write path
      {
        activeNodes: ['author', 'post', 'postdb', 'queue', 'workers', 'follow', 'timeline'],
        dimNodes: ['reader', 'feed', 'celeb'],
        activeEdges: ['w1', 'save', 'w2', 'deq', 'graph', 'w3'],
        dimEdges: ['r1', 'r2', 'r3'],
        spotlightIds: ['queue', 'workers'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.0 },
          { edgeId: 'save', kind: 'state', dur: 1.0, delay: 0.4 },
          { edgeId: 'w2', kind: 'warn', dur: 1.0, delay: 0.6 },
          { edgeId: 'deq', kind: 'warn', dur: 1.0, delay: 1.0 },
          { edgeId: 'graph', kind: 'state', dur: 1.4, delay: 1.3 },
          { edgeId: 'w3', kind: 'ok', count: 4, dur: 1.0, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: L('Mỗi bài', 'Per post', '1投稿あたり'), value: L('~200 lần chèn ID', '~200 ID inserts', '約200件のID挿入') },
          { label: S('Timeline'), value: S('ZADD tl:{user_id}'), tone: 'ok' },
        ],
      },
      // 3 — Read path
      {
        activeNodes: ['reader', 'feed', 'timeline', 'celeb'],
        dimNodes: ['author', 'post', 'postdb', 'queue', 'workers', 'follow'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'save', 'w2', 'deq', 'graph', 'w3'],
        spotlightIds: ['feed', 'timeline'],
        toneOverrides: { timeline: 'green' },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.6 },
          { edgeId: 'r2', kind: 'ok', count: 2, dur: 1.2, delay: 0.5 },
          { edgeId: 'r3', kind: 'state', dur: 1.0, delay: 0.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('RAM timeline', 'Timeline RAM', 'タイムラインRAM'), value: S('2.56 TB'), tone: 'blue' },
          { label: L('Mục tiêu', 'Target', '目標'), value: S('p99 < 200 ms') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['post', 'queue', 'workers', 'follow', 'timeline'],
        dimNodes: ['reader', 'feed', 'celeb', 'postdb'],
        activeEdges: ['w2', 'deq', 'graph', 'w3'],
        dimEdges: ['r1', 'r2', 'r3', 'save'],
        spotlightIds: ['workers'],
        toneOverrides: { workers: 'red', queue: 'orange' },
        badgeOverrides: {
          workers: { text: BOTTLENECK, tone: 'red' },
          queue: { text: L('KẸT', 'BACKLOG', '滞留'), tone: 'orange' },
        },
        labelOverrides: { author: L('Celebrity 50M', 'Celebrity 50M', 'セレブ 5000万') },
        packets: [
          { edgeId: 'w2', kind: 'warn', count: 4, dur: 1.0 },
          { edgeId: 'deq', kind: 'warn', count: 4, dur: 1.2, delay: 0.3 },
          { edgeId: 'w3', kind: 'fail', count: 6, dur: 0.8, delay: 0.5 },
        ],
        hud: [
          { label: L('Một bài', 'One post', '1投稿'), value: L('50M lần chèn', '50M inserts', '5000万件の挿入'), tone: 'fail' },
          { label: L('Author khác', 'Other authors', '他の投稿者'), value: L('fan-out phải chờ', 'fan-out waits', 'fan-outが待たされる'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['workers', 'timeline', 'feed', 'celeb', 'reader'],
        dimNodes: ['postdb', 'author', 'post'],
        activeEdges: ['w3', 'r1', 'r2', 'r3'],
        dimEdges: ['save', 'w1'],
        spotlightIds: ['celeb', 'feed'],
        toneOverrides: { celeb: 'green', workers: 'green' },
        badgeOverrides: {
          celeb: { text: SCALE_FIX, tone: 'dark' },
          workers: { text: L('ngưỡng 10K', '10K cutoff', '1万で分岐'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w3', kind: 'ok', count: 2, dur: 1.2 },
          { edgeId: 'r1', kind: 'req', count: 2, dur: 1.6 },
          { edgeId: 'r2', kind: 'ok', dur: 1.2, delay: 0.5 },
          { edgeId: 'r3', kind: 'ok', dur: 1.0, delay: 0.8 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('SQL shard + Redis', 'Sharded SQL + Redis', 'シャードSQL + Redis') },
          { label: L('Khóa', 'Key', 'キー'), value: S('user_id (timeline)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Push / pull lai', 'Hybrid push / pull', 'push / pullのハイブリッド'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Push / pull lai', 'Hybrid push / pull', 'ハイブリッド'),
      labelAlt: L('Push thuần, celebrity đăng bài', 'Pure push, celebrity posts', '純push・セレブ投稿'),
      altStepPatch: {
        1: {
          toneOverrides: { workers: 'red', queue: 'orange' },
          badgeOverrides: { workers: { text: L('50M lần chèn', '50M inserts', '5000万挿入'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', dur: 1.0 },
            { edgeId: 'w2', kind: 'warn', count: 3, dur: 1.0, delay: 0.3 },
            { edgeId: 'deq', kind: 'warn', count: 4, dur: 1.2, delay: 0.5 },
            { edgeId: 'w3', kind: 'fail', count: 6, dur: 0.8, delay: 0.8 },
          ],
          hud: [
            { label: L('Fan-out', 'Fan-out', 'fan-out'), value: L('50M ID / 1 bài', '50M IDs / 1 post', '1投稿で5000万ID'), tone: 'fail' },
            { label: L('Hàng đợi', 'Queue', 'キュー'), value: L('tồn đọng ↑', 'backlog ↑', '滞留 ↑'), tone: 'fail' },
          ],
        },
        2: {
          toneOverrides: { timeline: 'orange', workers: 'red' },
          badgeOverrides: { timeline: { text: L('CŨ', 'STALE', '古い'), tone: 'orange' } },
          dimNodes: ['author', 'post', 'postdb', 'follow', 'celeb'],
          activeNodes: ['reader', 'feed', 'timeline', 'workers', 'queue'],
          activeEdges: ['r1', 'r2', 'w3'],
          dimEdges: ['w1', 'save', 'w2', 'graph', 'r3'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 3, dur: 1.6 },
            { edgeId: 'r2', kind: 'warn', count: 2, dur: 1.2, delay: 0.5 },
            { edgeId: 'w3', kind: 'fail', count: 5, dur: 0.8, delay: 0.2 },
          ],
          hud: [
            { label: L('Độ trễ feed', 'Feed lag', 'フィード遅延'), value: L('vài phút', 'minutes', '数分'), tone: 'fail' },
            { label: L('Bài thường', 'Normal posts', '通常投稿'), value: L('kẹt sau celebrity', 'stuck behind celebrity', 'セレブの後ろで停滞'), tone: 'fail' },
          ],
        },
        4: {
          toneOverrides: { celeb: 'neutral', workers: 'red', queue: 'orange' },
          badgeOverrides: {
            celeb: { text: L('không dùng', 'unused', '未使用'), tone: 'neutral' },
            workers: { text: BOTTLENECK, tone: 'red' },
          },
          activeEdges: ['deq', 'w3', 'r1', 'r2'],
          dimEdges: ['save', 'w1', 'r3'],
          packets: [
            { edgeId: 'deq', kind: 'warn', count: 4, dur: 1.2 },
            { edgeId: 'w3', kind: 'fail', count: 6, dur: 0.8, delay: 0.3 },
            { edgeId: 'r2', kind: 'warn', dur: 1.2, delay: 0.6 },
          ],
          hud: [
            { label: L('Push thuần', 'Pure push', '純push'), value: L('50M lần chèn / bài', '50M inserts / post', '1投稿5000万挿入'), tone: 'fail' },
            { label: L('Feed', 'Feed', 'フィード'), value: L('trễ vài phút', 'minutes late', '数分遅れ'), tone: 'fail' },
          ],
        },
      },
    },
  },

  // SD-08 — Instagram-style photo feed
  'photo-feed': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-upload',
        x: 196,
        y: 150,
        w: 658,
        h: 102,
        label: L('Byte ảnh: thẳng vào storage', 'Photo bytes: straight to storage', '画像バイト：ストレージへ直行'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-view',
        x: 196,
        y: 296,
        w: 658,
        h: 102,
        label: L('Đường xem', 'View path', '閲覧経路'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'uploader', shape: 'pill', x: 24, y: 48, w: 128, h: 60, tone: 'neutral', label: S('Uploader'), sublabel: L('điện thoại', 'phone', 'スマホ') },
      { id: 'api', shape: 'rect', x: 210, y: 46, w: 150, h: 64, tone: 'primary', label: S('Media API'), sublabel: L('ký URL', 'signs URLs', 'URLに署名') },
      { id: 'photodb', shape: 'rect', x: 440, y: 46, w: 150, h: 64, tone: 'neutral', label: S('Photo DB'), sublabel: L('theo user_id', 'by user_id', 'user_id単位') },
      { id: 'sizes', shape: 'rect', x: 680, y: 46, w: 160, h: 64, tone: 'neutral', label: S('1080 · 640 · 150 px'), sublabel: S('/p/9f2c/640.webp') },
      { id: 'raw', shape: 'rect', x: 210, y: 176, w: 150, h: 64, tone: 'neutral', label: S('Raw bucket'), sublabel: L('riêng tư', 'private', '非公開') },
      { id: 'jobs', shape: 'rect', x: 440, y: 178, w: 150, h: 60, tone: 'sand', dashed: true, label: S('Resize jobs'), sublabel: L('sự kiện bucket', 'bucket events', 'バケットイベント') },
      { id: 'workers', shape: 'rect', x: 680, y: 176, w: 160, h: 64, tone: 'primary', label: S('Resize workers'), sublabel: L('3 cỡ, WebP', '3 sizes, WebP', '3サイズ・WebP') },
      { id: 'viewer', shape: 'pill', x: 24, y: 322, w: 128, h: 60, tone: 'neutral', label: S('Viewer'), sublabel: L('lướt feed', 'scrolls feed', 'フィード閲覧') },
      { id: 'cdn', shape: 'rect', x: 210, y: 320, w: 150, h: 64, tone: 'neutral', label: S('CDN'), sublabel: L('95% hit', '95% hits', 'ヒット率95%') },
      { id: 'pub', shape: 'rect', x: 680, y: 320, w: 160, h: 64, tone: 'neutral', label: S('Public bucket'), sublabel: L('path theo hash', 'hashed paths', 'ハッシュ付きパス') },
    ],
    edges: [
      { id: 'w1', d: 'M 152 78 L 210 78', arrow: true, label: S('W1'), labelX: 181, labelY: 70 },
      { id: 'meta', d: 'M 360 78 L 440 78', arrow: true, label: S('pending'), labelX: 400, labelY: 70 },
      { id: 'w2', d: 'M 88 108 L 88 208 L 210 208', arrow: true, label: S('W2'), labelX: 150, labelY: 200 },
      { id: 'proxy', d: 'M 285 110 L 285 176', dashed: true, arrow: true, tone: 'fail', label: L('byte qua API', 'bytes via API', 'API経由のバイト'), labelX: 294, labelY: 147, labelAnchor: 'start' },
      { id: 'w3', d: 'M 360 208 L 440 208', dashed: true, arrow: true, tone: 'muted', label: S('W3'), labelX: 400, labelY: 200 },
      { id: 'deq', d: 'M 590 208 L 680 208', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 720 176 L 720 136 L 515 136 L 515 110', arrow: true, label: S('W4 · ready'), labelX: 618, labelY: 128 },
      { id: 'resize', d: 'M 800 176 L 800 110', dashed: true, arrow: true, tone: 'muted', label: S('×3'), labelX: 808, labelY: 147, labelAnchor: 'start' },
      { id: 'publish', d: 'M 760 240 L 760 320', arrow: true },
      { id: 'r1', d: 'M 152 352 L 210 352', arrow: true, label: S('R1'), labelX: 181, labelY: 344 },
      { id: 'r2', d: 'M 360 352 L 680 352', arrow: true, label: L('R2 · khi miss', 'R2 · on a miss', 'R2 · ミス時'), labelX: 520, labelY: 344 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['uploader', 'api', 'viewer', 'cdn'],
        dimNodes: ['photodb', 'sizes', 'raw', 'jobs', 'workers', 'pub'],
        activeEdges: ['w1', 'r1'],
        dimEdges: ['meta', 'w2', 'w3', 'deq', 'w4', 'resize', 'publish', 'r2'],
        hideIds: ['proxy'],
        spotlightIds: ['uploader', 'cdn'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.4 },
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.4, delay: 0.3 },
        ],
        hud: [
          { label: L('Upload', 'Uploads', 'アップロード'), value: S('1,157/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('3,471/s'), tone: 'warn' },
          { label: L('Băng thông vào', 'Ingest', '取り込み帯域'), value: S('18.5 Gb/s') },
          { label: L('Lưu trữ/năm', 'Storage/yr', '年間容量'), value: S('91.3 PB') },
        ],
      },
      // 2 — Upload path
      {
        activeNodes: ['uploader', 'api', 'photodb', 'raw', 'jobs', 'workers', 'sizes', 'pub'],
        dimNodes: ['viewer', 'cdn'],
        activeEdges: ['w1', 'meta', 'w2', 'w3', 'deq', 'w4', 'resize', 'publish'],
        dimEdges: ['r1', 'r2'],
        hideIds: ['proxy'],
        spotlightIds: ['raw', 'workers'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 0.9 },
          { edgeId: 'meta', kind: 'state', dur: 0.9, delay: 0.3 },
          { edgeId: 'w2', kind: 'req', count: 3, dur: 1.6, delay: 0.6 },
          { edgeId: 'w3', kind: 'warn', dur: 1.0, delay: 1.4 },
          { edgeId: 'deq', kind: 'warn', dur: 1.0, delay: 1.8 },
          { edgeId: 'publish', kind: 'ok', dur: 0.9, delay: 2.2 },
          { edgeId: 'w4', kind: 'ok', dur: 1.4, delay: 2.4 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: L('API nhận', 'API handles', 'APIの処理'), value: L('chỉ JSON nhỏ', 'small JSON only', '小さなJSONのみ'), tone: 'ok' },
          { label: S('S3'), value: S('raw/{photo_id}') },
        ],
      },
      // 3 — View path
      {
        activeNodes: ['viewer', 'cdn', 'pub', 'sizes'],
        dimNodes: ['uploader', 'api', 'photodb', 'raw', 'jobs', 'workers'],
        activeEdges: ['r1', 'r2'],
        dimEdges: ['w1', 'meta', 'w2', 'w3', 'deq', 'w4', 'resize', 'publish'],
        hideIds: ['proxy'],
        spotlightIds: ['cdn'],
        toneOverrides: { cdn: 'green' },
        badgeOverrides: { cdn: { text: S('HIT 95%'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'ok', count: 4, dur: 1.2 },
          { edgeId: 'r2', kind: 'state', dur: 1.6, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 (→ R2)'), tone: 'ok' },
          { label: L('CDN miss 5%', 'CDN misses 5%', 'CDNミス5%'), value: S('5.79K/s'), tone: 'warn' },
          { label: L('Ảnh đầu', 'First image', '最初の画像'), value: S('p95 < 200 ms') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['uploader', 'api', 'raw'],
        dimNodes: ['photodb', 'sizes', 'jobs', 'workers', 'pub', 'viewer', 'cdn'],
        activeEdges: ['w1', 'proxy'],
        dimEdges: ['meta', 'w2', 'w3', 'deq', 'w4', 'resize', 'publish', 'r1', 'r2'],
        spotlightIds: ['api'],
        toneOverrides: { api: 'red' },
        badgeOverrides: { api: { text: BOTTLENECK, tone: 'red' } },
        packets: [
          { edgeId: 'w1', kind: 'warn', count: 5, dur: 2.4 },
          { edgeId: 'proxy', kind: 'fail', count: 4, dur: 1.8, delay: 0.6 },
        ],
        hud: [
          { label: L('Qua API', 'Through API', 'API経由'), value: S('18.5 Gb/s'), tone: 'fail' },
          { label: L('Máy chậm', 'Slow phones', '低速端末'), value: L('giữ bộ nhớ', 'pin memory', 'メモリを占有'), tone: 'fail' },
          { label: L('Request nhỏ', 'Small requests', '小さなリクエスト'), value: S('timeout'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['uploader', 'api', 'raw', 'pub', 'cdn'],
        dimNodes: ['jobs', 'viewer', 'sizes'],
        activeEdges: ['w1', 'w2', 'r2', 'publish'],
        dimEdges: ['w3', 'deq', 'resize', 'r1'],
        hideIds: ['proxy'],
        spotlightIds: ['raw', 'api'],
        toneOverrides: { raw: 'green', api: 'green' },
        badgeOverrides: {
          raw: { text: SCALE_FIX, tone: 'dark' },
          api: { text: S('presigned URL'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'ok', dur: 0.8 },
          { edgeId: 'w2', kind: 'req', count: 3, dur: 1.6, delay: 0.3 },
          { edgeId: 'publish', kind: 'ok', dur: 1.0, delay: 1.0 },
          { edgeId: 'r2', kind: 'state', dur: 1.6, delay: 1.2 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('S3 + SQL shard', 'S3 + sharded SQL', 'S3 + シャードSQL') },
          { label: L('Khóa', 'Key', 'キー'), value: S('user_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Presigned upload + CDN', 'Presigned upload + CDN', '署名付きupload + CDN'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Presigned URL', 'Presigned URLs', '署名付きURL'),
      labelAlt: L('Upload đi qua API', 'Uploads through the API', 'API経由アップロード'),
      altStepPatch: {
        1: {
          hideIds: [],
          toneOverrides: { api: 'red' },
          badgeOverrides: { api: { text: L('giữ kết nối', 'holds connection', '接続を保持'), tone: 'red' } },
          activeEdges: ['w1', 'meta', 'proxy', 'w3', 'deq', 'w4', 'resize', 'publish'],
          dimEdges: ['w2', 'r1', 'r2'],
          packets: [
            { edgeId: 'w1', kind: 'warn', count: 4, dur: 2.2 },
            { edgeId: 'proxy', kind: 'fail', count: 3, dur: 1.8, delay: 0.5 },
          ],
          hud: [
            { label: L('Qua API', 'Through API', 'API経由'), value: S('18.5 Gb/s'), tone: 'fail' },
            { label: L('Kết nối', 'Connection', '接続'), value: L('giữ suốt lúc tải', 'held for whole transfer', '転送中ずっと保持'), tone: 'fail' },
          ],
        },
        2: {
          hideIds: [],
          toneOverrides: { cdn: 'neutral', api: 'red' },
          badgeOverrides: { cdn: { text: S('MISS'), tone: 'red' } },
          activeNodes: ['viewer', 'cdn', 'pub', 'api'],
          packets: [
            { edgeId: 'r1', kind: 'req', count: 4, dur: 1.2 },
            { edgeId: 'r2', kind: 'fail', count: 3, dur: 1.4, delay: 0.4 },
          ],
          hud: [
            { label: L('Ảnh mới', 'New photos', '新しい画像'), value: L('chưa ready', 'not ready yet', '未ready'), tone: 'fail' },
            { label: L('Ảnh đầu', 'First image', '最初の画像'), value: S('p95 > 200 ms ↑'), tone: 'fail' },
          ],
        },
        4: {
          hideIds: [],
          toneOverrides: { raw: 'neutral', api: 'red' },
          badgeOverrides: {
            raw: { text: L('chờ API', 'waits on API', 'API待ち'), tone: 'neutral' },
            api: { text: BOTTLENECK, tone: 'red' },
          },
          activeEdges: ['w1', 'proxy'],
          dimEdges: ['w2', 'w3', 'deq', 'resize', 'r1', 'r2', 'publish'],
          packets: [
            { edgeId: 'w1', kind: 'warn', count: 5, dur: 2.4 },
            { edgeId: 'proxy', kind: 'fail', count: 5, dur: 1.8, delay: 0.4 },
          ],
          hud: [
            { label: L('Pod API', 'API pods', 'API Pod'), value: L('hết bộ nhớ', 'out of memory', 'メモリ枯渇'), tone: 'fail' },
            { label: L('Request nhỏ', 'Small requests', '小さなリクエスト'), value: S('timeout'), tone: 'fail' },
          ],
        },
      },
    },
  },

  // SD-09 — Notification engine
  notifications: {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-p0',
        x: 404,
        y: 20,
        w: 448,
        h: 104,
        label: L('Làn P0 · mã đăng nhập', 'P0 lane · login codes', 'P0レーン・ログインコード'),
        tone: 'green',
        dashed: true,
      },
      {
        id: 'g-p2',
        x: 404,
        y: 156,
        w: 448,
        h: 104,
        label: L('Làn P2 · khuyến mãi, có giới hạn', 'P2 lane · promos, rate capped', 'P2レーン・販促（上限付き）'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'producers', shape: 'rect', x: 24, y: 52, w: 128, h: 60, tone: 'neutral', label: S('Producers'), sublabel: L('đơn hàng, like', 'orders, likes', '注文・いいね') },
      { id: 'api', shape: 'rect', x: 196, y: 52, w: 150, h: 60, tone: 'primary', label: S('Notify API'), sublabel: L('dedupe, cài đặt', 'dedupe, prefs', '重複排除・設定') },
      { id: 'p0q', shape: 'rect', x: 420, y: 48, w: 150, h: 68, tone: 'sand', dashed: true, label: S('P0 queue'), sublabel: L('không giới hạn', 'no cap', '上限なし') },
      { id: 'p0w', shape: 'rect', x: 680, y: 48, w: 160, h: 68, tone: 'primary', label: S('P0 workers'), sublabel: L('dành riêng', 'reserved', '専用') },
      { id: 'dedupe', shape: 'rect', x: 196, y: 184, w: 150, h: 60, tone: 'neutral', label: S('Dedupe keys'), sublabel: S('SET NX · TTL 24h') },
      { id: 'p2q', shape: 'rect', x: 420, y: 180, w: 150, h: 68, tone: 'sand', dashed: true, label: S('P2 queue'), sublabel: L('2 / user / ngày', '2 per user per day', '1人1日2件') },
      { id: 'p2w', shape: 'rect', x: 680, y: 180, w: 160, h: 68, tone: 'neutral', label: S('P2 workers'), sublabel: L('giới hạn tốc độ', 'rate capped', 'レート制限') },
      { id: 'user', shape: 'pill', x: 24, y: 324, w: 128, h: 60, tone: 'neutral', label: S('User'), sublabel: L('điện thoại', 'phone', 'スマホ') },
      { id: 'inbox', shape: 'rect', x: 196, y: 322, w: 150, h: 64, tone: 'neutral', label: S('Inbox API'), sublabel: L('danh sách chưa đọc', 'unread list', '未読リスト') },
      { id: 'log', shape: 'rect', x: 420, y: 322, w: 150, h: 64, tone: 'neutral', label: S('Delivery log'), sublabel: L('theo user_id', 'by user_id', 'user_id単位') },
      { id: 'providers', shape: 'rect', x: 680, y: 322, w: 160, h: 64, tone: 'neutral', dashed: true, label: S('APNs, FCM, SMS'), sublabel: L('nhà cung cấp', 'providers', 'プロバイダー') },
    ],
    edges: [
      { id: 'w1', d: 'M 152 82 L 196 82', arrow: true, label: S('W1'), labelX: 174, labelY: 74 },
      { id: 'w2', d: 'M 271 112 L 271 184', arrow: true, label: S('W2'), labelX: 280, labelY: 152, labelAnchor: 'start' },
      { id: 'w3', d: 'M 346 82 L 420 82', arrow: true, label: S('W3'), labelX: 383, labelY: 74 },
      { id: 'w3b', d: 'M 346 100 L 383 100 L 383 214 L 420 214', dashed: true, arrow: true, tone: 'muted', label: S('W3'), labelX: 375, labelY: 170, labelAnchor: 'end' },
      { id: 'd0', d: 'M 570 82 L 680 82', dashed: true, arrow: true, tone: 'muted' },
      { id: 'd2', d: 'M 570 214 L 680 214', dashed: true, arrow: true, tone: 'muted' },
      { id: 'w4', d: 'M 840 82 L 864 82 L 864 354 L 840 354', arrow: true, label: S('W4'), labelX: 856, labelY: 290, labelAnchor: 'end' },
      { id: 'w4b', d: 'M 760 248 L 760 322', arrow: true, label: L('giới hạn', 'capped', '上限'), labelX: 768, labelY: 290, labelAnchor: 'start' },
      { id: 'r1', d: 'M 680 354 L 570 354', arrow: true, label: S('R1'), labelX: 625, labelY: 346 },
      { id: 'read', d: 'M 346 354 L 420 354', arrow: true },
      { id: 'r2', d: 'M 152 354 L 196 354', arrow: true, label: S('R2'), labelX: 174, labelY: 346 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['producers', 'api', 'dedupe'],
        dimNodes: ['p0q', 'p0w', 'p2q', 'p2w', 'user', 'inbox', 'log', 'providers'],
        activeEdges: ['w1'],
        dimEdges: ['w2', 'w3', 'w3b', 'd0', 'd2', 'w4', 'w4b', 'r1', 'read', 'r2'],
        spotlightIds: ['api'],
        packets: [{ edgeId: 'w1', kind: 'req', count: 5, dur: 1.4 }],
        hud: [
          { label: L('Gửi TB', 'Avg sends', '平均送信'), value: S('11.6K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('34.8K/s'), tone: 'warn' },
          { label: L('Blast 50M/10 phút', '50M blast/10 min', '5000万/10分'), value: S('83.3K/s'), tone: 'fail' },
          { label: L('Key dedupe', 'Dedupe keys', '重複排除キー'), value: S('64 GB') },
        ],
      },
      // 2 — Send path
      {
        activeNodes: ['producers', 'api', 'dedupe', 'p0q', 'p0w', 'providers'],
        dimNodes: ['user', 'inbox', 'log'],
        activeEdges: ['w1', 'w2', 'w3', 'd0', 'w4'],
        dimEdges: ['r1', 'read', 'r2'],
        spotlightIds: ['dedupe', 'p0q'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 0.9 },
          { edgeId: 'w2', kind: 'state', dur: 0.9, delay: 0.3 },
          { edgeId: 'w3', kind: 'req', dur: 0.9, delay: 0.7 },
          { edgeId: 'd0', kind: 'warn', dur: 0.9, delay: 1.1 },
          { edgeId: 'w4', kind: 'ok', dur: 1.6, delay: 1.5 },
          { edgeId: 'w3b', kind: 'warn', count: 2, dur: 1.4, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: S('Dedupe'), value: S('SET NX EX 86400') },
          { label: L('Mục tiêu P0', 'P0 target', 'P0目標'), value: S('< 5 s'), tone: 'ok' },
        ],
      },
      // 3 — Receipt path
      {
        activeNodes: ['providers', 'log', 'inbox', 'user'],
        dimNodes: ['producers', 'api', 'dedupe', 'p0q', 'p2q'],
        activeEdges: ['r1', 'read', 'r2'],
        dimEdges: ['w1', 'w2', 'w3', 'w3b', 'd0', 'd2'],
        spotlightIds: ['log'],
        packets: [
          { edgeId: 'r1', kind: 'state', count: 2, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', dur: 0.9, delay: 0.6 },
          { edgeId: 'read', kind: 'ok', dur: 0.9, reverse: true, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2'), tone: 'ok' },
          { label: L('Trạng thái', 'Status', '状態'), value: S('queued | sent | failed'), tone: 'blue' },
          { label: L('Log/năm', 'Log/yr', '年間ログ'), value: S('73 TB') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['api', 'p2q', 'p0q', 'p2w', 'providers'],
        dimNodes: ['dedupe', 'user', 'inbox', 'log'],
        activeEdges: ['w3', 'w3b', 'd2', 'w4b'],
        dimEdges: ['w2', 'r1', 'read', 'r2', 'd0', 'w4'],
        spotlightIds: ['p2q', 'p0q'],
        toneOverrides: { p2q: 'red', p0q: 'orange' },
        badgeOverrides: {
          p2q: { text: BOTTLENECK, tone: 'red' },
          p0q: { text: L('ĐANG CHỜ', 'WAITING', '待機中'), tone: 'orange' },
        },
        packets: [
          { edgeId: 'w3b', kind: 'fail', count: 7, dur: 1.0 },
          { edgeId: 'd2', kind: 'fail', count: 5, dur: 1.2, delay: 0.3 },
          { edgeId: 'w3', kind: 'warn', dur: 2.4, delay: 0.5 },
        ],
        hud: [
          { label: L('Queue chung', 'Shared queue', '共有キュー'), value: L('50M khuyến mãi', '50M promos', '販促5000万件'), tone: 'fail' },
          { label: L('Mã đăng nhập', 'Login codes', 'ログインコード'), value: L('chờ vài phút', 'wait minutes', '数分待ち'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['api', 'p0q', 'p0w', 'p2q', 'p2w', 'providers'],
        dimNodes: ['inbox', 'user'],
        activeEdges: ['w3', 'd0', 'w4', 'w3b', 'd2', 'w4b'],
        dimEdges: ['read', 'r2'],
        spotlightIds: ['p0q', 'p0w'],
        toneOverrides: { p0q: 'green', p0w: 'green' },
        badgeOverrides: {
          p0q: { text: SCALE_FIX, tone: 'dark' },
          p0w: { text: L('worker riêng', 'own workers', '専用ワーカー'), tone: 'green' },
          p2q: { text: L('tạm dừng nếu P0 trễ', 'paused if P0 lags', 'P0遅延で停止'), tone: 'sand' },
        },
        packets: [
          { edgeId: 'w3', kind: 'req', dur: 0.8 },
          { edgeId: 'd0', kind: 'ok', dur: 0.8, delay: 0.3 },
          { edgeId: 'w4', kind: 'ok', dur: 1.4, delay: 0.6 },
          { edgeId: 'w3b', kind: 'warn', count: 3, dur: 1.4, delay: 0.2 },
          { edgeId: 'd2', kind: 'warn', dur: 2.0, delay: 0.8 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Kafka / SQS + Cassandra') },
          { label: L('Khóa', 'Key', 'キー'), value: S('user_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Làn ưu tiên + dedupe', 'Priority lanes + dedupe', '優先レーン + 重複排除'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Làn riêng P0 / P2', 'Separate P0 / P2 lanes', 'P0 / P2 レーン分離'),
      labelAlt: L('Một queue chung + blast 50M', 'One shared queue + 50M blast', '共有キュー + 5000万一斉送信'),
      altStepPatch: {
        1: {
          toneOverrides: { p0q: 'red', p0w: 'orange' },
          badgeOverrides: { p0q: { text: L('kẹt sau P2', 'stuck behind P2', 'P2の後ろで停滞'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', dur: 0.9 },
            { edgeId: 'w2', kind: 'state', dur: 0.9, delay: 0.3 },
            { edgeId: 'w3b', kind: 'fail', count: 6, dur: 1.0, delay: 0.2 },
            { edgeId: 'w3', kind: 'warn', dur: 2.4, delay: 0.7 },
          ],
          hud: [
            { label: L('Mã đăng nhập', 'Login code', 'ログインコード'), value: S('> 5 s ↑'), tone: 'fail' },
            { label: L('Phía trước', 'Ahead of it', '前に'), value: L('50M khuyến mãi', '50M promos', '販促5000万件'), tone: 'fail' },
          ],
        },
        2: {
          toneOverrides: { providers: 'red', log: 'orange' },
          badgeOverrides: { providers: { text: L('vượt giới hạn', 'over provider limit', '上限超過'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'fail', count: 4, dur: 1.0 },
            { edgeId: 'r2', kind: 'req', dur: 0.9, delay: 0.6 },
            { edgeId: 'read', kind: 'warn', dur: 0.9, reverse: true, delay: 1.0 },
          ],
          hud: [
            { label: L('Biên nhận', 'Receipts', '受信確認'), value: S('failed / throttled ↑'), tone: 'fail' },
            { label: L('Người dùng', 'Users', 'ユーザー'), value: L('không đăng nhập được', "can't sign in", 'ログイン不可'), tone: 'fail' },
          ],
        },
        4: {
          toneOverrides: { p0q: 'red', p0w: 'orange', p2q: 'red' },
          badgeOverrides: {
            p0q: { text: BOTTLENECK, tone: 'red' },
            p0w: { text: L('worker chung', 'shared pool', '共有プール'), tone: 'orange' },
            p2q: { text: L('không giới hạn', 'no pacing', 'ペース制御なし'), tone: 'red' },
          },
          packets: [
            { edgeId: 'w3b', kind: 'fail', count: 7, dur: 1.0 },
            { edgeId: 'd2', kind: 'fail', count: 5, dur: 1.2, delay: 0.3 },
            { edgeId: 'w3', kind: 'warn', dur: 2.4, delay: 0.5 },
            { edgeId: 'w4', kind: 'fail', dur: 1.6, delay: 1.0 },
          ],
          hud: [
            { label: L('Hàng đợi P0', 'P0 lag', 'P0遅延'), value: L('vài phút', 'minutes', '数分'), tone: 'fail' },
            { label: L('Trường priority', 'Priority field', '優先度フィールド'), value: L('vẫn bị nghẽn', 'still clogged', 'それでも詰まる'), tone: 'fail' },
          ],
        },
      },
    },
  },

  // SD-10 — Google Docs-style collaborative editor
  'collab-editor': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state', 'control'],
    groups: [
      {
        id: 'g-owner',
        x: 414,
        y: 24,
        w: 182,
        h: 236,
        label: L('Một owner / doc', 'One owner per doc', 'docごとに1オーナー'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-store',
        x: 664,
        y: 24,
        w: 192,
        h: 372,
        label: L('Trạng thái bền vững', 'Durable state', '永続状態'),
        tone: 'sand',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'edA', shape: 'pill', x: 24, y: 52, w: 128, h: 60, tone: 'neutral', label: S('Editor A'), sublabel: L('bản sao cục bộ', 'local copy', 'ローカルコピー') },
      { id: 'edB', shape: 'pill', x: 24, y: 318, w: 128, h: 60, tone: 'neutral', label: S('Editor B'), sublabel: L('bản sao cục bộ', 'local copy', 'ローカルコピー') },
      { id: 'gw', shape: 'rect', x: 210, y: 180, w: 150, h: 64, tone: 'neutral', label: S('WS gateway'), sublabel: L('route theo doc_id', 'route by doc_id', 'doc_idでルーティング') },
      { id: 'registry', shape: 'rect', x: 430, y: 48, w: 150, h: 68, tone: 'neutral', label: S('Doc registry'), sublabel: S('doc → server') },
      { id: 'docsrv', shape: 'rect', x: 430, y: 178, w: 150, h: 68, tone: 'primary', label: S('Doc server'), sublabel: L('1 owner / doc', '1 owner per doc', 'docごとに1オーナー') },
      { id: 'ot', shape: 'rect', x: 430, y: 316, w: 150, h: 64, tone: 'neutral', label: S('cat → cha'), sublabel: L('OT: xóa 2 → xóa 3', 'OT: del 2 → del 3', 'OT: 削除2 → 削除3') },
      { id: 'oplog', shape: 'rect', x: 680, y: 48, w: 160, h: 68, tone: 'neutral', label: S('Op log'), sublabel: L('chỉ append', 'append only', '追記のみ') },
      { id: 'compactor', shape: 'rect', x: 680, y: 180, w: 160, h: 64, tone: 'sand', dashed: true, label: S('Compactor'), sublabel: L('mỗi 500 op', 'every 500 ops', '500 opごと') },
      { id: 'snaps', shape: 'rect', x: 680, y: 316, w: 160, h: 64, tone: 'neutral', label: S('Snapshots'), sublabel: L('toàn bộ trạng thái', 'full doc state', '文書全体の状態') },
    ],
    edges: [
      { id: 'w1', d: 'M 152 82 L 180 82 L 180 198 L 210 198', arrow: true, label: S('W1'), labelX: 172, labelY: 142, labelAnchor: 'end' },
      { id: 'w4', d: 'M 210 226 L 180 226 L 180 348 L 152 348', arrow: true, label: S('W4'), labelX: 172, labelY: 292, labelAnchor: 'end' },
      { id: 'r1', d: 'M 285 180 L 285 82 L 430 82', arrow: true, label: S('R1'), labelX: 358, labelY: 74 },
      { id: 'w2', d: 'M 360 212 L 430 212', arrow: true, label: S('W2'), labelX: 395, labelY: 204 },
      { id: 'w3', d: 'M 580 196 L 630 196 L 630 82 L 680 82', arrow: true, label: S('W3'), labelX: 622, labelY: 142, labelAnchor: 'end' },
      { id: 'r2', d: 'M 580 228 L 630 228 L 630 348 L 680 348', arrow: true, label: S('R2'), labelX: 622, labelY: 292, labelAnchor: 'end' },
      { id: 'compact', d: 'M 760 116 L 760 180', dashed: true, arrow: true, tone: 'muted' },
      { id: 'snap', d: 'M 760 244 L 760 316', dashed: true, arrow: true, tone: 'muted', label: S('snap/{doc_id}/{rev}'), labelX: 768, labelY: 284, labelAnchor: 'start' },
      { id: 'xform', d: 'M 505 246 L 505 316', dashed: true, arrow: true, tone: 'muted', label: S('transform'), labelX: 513, labelY: 284, labelAnchor: 'start' },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['edA', 'edB', 'gw'],
        dimNodes: ['registry', 'docsrv', 'ot', 'oplog', 'compactor', 'snaps'],
        activeEdges: ['w1', 'w4'],
        dimEdges: ['r1', 'w2', 'w3', 'r2', 'compact', 'snap', 'xform'],
        spotlightIds: ['gw'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 4, dur: 1.4 },
          { edgeId: 'w4', kind: 'ok', count: 4, dur: 1.4, delay: 0.4 },
        ],
        hud: [
          { label: L('Batch op đỉnh', 'Peak op batches', 'ピークopバッチ'), value: S('2M/s'), tone: 'blue' },
          { label: L('Fan-out ×3', 'Fan-out ×3', 'fan-out ×3'), value: S('6M/s'), tone: 'warn' },
          { label: L('Ghi vào', 'Ingest', '取り込み'), value: S('200 MB/s') },
          { label: S('Doc servers'), value: S('100'), tone: 'ok' },
        ],
      },
      // 2 — Edit path
      {
        activeNodes: ['edA', 'gw', 'docsrv', 'ot', 'oplog', 'edB'],
        dimNodes: ['registry', 'compactor', 'snaps'],
        activeEdges: ['w1', 'w2', 'xform', 'w3', 'w4'],
        dimEdges: ['r1', 'r2', 'compact', 'snap'],
        spotlightIds: ['docsrv', 'ot'],
        packets: [
          { edgeId: 'w1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 0.8, delay: 0.6 },
          { edgeId: 'xform', kind: 'control', dur: 0.8, delay: 1.0 },
          { edgeId: 'w3', kind: 'state', dur: 1.2, delay: 1.3 },
          { edgeId: 'w4', kind: 'ok', dur: 1.2, delay: 1.6 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3 → W4'), tone: 'blue' },
          { label: S('Op'), value: S('{"ins":"h","at":1} @ rev'), tone: 'violet' },
          { label: L('Sửa từ xa', 'Remote edit', 'リモート編集'), value: S('< 200 ms'), tone: 'ok' },
        ],
      },
      // 3 — Open path
      {
        activeNodes: ['gw', 'registry', 'docsrv', 'snaps', 'oplog', 'compactor'],
        dimNodes: ['edA', 'edB', 'ot'],
        activeEdges: ['r1', 'w2', 'r2', 'compact', 'snap'],
        dimEdges: ['w1', 'w3', 'w4', 'xform'],
        spotlightIds: ['registry', 'snaps'],
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 0.8, delay: 0.8 },
          { edgeId: 'r2', kind: 'state', dur: 1.4, delay: 1.2 },
          { edgeId: 'compact', kind: 'warn', dur: 1.0, delay: 0.3 },
          { edgeId: 'snap', kind: 'warn', dur: 1.0, delay: 0.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2'), tone: 'ok' },
          { label: L('Replay tối đa', 'Max replay', '最大リプレイ'), value: S('500 ops = 50 KB'), tone: 'blue' },
          { label: L('Khóa', 'Key', 'キー'), value: S('(doc_id, rev)') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['docsrv', 'gw', 'oplog', 'edA', 'edB'],
        dimNodes: ['compactor', 'snaps', 'ot', 'registry'],
        activeEdges: ['w2', 'w3', 'w4', 'w1'],
        dimEdges: ['r2', 'compact', 'snap', 'xform', 'r1'],
        spotlightIds: ['docsrv'],
        toneOverrides: { docsrv: 'red', oplog: 'orange' },
        badgeOverrides: {
          docsrv: { text: BOTTLENECK, tone: 'red' },
          oplog: { text: L('2 thứ tự', '2 orders', '2つの順序'), tone: 'orange' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'w2', kind: 'warn', count: 2, dur: 0.9, delay: 0.4 },
          { edgeId: 'w3', kind: 'fail', count: 3, dur: 1.2, delay: 0.8 },
          { edgeId: 'w4', kind: 'fail', count: 2, dur: 1.2, delay: 1.1 },
        ],
        hud: [
          { label: L('Owner', 'Owners', 'オーナー'), value: L('2 server cùng nghĩ là owner', '2 servers both claim it', '2台が両方主張'), tone: 'fail' },
          { label: L('Màn hình', 'Screens', '画面'), value: L('lệch nhau', 'drift apart', 'ずれる'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['registry', 'docsrv', 'oplog', 'gw', 'edA', 'edB'],
        dimNodes: ['compactor', 'snaps', 'ot'],
        activeEdges: ['r1', 'w2', 'w3', 'w4'],
        dimEdges: ['compact', 'snap', 'xform', 'r2'],
        spotlightIds: ['registry', 'oplog'],
        toneOverrides: { registry: 'green', oplog: 'green' },
        badgeOverrides: {
          registry: { text: SCALE_FIX, tone: 'dark' },
          oplog: { text: L('chặn epoch cũ', 'rejects old epoch', '古いepochを拒否'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'control', dur: 1.2 },
          { edgeId: 'w2', kind: 'req', dur: 0.8, delay: 0.5 },
          { edgeId: 'w3', kind: 'ok', dur: 1.2, delay: 0.9 },
          { edgeId: 'w4', kind: 'ok', dur: 1.2, delay: 1.3 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Postgres / Spanner + S3') },
          { label: L('Khóa', 'Key', 'キー'), value: S('doc_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Một owner + op log', 'One owner + op log', '1オーナー + op log'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Lease + epoch', 'Lease + epoch', 'リース + epoch'),
      labelAlt: L('Split brain: 2 owner', 'Split brain: 2 owners', 'スプリットブレイン：2オーナー'),
      altStepPatch: {
        1: {
          toneOverrides: { docsrv: 'red', ot: 'orange' },
          badgeOverrides: { docsrv: { text: L('2 owner', '2 owners', '2オーナー'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', dur: 1.2 },
            { edgeId: 'w2', kind: 'warn', count: 2, dur: 0.8, delay: 0.6 },
            { edgeId: 'w3', kind: 'fail', count: 2, dur: 1.2, delay: 1.2 },
            { edgeId: 'w4', kind: 'fail', dur: 1.2, delay: 1.6 },
          ],
          hud: [
            { label: S('rev'), value: L('trùng số', 'duplicated', '重複'), tone: 'fail' },
            { label: L('Màn hình', 'Screens', '画面'), value: S('chat ≠ cha'), tone: 'fail' },
          ],
        },
        2: {
          toneOverrides: { registry: 'red', docsrv: 'red' },
          badgeOverrides: { registry: { text: L('owner cũ', 'stale owner', '古いオーナー'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'fail', dur: 1.2 },
            { edgeId: 'w2', kind: 'fail', dur: 0.8, delay: 0.8 },
            { edgeId: 'r2', kind: 'warn', dur: 1.4, delay: 1.2 },
          ],
          hud: [
            { label: L('Registry', 'Registry', 'Registry'), value: L('trỏ tới server đã chết', 'points to a dead server', '停止サーバーを指す'), tone: 'fail' },
            { label: L('Mở doc', 'Open doc', '文書を開く'), value: L('treo / sai bản', 'hangs / wrong copy', '停止・不一致'), tone: 'fail' },
          ],
        },
        4: {
          toneOverrides: { registry: 'neutral', oplog: 'red', docsrv: 'red' },
          badgeOverrides: {
            registry: { text: L('không lease', 'no lease', 'リースなし'), tone: 'neutral' },
            oplog: { text: L('nhận cả 2', 'accepts both', '両方受理'), tone: 'red' },
            docsrv: { text: BOTTLENECK, tone: 'red' },
          },
          packets: [
            { edgeId: 'w2', kind: 'warn', count: 2, dur: 0.8 },
            { edgeId: 'w3', kind: 'fail', count: 3, dur: 1.2, delay: 0.4 },
            { edgeId: 'w4', kind: 'fail', count: 2, dur: 1.2, delay: 0.9 },
          ],
          hud: [
            { label: L('Epoch', 'Epoch', 'Epoch'), value: L('không kiểm tra', 'not checked', '未検証'), tone: 'fail' },
            { label: L('Thứ tự sửa', 'Edit order', '編集順序'), value: L('2 phiên bản', '2 histories', '2つの履歴'), tone: 'fail' },
          ],
        },
      },
    },
  },
};
