import type { DiagramSpec } from '../../../data/diagrams/schema';

const L = (vi: string, en: string, ja: string) => ({ vi, en, ja });
const S = (s: string) => ({ vi: s, en: s, ja: s });

// Shared grid for this module: 4 columns × 3 rows.
// cols x = 24 / 254 / 484 / 714 (w 150) → centers 99 / 329 / 559 / 789, right edges 174 / 404 / 634 / 864
// rows y = 32 / 168 / 304 (h 64)       → centers 64 / 200 / 336, bottoms 96 / 232 / 368

const BOTTLENECK = { text: L('! NGHẼN', '! BOTTLENECK', '! ボトルネック'), tone: 'red' as const };
const SCALE_FIX = { text: L('SCALE FIX', 'SCALE FIX', 'SCALE FIX'), tone: 'dark' as const };

export const SD_DIAGRAMS_M3: Record<string, DiagramSpec> = {
  // SD-11 — YouTube-style video platform
  'video-platform': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-upload',
        x: 240,
        y: 14,
        w: 640,
        h: 232,
        label: L('Đường upload + transcode', 'Upload + transcode path', 'アップロード + トランスコード経路'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-watch',
        x: 12,
        y: 290,
        w: 408,
        h: 116,
        label: L('Đường xem', 'Watch path', '視聴経路'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'creator', shape: 'pill', x: 24, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Creator'), sublabel: L('upload nối tiếp được', 'resumable', '再開可能') },
      { id: 'upload', shape: 'rect', x: 254, y: 32, w: 150, h: 64, tone: 'primary', label: S('Upload API'), sublabel: L('part có chữ ký', 'signed parts', '署名付きパート') },
      { id: 'raw', shape: 'rect', x: 484, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Raw store'), sublabel: L('file gốc', 'original file', '元ファイル') },
      { id: 'dag', shape: 'rect', x: 714, y: 32, w: 150, h: 64, tone: 'primary', label: S('DAG scheduler'), sublabel: L('tách, ghép', 'split, merge', '分割・結合') },
      { id: 'jobs', shape: 'rect', x: 714, y: 168, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Chunk jobs'), sublabel: L('chunk × độ phân giải', 'chunk × rendition', 'チャンク × 画質') },
      { id: 'transcoders', shape: 'rect', x: 484, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Transcoders'), sublabel: L('pool GPU / CPU', 'GPU / CPU pool', 'GPU / CPUプール') },
      { id: 'segstore', shape: 'rect', x: 254, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Segment store'), sublabel: S('HLS + DASH') },
      { id: 'videodb', shape: 'rect', x: 484, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Video DB'), sublabel: L('status, title', 'status, title', 'status・title') },
      { id: 'cdn', shape: 'rect', x: 254, y: 304, w: 150, h: 64, tone: 'neutral', label: S('CDN'), sublabel: L('video phổ biến', 'popular videos', '人気動画') },
      { id: 'viewer', shape: 'pill', x: 24, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Viewer'), sublabel: L('player thích ứng', 'adaptive player', 'アダプティブ再生') },
    ],
    edges: [
      { id: 'w1', d: 'M 174 64 L 254 64', arrow: true, label: S('W1'), labelX: 214, labelY: 56 },
      { id: 'w2', d: 'M 404 64 L 484 64', arrow: true, label: S('W2'), labelX: 444, labelY: 56 },
      { id: 'split', d: 'M 634 64 L 714 64', arrow: true, dashed: true, tone: 'muted' },
      { id: 'w3', d: 'M 789 96 L 789 168', arrow: true, dashed: true, label: S('W3'), labelX: 798, labelY: 136, labelAnchor: 'start' },
      { id: 'w4', d: 'M 714 200 L 634 200', arrow: true, label: S('W4'), labelX: 674, labelY: 192 },
      { id: 'seg', d: 'M 484 200 L 404 200', arrow: true, label: L('manifest', 'manifest', 'manifest'), labelX: 444, labelY: 192 },
      { id: 'status', d: 'M 559 232 L 559 304', arrow: true, label: L('ready', 'ready', 'ready'), labelX: 568, labelY: 272, labelAnchor: 'start' },
      { id: 'r3', d: 'M 329 232 L 329 304', arrow: true, label: S('R3'), labelX: 338, labelY: 272, labelAnchor: 'start' },
      { id: 'r1', d: 'M 174 326 L 254 326', arrow: true, label: S('R1'), labelX: 214, labelY: 318 },
      { id: 'r2', d: 'M 174 348 L 254 348', arrow: true, label: S('R2'), labelX: 214, labelY: 364 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['creator', 'upload', 'viewer', 'cdn'],
        dimNodes: ['raw', 'dag', 'jobs', 'transcoders', 'segstore', 'videodb'],
        activeEdges: ['w1', 'r1', 'r2'],
        dimEdges: ['w2', 'split', 'w3', 'w4', 'seg', 'status', 'r3'],
        spotlightIds: ['cdn'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.8 },
          { edgeId: 'r2', kind: 'ok', count: 4, dur: 1.2, reverse: true },
        ],
        hud: [
          { label: L('Raw/ngày', 'Raw/day', '生データ/日'), value: S('500 TB'), tone: 'blue' },
          { label: L('Chunk job', 'Chunk jobs', 'チャンクジョブ'), value: S('5.79K/s') },
          { label: L('Egress TB', 'Avg egress', '平均egress'), value: S('13.9 Tb/s'), tone: 'ok' },
          { label: L('Egress đỉnh', 'Peak egress', 'ピークegress'), value: S('41.7 Tb/s'), tone: 'warn' },
        ],
      },
      // 2 — Upload path
      {
        activeNodes: ['creator', 'upload', 'raw', 'dag', 'jobs', 'transcoders', 'segstore', 'videodb'],
        dimNodes: ['cdn', 'viewer'],
        activeEdges: ['w1', 'w2', 'split', 'w3', 'w4', 'seg', 'status'],
        dimEdges: ['r1', 'r2', 'r3'],
        spotlightIds: ['dag', 'jobs'],
        badgeOverrides: { jobs: { text: L('4 × 3 = 12 job', '4 × 3 = 12 jobs', '4 × 3 = 12ジョブ'), tone: 'sand' } },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 },
          { edgeId: 'w2', kind: 'state', count: 3, dur: 1.2, delay: 0.4 },
          { edgeId: 'w3', kind: 'control', count: 4, dur: 1.2, delay: 0.8 },
          { edgeId: 'w4', kind: 'req', count: 4, dur: 1.0, delay: 1.1 },
          { edgeId: 'seg', kind: 'ok', count: 2, dur: 1.2, delay: 1.6 },
          { edgeId: 'status', kind: 'state', dur: 1.2, delay: 1.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W4'), tone: 'blue' },
          { label: L('Part', 'Part size', 'パート'), value: S('5 MB'), tone: 'neutral' },
          { label: L('Job/video', 'Jobs/video', 'ジョブ/動画'), value: S('100 chunks × 5'), tone: 'ok' },
        ],
      },
      // 3 — Watch path
      {
        activeNodes: ['viewer', 'cdn', 'segstore'],
        dimNodes: ['creator', 'upload', 'raw', 'dag', 'jobs', 'transcoders', 'videodb'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'w2', 'split', 'w3', 'w4', 'seg', 'status'],
        spotlightIds: ['cdn', 'viewer'],
        toneOverrides: { cdn: 'green' },
        badgeOverrides: { cdn: { text: L('HIT ở edge', 'EDGE HIT', 'エッジHIT'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.2 },
          { edgeId: 'r2', kind: 'ok', count: 4, dur: 1.1, delay: 0.5, reverse: true },
          { edgeId: 'r3', kind: 'state', dur: 1.4, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 (→ R3)'), tone: 'ok' },
          { label: L('Bắt đầu', 'Start', '再生開始'), value: S('p95 < 2 s'), tone: 'blue' },
          { label: L('Xuất bản', 'Publish', '公開'), value: L('480p trước', '480p first', '480pを先に'), tone: 'ok' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['dag', 'transcoders', 'jobs'],
        dimNodes: ['creator', 'upload', 'raw', 'cdn', 'viewer', 'videodb'],
        activeEdges: ['w3', 'w4', 'seg'],
        dimEdges: ['w1', 'w2', 'split', 'status', 'r1', 'r2', 'r3'],
        spotlightIds: ['transcoders'],
        toneOverrides: { transcoders: 'red' },
        badgeOverrides: { transcoders: BOTTLENECK },
        labelOverrides: { jobs: L('1 job = 1 video', '1 job = 1 video', '1ジョブ = 1動画') },
        packets: [
          { edgeId: 'w4', kind: 'req', dur: 2.6 },
          { edgeId: 'seg', kind: 'fail', dur: 1.4, delay: 1.6 },
        ],
        hud: [
          { label: L('Upload 3 giờ', '3-hour upload', '3時間の動画'), value: L('1 worker · nhiều giờ', '1 worker · hours', '1ワーカー・数時間'), tone: 'fail' },
          { label: L('Crash ở 95%', 'Crash at 95%', '95%でクラッシュ'), value: L('làm lại từ 0', 'restart from 0', '最初からやり直し'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['dag', 'jobs', 'transcoders', 'segstore', 'cdn', 'viewer'],
        dimNodes: ['creator', 'upload', 'raw', 'videodb'],
        activeEdges: ['w3', 'w4', 'seg', 'r3', 'r2'],
        dimEdges: ['w1', 'w2', 'split', 'status', 'r1'],
        spotlightIds: ['jobs', 'transcoders'],
        toneOverrides: { jobs: 'green', transcoders: 'green' },
        badgeOverrides: {
          jobs: SCALE_FIX,
          transcoders: { text: L('scale theo queue', 'scale on queue depth', 'キュー長でスケール'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w3', kind: 'control', count: 4, dur: 1.0 },
          { edgeId: 'w4', kind: 'req', count: 5, dur: 0.9, delay: 0.3 },
          { edgeId: 'seg', kind: 'ok', count: 3, dur: 1.0, delay: 0.8 },
          { edgeId: 'r2', kind: 'ok', count: 3, dur: 1.1, delay: 0.6, reverse: true },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('S3 + SQL shard', 'S3 + sharded SQL', 'S3 + シャードSQL') },
          { label: L('Khóa', 'Key', 'キー'), value: S('video_id'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('DAG transcode theo chunk', 'Chunked transcode DAG', 'チャンク変換DAG'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Job theo chunk', 'Chunked jobs', 'チャンク単位ジョブ'),
      labelAlt: L('1 worker cho cả video', 'One worker per video', '1動画を1ワーカーで'),
      altStepPatch: {
        1: {
          toneOverrides: { transcoders: 'red' },
          labelOverrides: { jobs: L('1 job = 1 video', '1 job = 1 video', '1ジョブ = 1動画') },
          badgeOverrides: { jobs: { text: L('3 giờ / job', '3 h / job', '3時間/ジョブ'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 3, dur: 1.4 },
            { edgeId: 'w2', kind: 'state', count: 3, dur: 1.2, delay: 0.4 },
            { edgeId: 'w3', kind: 'control', dur: 1.2, delay: 0.8 },
            { edgeId: 'w4', kind: 'warn', dur: 3.0, delay: 1.1 },
          ],
          hud: [{ label: L('Song song', 'Parallelism', '並列度'), value: S('1'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { cdn: 'neutral', segstore: 'red' },
          badgeOverrides: { cdn: { text: L('chưa có segment', 'no segments yet', 'セグメント未生成'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
            { edgeId: 'r3', kind: 'fail', count: 3, dur: 1.0, delay: 0.4 },
          ],
          hud: [{ label: L('Sẵn sàng sau', 'Ready after', '公開まで'), value: L('nhiều giờ', 'hours', '数時間'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { jobs: 'sand', transcoders: 'red' },
          badgeOverrides: { jobs: { text: L('1 job = 1 video', '1 job = 1 video', '1ジョブ = 1動画'), tone: 'red' }, transcoders: BOTTLENECK },
          packets: [
            { edgeId: 'w4', kind: 'warn', dur: 2.6 },
            { edgeId: 'seg', kind: 'fail', dur: 1.4, delay: 1.8 },
          ],
          hud: [{ label: L('Retry', 'Retry', 'リトライ'), value: L('cả bộ phim', 'whole film', '動画全体'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-12 — Twitch-style live + chat
  'live-streaming': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-video',
        x: 240,
        y: 14,
        w: 640,
        h: 100,
        label: L('Video vào', 'Video in', '映像の入力'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-chat',
        x: 12,
        y: 280,
        w: 868,
        h: 128,
        label: L('Chat (tách khỏi video)', 'Chat (apart from video)', 'チャット（映像とは別）'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'streamer', shape: 'pill', x: 24, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Streamer'), sublabel: L('OBS, điện thoại', 'OBS, phone', 'OBS・スマホ') },
      { id: 'ingest', shape: 'rect', x: 254, y: 32, w: 150, h: 64, tone: 'neutral', label: S('RTMP ingest'), sublabel: L('region gần nhất', 'nearest region', '最寄りリージョン') },
      { id: 'transcoder', shape: 'rect', x: 484, y: 32, w: 150, h: 64, tone: 'primary', label: S('Transcoder'), sublabel: L('4 chất lượng', '4 qualities', '4画質') },
      { id: 'origin', shape: 'rect', x: 714, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Origin'), sublabel: L('segment 2 s', '2 s segments', '2秒セグメント') },
      { id: 'viewer', shape: 'pill', x: 24, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Viewer'), sublabel: L('player + chat', 'player + chat', 'プレイヤー + チャット') },
      { id: 'cdn', shape: 'rect', x: 714, y: 168, w: 150, h: 64, tone: 'primary', label: S('CDN edge'), sublabel: L('gộp các miss', 'collapses misses', 'ミスを集約') },
      { id: 'gateway', shape: 'rect', x: 24, y: 296, w: 150, h: 64, tone: 'primary', label: S('Chat gateway'), sublabel: S('WebSockets') },
      { id: 'chatsvc', shape: 'rect', x: 254, y: 296, w: 150, h: 64, tone: 'neutral', label: S('Chat service'), sublabel: L('luật, ban', 'rules, bans', 'ルール・BAN') },
      { id: 'rooms', shape: 'rect', x: 484, y: 296, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Room shards'), sublabel: L('100 × 5K viewer', '100 × 5K viewers', '100 × 5K視聴者') },
      { id: 'chatlog', shape: 'rect', x: 714, y: 296, w: 150, h: 64, tone: 'neutral', label: S('Chat log'), sublabel: L('theo channel', 'by channel', 'チャンネル別') },
    ],
    edges: [
      { id: 'w1', d: 'M 174 64 L 254 64', arrow: true, label: S('W1'), labelX: 214, labelY: 56 },
      { id: 'w2', d: 'M 404 64 L 484 64', arrow: true, label: S('W2'), labelX: 444, labelY: 56 },
      { id: 'w3', d: 'M 634 64 L 714 64', arrow: true, label: S('W3'), labelX: 674, labelY: 56 },
      { id: 'r2', d: 'M 789 96 L 789 168', arrow: true, label: S('R2'), labelX: 798, labelY: 136, labelAnchor: 'start' },
      { id: 'r1', d: 'M 174 200 L 714 200', arrow: true, label: L('R1 · playlist + segment 2 s', 'R1 · playlist + 2 s segments', 'R1 · playlist + 2秒セグメント'), labelX: 444, labelY: 192 },
      { id: 'c1', d: 'M 99 232 L 99 296', arrow: true, label: S('C1'), labelX: 108, labelY: 268, labelAnchor: 'start' },
      { id: 'c2', d: 'M 174 328 L 254 328', arrow: true, label: S('C2'), labelX: 214, labelY: 320 },
      { id: 'pub', d: 'M 404 328 L 484 328', arrow: true, dashed: true, tone: 'muted' },
      { id: 'log', d: 'M 634 328 L 714 328', arrow: true, dashed: true, tone: 'muted' },
      { id: 'c3', d: 'M 559 360 L 559 392 L 99 392 L 99 360', arrow: true, dashed: true, label: L('C3 · fan-out có lấy mẫu', 'C3 · sampled fan-out', 'C3 · サンプリング配信'), labelX: 329, labelY: 386 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['streamer', 'ingest', 'cdn', 'viewer'],
        dimNodes: ['transcoder', 'origin', 'gateway', 'chatsvc', 'rooms', 'chatlog'],
        activeEdges: ['w1', 'r1'],
        dimEdges: ['w2', 'w3', 'r2', 'c1', 'c2', 'pub', 'log', 'c3'],
        spotlightIds: ['cdn'],
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.6 },
          { edgeId: 'r1', kind: 'ok', count: 4, dur: 2.0, reverse: true },
        ],
        hud: [
          { label: L('Egress TB', 'Avg egress', '平均egress'), value: S('20 Tb/s'), tone: 'warn' },
          { label: S('Ingest'), value: S('300 Gb/s'), tone: 'blue' },
          { label: L('DVR/ngày', 'DVR/day', 'DVR/日'), value: S('3.24 PB') },
          { label: L('Chat không giới hạn', 'Chat, no limits', 'チャット無制限'), value: S('2.5B/s'), tone: 'fail' },
        ],
      },
      // 2 — Video in + out
      {
        activeNodes: ['streamer', 'ingest', 'transcoder', 'origin', 'cdn', 'viewer'],
        dimNodes: ['gateway', 'chatsvc', 'rooms', 'chatlog'],
        activeEdges: ['w1', 'w2', 'w3', 'r2', 'r1'],
        dimEdges: ['c1', 'c2', 'pub', 'log', 'c3'],
        spotlightIds: ['transcoder', 'cdn'],
        badgeOverrides: { cdn: { text: L('1 miss / segment', '1 miss / segment', 'セグメント毎に1ミス'), tone: 'green' } },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'w2', kind: 'req', count: 2, dur: 1.2, delay: 0.3 },
          { edgeId: 'w3', kind: 'state', count: 2, dur: 1.2, delay: 0.6 },
          { edgeId: 'r2', kind: 'state', dur: 1.2, delay: 1.0 },
          { edgeId: 'r1', kind: 'ok', count: 5, dur: 2.0, delay: 1.2, reverse: true },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W3 · R1 → R2'), tone: 'blue' },
          { label: L('Độ trễ', 'Delay', '遅延'), value: S('3 × 2 s ≈ 6 s'), tone: 'warn' },
          { label: S('TTL'), value: S('playlist 1 s · seg 60 s') },
        ],
      },
      // 3 — Chat path
      {
        activeNodes: ['viewer', 'gateway', 'chatsvc', 'rooms', 'chatlog'],
        dimNodes: ['streamer', 'ingest', 'transcoder', 'origin', 'cdn'],
        activeEdges: ['c1', 'c2', 'pub', 'log', 'c3'],
        dimEdges: ['w1', 'w2', 'w3', 'r1', 'r2'],
        spotlightIds: ['rooms'],
        toneOverrides: { rooms: 'green' },
        badgeOverrides: { rooms: { text: L('~20 msg/s mỗi người', '~20 msg/s each', '1人 ~20 msg/s'), tone: 'green' } },
        packets: [
          { edgeId: 'c1', kind: 'req', count: 2, dur: 1.0 },
          { edgeId: 'c2', kind: 'req', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'pub', kind: 'state', count: 3, dur: 1.0, delay: 0.6 },
          { edgeId: 'log', kind: 'state', count: 3, dur: 1.0, delay: 0.9 },
          { edgeId: 'c3', kind: 'ok', count: 3, dur: 2.2, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('C1 → C2 → C3'), tone: 'ok' },
          { label: L('Chat có lấy mẫu', 'Chat, sampled', 'サンプリング後'), value: S('10M/s'), tone: 'ok' },
          { label: L('Slow mode', 'Slow mode', 'スローモード'), value: S('SET NX EX 3') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['gateway', 'chatsvc', 'rooms'],
        dimNodes: ['streamer', 'ingest', 'transcoder', 'origin', 'cdn', 'chatlog'],
        activeEdges: ['c2', 'pub', 'c3'],
        dimEdges: ['w1', 'w2', 'w3', 'r1', 'r2', 'log', 'c1'],
        spotlightIds: ['gateway'],
        toneOverrides: { gateway: 'red', rooms: 'neutral' },
        badgeOverrides: { gateway: BOTTLENECK },
        labelOverrides: { rooms: L('1 phòng 500K', '1 room of 500K', '50万人の1部屋') },
        packets: [
          { edgeId: 'c2', kind: 'req', count: 4, dur: 1.0 },
          { edgeId: 'pub', kind: 'warn', count: 4, dur: 0.9, delay: 0.2 },
          { edgeId: 'c3', kind: 'fail', count: 6, dur: 1.6, delay: 0.4 },
        ],
        hud: [
          { label: L('Fan-out đầy đủ', 'Full fan-out', '全件配信'), value: S('5K × 500K = 2.5B/s'), tone: 'fail' },
          { label: S('Gateway'), value: L('sập', 'falls over', 'ダウン'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['gateway', 'chatsvc', 'rooms', 'chatlog'],
        dimNodes: ['streamer', 'ingest', 'transcoder', 'origin', 'cdn'],
        activeEdges: ['c2', 'pub', 'log', 'c3'],
        dimEdges: ['w1', 'w2', 'w3', 'r1', 'r2', 'c1'],
        spotlightIds: ['rooms'],
        toneOverrides: { rooms: 'green', gateway: 'green' },
        badgeOverrides: {
          rooms: SCALE_FIX,
          gateway: { text: L('mod + streamer luôn hiện', 'mods + streamer always', 'モデ・配信者は常に表示'), tone: 'green' },
        },
        packets: [
          { edgeId: 'c2', kind: 'req', count: 3, dur: 1.0 },
          { edgeId: 'pub', kind: 'state', count: 3, dur: 1.0, delay: 0.3 },
          { edgeId: 'log', kind: 'state', count: 3, dur: 1.0, delay: 0.5 },
          { edgeId: 'c3', kind: 'ok', count: 3, dur: 2.0, delay: 0.7 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('S3 origin + Cassandra', 'S3 origin + Cassandra', 'S3オリジン + Cassandra') },
          { label: L('Khóa', 'Key', 'キー'), value: S('channel_id + shard'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Video qua CDN, chat shard', 'CDN video, sharded chat', 'CDN映像 + シャードチャット'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Room shard + lấy mẫu', 'Sharded, sampled rooms', 'シャード + サンプリング'),
      labelAlt: L('Fan-out đầy đủ 500K', 'Full fan-out, 500K room', '50万人へ全件配信'),
      altStepPatch: {
        2: {
          toneOverrides: { rooms: 'neutral', gateway: 'red' },
          badgeOverrides: { rooms: { text: L('5K msg/s × 500K', '5K msg/s × 500K', '5K msg/s × 50万'), tone: 'red' } },
          packets: [
            { edgeId: 'c2', kind: 'req', count: 4, dur: 1.0 },
            { edgeId: 'pub', kind: 'warn', count: 4, dur: 0.9, delay: 0.2 },
            { edgeId: 'c3', kind: 'fail', count: 6, dur: 1.6, delay: 0.4 },
          ],
          hud: [{ label: L('Lượt gửi', 'Sends', '送信数'), value: S('2.5B/s'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { rooms: 'neutral', gateway: 'red' },
          badgeOverrides: { rooms: { text: L('không shard', 'no shards', 'シャードなし'), tone: 'red' }, gateway: BOTTLENECK },
          packets: [
            { edgeId: 'c2', kind: 'req', count: 4, dur: 1.0 },
            { edgeId: 'c3', kind: 'fail', count: 6, dur: 1.4, delay: 0.3 },
          ],
          hud: [{ label: S('Gateway'), value: L('quá tải', 'overloaded', '過負荷'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-13 — Search autocomplete
  autocomplete: {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-type',
        x: 12,
        y: 14,
        w: 868,
        h: 100,
        label: L('Đường gõ phím', 'Type path', '入力経路'),
        tone: 'green',
        dashed: true,
      },
      {
        id: 'g-build',
        x: 12,
        y: 150,
        w: 868,
        h: 256,
        label: L('Đường build (offline)', 'Build path (offline)', 'ビルド経路（オフライン）'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'box', shape: 'pill', x: 24, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Search box'), sublabel: L('debounce 150 ms', '150 ms debounce', '150msデバウンス') },
      { id: 'edge', shape: 'rect', x: 254, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Edge cache'), sublabel: L('prefix ngắn', 'short prefixes', '短いプレフィックス') },
      { id: 'suggest', shape: 'rect', x: 484, y: 32, w: 150, h: 64, tone: 'primary', label: S('Suggest API'), sublabel: L('chỉ tra cứu', 'lookup only', '参照のみ') },
      { id: 'index', shape: 'rect', x: 714, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Prefix index'), sublabel: L('top 10 mỗi prefix', 'top 10 each', '各top 10') },
      { id: 'qlog', shape: 'rect', x: 24, y: 168, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Query log'), sublabel: L('search đã hoàn tất', 'finished searches', '完了した検索') },
      { id: 'hourly', shape: 'rect', x: 254, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Hourly job'), sublabel: L('đếm, decay', 'count, decay', '集計・減衰') },
      { id: 'counts', shape: 'rect', x: 484, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Query counts'), sublabel: L('theo query', 'by query', 'クエリ別') },
      { id: 'builder', shape: 'rect', x: 714, y: 168, w: 150, h: 64, tone: 'primary', label: S('Index builder'), sublabel: L('version mới', 'new version', '新バージョン') },
      { id: 'trend', shape: 'rect', x: 254, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Trend job'), sublabel: L('cửa sổ 5 phút', '5-min window', '5分ウィンドウ') },
      { id: 'blocklist', shape: 'rect', x: 714, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Blocklist'), sublabel: L('từ không an toàn', 'unsafe terms', '不適切語') },
    ],
    edges: [
      { id: 'r1', d: 'M 174 64 L 254 64', arrow: true, label: S('R1'), labelX: 214, labelY: 56 },
      { id: 'r2', d: 'M 404 64 L 484 64', arrow: true, label: S('R2'), labelX: 444, labelY: 56 },
      { id: 'r3', d: 'M 634 64 L 714 64', arrow: true, label: S('R3'), labelX: 674, labelY: 56 },
      { id: 'w1', d: 'M 99 96 L 99 168', arrow: true, dashed: true, label: S('W1'), labelX: 108, labelY: 136, labelAnchor: 'start' },
      { id: 'agg', d: 'M 174 200 L 254 200', arrow: true },
      { id: 'w2', d: 'M 404 200 L 484 200', arrow: true, label: S('W2'), labelX: 444, labelY: 192 },
      { id: 'build', d: 'M 634 192 L 714 192', arrow: true },
      { id: 'w3', d: 'M 789 168 L 789 96', arrow: true, label: S('W3'), labelX: 798, labelY: 136, labelAnchor: 'start' },
      { id: 'scan', d: 'M 559 96 L 559 168', arrow: true, tone: 'fail', label: S("LIKE 'ca%'"), labelX: 568, labelY: 136, labelAnchor: 'start' },
      { id: 'tlog', d: 'M 99 232 L 99 336 L 254 336', arrow: true, dashed: true, tone: 'muted' },
      { id: 'tmerge', d: 'M 404 336 L 670 336 L 670 214 L 714 214', arrow: true, dashed: true, tone: 'muted', label: L('top 5 phút', '5-min top terms', '5分間の上位語'), labelX: 537, labelY: 328 },
      { id: 'block', d: 'M 789 304 L 789 232', arrow: true },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['box', 'edge', 'suggest'],
        dimNodes: ['index', 'qlog', 'hourly', 'counts', 'builder', 'trend', 'blocklist'],
        activeEdges: ['r1', 'r2'],
        dimEdges: ['r3', 'w1', 'agg', 'w2', 'build', 'w3', 'tlog', 'tmerge', 'block'],
        hideIds: ['scan'],
        spotlightIds: ['edge'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 5, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.2, delay: 0.4 },
        ],
        hud: [
          { label: L('Trung bình', 'Avg calls', '平均'), value: S('46.3K/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('139K/s'), tone: 'warn' },
          { label: L('Về origin (60% hit)', 'Origin (60% hit)', 'オリジン（60%ヒット）'), value: S('55.6K/s'), tone: 'ok' },
          { label: S('Index'), value: S('15 GB') },
        ],
      },
      // 2 — Build path
      {
        activeNodes: ['qlog', 'hourly', 'counts', 'builder', 'index', 'blocklist'],
        dimNodes: ['box', 'edge', 'suggest', 'trend'],
        activeEdges: ['w1', 'agg', 'w2', 'build', 'w3', 'block'],
        dimEdges: ['r1', 'r2', 'r3', 'tlog', 'tmerge'],
        hideIds: ['scan'],
        spotlightIds: ['builder', 'index'],
        badgeOverrides: { index: { text: S('sug:current → v812'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'state', count: 2, dur: 1.4 },
          { edgeId: 'agg', kind: 'state', count: 2, dur: 1.0, delay: 0.5 },
          { edgeId: 'w2', kind: 'state', count: 2, dur: 1.0, delay: 0.9 },
          { edgeId: 'build', kind: 'req', dur: 1.0, delay: 1.3 },
          { edgeId: 'block', kind: 'control', dur: 1.0, delay: 1.3 },
          { edgeId: 'w3', kind: 'ok', dur: 1.0, delay: 1.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Score'), value: S('old × 0.9 + count_this_hour') },
          { label: L('Log/ngày', 'Log/day', 'ログ/日'), value: S('40 GB') },
        ],
      },
      // 3 — Type path
      {
        activeNodes: ['box', 'edge', 'suggest', 'index'],
        dimNodes: ['qlog', 'hourly', 'counts', 'builder', 'trend', 'blocklist'],
        activeEdges: ['r1', 'r2', 'r3'],
        dimEdges: ['w1', 'agg', 'w2', 'build', 'w3', 'tlog', 'tmerge', 'block'],
        hideIds: ['scan'],
        spotlightIds: ['edge', 'index'],
        toneOverrides: { edge: 'green' },
        badgeOverrides: {
          edge: { text: L('HIT ~60%', 'HIT ~60%', 'HIT ~60%'), tone: 'green' },
          index: { text: L('1 key → top 10', '1 key → top 10', '1キー → top 10'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 4, dur: 1.2 },
          { edgeId: 'r1', kind: 'ok', count: 2, dur: 1.2, delay: 0.6, reverse: true },
          { edgeId: 'r2', kind: 'req', count: 2, dur: 1.1, delay: 0.4 },
          { edgeId: 'r3', kind: 'ok', dur: 1.0, delay: 0.9 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 (→ R3)'), tone: 'ok' },
          { label: S('Key'), value: S('sug:{version}:{lang}:{prefix}'), tone: 'blue' },
          { label: S('HTTP'), value: S('max-age=300') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['box', 'suggest', 'counts'],
        dimNodes: ['edge', 'index', 'qlog', 'hourly', 'builder', 'trend', 'blocklist'],
        activeEdges: ['r1', 'r2', 'scan'],
        dimEdges: ['r3', 'w1', 'agg', 'w2', 'build', 'w3', 'tlog', 'tmerge', 'block'],
        hideIds: [],
        spotlightIds: ['counts'],
        toneOverrides: { counts: 'red' },
        badgeOverrides: { counts: BOTTLENECK },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 6, dur: 1.0 },
          { edgeId: 'r2', kind: 'req', count: 5, dur: 1.0, delay: 0.2 },
          { edgeId: 'scan', kind: 'fail', count: 5, dur: 1.2, delay: 0.4 },
        ],
        hud: [
          { label: L('Mỗi phím', 'Per keystroke', '毎キー入力'), value: S("ORDER BY count · LIKE 'ca%'"), tone: 'fail' },
          { label: L('Prefix ngắn', 'Short prefix', '短いプレフィックス'), value: L('hàng triệu dòng', 'millions of rows', '数百万行'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['box', 'edge', 'suggest', 'index', 'builder', 'trend'],
        dimNodes: ['qlog', 'hourly', 'counts', 'blocklist'],
        activeEdges: ['r1', 'r2', 'r3', 'w3', 'tmerge'],
        dimEdges: ['w1', 'agg', 'w2', 'build', 'tlog', 'block'],
        hideIds: ['scan'],
        spotlightIds: ['index'],
        toneOverrides: { index: 'green', edge: 'green' },
        badgeOverrides: {
          index: SCALE_FIX,
          edge: { text: L('cache prefix ngắn', 'short prefixes cached', '短いプレフィックスをキャッシュ'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'r2', kind: 'req', dur: 1.1, delay: 0.4 },
          { edgeId: 'r3', kind: 'ok', dur: 1.0, delay: 0.8 },
          { edgeId: 'tmerge', kind: 'state', dur: 1.8, delay: 0.3 },
          { edgeId: 'w3', kind: 'ok', dur: 1.0, delay: 1.4 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: L('Redis + kho offline', 'Redis + offline store', 'Redis + オフラインストア') },
          { label: L('Khóa', 'Key', 'キー'), value: S('prefix'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Top-K tính trước', 'Precomputed top-K', '事前計算top-K'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Top 10 tính sẵn', 'Precomputed top 10', '事前計算top 10'),
      labelAlt: L('ORDER BY mỗi phím', 'ORDER BY per keystroke', '毎キーでORDER BY'),
      altStepPatch: {
        2: {
          hideIds: [],
          activeEdges: ['r1', 'r2', 'scan'],
          toneOverrides: { edge: 'neutral', counts: 'red', index: 'neutral' },
          badgeOverrides: {
            edge: { text: L('không cache', 'no cache', 'キャッシュなし'), tone: 'red' },
            index: { text: L('không dùng', 'unused', '未使用'), tone: 'neutral' },
          },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'r2', kind: 'req', count: 6, dur: 1.0, delay: 0.2 },
            { edgeId: 'scan', kind: 'fail', count: 5, dur: 1.2, delay: 0.4 },
          ],
          hud: [{ label: S('p99'), value: S('> 100 ms ↑'), tone: 'fail' }],
        },
        4: {
          hideIds: [],
          activeEdges: ['r1', 'r2', 'scan'],
          toneOverrides: { index: 'neutral', edge: 'neutral', counts: 'red' },
          badgeOverrides: {
            index: { text: L('không dùng', 'unused', '未使用'), tone: 'neutral' },
            edge: { text: L('không cache', 'no cache', 'キャッシュなし'), tone: 'red' },
            counts: BOTTLENECK,
          },
          packets: [
            { edgeId: 'r1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'r2', kind: 'req', count: 6, dur: 1.0, delay: 0.2 },
            { edgeId: 'scan', kind: 'fail', count: 6, dur: 1.1, delay: 0.4 },
          ],
          hud: [{ label: L('Query bận nhất', 'Busiest queries', '最頻クエリ'), value: L('chậm nhất', 'slowest', '最も遅い'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-14 — Web crawler
  'web-crawler': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-loop',
        x: 240,
        y: 14,
        w: 640,
        h: 236,
        label: L('Vòng crawl', 'Crawl loop', 'クロールループ'),
        tone: 'blue',
        dashed: true,
      },
      {
        id: 'g-use',
        x: 240,
        y: 286,
        w: 640,
        h: 120,
        label: L('Đường sử dụng', 'Use path', '利用経路'),
        tone: 'green',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'seed', shape: 'rect', x: 24, y: 32, w: 150, h: 64, tone: 'neutral', dashed: true, label: S('Seed URLs'), sublabel: S('sitemaps') },
      { id: 'frontier', shape: 'rect', x: 254, y: 32, w: 150, h: 64, tone: 'primary', label: S('URL frontier'), sublabel: L('ưu tiên + tuổi', 'priority + age', '優先度 + 経過時間') },
      { id: 'hostq', shape: 'rect', x: 484, y: 32, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Host queues'), sublabel: S('hq:{host}') },
      { id: 'fetchers', shape: 'rect', x: 714, y: 32, w: 150, h: 64, tone: 'primary', label: S('Fetchers'), sublabel: L('robots, cache DNS', 'robots, DNS cache', 'robots・DNSキャッシュ') },
      { id: 'urldb', shape: 'rect', x: 24, y: 168, w: 150, h: 64, tone: 'neutral', label: S('URL DB'), sublabel: L('theo host', 'by host', 'host別') },
      { id: 'bloom', shape: 'rect', x: 254, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Bloom filter'), sublabel: L('URL đã thấy', 'seen URLs', '既知URL') },
      { id: 'extractor', shape: 'rect', x: 484, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Link extractor'), sublabel: L('làm sạch URL', 'clean URLs', 'URL正規化') },
      { id: 'content', shape: 'rect', x: 714, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Content check'), sublabel: L('hash, gần trùng', 'hash, near-dupes', 'ハッシュ・近似重複') },
      { id: 'indexer', shape: 'rect', x: 254, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Search indexer'), sublabel: L('đọc page', 'reads pages', 'ページを読む') },
      { id: 'pagestore', shape: 'rect', x: 714, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Page store'), sublabel: L('HTML gzip', 'gzip HTML', 'gzip HTML') },
    ],
    edges: [
      { id: 'seedin', d: 'M 174 64 L 254 64', arrow: true },
      { id: 'w1', d: 'M 404 64 L 484 64', arrow: true, label: S('W1'), labelX: 444, labelY: 56 },
      { id: 'w2', d: 'M 634 64 L 714 64', arrow: true, label: S('W2'), labelX: 674, labelY: 56 },
      { id: 'w3', d: 'M 789 96 L 789 168', arrow: true, label: S('W3'), labelX: 798, labelY: 136, labelAnchor: 'start' },
      { id: 'w4', d: 'M 714 200 L 634 200', arrow: true, label: S('W4'), labelX: 674, labelY: 192 },
      { id: 'w5', d: 'M 484 200 L 404 200', arrow: true, label: S('W5'), labelX: 444, labelY: 192 },
      { id: 'newonly', d: 'M 329 168 L 329 96', arrow: true, label: L('chỉ URL mới', 'new only', '新規のみ'), labelX: 338, labelY: 136, labelAnchor: 'start' },
      { id: 'dbcheck', d: 'M 254 200 L 174 200', arrow: true, dashed: true, tone: 'muted', label: L('có thể đã thấy', 'maybe seen', '既知かも'), labelX: 214, labelY: 192 },
      { id: 'store', d: 'M 789 232 L 789 304', arrow: true, label: L('page mới', 'new pages', '新規ページ'), labelX: 798, labelY: 272, labelAnchor: 'start' },
      { id: 'r1', d: 'M 714 336 L 404 336', arrow: true, label: L('R1 · đọc theo batch', 'R1 · batch read', 'R1 · バッチ読み込み'), labelX: 559, labelY: 328 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['seed', 'frontier', 'fetchers'],
        dimNodes: ['hostq', 'urldb', 'bloom', 'extractor', 'content', 'indexer', 'pagestore'],
        activeEdges: ['seedin'],
        dimEdges: ['w1', 'w2', 'w3', 'w4', 'w5', 'newonly', 'dbcheck', 'store', 'r1'],
        spotlightIds: ['fetchers'],
        packets: [{ edgeId: 'seedin', kind: 'req', count: 3, dur: 1.4 }],
        hud: [
          { label: L('Fetch TB', 'Avg fetches', '平均フェッチ'), value: S('386/s'), tone: 'blue' },
          { label: L('Đỉnh', 'Peak', 'ピーク'), value: S('1.16K/s'), tone: 'warn' },
          { label: L('Băng thông', 'Bandwidth', '帯域'), value: S('1.54 Gb/s') },
          { label: S('Bloom (10B URL)'), value: S('12.5 GB'), tone: 'ok' },
        ],
      },
      // 2 — Crawl loop: pick, queue, fetch
      {
        activeNodes: ['frontier', 'hostq', 'fetchers', 'content'],
        dimNodes: ['seed', 'urldb', 'bloom', 'extractor', 'indexer', 'pagestore'],
        activeEdges: ['w1', 'w2', 'w3'],
        dimEdges: ['seedin', 'w4', 'w5', 'newonly', 'dbcheck', 'store', 'r1'],
        spotlightIds: ['hostq'],
        badgeOverrides: { hostq: { text: L('1 req/s mỗi host', '1 req/s per host', 'host毎 1 req/s'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'control', count: 2, dur: 1.4, delay: 0.6 },
          { edgeId: 'w3', kind: 'ok', count: 2, dur: 1.2, delay: 1.2 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Heap'), value: S('(next_allowed_at, host)') },
          { label: L('Giới hạn', 'Limits', '制限'), value: L('robots · timeout · size', 'robots · timeout · size', 'robots・timeout・サイズ'), tone: 'ok' },
        ],
      },
      // 3 — Dedupe + link loop + use path
      {
        activeNodes: ['content', 'extractor', 'bloom', 'frontier', 'urldb', 'pagestore', 'indexer'],
        dimNodes: ['seed', 'hostq', 'fetchers'],
        activeEdges: ['w4', 'w5', 'newonly', 'dbcheck', 'store', 'r1'],
        dimEdges: ['seedin', 'w1', 'w2', 'w3'],
        spotlightIds: ['bloom'],
        toneOverrides: { bloom: 'green' },
        badgeOverrides: { bloom: { text: L('10 bit/URL → ~1% nhầm', '10 bits/URL → ~1% false', '10bit/URL → 誤検知~1%'), tone: 'green' } },
        packets: [
          { edgeId: 'store', kind: 'state', dur: 1.2 },
          { edgeId: 'w4', kind: 'req', count: 3, dur: 1.0, delay: 0.2 },
          { edgeId: 'w5', kind: 'req', count: 3, dur: 1.0, delay: 0.6 },
          { edgeId: 'newonly', kind: 'ok', count: 2, dur: 1.0, delay: 1.1 },
          { edgeId: 'dbcheck', kind: 'warn', dur: 1.0, delay: 1.3 },
          { edgeId: 'r1', kind: 'state', count: 3, dur: 2.0, delay: 0.8 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W4 → W5 · R1'), tone: 'ok' },
          { label: L('Bản sao y hệt', 'Exact copies', '完全重複'), value: L('dừng ở hash', 'stop at hash', 'ハッシュで停止') },
          { label: S('Page store'), value: S('s3://pages/{sha256}.gz') },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['frontier', 'fetchers'],
        dimNodes: ['seed', 'urldb', 'bloom', 'extractor', 'content', 'indexer', 'pagestore'],
        activeEdges: ['w1', 'w2'],
        dimEdges: ['seedin', 'w3', 'w4', 'w5', 'newonly', 'dbcheck', 'store', 'r1'],
        spotlightIds: ['frontier'],
        toneOverrides: { frontier: 'red', hostq: 'neutral' },
        badgeOverrides: { frontier: BOTTLENECK },
        labelOverrides: { hostq: L('1 hàng FIFO', 'One FIFO queue', '単一FIFO') },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
          { edgeId: 'w2', kind: 'fail', count: 6, dur: 0.9, delay: 0.2 },
        ],
        hud: [
          { label: L('Cùng 1 site', 'Same site', '同一サイト'), value: L('50K link liền nhau', '50K links in a row', '連続5万リンク'), tone: 'fail' },
          { label: L('Kết quả', 'Result', '結果'), value: L('bị chặn / làm sập site', 'blocked / site down', 'ブロック / サイト停止'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['frontier', 'hostq', 'fetchers'],
        dimNodes: ['seed', 'urldb', 'bloom', 'extractor', 'content', 'indexer', 'pagestore'],
        activeEdges: ['w1', 'w2'],
        dimEdges: ['seedin', 'w3', 'w4', 'w5', 'newonly', 'dbcheck', 'store', 'r1'],
        spotlightIds: ['hostq'],
        toneOverrides: { hostq: 'green', fetchers: 'green' },
        badgeOverrides: {
          hostq: SCALE_FIX,
          fetchers: { text: L('hash theo host', 'hashed by host', 'hostでハッシュ'), tone: 'green' },
        },
        packets: [
          { edgeId: 'w1', kind: 'req', count: 3, dur: 1.2 },
          { edgeId: 'w2', kind: 'ok', count: 2, dur: 1.6, delay: 0.5 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('S3 + Cassandra') },
          { label: L('Khóa', 'Key', 'キー'), value: S('host'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Hàng đợi lịch sự theo host', 'Per-host politeness queues', 'host別の礼儀キュー'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Hàng đợi theo host', 'Per-host queues', 'host別キュー'),
      labelAlt: L('Một hàng FIFO chung', 'Single FIFO queue', '単一FIFOキュー'),
      altStepPatch: {
        1: {
          toneOverrides: { hostq: 'red' },
          labelOverrides: { hostq: L('1 hàng FIFO', 'One FIFO queue', '単一FIFO') },
          badgeOverrides: { hostq: { text: L('50K × a.com', '50K × a.com', '50K × a.com'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 5, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 6, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: S('a.com'), value: S('HTTP 429'), tone: 'fail' }],
        },
        2: {
          toneOverrides: { bloom: 'neutral', frontier: 'red' },
          badgeOverrides: { bloom: { text: L('link cùng site dồn về', 'same-site links pile up', '同一サイトのリンクが滞留'), tone: 'red' } },
          packets: [
            { edgeId: 'w5', kind: 'req', count: 4, dur: 0.9 },
            { edgeId: 'newonly', kind: 'warn', count: 5, dur: 0.9, delay: 0.3 },
          ],
          hud: [{ label: L('FIFO', 'FIFO', 'FIFO'), value: L('50K từ 1 host', '50K from 1 host', '1hostから5万'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { hostq: 'neutral', frontier: 'red', fetchers: 'primary' },
          labelOverrides: { hostq: L('1 hàng FIFO', 'One FIFO queue', '単一FIFO') },
          badgeOverrides: { hostq: { text: L('không timer theo host', 'no per-host timer', 'host別タイマーなし'), tone: 'red' } },
          packets: [
            { edgeId: 'w1', kind: 'req', count: 6, dur: 1.0 },
            { edgeId: 'w2', kind: 'fail', count: 6, dur: 0.9, delay: 0.2 },
          ],
          hud: [{ label: L('Mọi worker', 'Every worker', '全ワーカー'), value: L('cùng đập 1 site', 'hits one site', '1サイトに集中'), tone: 'fail' }],
        },
      },
    },
  },

  // SD-15 — Full-text search engine
  'search-engine': {
    viewBox: [900, 420],
    legendKeys: ['req', 'ok', 'warn', 'fail', 'state'],
    groups: [
      {
        id: 'g-shards',
        x: 470,
        y: 14,
        w: 178,
        h: 392,
        label: L('100 shard', '100 shards', '100シャード'),
        tone: 'neutral',
        dashed: true,
      },
      {
        id: 'g-index',
        x: 700,
        y: 14,
        w: 178,
        h: 392,
        label: L('Đường index', 'Index path', 'インデックス経路'),
        tone: 'blue',
        dashed: true,
      },
    ],
    nodes: [
      { id: 'docstore', shape: 'rect', x: 254, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Doc store'), sublabel: L('title, snippet', 'title, snippet', 'タイトル・スニペット') },
      { id: 'client', shape: 'pill', x: 24, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Client'), sublabel: S('"car rental"') },
      { id: 'coord', shape: 'rect', x: 254, y: 168, w: 150, h: 64, tone: 'primary', label: S('Coordinator'), sublabel: L('scatter, gather', 'scatter, gather', 'scatter・gather') },
      { id: 'shard1', shape: 'rect', x: 484, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Shard 1'), sublabel: L('+ 2 replica', '+ 2 replicas', '+ レプリカ2') },
      { id: 'shard2', shape: 'rect', x: 484, y: 168, w: 150, h: 64, tone: 'neutral', label: S('Shard 2'), sublabel: L('hôm nay chậm', 'slow today', '今日は遅い') },
      { id: 'shard100', shape: 'rect', x: 484, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Shard 100'), sublabel: L('+ 2 replica', '+ 2 replicas', '+ レプリカ2') },
      { id: 'primary', shape: 'rect', x: 714, y: 32, w: 150, h: 64, tone: 'neutral', label: S('Primary DB'), sublabel: L('nguồn sự thật', 'source of truth', '正本') },
      { id: 'stream', shape: 'rect', x: 714, y: 168, w: 150, h: 64, tone: 'sand', dashed: true, label: S('Change stream'), sublabel: S('CDC') },
      { id: 'indexer', shape: 'rect', x: 714, y: 304, w: 150, h: 64, tone: 'neutral', label: S('Indexer'), sublabel: L('tokenize', 'tokenize', 'トークン化') },
    ],
    edges: [
      { id: 'r1', d: 'M 174 200 L 254 200', arrow: true, label: S('R1'), labelX: 214, labelY: 192 },
      { id: 'r2a', d: 'M 404 192 L 440 192 L 440 64 L 484 64', arrow: true },
      { id: 'r2b', d: 'M 404 200 L 484 200', arrow: true, label: S('R2'), labelX: 422, labelY: 222 },
      { id: 'r2c', d: 'M 404 208 L 440 208 L 440 336 L 484 336', arrow: true },
      { id: 'r3', d: 'M 329 168 L 329 96', arrow: true, label: S('R3'), labelX: 338, labelY: 136, labelAnchor: 'start' },
      { id: 'w1', d: 'M 789 96 L 789 168', arrow: true, dashed: true, label: S('W1'), labelX: 798, labelY: 136, labelAnchor: 'start' },
      { id: 'w2', d: 'M 789 232 L 789 304', arrow: true, dashed: true, label: S('W2'), labelX: 798, labelY: 272, labelAnchor: 'start' },
      { id: 'w3', d: 'M 714 336 L 634 336', arrow: true, label: S('W3'), labelX: 674, labelY: 328 },
    ],
    steps: [
      // 1 — Requirements & capacity math
      {
        activeNodes: ['client', 'coord', 'shard1', 'shard2', 'shard100'],
        dimNodes: ['docstore', 'primary', 'stream', 'indexer'],
        activeEdges: ['r1', 'r2a', 'r2b', 'r2c'],
        dimEdges: ['r3', 'w1', 'w2', 'w3'],
        spotlightIds: ['coord'],
        packets: [
          { edgeId: 'r1', kind: 'req', count: 2, dur: 1.2 },
          { edgeId: 'r2a', kind: 'req', dur: 1.2, delay: 0.5 },
          { edgeId: 'r2b', kind: 'req', dur: 1.0, delay: 0.5 },
          { edgeId: 'r2c', kind: 'req', dur: 1.2, delay: 0.5 },
        ],
        hud: [
          { label: S('Index'), value: L('3 TB → 100 shard', '3 TB → 100 shards', '3 TB → 100シャード'), tone: 'blue' },
          { label: L('Query đỉnh', 'Peak queries', 'ピーククエリ'), value: S('17.4K/s'), tone: 'warn' },
          { label: L('Gọi shard đỉnh', 'Peak shard calls', 'ピーク時シャード呼出'), value: S('1.74M/s'), tone: 'fail' },
        ],
      },
      // 2 — Index path
      {
        activeNodes: ['primary', 'stream', 'indexer', 'shard100'],
        dimNodes: ['client', 'coord', 'docstore', 'shard1', 'shard2'],
        activeEdges: ['w1', 'w2', 'w3'],
        dimEdges: ['r1', 'r2a', 'r2b', 'r2c', 'r3'],
        spotlightIds: ['indexer'],
        badgeOverrides: { indexer: { text: L('lowercase · split · stem', 'lowercase · split · stem', '小文字化・分割・ステム'), tone: 'blue' } },
        packets: [
          { edgeId: 'w1', kind: 'state', count: 2, dur: 1.2 },
          { edgeId: 'w2', kind: 'state', count: 2, dur: 1.2, delay: 0.5 },
          { edgeId: 'w3', kind: 'ok', count: 2, dur: 1.0, delay: 1.0 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('W1 → W2 → W3'), tone: 'blue' },
          { label: S('Shard'), value: S('hash(doc_id) % 100') },
          { label: L('Tìm được sau', 'Searchable in', '検索可能まで'), value: S('~1 s'), tone: 'ok' },
        ],
      },
      // 3 — Query path
      {
        activeNodes: ['client', 'coord', 'shard1', 'shard2', 'shard100', 'docstore'],
        dimNodes: ['primary', 'stream', 'indexer'],
        activeEdges: ['r1', 'r2a', 'r2b', 'r2c', 'r3'],
        dimEdges: ['w1', 'w2', 'w3'],
        spotlightIds: ['coord'],
        badgeOverrides: { coord: { text: L('100 × top 10 → 10', '100 × top 10 → 10', '100 × top 10 → 10'), tone: 'green' } },
        packets: [
          { edgeId: 'r1', kind: 'req', dur: 1.0 },
          { edgeId: 'r2a', kind: 'req', dur: 1.1, delay: 0.4 },
          { edgeId: 'r2b', kind: 'req', dur: 0.9, delay: 0.4 },
          { edgeId: 'r2c', kind: 'req', dur: 1.1, delay: 0.4 },
          { edgeId: 'r2a', kind: 'ok', dur: 1.1, delay: 1.5, reverse: true },
          { edgeId: 'r2b', kind: 'ok', dur: 0.9, delay: 1.5, reverse: true },
          { edgeId: 'r2c', kind: 'ok', dur: 1.1, delay: 1.5, reverse: true },
          { edgeId: 'r3', kind: 'state', dur: 1.0, delay: 2.3 },
        ],
        hud: [
          { label: L('Bước', 'Path', '経路'), value: S('R1 → R2 → R3'), tone: 'ok' },
          { label: L('Pha 1', 'Phase 1', 'フェーズ1'), value: L('ID + score', 'IDs + scores', 'ID + スコア') },
          { label: L('Pha 2', 'Phase 2', 'フェーズ2'), value: L('chỉ 10 doc cuối', 'only the final 10 docs', '最終10件のみ'), tone: 'blue' },
        ],
      },
      // 4 — Where it breaks
      {
        activeNodes: ['coord', 'shard1', 'shard2', 'shard100'],
        dimNodes: ['client', 'docstore', 'primary', 'stream', 'indexer'],
        activeEdges: ['r2a', 'r2b', 'r2c'],
        dimEdges: ['r1', 'r3', 'w1', 'w2', 'w3'],
        spotlightIds: ['shard2'],
        toneOverrides: { shard2: 'red' },
        badgeOverrides: { shard2: BOTTLENECK },
        packets: [
          { edgeId: 'r2a', kind: 'ok', dur: 0.9, reverse: true },
          { edgeId: 'r2c', kind: 'ok', dur: 0.9, reverse: true },
          { edgeId: 'r2b', kind: 'fail', dur: 2.8, delay: 0.2, reverse: true },
        ],
        hud: [
          { label: L('1% call chậm', '1% slow calls', '1%の遅い呼出'), value: S('1 − 0.99^100 = 63%'), tone: 'fail' },
          { label: S('p99'), value: S('> 200 ms ↑'), tone: 'fail' },
        ],
      },
      // 5 — Scale fix
      {
        activeNodes: ['coord', 'shard1', 'shard2', 'shard100', 'docstore'],
        dimNodes: ['client', 'primary', 'stream', 'indexer'],
        activeEdges: ['r2a', 'r2b', 'r2c', 'r3'],
        dimEdges: ['r1', 'w1', 'w2', 'w3'],
        spotlightIds: ['coord', 'shard2'],
        toneOverrides: { coord: 'green', shard2: 'neutral' },
        badgeOverrides: {
          coord: SCALE_FIX,
          shard2: { text: L('backup → replica', 'backup → replica', 'バックアップ → レプリカ'), tone: 'green' },
        },
        packets: [
          { edgeId: 'r2a', kind: 'ok', dur: 0.9, reverse: true },
          { edgeId: 'r2c', kind: 'ok', dur: 0.9, reverse: true },
          { edgeId: 'r2b', kind: 'warn', dur: 0.9 },
          { edgeId: 'r2b', kind: 'ok', dur: 0.9, delay: 0.9, reverse: true },
          { edgeId: 'r3', kind: 'state', dur: 1.0, delay: 1.6 },
        ],
        hud: [
          { label: L('Lưu', 'Store', 'ストア'), value: S('Elasticsearch / Lucene') },
          { label: L('Khóa', 'Key', 'キー'), value: S('hash(doc_id)'), tone: 'blue' },
          { label: L('Ý tưởng', 'Idea', 'アイデア'), value: L('Scatter-gather + hedging', 'Scatter-gather + hedging', 'Scatter-gather + ヘッジ'), tone: 'ok' },
        ],
      },
    ],
    scenario: {
      labelNormal: L('Hedged request + deadline', 'Hedged requests + deadline', 'ヘッジ + デッドライン'),
      labelAlt: L('Chờ shard chậm nhất', 'Wait for the slowest shard', '最遅シャードを待つ'),
      altStepPatch: {
        2: {
          toneOverrides: { shard2: 'red' },
          badgeOverrides: { coord: { text: L('đang chờ shard 2…', 'waiting on shard 2…', 'シャード2待ち…'), tone: 'red' } },
          packets: [
            { edgeId: 'r1', kind: 'req', dur: 1.0 },
            { edgeId: 'r2a', kind: 'ok', dur: 1.0, delay: 0.4, reverse: true },
            { edgeId: 'r2c', kind: 'ok', dur: 1.0, delay: 0.4, reverse: true },
            { edgeId: 'r2b', kind: 'fail', dur: 3.0, delay: 0.4, reverse: true },
          ],
          hud: [{ label: S('p99'), value: S('> 200 ms ↑'), tone: 'fail' }],
        },
        4: {
          toneOverrides: { coord: 'primary', shard2: 'red' },
          badgeOverrides: {
            coord: { text: L('không deadline', 'no deadline', 'デッドラインなし'), tone: 'red' },
            shard2: BOTTLENECK,
          },
          activeEdges: ['r2a', 'r2b', 'r2c'],
          packets: [
            { edgeId: 'r2a', kind: 'ok', dur: 0.9, reverse: true },
            { edgeId: 'r2c', kind: 'ok', dur: 0.9, reverse: true },
            { edgeId: 'r2b', kind: 'fail', dur: 3.0, delay: 0.2, reverse: true },
          ],
          hud: [{ label: L('Query dính shard chậm', 'Queries hitting a slow shard', '遅いシャードに当たる率'), value: S('63%'), tone: 'fail' }],
        },
      },
    },
  },
};
