import type { LessonData } from '../../../types';

export const SD_LESSONS_M3: LessonData[] = [
  // ─────────────────────────────────────────────────────────────── SD-11
  {
    id: 'video-platform',
    num: 11,
    moduleId: 'video-search',
    ext: 'png',
    tag: {
      vi: '1M UPLOAD/NGÀY · 1 TỶ VIEW/NGÀY · START P95 < 2 s',
      en: '1M UPLOADS/DAY · 1B VIEWS/DAY · START P95 < 2 s',
      ja: '1日100万アップロード · 1日10億再生 · 再生開始 P95 < 2 s',
    },
    title: { vi: 'Nền tảng video kiểu YouTube', en: 'YouTube-Style Video Platform', ja: 'YouTube型動画プラットフォーム' },
    caption: {
      vi: 'Cắt mỗi video thành các chunk để hàng trăm worker cùng transcode một lúc.',
      en: 'Cut each video into chunks so hundreds of workers can transcode it at once.',
      ja: '各動画をチャンクに切り分け、数百のワーカーが同時にトランスコードできるようにします。',
    },
    idea: {
      vi: 'Creator upload các part 5 MB thẳng vào raw store; một DAG scheduler cắt video tại keyframe và xếp hàng các job chunk × độ phân giải cho một pool transcoder, rồi bước merge ghi manifest HLS/DASH. Mẹo scale cốt lõi: mỗi chunk là một job idempotent, và bản 480p được xuất bản trước để người xem có thể xem trong lúc các job 1080p chậm hơn vẫn đang chạy.',
      en: 'Creators upload 5 MB parts straight into a raw store; a DAG scheduler splits the video at keyframes and queues chunk × rendition jobs for a transcoder pool, then a merge step writes HLS/DASH manifests. The core trick: every chunk is an idempotent job, and 480p is published first so viewers can watch while the slower 1080p jobs still run.',
      ja: 'クリエイターは5MBのパートを直接raw storeへアップロードし、DAGスケジューラがキーフレームで動画を分割して「チャンク × 画質」のジョブをトランスコーダプールに積み、最後にmergeがHLS/DASHのマニフェストを書きます。核心は、各チャンクを冪等なジョブにすること、そして480pを先に公開し、遅い1080pジョブの完了を待たずに視聴可能にすることです。',
    },
    points: [
      {
        title: { vi: 'Lưới job: chunk × độ phân giải.', en: 'The job grid: chunk × rendition.', ja: 'ジョブグリッド：チャンク × 画質。' },
        detail: {
          vi: '4 chunk × 3 kích thước = 12 job độc lập. Worker chết thì chỉ làm lại một ô, không phải cả bộ phim.',
          en: '4 chunks × 3 sizes = 12 independent jobs. If a worker dies, you redo one cell, not the whole film.',
          ja: '4チャンク × 3サイズ = 12の独立ジョブ。ワーカーが落ちてもやり直すのは1セルだけで、動画全体ではありません。',
        },
      },
      {
        title: { vi: 'API không bao giờ giữ file.', en: 'The API never holds the file.', ja: 'APIはファイルを抱えない。' },
        detail: {
          vi: 'Upload nối tiếp được bằng các part 5 MB có chữ ký, đi thẳng vào raw store. Rớt mạng thì upload tiếp, không làm lại từ đầu.',
          en: 'Resumable uploads send signed 5 MB parts straight to the raw store. A dropped link resumes instead of restarting.',
          ja: '署名付き5MBパートによる再開可能アップロードで、raw storeへ直接送ります。回線が切れても最初からやり直す必要はありません。',
        },
      },
      {
        title: { vi: 'Egress mới là hóa đơn lớn.', en: 'Egress is the big bill.', ja: '本当のコストはegress。' },
        detail: {
          vi: '13,9 Tb/s trung bình, đỉnh 41,7 Tb/s. Lượt xem lệch mạnh nên giữ video phổ biến ở edge, phần đuôi dài phục vụ từ origin.',
          en: '13.9 Tb/s on average, 41.7 Tb/s at peak. Views are skewed, so popular videos stay at the edge and the long tail comes from origin.',
          ja: '平均13.9 Tb/s、ピーク41.7 Tb/s。再生数は偏るので、人気動画はエッジに置き、ロングテールはオリジンから配信します。',
        },
      },
    ],
    resources: [
      { title: 'HTTP Live Streaming (HLS)', source: 'Apple Developer', url: 'https://developer.apple.com/streaming/' },
      { title: 'Adaptive bitrate streaming', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Adaptive_bitrate_streaming' },
      { title: 'Netflix Technology Blog', source: 'Netflix', url: 'https://netflixtechblog.com/' },
    ],
    paper: 'Encoding, Fast and Slow: Low-Latency Video Processing Using Thousands of Tiny Threads (ExCamera), Fouladi et al. (NSDI 2017)',
    paperUrl: 'https://www.usenix.org/conference/nsdi17/technical-sessions/presentation/fouladi',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Lưu trữ tính bằng PB, băng thông tính bằng Tb/s',
          en: 'Storage in petabytes, bandwidth in terabits',
          ja: 'ストレージはPB、帯域はTb/s単位',
        },
        body: [
          {
            vi: '1M upload/ngày × 500 MB = **500 TB raw mỗi ngày**. Sau khi thêm các bản transcode, mỗi video ~750 MB → `1M × 365 × 750 MB` ≈ **274 PB/năm**. Mỗi video ~100 chunk × 5 rendition → **5,79K chunk job/s**.',
            en: '1M uploads/day × 500 MB = **500 TB of raw video per day**. With renditions added, ~750 MB per video → `1M × 365 × 750 MB` ≈ **274 PB/year**. About 100 chunks × 5 renditions per video → **5.79K chunk jobs/s**.',
            ja: '1日100万本 × 500MB = **1日500TBの生データ**。各画質を加えると1本約750MB → `1M × 365 × 750 MB` ≈ **年274PB**。1本あたり約100チャンク × 5画質で **5.79Kチャンクジョブ/秒** です。',
          },
          {
            vi: 'Phía xem: `1B × 300 s × 4 Mb ÷ 86.400` ≈ **13,9 Tb/s trung bình**, đỉnh ×3 là **41,7 Tb/s**. Không origin nào chịu nổi — CDN là bắt buộc.',
            en: 'Watch side: `1B × 300 s × 4 Mb ÷ 86,400` ≈ **13.9 Tb/s on average**, and a 3× peak is **41.7 Tb/s**. No origin survives that — a CDN is mandatory.',
            ja: '視聴側：`1B × 300 s × 4 Mb ÷ 86,400` ≈ **平均13.9 Tb/s**、ピーク3倍で **41.7 Tb/s**。どのオリジンも耐えられないため、CDNは必須です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Hai con số định hình thiết kế', en: 'Two numbers shape the design', ja: '設計を決める2つの数字' },
          body: {
            vi: 'Số job/s quyết định pool transcoder; Tb/s egress quyết định CDN. Mọi thứ khác chỉ là chi tiết.',
            en: 'Jobs per second size the transcoder pool; egress in Tb/s sizes the CDN. Everything else is detail.',
            ja: 'ジョブ/秒がトランスコーダプールを、egressのTb/sがCDNを決めます。それ以外は細部です。',
          },
        },
      },
      {
        label: { vi: 'Upload', en: 'Upload path', ja: 'アップロード' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Upload theo part, rồi transcode song song theo chunk',
          en: 'Upload in parts, then transcode chunks in parallel',
          ja: 'パートでアップロードし、チャンクを並列にトランスコード',
        },
        body: [
          {
            vi: '**W1** App của creator upload các part 5 MB nên rớt mạng vẫn upload tiếp được. **W2** Part đổ vào raw store — API không bao giờ giữ file. **W3** Scheduler cắt video và xếp hàng các job chunk × kích thước. **W4** Worker encode chunk song song; bước merge ghi manifest.',
            en: '**W1** The creator\'s app uploads 5 MB parts, so a dropped link can resume. **W2** Parts land in the raw store — the API never holds the file. **W3** The scheduler splits the video and queues chunk × size jobs. **W4** Workers encode chunks in parallel; a merge step writes the manifests.',
            ja: '**W1** クリエイターのアプリは5MBパートでアップロードするので、回線が切れても再開できます。**W2** パートはraw storeへ——APIはファイルを抱えません。**W3** スケジューラが動画を分割し「チャンク × サイズ」のジョブを積みます。**W4** ワーカーが並列にエンコードし、mergeがマニフェストを書きます。',
          },
          {
            vi: 'Trạng thái nằm trong `jobs(video_id, chunk_no, rendition, state)` với khóa chính ghép cả ba cột; segment ghi ra `seg/{video_id}/1080p/00042.m4s`, kèm `master.m3u8`. Xong thì `videos.status` chuyển `uploading → ready`.',
            en: 'State lives in `jobs(video_id, chunk_no, rendition, state)` with all three columns as the primary key; segments go to `seg/{video_id}/1080p/00042.m4s` plus a `master.m3u8`. When done, `videos.status` flips `uploading → ready`.',
            ja: '状態は3列を複合主キーとする `jobs(video_id, chunk_no, rendition, state)` に持ち、セグメントは `seg/{video_id}/1080p/00042.m4s` と `master.m3u8` に書き出します。完了すると `videos.status` が `uploading → ready` に変わります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Xuất bản 480p trước. Người xem có thể xem ngay trong khi các job 1080p chậm hơn vẫn đang chạy.',
            en: 'Publish 480p first. Viewers can watch while the slower 1080p jobs still run.',
            ja: '480pを先に公開する。遅い1080pジョブが走っている間も視聴者は再生できます。',
          },
        },
      },
      {
        label: { vi: 'Đường xem', en: 'Watch path', ja: '視聴経路' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Player đọc manifest, CDN phục vụ segment ngắn',
          en: 'The player reads a manifest; the CDN serves short segments',
          ja: 'プレイヤーはマニフェストを読み、CDNが短いセグメントを返す',
        },
        body: [
          {
            vi: '**R1** Player tải manifest, trong đó liệt kê mọi chất lượng. **R2** Nó tải các segment ngắn và đổi chất lượng theo băng thông (adaptive bitrate). **R3** Nếu miss, CDN kéo segment từ segment store.',
            en: '**R1** The player loads the manifest, which lists every quality. **R2** It fetches short segments and switches quality with bandwidth (adaptive bitrate). **R3** On a miss, the CDN pulls the segment from the segment store.',
            ja: '**R1** プレイヤーは全画質を列挙したマニフェストを読み込みます。**R2** 短いセグメントを取得し、帯域に応じて画質を切り替えます（アダプティブビットレート）。**R3** ミス時はCDNがsegment storeから取得します。',
          },
          {
            vi: 'Segment ngắn giúp video bắt đầu dưới **2 s p95** và đổi chất lượng mượt. Bật nút **tình huống** để xem chuyện gì xảy ra khi một worker ôm cả video: segment chưa tồn tại, người xem phải chờ hàng giờ.',
            en: 'Short segments keep start time under **2 s p95** and make quality switches smooth. Flip the **scenario** toggle to see one worker holding a whole video: segments do not exist yet, and viewers wait for hours.',
            ja: '短いセグメントにより再生開始を **P95 2秒未満** に抑え、画質切替も滑らかになります。**シナリオ** 切替で、1ワーカーが動画全体を抱える場合を確認できます——セグメントがまだ無く、視聴者は何時間も待たされます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'HLS + DASH từ cùng segment', en: 'HLS + DASH from the same segments', ja: '同じセグメントでHLS + DASH' },
          body: {
            vi: 'Segment fMP4 (`.m4s`) dùng được cho cả HLS lẫn DASH, nên chỉ lưu một bản cho mỗi rendition.',
            en: 'fMP4 segments (`.m4s`) work for both HLS and DASH, so you store one copy per rendition.',
            ja: 'fMP4セグメント（`.m4s`）はHLSとDASHの両方で使えるため、画質ごとに1コピーだけ保存すれば済みます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một worker ôm trọn một video',
          en: 'One worker takes one whole video',
          ja: '1つのワーカーが動画1本を丸ごと担当する',
        },
        body: [
          {
            vi: 'Nếu mỗi worker nhận **cả một video**, một upload 3 giờ chặn worker đó hàng giờ liền, trong khi hàng trăm worker khác ngồi chơi.',
            en: 'If each worker takes **a whole video**, a 3-hour upload blocks that worker for hours while hundreds of others sit idle.',
            ja: '各ワーカーが **動画1本を丸ごと** 担当すると、3時間の動画はそのワーカーを何時間も占有し、他の数百台は遊んだままです。',
          },
          {
            vi: 'Tệ hơn: **crash ở 95%** nghĩa là làm lại từ 0. Thời gian đến lúc "ready" vừa dài vừa không đoán được.',
            en: 'Worse: **a crash at 95%** starts from zero. Time-to-ready becomes both long and unpredictable.',
            ja: 'さらに **95%でクラッシュ** すればゼロからやり直し。公開までの時間は長く、しかも予測できなくなります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đơn vị công việc quá lớn', en: 'The unit of work is too big', ja: '作業単位が大きすぎる' },
          body: {
            vi: 'Thêm worker không giúp gì khi một job duy nhất đã dài 3 giờ. Phải làm job nhỏ lại.',
            en: 'More workers do not help when a single job is 3 hours long. Make the job smaller.',
            ja: '1ジョブが3時間なら、ワーカーを増やしても効果はありません。ジョブを小さくすることです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Cắt tại keyframe, mỗi chunk là một job idempotent',
          en: 'Split at keyframes; every chunk is an idempotent job',
          ja: 'キーフレームで分割し、各チャンクを冪等ジョブに',
        },
        body: [
          {
            vi: 'Cắt tại **keyframe** để mỗi chunk tự decode được, biến mỗi chunk thành **job idempotent**. Scale worker theo **độ sâu queue**, và chỉ retry đúng chunk bị lỗi.',
            en: 'Split at **keyframes** so each chunk decodes on its own, and make each chunk an **idempotent job**. Scale workers on **queue depth**, and retry only the failed chunk.',
            ja: '各チャンクが単独でデコードできるよう **キーフレーム** で分割し、各チャンクを **冪等なジョブ** にします。ワーカーは **キュー長** でスケールし、失敗したチャンクだけをリトライします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *giảm hóa đơn CDN thế nào?* Lượt xem lệch mạnh: giữ video phổ biến ở edge, phục vụ phần đuôi dài từ origin, và dùng codec mới hơn cho các video top.',
            en: 'Follow-up: *how do you cut the CDN bill?* Views are skewed: keep popular videos at the edge, serve the long tail from origin, and use newer codecs for the top videos.',
            ja: '追加質問：*CDNのコストをどう下げる？* 再生数は偏ります。人気動画はエッジに置き、ロングテールはオリジンから配信し、上位の動画には新しいコーデックを使います。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: S3 + SQL shard · Khóa: `video_id` · Ý tưởng: DAG transcode theo chunk.',
            en: 'Store: S3 + sharded SQL · Key: `video_id` · Idea: chunked transcode DAG.',
            ja: 'ストア：S3 + シャードSQL・キー：`video_id`・アイデア：チャンク単位のトランスコードDAG。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao nên cắt video tại keyframe thành các job chunk idempotent?',
        en: 'Why split videos at keyframes into idempotent chunk jobs?',
        ja: 'なぜ動画をキーフレームで冪等なチャンクジョブに分割するのですか？',
      },
      options: [
        {
          vi: 'Để file gốc nhỏ hơn 500 MB.',
          en: 'To keep the original file under 500 MB.',
          ja: '元ファイルを500MB未満に抑えるため。',
        },
        {
          vi: 'Để CDN không bao giờ miss.',
          en: 'So the CDN never misses.',
          ja: 'CDNが決してミスしないようにするため。',
        },
        {
          vi: 'Để hàng trăm worker encode song song, và crash chỉ phải làm lại một chunk.',
          en: 'So hundreds of workers encode in parallel, and a crash redoes only one chunk.',
          ja: '数百のワーカーが並列にエンコードでき、クラッシュしても1チャンクだけやり直せばよいため。',
        },
        {
          vi: 'Để không cần manifest nữa.',
          en: 'So a manifest is no longer needed.',
          ja: 'マニフェストが不要になるため。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Mỗi chunk tự decode được nên là một job độc lập: pool worker chạy chúng song song, và retry chỉ chạm đúng ô lỗi thay vì cả video 3 giờ.',
        en: 'Each chunk decodes on its own, so it is an independent job: the pool runs them in parallel, and a retry touches only the failed cell instead of a 3-hour video.',
        ja: '各チャンクは単独でデコードできる独立ジョブなので、プールが並列に処理でき、リトライも3時間の動画全体ではなく失敗したセルだけで済みます。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── SD-12
  {
    id: 'live-streaming',
    num: 12,
    moduleId: 'video-search',
    ext: 'png',
    tag: {
      vi: '5M NGƯỜI XEM LIVE · 50K STREAM · TRỄ ~6 s',
      en: '5M LIVE VIEWERS · 50K STREAMS · DELAY ~6 s',
      ja: 'ライブ視聴500万 · 5万配信 · 遅延 約6 s',
    },
    title: { vi: 'Live + chat kiểu Twitch', en: 'Twitch-Style Live + Chat', ja: 'Twitch型ライブ + チャット' },
    caption: {
      vi: 'Video fan-out qua CDN. Chat fan-out qua các phòng đã shard.',
      en: 'Video fans out through a CDN. Chat fans out through sharded rooms.',
      ja: '映像はCDNでファンアウトし、チャットはシャード化したルームでファンアウトします。',
    },
    idea: {
      vi: 'Streamer đẩy một luồng RTMP tới ingest gần nhất; transcoder tạo 4 chất lượng thành segment 2 s, và CDN edge gộp các miss để origin chỉ thấy một request mỗi segment. Chat chạy trên WebSocket riêng: phòng lớn được chia thành 100 shard 5K người, và mỗi shard chỉ gửi một mẫu ~20 tin/s — cắt fan-out từ 2,5 tỷ xuống 10 triệu lượt gửi mỗi giây.',
      en: 'The streamer pushes one RTMP feed to the nearest ingest; a transcoder makes 4 qualities as 2 s segments, and CDN edges collapse misses so the origin sees one request per segment. Chat runs on its own WebSocket: big rooms split into 100 shards of 5K viewers, and each shard sends only a ~20 msg/s sample — cutting fan-out from 2.5B to 10M sends a second.',
      ja: '配信者は1本のRTMPを最寄りのingestへ送り、トランスコーダが4画質の2秒セグメントを作り、CDNエッジがミスを集約してオリジンにはセグメントごと1リクエストしか届きません。チャットは別のWebSocketで、大きなルームを5K人×100シャードに分け、各シャードは約20 msg/sのサンプルだけを送ります——ファンアウトは毎秒25億から1,000万に減ります。',
    },
    points: [
      {
        title: { vi: 'Trễ 6 s là do buffer.', en: 'The 6 s delay is the buffer.', ja: '6秒の遅延はバッファ由来。' },
        detail: {
          vi: 'Player giữ 3 segment × 2 s trước khi phát. Muốn dưới 2 s thì cần LL-HLS với partial segment, hoặc WebRTC.',
          en: 'The player buffers 3 × 2 s segments before playing. To get under 2 s you need LL-HLS with partial segments, or WebRTC.',
          ja: 'プレイヤーは再生前に2秒セグメントを3つ溜めます。2秒未満にするには部分セグメント付きLL-HLSかWebRTCが必要です。',
        },
      },
      {
        title: { vi: 'Edge gộp miss.', en: 'Edges collapse misses.', ja: 'エッジがミスを集約する。' },
        detail: {
          vi: 'Mỗi edge chỉ hỏi origin một lần cho mỗi segment, thay mặt mọi người xem của nó. Playlist TTL 1 s, segment TTL 60 s.',
          en: 'Each edge asks the origin once per segment on behalf of all its viewers. Playlist TTL 1 s, segment TTL 60 s.',
          ja: '各エッジは自分の全視聴者を代表して、セグメントごとに1回だけオリジンに問い合わせます。プレイリストTTL 1秒、セグメントTTL 60秒。',
        },
      },
      {
        title: { vi: 'Không ai đọc nổi 5.000 tin/s.', en: 'Nobody reads 5,000 messages a second.', ja: '毎秒5,000件は誰も読めない。' },
        detail: {
          vi: 'Gửi cho mỗi người một mẫu ~20 tin/s, nhưng vẫn lưu đủ mọi tin vào log để replay và kiểm duyệt.',
          en: 'Send each viewer a ~20 msg/s sample, but keep every message in the log for replay and moderation.',
          ja: '各視聴者には約20 msg/sのサンプルを送り、全メッセージはリプレイとモデレーションのためにログへ残します。',
        },
      },
    ],
    resources: [
      { title: 'HTTP Live Streaming (HLS)', source: 'Apple Developer', url: 'https://developer.apple.com/streaming/' },
      { title: 'Real-Time Messaging Protocol', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Real-Time_Messaging_Protocol' },
      { title: 'WebRTC', source: 'webrtc.org', url: 'https://webrtc.org/' },
    ],
    paper: 'Cassandra: A Decentralized Structured Storage System, Lakshman & Malik (LADIS 2009)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/1773912.1773922',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Video là bài toán băng thông, chat là bài toán fan-out',
          en: 'Video is a bandwidth problem, chat is a fan-out problem',
          ja: '映像は帯域の問題、チャットはファンアウトの問題',
        },
        body: [
          {
            vi: '5M người xem × 4 Mb = **20 Tb/s egress**. Ingest nhỏ hơn nhiều: 50K stream × 6 Mb = **300 Gb/s**. Giữ DVR cả ngày: `300 Gb ÷ 8 × 86.400` ≈ **3,24 PB/ngày**.',
            en: '5M viewers × 4 Mb = **20 Tb/s of egress**. Ingest is far smaller: 50K streams × 6 Mb = **300 Gb/s**. Keeping a day of DVR: `300 Gb ÷ 8 × 86,400` ≈ **3.24 PB/day**.',
            ja: '視聴者500万 × 4Mb = **egress 20 Tb/s**。ingestははるかに小さく、5万配信 × 6Mb = **300 Gb/s**。1日分のDVRは `300 Gb ÷ 8 × 86,400` ≈ **1日3.24PB** です。',
          },
          {
            vi: 'Chat mới đáng sợ: một phòng 500K người với 5K tin/s, gửi hết cho mọi người là `5K × 500K` = **2,5 tỷ lượt gửi/s**. Lấy mẫu 20 tin/s chỉ còn **10M/s**.',
            en: 'Chat is the scary part: a 500K-viewer room at 5K msg/s, sent to everyone, is `5K × 500K` = **2.5B sends/s**. Sampling to 20 msg/s brings it to **10M/s**.',
            ja: '怖いのはチャットです。50万人のルームで5K msg/sを全員に送ると `5K × 500K` = **毎秒25億送信**。20 msg/sにサンプリングすれば **毎秒1,000万** になります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Hai đường tách biệt', en: 'Two separate paths', ja: '2つの独立した経路' },
          body: {
            vi: 'Video và chat có hình dạng tải khác nhau hoàn toàn — thiết kế và scale chúng riêng.',
            en: 'Video and chat have completely different load shapes — design and scale them separately.',
            ja: '映像とチャットは負荷の形がまったく違います——別々に設計しスケールします。',
          },
        },
      },
      {
        label: { vi: 'Video', en: 'Video path', ja: '映像経路' },
        badge: { vi: 'W1 → W3 · R1 → R2', en: 'W1 → W3 · R1 → R2', ja: 'W1 → W3 · R1 → R2' },
        badgeTone: 'blue',
        title: {
          vi: 'Một luồng vào, hàng triệu luồng ra qua CDN',
          en: 'One feed in, millions out through the CDN',
          ja: '1本の入力を、CDN経由で数百万へ',
        },
        body: [
          {
            vi: '**W1** Streamer gửi một luồng 6 Mb/s tới ingest gần nhất. **W2** Transcoder tạo 4 chất lượng theo thời gian thực. **W3** Nó ghi segment 2 s và cập nhật playlist `live/{channel}/720p/index.m3u8`.',
            en: '**W1** The streamer sends one 6 Mb/s feed to the nearest ingest. **W2** A transcoder makes 4 qualities in real time. **W3** It writes a 2 s segment and updates the playlist `live/{channel}/720p/index.m3u8`.',
            ja: '**W1** 配信者は6 Mb/sの1本を最寄りのingestへ送ります。**W2** トランスコーダがリアルタイムで4画質を作ります。**W3** 2秒セグメントを書き、プレイリスト `live/{channel}/720p/index.m3u8` を更新します。',
          },
          {
            vi: '**R1** Player poll playlist và kéo segment từ CDN. **R2** Edge hỏi origin **một lần cho mỗi segment**, cho mọi người xem của nó. Player giữ 3 × 2 s segment trong buffer — đó là lý do live chạy chậm ~6 s.',
            en: '**R1** Players poll the playlist and pull segments from the CDN. **R2** The edge asks the origin **once per segment**, for all its viewers. The player buffers 3 × 2 s segments — which is why live runs ~6 s behind.',
            ja: '**R1** プレイヤーはプレイリストをポーリングし、CDNからセグメントを取得します。**R2** エッジは全視聴者分を **セグメントごとに1回だけ** オリジンへ問い合わせます。プレイヤーは2秒×3セグメントを溜めるので、ライブは約6秒遅れます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'TTL theo loại object', en: 'TTL per object type', ja: 'オブジェクト種別ごとのTTL' },
          body: {
            vi: 'Playlist đổi mỗi 2 s nên TTL 1 s; segment không bao giờ đổi nên TTL 60 s là an toàn.',
            en: 'The playlist changes every 2 s, so TTL 1 s; segments never change, so a 60 s TTL is safe.',
            ja: 'プレイリストは2秒ごとに変わるのでTTL 1秒、セグメントは不変なのでTTL 60秒で安全です。',
          },
        },
      },
      {
        label: { vi: 'Chat', en: 'Chat path', ja: 'チャット' },
        badge: { vi: 'C1 → C3', en: 'C1 → C3', ja: 'C1 → C3' },
        badgeTone: 'green',
        title: {
          vi: 'Chat có WebSocket riêng và fan-out có lấy mẫu',
          en: 'Chat gets its own WebSocket and a sampled fan-out',
          ja: 'チャットは専用WebSocketとサンプリング配信',
        },
        body: [
          {
            vi: '**C1** Chat dùng WebSocket riêng, tách khỏi video. **C2** Tin nhắn đi qua ban, slow mode (`SET slow:{channel}:{user} NX EX 3`) và luật chống spam. **C3** Room shard gửi cho mỗi người một mẫu đọc được.',
            en: '**C1** Chat uses its own WebSocket, apart from video. **C2** Messages pass bans, slow mode (`SET slow:{channel}:{user} NX EX 3`) and spam rules. **C3** Room shards send each viewer a readable sample.',
            ja: '**C1** チャットは映像とは別の専用WebSocketを使います。**C2** メッセージはBAN、スローモード（`SET slow:{channel}:{user} NX EX 3`）、スパムルールを通過します。**C3** ルームシャードが各視聴者に読める量のサンプルを送ります。',
          },
          {
            vi: 'Mọi tin vẫn được ghi vào `chat_log` partition theo `(channel_id, bucket_hour)` để replay và kiểm duyệt. Bật nút **tình huống** để xem fan-out đầy đủ tới phòng 500K.',
            en: 'Every message still goes to `chat_log`, partitioned by `(channel_id, bucket_hour)`, for replay and moderation. Flip the **scenario** toggle to see full fan-out to a 500K room.',
            ja: '全メッセージは `(channel_id, bucket_hour)` でパーティションした `chat_log` に記録され、リプレイとモデレーションに使います。**シナリオ** 切替で50万人ルームへの全件配信を確認できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Không ai đọc nổi 5.000 tin/s. Lấy mẫu còn 20 cắt fan-out từ 2,5 tỷ xuống 10 triệu mỗi giây.',
            en: 'Nobody can read 5,000 messages a second. Sampling to 20 cuts fan-out from 2.5B to 10M a second.',
            ja: '毎秒5,000件は誰も読めません。20件にサンプリングすれば、ファンアウトは毎秒25億から1,000万に減ります。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Streamer 500K người lên sóng, gateway sập',
          en: 'A 500K-viewer streamer goes live and the gateways fall over',
          ja: '50万人の配信者が始めると、ゲートウェイが倒れる',
        },
        body: [
          {
            vi: 'Một streamer với **500K người xem** lên sóng. Fan-out chat đầy đủ nghĩa là **hàng tỷ lượt gửi mỗi giây** dồn vào chat gateway.',
            en: 'A streamer with **500K viewers** goes live. Full chat fan-out means **billions of sends a second** landing on the chat gateways.',
            ja: '**視聴者50万人** の配信者が配信を始めます。チャットを全件配信すると、**毎秒数十億の送信** がチャットゲートウェイに押し寄せます。',
          },
          {
            vi: 'Video vẫn ổn vì CDN đã gộp miss — chính chat mới là thứ làm **gateway sập**, và kéo theo kết nối WebSocket của mọi phòng khác trên cùng máy.',
            en: 'Video is fine because the CDN collapses misses — it is chat that makes **the gateways fall over**, taking down WebSockets for every other room on the same boxes.',
            ja: '映像はCDNがミスを集約するので問題ありません——**ゲートウェイを倒す** のはチャットで、同じマシン上の他のルームのWebSocketも巻き添えになります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Fan-out tỷ lệ N × M', en: 'Fan-out grows N × M', ja: 'ファンアウトは N × M で増える' },
          body: {
            vi: 'Số tin tăng theo số người, và số người nhận cũng tăng theo số người — chi phí tăng theo bình phương.',
            en: 'Messages grow with viewers, and recipients grow with viewers too — the cost grows quadratically.',
            ja: 'メッセージ数も受信者数も視聴者数に比例して増えるため、コストは二乗で増えます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: '100 shard 5K người + lấy mẫu',
          en: '100 shards of 5K viewers + sampling',
          ja: '5K人 × 100シャード + サンプリング',
        },
        body: [
          {
            vi: 'Chia phòng lớn thành **100 shard 5K người** trên pub/sub `room:{channel_id}:{shard}`. Lấy mẫu những gì mỗi shard gửi, và **luôn hiện tin của mod và streamer**.',
            en: 'Split big rooms into **100 shards of 5K viewers** on pub/sub `room:{channel_id}:{shard}`. Sample what each shard sends, and **always show mods and the streamer**.',
            ja: '大きなルームをpub/sub `room:{channel_id}:{shard}` 上の **5K人 × 100シャード** に分けます。各シャードの送信はサンプリングし、**モデレーターと配信者のメッセージは常に表示** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *làm sao xuống dưới 2 giây?* Low-latency HLS với partial segment đạt gần 2 s. Cho cuộc gọi hay đấu giá thì dùng **WebRTC**, nhưng tốn hơn cho mỗi người xem.',
            en: 'Follow-up: *how do you get under 2 seconds?* Low-latency HLS with partial segments gets near 2 s. For calls or auctions use **WebRTC**, which costs more per viewer.',
            ja: '追加質問：*2秒未満にするには？* 部分セグメント付きのLow-Latency HLSで2秒近くまで下げられます。通話やオークションには **WebRTC** を使いますが、視聴者あたりのコストは高くなります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: S3 origin + Cassandra · Khóa: `channel_id + shard` · Ý tưởng: video qua CDN, chat shard.',
            en: 'Store: S3 origin + Cassandra · Key: `channel_id + shard` · Idea: CDN video, sharded chat.',
            ja: 'ストア：S3オリジン + Cassandra・キー：`channel_id + shard`・アイデア：CDN映像 + シャードチャット。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Phòng chat 500K người nhận 5K tin/s. Cách nào giữ fan-out trong tầm kiểm soát?',
        en: 'A 500K-viewer room receives 5K msg/s. What keeps fan-out under control?',
        ja: '50万人のルームに5K msg/sが届きます。ファンアウトを抑える方法は？',
      },
      options: [
        {
          vi: 'Chia thành 100 shard 5K người và gửi mỗi người một mẫu ~20 tin/s, luôn giữ tin của mod/streamer.',
          en: 'Split into 100 shards of 5K viewers and send each viewer a ~20 msg/s sample, always keeping mods/streamer.',
          ja: '5K人×100シャードに分け、各視聴者に約20 msg/sのサンプルを送り、モデレーター/配信者のメッセージは常に残す。',
        },
        {
          vi: 'Đưa tin chat qua CDN cùng segment video.',
          en: 'Push chat messages through the CDN with the video segments.',
          ja: 'チャットを映像セグメントと一緒にCDNで配信する。',
        },
        {
          vi: 'Tăng TTL của playlist lên 60 s.',
          en: 'Raise the playlist TTL to 60 s.',
          ja: 'プレイリストのTTLを60秒に上げる。',
        },
        {
          vi: 'Ghi mọi tin vào Cassandra trước rồi để client poll.',
          en: 'Write every message to Cassandra first and let clients poll.',
          ja: '全メッセージをまずCassandraに書き、クライアントにポーリングさせる。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Sharding giới hạn mỗi shard ở 5K người, và lấy mẫu giảm từ 5K xuống 20 tin/s: `20 × 500K` = 10M lượt gửi/s thay vì 2,5 tỷ.',
        en: 'Sharding caps each shard at 5K viewers, and sampling drops 5K to 20 msg/s: `20 × 500K` = 10M sends/s instead of 2.5B.',
        ja: 'シャーディングで1シャード5K人に抑え、サンプリングで5Kを20 msg/sに減らします：`20 × 500K` = 毎秒1,000万送信（25億ではなく）。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── SD-13
  {
    id: 'autocomplete',
    num: 13,
    moduleId: 'video-search',
    ext: 'png',
    tag: {
      vi: '100M DAU × 40 LẦN GỌI · ĐỈNH 139K/s · P99 < 100 ms',
      en: '100M DAU × 40 CALLS · PEAK 139K/s · P99 < 100 ms',
      ja: 'DAU 1億 × 40回 · ピーク 139K/s · P99 < 100 ms',
    },
    title: { vi: 'Gợi ý tìm kiếm (autocomplete)', en: 'Search Autocomplete', ja: '検索オートコンプリート' },
    caption: {
      vi: 'Xếp hạng xong trước khi người dùng gõ. Một lần nhấn phím chỉ nên là một lần tra cứu.',
      en: 'Do the ranking before the user types. A keystroke should only be a lookup.',
      ja: 'ランキングはユーザーが入力する前に済ませる。キー入力は単なる参照であるべきです。',
    },
    idea: {
      vi: 'Một job offline mỗi giờ đếm các search đã hoàn tất (với decay 10%), rồi index builder ghi top 10 sẵn cho mọi prefix vào một version mới và lật một con trỏ. Lúc gõ, request được debounce 150 ms, phần lớn dừng ở edge cache, còn lại chỉ là một lần tra key `sug:{version}:{lang}:{prefix}` — không đi cây, không sort.',
      en: 'An hourly offline job counts finished searches (with 10% decay), then an index builder writes a ready-made top 10 for every prefix into a new version and flips one pointer. At type time, requests are debounced 150 ms, most stop at the edge cache, and the rest are a single lookup of `sug:{version}:{lang}:{prefix}` — no tree walk, no sort.',
      ja: '1時間ごとのオフラインジョブが完了した検索を集計し（10%減衰）、index builderが全プレフィックスのtop 10を新バージョンに書き出してポインタを1つ切り替えます。入力時は150msデバウンスし、大半はエッジキャッシュで止まり、残りは `sug:{version}:{lang}:{prefix}` の1キー参照だけ——木の探索もソートもありません。',
    },
    points: [
      {
        title: { vi: 'Lưu top 10 trên mỗi node.', en: 'Store the top 10 on each node.', ja: '各ノードにtop 10を保存。' },
        detail: {
          vi: 'Node "ca" đã chứa sẵn "cat videos", "car rental", "cabin". Một lần tra cứu, không duyệt cây con.',
          en: 'Node "ca" already holds "cat videos", "car rental", "cabin". One lookup, no subtree walk.',
          ja: 'ノード「ca」には「cat videos」「car rental」「cabin」が既に入っています。1回の参照で、部分木の探索は不要です。',
        },
      },
      {
        title: { vi: 'Log search, không log từng phím.', en: 'Log searches, not keystrokes.', ja: 'ログは検索単位、キー入力単位ではない。' },
        detail: {
          vi: 'Chỉ search đã hoàn tất mới vào log: 1 tỷ × 40 B = 40 GB/ngày. Điểm số: `old × 0.9 + count_this_hour`.',
          en: 'Only finished searches are logged: 1B × 40 B = 40 GB/day. Scores: `old × 0.9 + count_this_hour`.',
          ja: 'ログに入るのは完了した検索だけ：10億 × 40B = 1日40GB。スコアは `old × 0.9 + count_this_hour`。',
        },
      },
      {
        title: { vi: 'Prefix ngắn giống nhau cho mọi người.', en: 'Short prefixes are the same for everyone.', ja: '短いプレフィックスは全員共通。' },
        detail: {
          vi: 'Nên edge cache giữ được phần lớn (`Cache-Control: public, max-age=300`). Với 60% hit, origin chỉ còn 55,6K/s.',
          en: 'So the edge cache holds most of them (`Cache-Control: public, max-age=300`). At 60% hits, origin sees only 55.6K/s.',
          ja: 'そのためエッジキャッシュが大半を保持できます（`Cache-Control: public, max-age=300`）。ヒット率60%でオリジンは55.6K/秒だけです。',
        },
      },
    ],
    resources: [
      { title: 'Trie', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Trie' },
      { title: 'Cache-Control', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control' },
      { title: 'Redis Documentation', source: 'Redis', url: 'https://redis.io/docs/latest/' },
    ],
    paper: 'An Improved Data Stream Summary: The Count-Min Sketch and its Applications, Cormode & Muthukrishnan (J. Algorithms 2005)',
    paperUrl: 'https://doi.org/10.1016/j.jalgor.2003.12.001',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '139K request/s, mỗi cái dưới 100 ms',
          en: '139K requests/s, each under 100 ms',
          ja: '139Kリクエスト/秒、それぞれ100ms未満',
        },
        body: [
          {
            vi: '100M DAU × 40 lần gọi ÷ 86.400 ≈ **46,3K/s**, đỉnh ×3 là **139K/s**. Với 60% hit ở edge, origin chỉ nhận `139K × 40%` ≈ **55,6K/s**.',
            en: '100M DAU × 40 calls ÷ 86,400 ≈ **46.3K/s**, and a 3× peak is **139K/s**. With 60% edge hits, the origin sees only `139K × 40%` ≈ **55.6K/s**.',
            ja: 'DAU 1億 × 40回 ÷ 86,400 ≈ **46.3K/秒**、ピーク3倍で **139K/秒**。エッジヒット率60%なら、オリジンには `139K × 40%` ≈ **55.6K/秒** だけが届きます。',
          },
          {
            vi: 'Index nhỏ đến bất ngờ: 50M prefix × 10 gợi ý × 30 B ≈ **15 GB** — vừa trong RAM. Query log chỉ **40 GB/ngày**.',
            en: 'The index is surprisingly small: 50M prefixes × 10 suggestions × 30 B ≈ **15 GB** — it fits in RAM. The query log is just **40 GB/day**.',
            ja: 'インデックスは意外に小さく、5,000万プレフィックス × 10候補 × 30B ≈ **15GB**——メモリに収まります。クエリログは **1日40GB** だけです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: '15 GB nghĩa là: giữ trong RAM', en: '15 GB means: keep it in memory', ja: '15GBなら：メモリに置く' },
          body: {
            vi: 'Khi toàn bộ index vừa RAM, câu hỏi không còn là "lưu ở đâu" mà là "tính trước cái gì".',
            en: 'When the whole index fits in RAM, the question is no longer where to store it but what to precompute.',
            ja: 'インデックス全体がメモリに収まるなら、問題は「どこに置くか」ではなく「何を事前計算するか」です。',
          },
        },
      },
      {
        label: { vi: 'Đường build', en: 'Build path', ja: 'ビルド経路' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Đếm offline, build version mới, lật một con trỏ',
          en: 'Count offline, build a new version, flip one pointer',
          ja: 'オフラインで集計し、新バージョンを作り、ポインタを切り替える',
        },
        body: [
          {
            vi: '**W1** Mỗi search hoàn tất đi vào log — không phải từng phím. **W2** Job mỗi giờ cập nhật điểm: `score = old_score × 0.9 + count_this_hour`, số cũ phai 10%. **W3** Builder lọc qua blocklist, ghi version mới rồi lật `sug:current → 812`.',
            en: '**W1** Each finished search goes to a log — not each keystroke. **W2** An hourly job updates scores: `score = old_score × 0.9 + count_this_hour`, so old counts fade by 10%. **W3** The builder filters through the blocklist, writes a new version, then flips `sug:current → 812`.',
            ja: '**W1** ログに入るのは完了した検索で、キー入力ごとではありません。**W2** 毎時ジョブがスコアを更新：`score = old_score × 0.9 + count_this_hour`、古い件数は10%ずつ減衰。**W3** builderがblocklistで除外し、新バージョンを書いてから `sug:current → 812` を切り替えます。',
          },
          {
            vi: 'Lật con trỏ là nguyên tử: reader hoặc thấy toàn bộ version cũ, hoặc toàn bộ version mới — không bao giờ một index viết dở. Rollback chỉ là lật lại.',
            en: 'The pointer flip is atomic: readers see either the whole old version or the whole new one — never a half-written index. Rollback is just flipping back.',
            ja: 'ポインタの切り替えはアトミックです。読み手は旧バージョン全体か新バージョン全体のどちらかを見て、書きかけのインデックスは見ません。ロールバックは切り替え直すだけです。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Lưu top 10 trên mỗi prefix. Lần đọc là một lần tra key, không đi cây và không sort.',
            en: 'Store the top 10 on each prefix. The read is one key lookup, with no tree walk and no sort.',
            ja: '各プレフィックスにtop 10を保存する。読み取りは1キー参照で、木の探索もソートもありません。',
          },
        },
      },
      {
        label: { vi: 'Đường gõ', en: 'Type path', ja: '入力経路' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Debounce, edge cache, rồi một lần tra key',
          en: 'Debounce, edge cache, then one key lookup',
          ja: 'デバウンス、エッジキャッシュ、そして1キー参照',
        },
        body: [
          {
            vi: '**R1** Ô tìm kiếm chờ 150 ms rồi mới hỏi prefix "ca". **R2** Prefix ngắn giống nhau cho mọi người, nên edge giữ phần lớn. **R3** Nếu miss, một key trả về top 10 làm sẵn.',
            en: '**R1** The box waits 150 ms, then asks for the prefix "ca". **R2** Short prefixes are the same for all, so the edge has most. **R3** On a miss, one key returns the ready-made top 10.',
            ja: '**R1** 検索ボックスは150ms待ってからプレフィックス「ca」を問い合わせます。**R2** 短いプレフィックスは全員共通なので、エッジが大半を持っています。**R3** ミス時は1つのキーが作り置きのtop 10を返します。',
          },
          {
            vi: 'Suggest API không tính toán gì — nó chỉ tra cứu. Bật nút **tình huống** để xem phiên bản ngây thơ chạy `ORDER BY` trên mỗi lần nhấn phím.',
            en: 'The Suggest API computes nothing — it only looks up. Flip the **scenario** toggle to see the naive version running `ORDER BY` on every keystroke.',
            ja: 'Suggest APIは何も計算せず、参照するだけです。**シナリオ** 切替で、キー入力ごとに `ORDER BY` を実行する素朴な版を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Debounce là cache rẻ nhất', en: 'Debounce is the cheapest cache', ja: 'デバウンスは最も安いキャッシュ' },
          body: {
            vi: 'Chờ 150 ms bỏ qua các phím gõ nhanh liên tiếp — giảm request trước khi chúng rời trình duyệt.',
            en: 'Waiting 150 ms skips rapid keystrokes — cutting requests before they ever leave the browser.',
            ja: '150ms待つことで素早い連続入力をスキップし、ブラウザを出る前にリクエストを減らせます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: "ORDER BY count trên LIKE 'ca%' ở mỗi phím",
          en: "ORDER BY count over LIKE 'ca%' on each keystroke",
          ja: "キー入力ごとに LIKE 'ca%' を ORDER BY count",
        },
        body: [
          {
            vi: "Bản ngây thơ chạy `ORDER BY count` trên `LIKE 'ca%'` **mỗi lần nhấn phím**, thẳng vào bảng query counts.",
            en: "The naive version runs `ORDER BY count` over `LIKE 'ca%'` **on every keystroke**, straight against the query counts table.",
            ja: "素朴な版は **キー入力のたびに** query countsテーブルへ直接 `LIKE 'ca%'` の `ORDER BY count` を実行します。",
          },
          {
            vi: 'Prefix ngắn khớp **hàng triệu dòng**, và đó lại chính là prefix được gõ nhiều nhất — nên **query bận nhất cũng là query chậm nhất**.',
            en: 'Short prefixes match **millions of rows**, and they are also the most-typed prefixes — so **the busiest queries are the slowest**.',
            ja: '短いプレフィックスは **数百万行** に一致し、しかも最も多く入力されるプレフィックスです——つまり **最も多いクエリが最も遅い** のです。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Tải và chi phí cùng chiều', en: 'Load and cost point the same way', ja: '負荷とコストが同じ方向を向く' },
          body: {
            vi: 'Khi request phổ biến nhất cũng đắt nhất, thêm replica chỉ làm chậm cái chết.',
            en: 'When the most common request is also the most expensive, adding replicas only delays the outage.',
            ja: '最も多いリクエストが最も高コストなら、レプリカを増やしても障害を先延ばしするだけです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Tính trước top 10, phục vụ từ RAM',
          en: 'Precompute the top 10, serve from memory',
          ja: 'top 10を事前計算し、メモリから返す',
        },
        body: [
          {
            vi: '**Tính trước top 10 cho mỗi prefix** offline. Phục vụ từ RAM, cache prefix ngắn ở edge, và debounce phía client.',
            en: '**Precompute the top 10 for each prefix** offline. Serve from memory, cache short prefixes at the edge, and debounce the client.',
            ja: '**各プレフィックスのtop 10をオフラインで事前計算** します。メモリから返し、短いプレフィックスはエッジでキャッシュし、クライアント側でデバウンスします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *tin nóng hiện ra nhanh thế nào?* Một stream job nhỏ đếm **5 phút gần nhất** và trộn các từ top của nó vào. Index mỗi giờ giữ nguyên.',
            en: 'Follow-up: *how does breaking news show up fast?* A small stream job counts the **last 5 minutes** and merges its top terms in. The hourly index stays as it is.',
            ja: '追加質問：*速報をすぐ出すには？* 小さなストリームジョブが **直近5分** を集計し、その上位語をマージします。毎時のインデックスはそのままです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis + kho offline · Khóa: `prefix` · Ý tưởng: top-K tính trước.',
            en: 'Store: Redis + offline store · Key: `prefix` · Idea: precomputed top-K.',
            ja: 'ストア：Redis + オフラインストア・キー：`prefix`・アイデア：事前計算top-K。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao autocomplete lưu sẵn top 10 trên mỗi prefix thay vì tính khi người dùng gõ?',
        en: 'Why does autocomplete store a top 10 on every prefix instead of ranking at type time?',
        ja: 'なぜオートコンプリートは入力時にランキングせず、各プレフィックスにtop 10を保存するのですか？',
      },
      options: [
        {
          vi: 'Để không cần edge cache.',
          en: 'So no edge cache is needed.',
          ja: 'エッジキャッシュを不要にするため。',
        },
        {
          vi: 'Để gợi ý luôn được cập nhật theo từng giây.',
          en: 'So suggestions update every second.',
          ja: '候補を毎秒更新するため。',
        },
        {
          vi: 'Để log được từng lần nhấn phím.',
          en: 'So every keystroke can be logged.',
          ja: 'すべてのキー入力を記録できるようにするため。',
        },
        {
          vi: 'Vì prefix ngắn khớp hàng triệu dòng; tính sẵn biến mỗi phím thành một lần tra key, không sort.',
          en: 'Because short prefixes match millions of rows; precomputing turns each keystroke into one key lookup with no sort.',
          ja: '短いプレフィックスは数百万行に一致するため。事前計算すれば各キー入力はソートなしの1キー参照になります。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Xếp hạng tốn kém được làm một lần mỗi giờ offline; đường đọc nóng (139K/s) chỉ còn tra `sug:{version}:{lang}:{prefix}`.',
        en: 'The expensive ranking runs once an hour offline; the hot read path (139K/s) is just a lookup of `sug:{version}:{lang}:{prefix}`.',
        ja: '高コストなランキングは1時間に1回オフラインで行い、ホットな読み取り経路（139K/秒）は `sug:{version}:{lang}:{prefix}` の参照だけになります。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── SD-14
  {
    id: 'web-crawler',
    num: 14,
    moduleId: 'video-search',
    ext: 'png',
    tag: {
      vi: '1 TỶ TRANG/THÁNG · ĐỈNH 1,16K/s · 1 REQUEST/s MỖI HOST',
      en: '1B PAGES/MONTH · PEAK 1.16K/s · 1 REQUEST/s PER HOST',
      ja: '月10億ページ · ピーク 1.16K/s · ホスト毎 1リクエスト/s',
    },
    title: { vi: 'Web crawler', en: 'Web Crawler', ja: 'Webクローラー' },
    caption: {
      vi: 'Cái khó không phải là tải nhanh. Mà là giữ lịch sự và không bao giờ lặp vòng.',
      en: 'The hard part is not fetching fast. It is staying polite and never looping.',
      ja: '難しいのは速く取得することではありません。礼儀正しく、決してループしないことです。',
    },
    idea: {
      vi: 'URL frontier chọn URL theo độ ưu tiên và tuổi, đẩy vào một hàng đợi cho mỗi host; fetcher chỉ lấy một host khi đã tới giờ, rồi hash nội dung để bỏ bản trùng và hỏi Bloom filter trước khi đưa link mới về frontier. Mẹo scale cốt lõi: hash theo host để một worker sở hữu mỗi site — lịch sự chỉ còn là một bộ đếm giờ cục bộ, không phải lock phân tán.',
      en: 'The URL frontier picks URLs by priority and age into one queue per host; a fetcher takes a host only when it is due, then hashes the body to drop duplicates and asks a Bloom filter before feeding new links back. The core trick: hash by host so one worker owns each site — politeness becomes a local timer, not a distributed lock.',
      ja: 'URL frontierは優先度と経過時間でURLを選び、ホストごとのキューに入れます。fetcherは時間になったホストだけを取り、本文をハッシュして重複を落とし、新しいリンクはBloom filterで確認してからfrontierへ戻します。核心は、ホストでハッシュして1ワーカーが1サイトを担当すること——礼儀は分散ロックではなくローカルタイマーになります。',
    },
    points: [
      {
        title: { vi: 'Một số 0 chứng minh URL là mới.', en: 'A single 0 proves the URL is new.', ja: '1つの0がURLの新規性を証明する。' },
        detail: {
          vi: 'Ba bit 1 có thể là trùng hợp: 10 bit/URL cho ~1% báo nhầm. Báo nhầm chỉ tốn thêm một lần tra DB, không mất trang.',
          en: 'Three 1s can be a coincidence: 10 bits/URL gives ~1% false hits. A false hit costs one extra DB lookup, not a lost page.',
          ja: '3つの1は偶然かもしれません。10bit/URLで誤検知は約1%。誤検知のコストはDB参照1回で、ページを失うわけではありません。',
        },
      },
      {
        title: { vi: 'Mỗi host một hàng đợi.', en: 'One queue per host.', ja: 'ホストごとに1キュー。' },
        detail: {
          vi: 'Heap sắp theo `(next_allowed_at, host)`: fetcher chỉ lấy host đã tới lượt, và chậm lại hơn nữa khi host phản hồi chậm.',
          en: 'A heap ordered by `(next_allowed_at, host)`: fetchers take only hosts that are due, and slow down further when a host responds slowly.',
          ja: '`(next_allowed_at, host)` 順のヒープで、fetcherは時間になったホストだけを取り、応答が遅いホストではさらに間隔を空けます。',
        },
      },
      {
        title: { vi: 'Indexer không bao giờ đọc web trực tiếp.', en: 'The indexer never reads the live web.', ja: 'インデクサはライブWebを読まない。' },
        detail: {
          vi: 'Trang lưu theo nội dung tại `s3://pages/{sha256(body)}.gz`; indexer đọc theo batch, tách hẳn khỏi vòng crawl.',
          en: 'Pages are stored by content at `s3://pages/{sha256(body)}.gz`; the indexer reads them in batches, fully apart from the crawl loop.',
          ja: 'ページは内容で `s3://pages/{sha256(body)}.gz` に保存し、インデクサはクロールループとは完全に分離してバッチで読みます。',
        },
      },
    ],
    resources: [
      { title: 'RFC 9309: Robots Exclusion Protocol', source: 'RFC Editor', url: 'https://www.rfc-editor.org/rfc/rfc9309' },
      { title: 'Bloom filter', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bloom_filter' },
      { title: 'Common Crawl', source: 'commoncrawl.org', url: 'https://commoncrawl.org/' },
    ],
    paper: 'Space/Time Trade-offs in Hash Coding with Allowable Errors, Burton H. Bloom (CACM 1970)',
    paperUrl: 'https://doi.org/10.1145/362686.362692',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Tốc độ thì khiêm tốn; giới hạn thật là mỗi host',
          en: 'The rate is modest; the real limit is per host',
          ja: '全体レートは控えめ。本当の制約はホスト単位',
        },
        body: [
          {
            vi: '1 tỷ trang/tháng ÷ 30 ÷ 86.400 ≈ **386 fetch/s**, đỉnh ×3 là **1,16K/s**. Với ~500 KB mỗi trang: `386 × 500 KB × 8` ≈ **1,54 Gb/s**, và **500 TB raw/tháng**.',
            en: '1B pages/month ÷ 30 ÷ 86,400 ≈ **386 fetches/s**, and a 3× peak is **1.16K/s**. At ~500 KB per page: `386 × 500 KB × 8` ≈ **1.54 Gb/s**, and **500 TB raw/month**.',
            ja: '月10億ページ ÷ 30 ÷ 86,400 ≈ **386フェッチ/秒**、ピーク3倍で **1.16K/秒**。1ページ約500KBで `386 × 500 KB × 8` ≈ **1.54 Gb/s**、生データは **月500TB** です。',
          },
          {
            vi: 'Bloom filter cho 10 tỷ URL ở 10 bit/URL: `10B × 10 ÷ 8` = **12,5 GB** — vừa RAM. Nhưng mỗi host chỉ được **1 request/s**, và đó mới là ràng buộc định hình thiết kế.',
            en: 'A Bloom filter for 10B URLs at 10 bits/URL: `10B × 10 ÷ 8` = **12.5 GB** — fits in RAM. But each host allows only **1 request/s**, and that is the constraint that shapes the design.',
            ja: '100億URLのBloom filterは10bit/URLで `10B × 10 ÷ 8` = **12.5GB**——メモリに収まります。しかし各ホストは **1リクエスト/秒** まで。設計を決めるのはこの制約です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Throughput không phải vấn đề', en: 'Throughput is not the problem', ja: 'スループットは問題ではない' },
          body: {
            vi: '1,16K/s là nhỏ. Cái khó là phân bổ 1,16K/s đó lên hàng triệu host, mỗi host tối đa 1/s.',
            en: '1.16K/s is small. The hard part is spreading it across millions of hosts at most 1/s each.',
            ja: '1.16K/秒は小さい数字です。難しいのは、それを各1/秒以下で数百万ホストに分散させることです。',
          },
        },
      },
      {
        label: { vi: 'Vòng crawl', en: 'Crawl loop', ja: 'クロール' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Chọn URL, xếp theo host, fetch khi tới lượt',
          en: 'Pick URLs, queue by host, fetch when due',
          ja: 'URLを選び、ホスト別に並べ、時間が来たら取得',
        },
        body: [
          {
            vi: '**W1** Frontier chọn URL theo độ ưu tiên và tuổi. **W2** Mỗi host có một hàng đợi `hq:{host}`; fetcher chỉ lấy một host khi tới giờ. **W3** Fetch tuân theo `robots.txt`, có timeout và giới hạn kích thước.',
            en: '**W1** The frontier picks URLs by priority and age. **W2** Each host has one queue `hq:{host}`; a fetcher takes a host only when due. **W3** Fetch with `robots.txt` rules, a timeout and a size limit.',
            ja: '**W1** frontierは優先度と経過時間でURLを選びます。**W2** 各ホストに1つのキュー `hq:{host}` があり、fetcherは時間になったホストだけを取ります。**W3** `robots.txt` のルール、タイムアウト、サイズ上限を守って取得します。',
          },
          {
            vi: 'Lịch được giữ trong heap `(next_allowed_at, host)`: pop host sớm nhất, fetch một URL, rồi đẩy lại với `now + delay`. Bảng `urls` partition theo `host`, sort key `url_hash`, lưu `next_crawl_at` và `etag` để crawl lại có điều kiện.',
            en: 'The schedule lives in a heap of `(next_allowed_at, host)`: pop the earliest host, fetch one URL, push it back with `now + delay`. The `urls` table is partitioned by `host` with sort key `url_hash`, storing `next_crawl_at` and `etag` for conditional recrawls.',
            ja: 'スケジュールは `(next_allowed_at, host)` のヒープで管理します。最も早いホストを取り出して1URLを取得し、`now + delay` で戻します。`urls` テーブルは `host` でパーティション、ソートキーは `url_hash` で、条件付き再クロール用に `next_crawl_at` と `etag` を保存します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Hash theo host để một worker sở hữu mỗi site. Lịch sự khi đó là một bộ đếm giờ cục bộ, không phải lock phân tán.',
            en: 'Hash by host, so one worker owns each site. Politeness is then a local timer, not a distributed lock.',
            ja: 'ホストでハッシュし、1ワーカーが各サイトを担当する。礼儀は分散ロックではなく、ローカルタイマーになります。',
          },
        },
      },
      {
        label: { vi: 'Lọc trùng', en: 'Dedupe', ja: '重複排除' },
        badge: { vi: 'W4 → W5 · R1', en: 'W4 → W5 · R1', ja: 'W4 → W5 · R1' },
        badgeTone: 'green',
        title: {
          vi: 'Hash nội dung, hỏi Bloom filter, đừng bao giờ lặp',
          en: 'Hash the body, ask the Bloom filter, never loop',
          ja: '本文をハッシュし、Bloom filterに聞き、ループしない',
        },
        body: [
          {
            vi: '**W4** Hash nội dung: bản sao y hệt dừng ở đây, trang mới được lưu. **W5** Làm sạch mỗi link rồi hỏi Bloom filter xem nó có mới không. Chỉ URL **mới** quay về frontier; "có thể đã thấy" thì kiểm tra URL DB.',
            en: '**W4** Hash the body: exact copies stop here, new pages are stored. **W5** Clean each link, then ask the Bloom filter if it is new. Only **new** URLs go back to the frontier; "maybe seen" checks the URL DB.',
            ja: '**W4** 本文をハッシュ：完全な重複はここで止め、新しいページは保存します。**W5** 各リンクを正規化し、Bloom filterに新規か確認します。**新規** URLだけがfrontierへ戻り、「既知かも」はURL DBで確認します。',
          },
          {
            vi: '**R1** Indexer đọc trang đã lưu theo batch, không bao giờ đọc web trực tiếp. Bật nút **tình huống** để xem một hàng FIFO chung dồn 50K link của cùng một site.',
            en: '**R1** The indexer reads stored pages in batches, never the live web. Flip the **scenario** toggle to see one shared FIFO piling up 50K links from the same site.',
            ja: '**R1** インデクサは保存済みページをバッチで読み、ライブWebは読みません。**シナリオ** 切替で、共有FIFOに同一サイトの5万リンクが溜まる様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Bloom filter: 0 thì chắc chắn', en: 'Bloom filter: a 0 is certain', ja: 'Bloom filter：0は確実' },
          body: {
            vi: '`0 1 0` → chưa từng thấy, crawl ngay. `1 1 1` → có thể đã thấy, kiểm tra DB. Báo nhầm ~1% chỉ tốn một lần tra DB.',
            en: '`0 1 0` → never seen, crawl it. `1 1 1` → maybe seen, check the DB. A ~1% false hit costs one DB lookup.',
            ja: '`0 1 0` → 未見なのでクロール。`1 1 1` → 既知かもしれないのでDB確認。約1%の誤検知のコストはDB参照1回です。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một hàng FIFO chứa 50K link của cùng một site',
          en: 'One FIFO queue holds 50K links from the same site',
          ja: '1つのFIFOに同一サイトの5万リンク',
        },
        body: [
          {
            vi: 'Với **một hàng FIFO chung**, crawl một trang lớn sẽ đẩy **50K link của cùng một site** vào liền nhau.',
            en: 'With **one shared FIFO queue**, crawling one big page pushes **50K links from the same site** in a row.',
            ja: '**共有FIFOキュー1本** だと、大きなページを1つクロールしただけで **同一サイトの5万リンク** が連続して入ります。',
          },
          {
            vi: 'Mọi worker cùng đập vào site đó một lúc: bạn **bị chặn** (429, cấm IP) hoặc **làm sập site** — trong khi phần còn lại của web phải chờ.',
            en: 'Every worker hits that site at once: you **get blocked** (429s, IP bans) or **take it down** — while the rest of the web waits.',
            ja: '全ワーカーが同時にそのサイトを叩き、**ブロックされる**（429、IP BAN）か **サイトを落とす** ことになります——その間、他のWebは待たされます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Lock phân tán không phải lời giải', en: 'A distributed lock is not the answer', ja: '分散ロックは解決策ではない' },
          body: {
            vi: 'Khóa theo host trên mọi worker tạo thêm một hệ thống phải scale. Hãy để một worker sở hữu mỗi host.',
            en: 'A per-host lock across all workers is one more system to scale. Let one worker own each host instead.',
            ja: '全ワーカー間のホスト単位ロックは、スケールすべきシステムを1つ増やすだけです。1ワーカーに各ホストを担当させます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Mỗi host một hàng đợi + heap theo giờ được phép',
          en: 'One queue per host + a heap by next allowed time',
          ja: 'ホスト毎のキュー + 次の許可時刻のヒープ',
        },
        body: [
          {
            vi: '**Mỗi host một hàng đợi**, với **heap sắp theo thời điểm được phép kế tiếp**. Chậm lại hơn nữa khi host phản hồi chậm.',
            en: '**One queue per host**, with **a heap ordered by next allowed time**. Slow down further when a host responds slowly.',
            ja: '**ホストごとに1キュー**、そして **次の許可時刻順のヒープ**。応答が遅いホストではさらに間隔を空けます。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *thoát spider trap thế nào?* Giới hạn độ sâu, độ dài URL và số trang mỗi host. Bỏ session ID khỏi URL, và dừng khi gặp nhiều trang gần giống hệt nhau.',
            en: 'Follow-up: *how do you escape a spider trap?* Cap depth, URL length and pages per host. Drop session IDs from URLs, and stop on many near-identical pages.',
            ja: '追加質問：*スパイダートラップからどう抜ける？* 深さ、URL長、ホスト毎のページ数に上限を設けます。URLからセッションIDを除去し、ほぼ同一のページが多数続いたら停止します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: S3 + Cassandra · Khóa: `host` · Ý tưởng: hàng đợi lịch sự theo host.',
            en: 'Store: S3 + Cassandra · Key: `host` · Idea: per-host politeness queues.',
            ja: 'ストア：S3 + Cassandra・キー：`host`・アイデア：ホスト別の礼儀キュー。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Bloom filter trả lời "có thể đã thấy" cho một URL thật ra là mới. Chuyện gì xảy ra?',
        en: 'The Bloom filter says "maybe seen" for a URL that is actually new. What happens?',
        ja: 'Bloom filterが実際には新しいURLに「既知かも」と答えました。何が起きますか？',
      },
      options: [
        {
          vi: 'Trang bị mất vĩnh viễn.',
          en: 'The page is lost forever.',
          ja: 'ページは永久に失われる。',
        },
        {
          vi: 'Chỉ tốn thêm một lần tra URL DB, rồi URL vẫn được crawl.',
          en: 'It costs one extra URL DB lookup, and the URL still gets crawled.',
          ja: 'URL DBの参照が1回増えるだけで、URLはクロールされる。',
        },
        {
          vi: 'Crawler rơi vào vòng lặp vô hạn.',
          en: 'The crawler falls into an infinite loop.',
          ja: 'クローラーが無限ループに陥る。',
        },
        {
          vi: 'Bloom filter phải được build lại từ đầu.',
          en: 'The Bloom filter must be rebuilt from scratch.',
          ja: 'Bloom filterを最初から作り直す必要がある。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Bloom filter không bao giờ báo sai "chưa thấy", chỉ có thể báo nhầm "đã thấy" (~1% ở 10 bit/URL). Báo nhầm được xác nhận lại bằng URL DB.',
        en: 'A Bloom filter never gives a false "never seen", only a false "maybe seen" (~1% at 10 bits/URL). That case is confirmed against the URL DB.',
        ja: 'Bloom filterが誤って「未見」と答えることはなく、誤るのは「既知かも」だけです（10bit/URLで約1%）。その場合はURL DBで確認します。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────── SD-15
  {
    id: 'search-engine',
    num: 15,
    moduleId: 'video-search',
    ext: 'png',
    tag: {
      vi: '1 TỶ DOC · 500M QUERY/NGÀY · ĐỈNH 17,4K/s · P99 < 200 ms',
      en: '1B DOCS · 500M QUERIES/DAY · PEAK 17.4K/s · P99 < 200 ms',
      ja: '10億文書 · 1日5億クエリ · ピーク 17.4K/s · P99 < 200 ms',
    },
    title: { vi: 'Search engine toàn văn', en: 'Full-Text Search Engine', ja: '全文検索エンジン' },
    caption: {
      vi: 'Search tra theo từ, không theo dòng. Rồi nó trộn câu trả lời từ mọi shard.',
      en: 'Search looks up words, not rows. Then it merges answers from every shard.',
      ja: '検索は行ではなく単語を引きます。そして全シャードの答えをマージします。',
    },
    idea: {
      vi: 'Mỗi shard giữ một inverted index ánh xạ từ → danh sách doc; thay đổi từ primary DB chảy qua change stream tới indexer, ghi vào shard `hash(doc_id) % 100`. Coordinator scatter query tới cả 100 shard, gom top 10 của mỗi shard, và chỉ fetch tài liệu đầy đủ cho 10 kết quả cuối — gửi backup request tới replica khi một shard trễ.',
      en: 'Each shard holds an inverted index mapping words → doc lists; changes from the primary DB flow through a change stream to an indexer that writes to shard `hash(doc_id) % 100`. A coordinator scatters each query to all 100 shards, gathers each shard\'s top 10, and fetches full documents only for the final 10 — sending a backup request to a replica when a shard is late.',
      ja: '各シャードは単語 → 文書リストの転置インデックスを持ちます。primary DBの変更はchange stream経由でindexerに流れ、`hash(doc_id) % 100` のシャードに書かれます。coordinatorはクエリを100シャードすべてにscatterし、各シャードのtop 10を集め、最終10件だけ完全な文書を取得します——遅いシャードにはレプリカへバックアップリクエストを送ります。',
    },
    points: [
      {
        title: { vi: 'Từ trỏ tới doc.', en: 'Words point to docs.', ja: '単語が文書を指す。' },
        detail: {
          vi: '"car" → [1,3], "rental" → [2,3]; query "car AND rental" là phép giao [1,3] ∩ [2,3] = [3]. Sau đó BM25 chấm điểm.',
          en: '"car" → [1,3], "rental" → [2,3]; the query "car AND rental" is the intersection [1,3] ∩ [2,3] = [3]. BM25 then scores it.',
          ja: '「car」→ [1,3]、「rental」→ [2,3]。クエリ「car AND rental」は積集合 [1,3] ∩ [2,3] = [3]。その後BM25でスコアを付けます。',
        },
      },
      {
        title: { vi: 'Fetch hai pha.', en: 'Fetch in two phases.', ja: '2フェーズで取得。' },
        detail: {
          vi: 'Pha 1 chỉ lấy ID và điểm từ mọi shard; pha 2 chỉ lấy title và snippet cho 10 kết quả cuối cùng.',
          en: 'Phase 1 takes only IDs and scores from every shard; phase 2 fetches titles and snippets for the final 10 only.',
          ja: 'フェーズ1は全シャードからIDとスコアだけを取り、フェーズ2で最終10件のタイトルとスニペットだけを取得します。',
        },
      },
      {
        title: { vi: 'Tail latency nhân lên theo số shard.', en: 'Tail latency multiplies with shards.', ja: 'テールレイテンシはシャード数で増幅する。' },
        detail: {
          vi: 'Nếu 1% lần gọi shard chậm, `1 − 0,99^100` ≈ 63% query dính ít nhất một shard chậm. Hedging là bắt buộc.',
          en: 'If 1% of shard calls are slow, `1 − 0.99^100` ≈ 63% of queries hit at least one. Hedging is mandatory.',
          ja: 'シャード呼び出しの1%が遅いと、`1 − 0.99^100` ≈ 63%のクエリが少なくとも1つに当たります。ヘッジは必須です。',
        },
      },
    ],
    resources: [
      { title: 'Elasticsearch Guide', source: 'Elastic', url: 'https://www.elastic.co/guide/index.html' },
      { title: 'Apache Lucene', source: 'Apache Software Foundation', url: 'https://lucene.apache.org/' },
      { title: 'Okapi BM25', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Okapi_BM25' },
    ],
    paper: 'The Tail at Scale, Dean & Barroso (Communications of the ACM 2013)',
    paperUrl: 'https://doi.org/10.1145/2408776.2408794',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '17,4K query/s biến thành 1,74M lần gọi shard',
          en: '17.4K queries/s become 1.74M shard calls',
          ja: '17.4Kクエリ/秒が174万シャード呼出に化ける',
        },
        body: [
          {
            vi: 'Index: 1 tỷ doc × 2 KB × 1,5 ≈ **3 TB**. Mỗi shard ~30 GB → **100 shard**. Query: 500M ÷ 86.400 ≈ **5,79K/s**, đỉnh ×3 là **17,4K/s**.',
            en: 'Index: 1B docs × 2 KB × 1.5 ≈ **3 TB**. At ~30 GB per shard → **100 shards**. Queries: 500M ÷ 86,400 ≈ **5.79K/s**, and a 3× peak is **17.4K/s**.',
            ja: 'インデックス：10億文書 × 2KB × 1.5 ≈ **3TB**。1シャード約30GBで **100シャード**。クエリは5億 ÷ 86,400 ≈ **5.79K/秒**、ピーク3倍で **17.4K/秒** です。',
          },
          {
            vi: 'Vì mỗi query phải hỏi mọi shard: `17,4K × 100` = **1,74M lần gọi shard/s** ở đỉnh. Fan-out này mới là chi phí thật.',
            en: 'Because every query asks every shard: `17.4K × 100` = **1.74M shard calls/s** at peak. That fan-out is the real cost.',
            ja: '各クエリは全シャードに問い合わせるため、ピーク時は `17.4K × 100` = **毎秒174万シャード呼び出し**。このファンアウトこそが本当のコストです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Shard theo doc, không theo từ', en: 'Shard by doc, not by term', ja: '単語ではなく文書でシャード' },
          body: {
            vi: '`hash(doc_id)` giữ tải ghi đều, nhưng đổi lại mỗi query phải scatter tới mọi shard.',
            en: '`hash(doc_id)` keeps writes even, but the price is that every query scatters to every shard.',
            ja: '`hash(doc_id)` で書き込みは均等になりますが、その代償としてすべてのクエリが全シャードにscatterします。',
          },
        },
      },
      {
        label: { vi: 'Đường index', en: 'Index path', ja: 'インデックス' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Từ thay đổi trong DB tới tìm được sau ~1 s',
          en: 'From a DB change to searchable in ~1 s',
          ja: 'DBの変更から約1秒で検索可能に',
        },
        body: [
          {
            vi: '**W1** Một dòng thay đổi trong primary DB và rơi vào change stream. **W2** Indexer lowercase, tách từ và stem văn bản. **W3** Nó ghi vào shard của `doc_id` đó. Tìm được sau khoảng **1 s**.',
            en: '**W1** A row changes in the primary DB and lands on the stream. **W2** The indexer lowercases, splits and stems the text. **W3** It writes to the shard for that `doc_id`. Searchable in about **1 s**.',
            ja: '**W1** primary DBの行が変わり、streamに流れます。**W2** indexerがテキストを小文字化・分割・ステミングします。**W3** その `doc_id` のシャードに書き込みます。約 **1秒** で検索可能になります。',
          },
          {
            vi: 'Mỗi shard giữ inverted index như `"car" → [(doc 1, tf 1), (doc 3, tf 1)]`. Mapping cho `title` boost 3, cùng `body`, `price` và `created_at` để lọc và sort.',
            en: 'Each shard keeps an inverted index like `"car" → [(doc 1, tf 1), (doc 3, tf 1)]`. The mapping gives `title` a boost of 3, plus `body`, `price` and `created_at` for filters and sorts.',
            ja: '各シャードは `"car" → [(doc 1, tf 1), (doc 3, tf 1)]` のような転置インデックスを持ちます。マッピングでは `title` をブースト3とし、フィルタやソート用に `body`・`price`・`created_at` も持ちます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'DB là nguồn sự thật', en: 'The DB is the source of truth', ja: 'DBが正本' },
          body: {
            vi: 'Index là bản sao có thể dựng lại từ change stream. Đừng bao giờ ghi thẳng vào search như nơi lưu chính.',
            en: 'The index is a copy you can rebuild from the change stream. Never write to search as the primary store.',
            ja: 'インデックスはchange streamから再構築できるコピーです。検索エンジンを主ストアとして直接書き込んではいけません。',
          },
        },
      },
      {
        label: { vi: 'Đường query', en: 'Query path', ja: 'クエリ経路' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Scatter tới 100 shard, gather top 10, rồi mới fetch doc',
          en: 'Scatter to 100 shards, gather a top 10, then fetch docs',
          ja: '100シャードへscatterし、top 10をgatherしてから文書を取得',
        },
        body: [
          {
            vi: '**R1** Coordinator phân tích query giống hệt cách phân tích doc. **R2** Nó hỏi cả 100 shard; mỗi shard trả top 10 ID của riêng nó. **R3** Trộn thành top 10 cuối cùng, rồi fetch title và snippet.',
            en: '**R1** The coordinator parses the query the same way as the docs. **R2** It asks all 100 shards; each returns its own top 10 IDs. **R3** Merge to a final top 10, then fetch titles and snippets.',
            ja: '**R1** coordinatorは文書と同じ方法でクエリを解析します。**R2** 100シャードすべてに問い合わせ、各シャードは自分のtop 10のIDを返します。**R3** 最終top 10にマージし、タイトルとスニペットを取得します。',
          },
          {
            vi: 'BM25 chấm điểm: từ hiếm được tính nhiều hơn, lặp lại thì giảm dần, doc dài bị trừ điểm. Bật nút **tình huống** để xem chuyện gì xảy ra khi coordinator chờ shard chậm nhất.',
            en: 'BM25 scores the match: rare terms count more, repeats fade, long docs are marked down. Flip the **scenario** toggle to see the coordinator wait for the slowest shard.',
            ja: 'BM25でスコアを付けます：珍しい語ほど重く、繰り返しは逓減し、長い文書は減点されます。**シナリオ** 切替で、coordinatorが最も遅いシャードを待つ様子を確認できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Fetch hai pha: ID và điểm trước, tài liệu đầy đủ chỉ cho 10 kết quả cuối.',
            en: 'Fetch in two phases: IDs and scores first, full documents only for the final 10.',
            ja: '2フェーズで取得：まずIDとスコア、完全な文書は最終10件だけ。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Query chờ shard chậm nhất của nó',
          en: 'A query waits for its slowest shard',
          ja: 'クエリは最も遅いシャードを待つ',
        },
        body: [
          {
            vi: 'Coordinator không thể trộn cho tới khi **mọi shard đã trả lời**. Một shard đang GC hay ổ đĩa nóng là đủ kéo cả query.',
            en: 'The coordinator cannot merge until **every shard has answered**. One shard in GC or on a hot disk is enough to drag the whole query.',
            ja: 'coordinatorは **全シャードが応答するまで** マージできません。GC中やディスクが過負荷のシャードが1つあるだけで、クエリ全体が遅れます。',
          },
          {
            vi: 'Nếu 1% lần gọi shard chậm thì `1 − 0,99^100` ≈ **63% query** dính ít nhất một shard chậm. Tail của shard trở thành median của query.',
            en: 'If 1% of shard calls are slow, `1 − 0.99^100` ≈ **63% of queries** hit at least one. The shard tail becomes the query median.',
            ja: 'シャード呼び出しの1%が遅ければ、`1 − 0.99^100` ≈ **63%のクエリ** が少なくとも1つに当たります。シャードのテールがクエリの中央値になるのです。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Fan-out khuếch đại tail', en: 'Fan-out amplifies the tail', ja: 'ファンアウトはテールを増幅する' },
          body: {
            vi: 'p99 của một shard là chuyện hiếm; p99 của 100 shard gộp lại là chuyện thường ngày.',
            en: 'One shard\'s p99 is rare; the combined p99 of 100 shards is everyday.',
            ja: '1シャードのp99はまれでも、100シャードを合わせたp99は日常茶飯事です。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Hedged request + deadline + kết quả từng phần',
          en: 'Hedged requests + a deadline + partial results',
          ja: 'ヘッジリクエスト + デッドライン + 部分結果',
        },
        body: [
          {
            vi: 'Gửi **backup request tới replica** khi một shard trễ, rồi lấy câu trả lời nào về trước. Đặt **deadline** và trả **kết quả từng phần**. Nếu được, định tuyến theo tenant để mỗi query chạm ít shard hơn.',
            en: 'Send **a backup request to a replica** when a shard is late, and take whichever answer arrives first. Set **a deadline** and return **partial results**. Route by tenant if you can, so each query touches fewer shards.',
            ja: 'シャードが遅れたら **レプリカへバックアップリクエスト** を送り、先に返った方を使います。**デッドライン** を設けて **部分結果** を返します。可能ならテナントでルーティングし、各クエリが触るシャードを減らします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *sao không phân trang tới kết quả 10.000?* Mỗi shard phải trả top 10.010 của nó, nên công việc tăng theo độ sâu. Dùng cursor `search_after` từ hit cuối.',
            en: 'Follow-up: *why not page to result 10,000?* Each shard must return its top 10,010, so work grows with depth. Use a `search_after` cursor from the last hit.',
            ja: '追加質問：*なぜ10,000件目までページングしない？* 各シャードが自分のtop 10,010を返す必要があり、仕事量が深さに比例して増えます。最後のヒットからの `search_after` カーソルを使います。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Elasticsearch / Lucene · Khóa: `hash(doc_id)` · Ý tưởng: scatter-gather + hedging.',
            en: 'Store: Elasticsearch / Lucene · Key: `hash(doc_id)` · Idea: scatter-gather + hedging.',
            ja: 'ストア：Elasticsearch / Lucene・キー：`hash(doc_id)`・アイデア：scatter-gather + ヘッジ。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Với 100 shard và 1% lần gọi shard bị chậm, khoảng bao nhiêu query dính ít nhất một shard chậm?',
        en: 'With 100 shards and 1% of shard calls slow, roughly what share of queries hits at least one slow shard?',
        ja: '100シャードで呼び出しの1%が遅い場合、少なくとも1つの遅いシャードに当たるクエリはおよそ何%？',
      },
      options: [
        { vi: '1%', en: '1%', ja: '1%' },
        { vi: '10%', en: '10%', ja: '10%' },
        { vi: '63%', en: '63%', ja: '63%' },
        { vi: '100%', en: '100%', ja: '100%' },
      ],
      correctIndex: 2,
      explanation: {
        vi: '`1 − 0,99^100` ≈ 0,63. Vì query phải chờ mọi shard, tail của từng shard bị nhân lên — nên cần hedged request và deadline.',
        en: '`1 − 0.99^100` ≈ 0.63. Because a query waits for every shard, each shard\'s tail is multiplied — hence hedged requests and deadlines.',
        ja: '`1 − 0.99^100` ≈ 0.63。クエリは全シャードを待つため各シャードのテールが掛け合わされます——だからヘッジとデッドラインが必要です。',
      },
    },
  },
];
