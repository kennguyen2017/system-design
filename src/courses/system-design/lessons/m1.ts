import type { LessonData } from '../../../types';

export const SD_LESSONS_M1: LessonData[] = [
  {
    id: 'url-shortener',
    num: 1,
    moduleId: 'core-infra',
    ext: 'png',
    tag: {
      vi: '100M LINK/NGÀY · P99 < 50 ms',
      en: '100M LINKS/DAY · P99 < 50 ms',
      ja: '1日1億リンク · P99 < 50 ms',
    },
    title: { vi: 'Rút gọn URL', en: 'URL Shortener', ja: 'URL短縮サービス' },
    caption: {
      vi: 'Tạo link thì dễ. Phục vụ mười lượt redirect cho mỗi link mới mới là việc thật sự.',
      en: 'Creating a link is easy. Serving ten redirects for every new link is the real job.',
      ja: 'リンク作成は簡単。新しいリンク1つにつき10回のリダイレクトをさばくことが本当の仕事です。',
    },
    idea: {
      vi: 'Mỗi pod thuê trước một dải 1.000 ID từ ID allocator, mã hóa ID sang Base62 để ra mã 7 ký tự không bao giờ va chạm. Đường đọc nóng gấp 10 lần đường ghi, nên Redis (cache-aside, TTL 24h) đứng trước Link DB đã shard theo `code`.',
      en: 'Each pod leases a block of 1,000 IDs from an ID allocator and Base62-encodes them into 7-character codes that can never collide. Reads are 10× hotter than writes, so Redis (cache-aside, 24 h TTL) sits in front of a Link DB sharded by `code`.',
      ja: '各PodはID allocatorから1,000件のIDブロックを借り、Base62で7文字のコードに変換するため衝突しません。読み取りは書き込みの10倍なので、`code` でシャードしたLink DBの前にRedis（cache-aside、TTL 24h）を置きます。',
    },
    points: [
      {
        title: { vi: 'Thuê ID theo dải, không kiểm tra va chạm.', en: 'Lease IDs in ranges, skip collision checks.', ja: 'IDは範囲で借り、衝突チェックを省く。' },
        detail: {
          vi: 'Một lần gọi allocator cho 1.000 link; mỗi pod tạo mã từ bộ nhớ. Counter tăng dần + Base62 nên mã luôn duy nhất.',
          en: 'One allocator call per 1,000 links; each pod mints codes from memory. A monotonic counter plus Base62 means codes are always unique.',
          ja: '1,000リンクにつきallocator呼び出しは1回。各Podはメモリ上でコードを発行し、単調増加カウンタ+Base62で常に一意です。',
        },
      },
      {
        title: { vi: 'Đường đọc mới là đường nóng.', en: 'The read path is the hot path.', ja: '読み取り経路こそがホットパス。' },
        detail: {
          vi: '11,6K redirect/s trung bình, đỉnh 34,8K/s. Redis giữ code nóng, cache 1 giây trong pod chặn link viral.',
          en: '11.6K redirects/s on average, 34.8K/s at peak. Redis holds hot codes, and a 1 s in-pod cache absorbs viral links.',
          ja: '平均11.6Kリダイレクト/秒、ピーク34.8K/秒。Redisがホットなコードを保持し、Pod内1秒キャッシュがバイラルリンクを吸収します。',
        },
      },
      {
        title: { vi: '301 hay 302 là quyết định sản phẩm.', en: '301 vs 302 is a product decision.', ja: '301か302かはプロダクトの判断。' },
        detail: {
          vi: '301 được trình duyệt nhớ nên lần sau bỏ qua bạn. 302 cho mọi click đi qua bạn — cần analytics hoặc sửa link thì chọn 302.',
          en: 'A 301 is remembered by the browser, so later clicks skip you. A 302 sends every click through you — pick 302 if you need analytics or editable links.',
          ja: '301はブラウザに記憶され以後のクリックは素通りします。302は毎回経由するので、分析や編集が必要なら302を選びます。',
        },
      },
    ],
    resources: [
      { title: 'The System Design Primer', source: 'GitHub · donnemartin', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'HTTP 302 Found', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/302' },
      { title: 'Caching Overview', source: 'AWS', url: 'https://aws.amazon.com/caching/' },
    ],
    paper: 'Scaling Memcache at Facebook, Nishtala et al. (NSDI 2013)',
    paperUrl: 'https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Chốt quy mô trước khi vẽ: đọc gấp 10 lần ghi',
          en: 'Size it before you draw: reads are 10× writes',
          ja: '描く前に規模を決める：読み取りは書き込みの10倍',
        },
        body: [
          {
            vi: '100M link mới/ngày ÷ 86.400 ≈ **1.157 ghi/s**. Tỉ lệ 10:1 cho ra **11,6K redirect/s**, và đỉnh ×3 là **34,8K/s**.',
            en: '100M new links/day ÷ 86,400 ≈ **1,157 writes/s**. A 10:1 ratio gives **11.6K redirects/s**, and a 3× peak is **34.8K/s**.',
            ja: '1日1億リンク ÷ 86,400 ≈ **1,157書き込み/秒**。10:1の比率で **11.6Kリダイレクト/秒**、ピーク3倍で **34.8K/秒** です。',
          },
          {
            vi: 'Mỗi dòng ~500 B → `100M × 365 × 500 B` ≈ **18,3 TB/năm**. Mã 7 ký tự Base62 cho `62^7` ≈ 3,52 nghìn tỷ mã — đủ dùng hàng chục năm.',
            en: 'About 500 B per row → `100M × 365 × 500 B` ≈ **18.3 TB/year**. Seven Base62 characters give `62^7` ≈ 3.52 trillion codes — decades of headroom.',
            ja: '1行約500B → `100M × 365 × 500 B` ≈ **年18.3TB**。Base62の7文字で `62^7` ≈ 3.52兆通り——数十年分の余裕があります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Làm tròn mạnh tay', en: 'Round hard', ja: '大胆に丸める' },
          body: {
            vi: 'Bạn cần đúng bậc lũy thừa 10, không cần chữ số thứ ba. Con số quan trọng là tỉ lệ đọc:ghi.',
            en: 'You need the right power of ten, not the third digit. The number that matters is the read:write ratio.',
            ja: '必要なのは正しい桁数で、3桁目ではありません。重要なのは読み書き比率です。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Write path', ja: '書き込み' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Tạo link từ bộ nhớ với dải ID đã thuê',
          en: 'Mint links from memory with a leased ID range',
          ja: '借りたID範囲を使ってメモリ上でリンクを発行',
        },
        body: [
          {
            vi: '**W1** `POST /links` tới Shorten API. **W2** API lấy ID kế tiếp trong dải 1.000 ID nó đã thuê. **W3** mã hóa Base62 rồi chèn một dòng, khóa theo `code`.',
            en: '**W1** `POST /links` reaches the Shorten API. **W2** The API takes the next ID from a range of 1,000 it already leased. **W3** It Base62-encodes the ID and inserts one row, keyed by `code`.',
            ja: '**W1** `POST /links` がShorten APIに届く。**W2** APIは借りておいた1,000件の範囲から次のIDを取る。**W3** Base62でエンコードし、`code` をキーに1行挿入します。',
          },
          {
            vi: 'Ví dụ: counter `125,000,000,000` chia liên tục cho 62 ra `2CRTGCG` — 7 ký tự, không cần kiểm tra va chạm.',
            en: 'Example: counter `125,000,000,000` divided repeatedly by 62 becomes `2CRTGCG` — 7 characters, no collision check.',
            ja: '例：カウンタ `125,000,000,000` を62で割り続けると `2CRTGCG`——7文字、衝突チェック不要。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Thuê ID theo khối 1.000. Mỗi pod tạo link từ bộ nhớ, và các mã không bao giờ trùng nhau.',
            en: 'Lease IDs in blocks of 1,000. Each pod creates links from memory, and codes can never collide.',
            ja: 'IDを1,000件単位で借りる。各Podはメモリから発行でき、コードは決して衝突しません。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Read path', ja: '読み取り' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Phần lớn redirect kết thúc ở Redis',
          en: 'Most redirects end at Redis',
          ja: 'ほとんどのリダイレクトはRedisで完結',
        },
        body: [
          {
            vi: '**R1** `GET /{code}` tới một pod Redirect API không trạng thái. **R2** Pod tra `link:{code}` trong Redis — phần lớn request dừng ở đây. **R3** Nếu miss, đọc shard, nạp lại Redis rồi trả 302.',
            en: '**R1** `GET /{code}` goes to a stateless Redirect API pod. **R2** The pod looks up `link:{code}` in Redis — most requests end here. **R3** On a miss, read the shard, fill Redis, then return the 302.',
            ja: '**R1** `GET /{code}` がステートレスなRedirect API Podへ。**R2** Redisで `link:{code}` を引く——大半はここで終わる。**R3** ミス時はシャードを読み、Redisに格納して302を返します。',
          },
          {
            vi: 'Sự kiện click được đẩy **bất đồng bộ** sang queue, nên analytics không làm chậm redirect. Bật nút **tình huống** để xem khi cache trống.',
            en: 'Click events go to a queue **asynchronously**, so analytics never slows the redirect. Flip the **scenario** toggle to see an empty cache.',
            ja: 'クリックイベントは **非同期** でキューへ送るため、分析がリダイレクトを遅らせません。**シナリオ** 切替でキャッシュが空の場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: '302 vì cần đếm click', en: '302 because you count clicks', ja: 'クリック計測のため302' },
          body: {
            vi: '301 rẻ hơn nhưng trình duyệt sẽ không quay lại; bạn mất analytics và không thể sửa đích của link.',
            en: 'A 301 is cheaper, but the browser never comes back; you lose analytics and cannot edit the destination.',
            ja: '301は安価ですがブラウザは戻ってこず、分析もリンク先の編集もできなくなります。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một link viral dồn cả đỉnh vào một shard',
          en: 'One viral link sends its whole peak to one shard',
          ja: '1つのバイラルリンクがピークを1シャードに集中させる',
        },
        body: [
          {
            vi: 'Không có cache, **mọi redirect đều chạm database**. Một link viral đẩy toàn bộ 34,8K/s vào **đúng một shard** — vì shard theo `code`.',
            en: 'Without a cache, **every redirect hits the database**. A viral link pushes the full 34.8K/s onto **a single shard** — because you shard by `code`.',
            ja: 'キャッシュがないと **すべてのリダイレクトがDBに到達**。`code` でシャードしているため、バイラルリンクは34.8K/秒すべてを **1つのシャード** に押し付けます。',
          },
          {
            vi: 'Hậu quả không chỉ với link đó: p99 tăng vọt cho **mọi link khác** nằm cùng shard.',
            en: 'The damage is not limited to that link: p99 climbs for **every other link** on the same shard.',
            ja: '被害はそのリンクだけではありません。同じシャード上の **他のすべてのリンク** のp99も悪化します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Hot key ≠ hot table', en: 'Hot key ≠ hot table', ja: 'ホットキー ≠ ホットテーブル' },
          body: {
            vi: 'Thêm shard không cứu được một key nóng: key đó vẫn chỉ sống trên một shard.',
            en: 'Adding shards does not save a single hot key: that key still lives on one shard.',
            ja: 'シャードを増やしても1つのホットキーは救えません。そのキーは依然1シャードにあります。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Hai lớp cache + shard theo code',
          en: 'Two cache layers + shard by code',
          ja: '2層キャッシュ + codeでシャード',
        },
        body: [
          {
            vi: 'Cache code nóng trong **Redis TTL 24h**, thêm **cache 1 giây trong process** cho link viral. Shard theo `code` để các lượt đọc khác dàn đều.',
            en: 'Cache hot codes in **Redis with a 24 h TTL**, plus a **1 s in-process cache** for viral links. Shard by `code` so other reads spread out.',
            ja: 'ホットなコードを **TTL 24hのRedis** に、バイラルリンク用に **プロセス内1秒キャッシュ** を追加。`code` でシャードし他の読み取りを分散します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *đoán được link kế tiếp không?* Có, vì counter tuần tự. Cho ID đi qua một **song ánh có khóa (Feistel)** trước — mã trông ngẫu nhiên mà vẫn duy nhất.',
            en: 'Follow-up: *can someone guess the next link?* Yes, counters are sequential. Run the ID through a **keyed bijection (Feistel)** first — codes look random and stay unique.',
            ja: '追加質問：*次のリンクを推測できる？* はい、カウンタは連番です。先に **鍵付き全単射（Feistel）** を通せば、ランダムに見えて一意性も保てます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: DynamoDB hoặc SQL shard · Khóa: `code` · Ý tưởng: cache-aside + dải ID.',
            en: 'Store: DynamoDB or sharded SQL · Key: `code` · Idea: cache-aside + ID ranges.',
            ja: 'ストア：DynamoDBまたはシャードSQL・キー：`code`・アイデア：cache-aside + ID範囲。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao hệ thống thuê ID theo dải 1.000 thay vì hỏi database cho từng link?',
        en: 'Why does the system lease IDs in ranges of 1,000 instead of asking the database per link?',
        ja: 'なぜリンクごとにDBへ問い合わせず、IDを1,000件単位で借りるのですか？',
      },
      options: [
        {
          vi: 'Để mã ngắn hơn 7 ký tự.',
          en: 'To make codes shorter than 7 characters.',
          ja: 'コードを7文字より短くするため。',
        },
        {
          vi: 'Để mỗi pod tạo mã từ bộ nhớ, không gọi DB mỗi lần và không bao giờ va chạm.',
          en: 'So each pod mints codes from memory, with no per-link DB call and no collisions.',
          ja: '各Podがメモリから発行でき、リンクごとのDB呼び出しも衝突もなくなるため。',
        },
        {
          vi: 'Để trình duyệt cache redirect bằng 301.',
          en: 'So browsers can cache the redirect with a 301.',
          ja: 'ブラウザが301でリダイレクトをキャッシュできるようにするため。',
        },
        {
          vi: 'Để Redis không cần TTL.',
          en: 'So Redis no longer needs a TTL.',
          ja: 'RedisにTTLが不要になるため。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Mỗi dải là một khoảng counter riêng của pod: một lần gọi allocator cho 1.000 link, và Base62 của counter tăng dần không thể trùng.',
        en: 'Each range is a private slice of the counter: one allocator call per 1,000 links, and Base62 of a monotonic counter cannot collide.',
        ja: '各範囲はPod専用のカウンタ区間です。1,000リンクにつきallocator呼び出し1回、単調増加カウンタのBase62は衝突しません。',
      },
    },
  },
  {
    id: 'rate-limiter',
    num: 2,
    moduleId: 'core-infra',
    ext: 'png',
    tag: {
      vi: '1 TỶ API CALL/NGÀY · THÊM < 2 ms',
      en: '1B API CALLS/DAY · ADDED LATENCY < 2 ms',
      ja: '1日10億APIコール · 追加レイテンシ < 2 ms',
    },
    title: { vi: 'Rate limiter phân tán', en: 'Distributed Rate Limiter', ja: '分散レートリミッター' },
    caption: {
      vi: 'Mọi pod gateway phải thống nhất cùng một bộ đếm mà không làm chậm chính request nó đang bảo vệ.',
      en: 'Every gateway pod must agree on one counter without slowing the request it guards.',
      ja: 'すべてのゲートウェイPodが、守るべきリクエストを遅くせずに1つのカウンタについて合意しなければなりません。',
    },
    idea: {
      vi: 'Gateway hỏi Limiter cho mỗi call; một script Lua trong Redis refill, kiểm tra và tiêu token trong một bước nguyên tử trên key `rl:{api_key}:{route}`. Mẹo scale: refill khi đọc — chỉ lưu hai số mỗi key, không cần job nền nào; key nóng thì tiêu từ local bucket rồi đồng bộ theo batch.',
      en: 'The gateway asks the Limiter on every call; one Redis Lua script refills, checks and spends a token atomically on `rl:{api_key}:{route}`. The scaling trick is refill-on-read — two numbers per key and no background job — while hot keys spend from a local bucket and sync in batches.',
      ja: 'ゲートウェイは毎回Limiterに問い合わせ、RedisのLuaスクリプト1本が `rl:{api_key}:{route}` 上でトークンの補充・確認・消費をアトミックに行います。スケールの鍵は読み取り時の補充で、キーごとに2つの数値だけを保存しバックグラウンドジョブは不要。ホットキーはローカルバケットから消費してバッチで同期します。',
    },
    points: [
      {
        title: { vi: 'Refill khi đọc, không cần job nền.', en: 'Refill on read, no background job.', ja: '読み取り時に補充、バックグラウンドジョブ不要。' },
        detail: {
          vi: 'Mỗi key chỉ lưu `tokens` và `last_ms`. Token được tính lại lúc request tới: `min(cap, tokens + Δt × rate)`.',
          en: 'Each key stores just `tokens` and `last_ms`. Tokens are recomputed when a request arrives: `min(cap, tokens + Δt × rate)`.',
          ja: '各キーは `tokens` と `last_ms` だけを保存。トークンはリクエスト到着時に `min(cap, tokens + Δt × rate)` で再計算します。',
        },
      },
      {
        title: { vi: 'Kiểm tra và tiêu trong một script Lua.', en: 'Check and spend in one Lua script.', ja: '確認と消費を1本のLuaで。' },
        detail: {
          vi: 'GET rồi SET từ nhiều pod là race condition. Lua chạy nguyên tử trong Redis nên hai pod không thể cùng tiêu token cuối.',
          en: 'GET then SET from many pods is a race. Lua runs atomically inside Redis, so two pods can never both spend the last token.',
          ja: '複数PodからのGET→SETは競合します。LuaはRedis内でアトミックに実行されるため、2つのPodが最後のトークンを同時に使うことはありません。',
        },
      },
      {
        title: { vi: 'Key nóng dùng local bucket theo batch.', en: 'Hot keys use batched local buckets.', ja: 'ホットキーはバッチ式ローカルバケット。' },
        detail: {
          vi: 'Mỗi pod nhận 50 token một lần: 34,8K ÷ 50 = 696 lần gọi Redis/s. Đổi lại chấp nhận vượt hạn mức một chút.',
          en: 'Each pod takes 50 tokens at a time: 34.8K ÷ 50 = 696 Redis calls/s. The price is a small, accepted overshoot.',
          ja: '各Podが50トークンずつ受け取ると、34.8K ÷ 50 = 696回/秒のRedis呼び出しで済みます。代償は小さな超過を許容することです。',
        },
      },
    ],
    resources: [
      { title: 'Scaling your API with rate limiters', source: 'Stripe Engineering', url: 'https://stripe.com/blog/rate-limiters' },
      { title: 'Token bucket', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Token_bucket' },
      { title: 'RFC 6585 — 429 Too Many Requests', source: 'IETF', url: 'https://www.rfc-editor.org/rfc/rfc6585' },
    ],
    paper: 'RFC 2697: A Single Rate Three Color Marker (token-bucket metering), Heinanen & Guerin (IETF 1999)',
    paperUrl: 'https://www.rfc-editor.org/rfc/rfc2697',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Ngân sách 2 ms cho mỗi call và 34,8K call/s lúc đỉnh',
          en: 'A 2 ms budget per call at 34.8K calls/s peak',
          ja: '1コール2 msの予算、ピーク34.8Kコール/秒',
        },
        body: [
          {
            vi: '1 tỷ call/ngày ÷ 86.400 ≈ **11,6K call/s**, đỉnh ×3 là **34,8K/s**. Mỗi lần kiểm tra chỉ được thêm **dưới 2 ms** — tức là đúng một round trip tới Redis, không hơn.',
            en: '1B calls/day ÷ 86,400 ≈ **11.6K calls/s**, and a 3× peak is **34.8K/s**. Each check may add **under 2 ms** — exactly one round trip to Redis, no more.',
            ja: '1日10億コール ÷ 86,400 ≈ **11.6Kコール/秒**、ピーク3倍で **34.8K/秒**。1回のチェックで追加できるのは **2 ms未満**——Redisへの往復1回だけです。',
          },
          {
            vi: 'Token bucket: `10M key × 100 B` ≈ **1 GB**. Sliding log lưu từng hit: `10M × 100 hit × 8 B` ≈ **8 GB**. Token bucket rẻ hơn 8 lần mà vẫn cho phép burst có kiểm soát.',
            en: 'Token buckets: `10M keys × 100 B` ≈ **1 GB**. A sliding log stores every hit: `10M × 100 hits × 8 B` ≈ **8 GB**. The bucket is 8× cheaper and still allows controlled bursts.',
            ja: 'トークンバケット：`10M keys × 100 B` ≈ **1 GB**。全ヒットを保存するスライディングログは `10M × 100 hits × 8 B` ≈ **8 GB**。バケットは8分の1のコストで、制御されたバーストも許せます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Chọn thuật toán theo bộ nhớ', en: 'Pick the algorithm by memory', ja: 'メモリでアルゴリズムを選ぶ' },
          body: {
            vi: 'Hai số mỗi key (token bucket) thắng một danh sách timestamp mỗi key (sliding log) khi có 10M key.',
            en: 'Two numbers per key (token bucket) beat a list of timestamps per key (sliding log) at 10M keys.',
            ja: '1,000万キーでは、キーごとに2つの数値（トークンバケット）がタイムスタンプの列（スライディングログ）に勝ちます。',
          },
        },
      },
      {
        label: { vi: 'Đường request', en: 'Request path', ja: 'リクエスト' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Một script Lua: refill, kiểm tra, tiêu token',
          en: 'One Lua script: refill, check, spend',
          ja: 'Lua 1本で補充・確認・消費',
        },
        body: [
          {
            vi: '**W1** Client gọi API kèm API key. **W2** Gateway hỏi Limiter: key này đã vượt gói chưa? **W3** Một script Lua trong Redis refill, kiểm tra và tiêu một token. **W4** Call hợp lệ đi tiếp tới Backend; call bị từ chối nhận **429 + Retry-After**.',
            en: '**W1** The client calls the API with its key. **W2** The gateway asks the Limiter: is this key over its plan? **W3** One Lua script in Redis refills, checks and spends a token. **W4** Allowed calls reach the Backend; denied calls get **429 + Retry-After**.',
            ja: '**W1** クライアントがAPIキー付きで呼び出す。**W2** ゲートウェイがLimiterに「このキーはプラン超過か？」と尋ねる。**W3** RedisのLuaスクリプトがトークンを補充・確認・消費。**W4** 許可されたコールはBackendへ、拒否されたコールは **429 + Retry-After** を受け取ります。',
          },
          {
            vi: 'Ví dụ: cap 10, refill 10/s. Lần cuối thấy 0,5 s trước, còn 2 token → `min(10, 2 + 0.5 × 10) = 7`, tiêu 1 còn **6 → cho qua**. Key là `rl:{api_key}:{route}`, kiểu HASH, TTL 60 s.',
            en: 'Example: cap 10, refill 10/s. Last seen 0.5 s ago with 2 tokens → `min(10, 2 + 0.5 × 10) = 7`, spend one and **6 remain → allow**. The key is `rl:{api_key}:{route}`, a HASH with a 60 s TTL.',
            ja: '例：上限10、補充10/秒。最後のアクセスが0.5秒前で残り2トークン → `min(10, 2 + 0.5 × 10) = 7`、1つ使って **残り6 → 許可**。キーは `rl:{api_key}:{route}`、HASH型でTTL 60秒です。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Refill khi đọc. Mỗi key chỉ lưu hai số và không bao giờ cần job nền để cộng token.',
            en: 'Refill on read. You store two numbers per key and never run a background job to add tokens.',
            ja: '読み取り時に補充。キーごとに2つの数値だけを保存し、トークンを足すバックグラウンドジョブは不要です。',
          },
        },
      },
      {
        label: { vi: 'Điều khiển', en: 'Control path', ja: '制御経路' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: 'Luật đến từ Rules DB, key nóng tiêu từ local bucket',
          en: 'Rules come from the Rules DB, hot keys spend locally',
          ja: 'ルールはRules DBから、ホットキーはローカルで消費',
        },
        body: [
          {
            vi: '**R1** Pod Limiter nạp lại hạn mức của từng gói từ Rules DB mỗi phút — không đọc DB trên đường request. **R2** Key bận tiêu từ một **local bucket** nhỏ trong pod (đồng bộ mỗi 100 ms), rồi gửi về Redis theo batch.',
            en: '**R1** Limiter pods refresh plan limits from the Rules DB every minute — the DB is never on the request path. **R2** Busy keys spend from a small **local bucket** in the pod (synced every 100 ms), then settle with Redis in batches.',
            ja: '**R1** LimiterのPodは毎分Rules DBからプラン上限を再読込——DBはリクエスト経路に乗りません。**R2** 忙しいキーはPod内の小さな **ローカルバケット**（100 msごとに同期）から消費し、Redisとはバッチで精算します。',
          },
          {
            vi: 'Với batch 50 token, đỉnh 34,8K/s chỉ còn **696 lần gọi Redis/s**. Sự kiện bị giới hạn được đẩy bất đồng bộ sang Limit events. Bật nút **tình huống** để xem khi bỏ Lua và batch.',
            en: 'With batches of 50 tokens, the 34.8K/s peak becomes just **696 Redis calls/s**. Throttle events flow asynchronously to Limit events. Flip the **scenario** toggle to see what happens without Lua and batching.',
            ja: '50トークン単位のバッチなら、ピーク34.8K/秒が **Redis呼び出し696回/秒** になります。制限イベントは非同期でLimit eventsへ。**シナリオ** 切替でLuaとバッチがない場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Luật nằm ngoài đường nóng', en: 'Keep rules off the hot path', ja: 'ルールはホットパスの外に' },
          body: {
            vi: 'Hạn mức gói gần như không đổi — cache chúng trong pod và chấp nhận trễ tối đa một phút.',
            en: 'Plan limits barely change — cache them in the pod and accept up to one minute of staleness.',
            ja: 'プラン上限はほとんど変わりません。Pod内にキャッシュし、最大1分の遅れを許容します。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'GET rồi SET là race, và một khách lớn đè một shard',
          en: 'GET then SET races, and one big customer floods one shard',
          ja: 'GET→SETは競合し、大口顧客が1シャードを圧迫',
        },
        body: [
          {
            vi: 'Nếu pod làm **GET rồi SET** riêng rẽ, hai pod cùng thấy còn 1 token và **cùng cho qua**. Hạn mức bị vượt đúng lúc tải cao nhất — khi nó quan trọng nhất.',
            en: 'If pods do a separate **GET then SET**, two pods both see 1 token left and **both allow**. The limit is exceeded right at peak load — exactly when it matters.',
            ja: 'Podが **GETとSETを別々に** 行うと、2つのPodが共に残り1トークンを見て **両方とも許可** します。上限が最も重要なピーク時に破られます。',
          },
          {
            vi: 'Vấn đề thứ hai: key được shard theo `api_key`, nên **một khách hàng khổng lồ** dồn toàn bộ traffic vào **một shard Redis**, làm chậm mọi key khác trên shard đó.',
            en: 'Second problem: keys shard by `api_key`, so **one huge customer** sends all its traffic to **one Redis shard**, slowing every other key on it.',
            ja: '第二の問題：キーは `api_key` でシャードされるため、**1社の巨大顧客** が全トラフィックを **1つのRedisシャード** に送り、同じシャードの他のキーも遅くなります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đọc-sửa-ghi không nguyên tử', en: 'Non-atomic read-modify-write', ja: '非アトミックな読み-変更-書き' },
          body: {
            vi: 'Bất kỳ “đọc, tính, ghi” nào qua mạng từ nhiều pod đều là race — kể cả khi mỗi lệnh riêng lẻ là nguyên tử.',
            en: 'Any read-compute-write over the network from many pods is a race — even if each single command is atomic.',
            ja: '複数Podからネットワーク越しに行う「読む・計算・書く」は、個々のコマンドがアトミックでも競合します。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Lua nguyên tử + batch token cho key nóng',
          en: 'Atomic Lua + token batches for hot keys',
          ja: 'アトミックなLua + ホットキー用トークンバッチ',
        },
        body: [
          {
            vi: 'Kiểm tra và tiêu trong **một script Lua**. Với key nóng, giao cho mỗi pod **50 token một lần** và chấp nhận vượt hạn mức một chút — Redis chỉ còn 696 call/s thay vì 34,8K/s.',
            en: 'Do check-and-spend in **one Lua script**. For hot keys, hand each pod **50 tokens at a time** and accept a small overshoot — Redis sees 696 calls/s instead of 34.8K/s.',
            ja: '確認と消費は **1本のLuaスクリプト** で。ホットキーは各Podに **50トークンずつ** 渡し、小さな超過を許容——Redisは34.8K/秒ではなく696回/秒になります。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *Redis sập thì cho qua hay chặn?* **Fail open** cho API thường, dùng local bucket làm giới hạn thô. **Fail closed** cho đăng nhập và thanh toán.',
            en: 'Follow-up: *Redis is down — allow or block?* **Fail open** for normal APIs, using the local bucket as a rough cap. **Fail closed** for login and payment attempts.',
            ja: '追加質問：*Redisが落ちたら許可？拒否？* 通常のAPIは **フェイルオープン** でローカルバケットを大まかな上限に。ログインと決済は **フェイルクローズ** にします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis · Khóa: `api_key + route` · Ý tưởng: Lua nguyên tử + batch cục bộ.',
            en: 'Store: Redis · Key: `api_key + route` · Idea: atomic Lua + local batches.',
            ja: 'ストア：Redis・キー：`api_key + route`・アイデア：アトミックなLua + ローカルバッチ。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao rate limiter dùng một script Lua thay vì GET rồi SET từ pod gateway?',
        en: 'Why does the rate limiter use one Lua script instead of GET then SET from the gateway pod?',
        ja: 'なぜレートリミッターはゲートウェイPodからのGET→SETではなく、Luaスクリプト1本を使うのですか？',
      },
      options: [
        {
          vi: 'Vì Lua tự động refill token bằng một job nền.',
          en: 'Because Lua refills tokens with a background job.',
          ja: 'Luaがバックグラウンドジョブでトークンを補充するから。',
        },
        {
          vi: 'Vì Lua giúp dữ liệu sống sót khi Redis khởi động lại.',
          en: 'Because Lua makes the data survive a Redis restart.',
          ja: 'LuaによってRedis再起動後もデータが残るから。',
        },
        {
          vi: 'Vì refill, kiểm tra và tiêu chạy nguyên tử, nên hai pod không thể cùng tiêu token cuối cùng.',
          en: 'Because refill, check and spend run atomically, so two pods can never both spend the last token.',
          ja: '補充・確認・消費がアトミックに実行され、2つのPodが最後のトークンを同時に使えないから。',
        },
        {
          vi: 'Vì Lua chia key của khách lớn ra nhiều shard.',
          en: 'Because Lua spreads a big customer’s key across shards.',
          ja: 'Luaが大口顧客のキーを複数シャードに分散するから。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'GET rồi SET từ nhiều pod để lộ khoảng hở: hai pod cùng đọc “còn 1” và cùng cho qua. Lua chạy như một bước nguyên tử trong Redis nên khoảng hở đó biến mất.',
        en: 'GET then SET from many pods leaves a gap: two pods both read “1 left” and both allow. Lua runs as one atomic step inside Redis, so the gap disappears.',
        ja: '複数PodからのGET→SETには隙間があり、2つのPodが「残り1」を読んで両方許可します。LuaはRedis内で1つのアトミックな処理として動くため、その隙間がなくなります。',
      },
    },
  },
  {
    id: 'id-generator',
    num: 3,
    moduleId: 'core-infra',
    ext: 'png',
    tag: {
      vi: '10 TỶ ID/NGÀY · P99 < 2 ms',
      en: '10B IDS/DAY · P99 < 2 ms',
      ja: '1日100億ID · P99 < 2 ms',
    },
    title: { vi: 'Bộ sinh ID phân tán', en: 'Distributed ID Generator', ja: '分散ID生成器' },
    caption: {
      vi: 'ID 64-bit duy nhất, gần như theo thứ tự thời gian, không cần round trip tới database cho mỗi ID.',
      en: 'Unique, roughly time-ordered 64-bit IDs with no database round trip per ID.',
      ja: '一意で、おおむね時刻順の64ビットID。IDごとのデータベース往復は不要です。',
    },
    idea: {
      vi: 'Mỗi node thuê một số node 10-bit trong etcd lúc khởi động, rồi ghép thời gian (41 bit), số node (10 bit) và counter theo ms (12 bit) ngay trong bộ nhớ — kiểu Snowflake. Mẹo scale: phối hợp một lần lúc boot rồi thôi; số node làm ID duy nhất nên các node không cần nói chuyện với nhau cho từng request.',
      en: 'Each node leases a 10-bit node number in etcd at boot, then packs time (41 bits), node number (10 bits) and a per-ms counter (12 bits) in memory — Snowflake style. The trick: coordinate once at boot, then never again; the node number makes IDs unique, so nodes never talk per request.',
      ja: '各ノードは起動時にetcdで10ビットのノード番号を借り、時刻（41ビット）・ノード番号（10ビット）・ミリ秒内カウンタ（12ビット）をメモリ上で詰めます（Snowflake方式）。鍵は起動時に一度だけ調整し、以後は不要にすること。ノード番号が一意性を保証するため、リクエストごとの通信はありません。',
    },
    points: [
      {
        title: { vi: 'Phối hợp một lần lúc boot.', en: 'Coordinate once, at boot.', ja: '調整は起動時の一度だけ。' },
        detail: {
          vi: 'Node thuê một số từ 0 đến 1.023 trong etcd (lease 30 s). Sau đó mọi ID được tạo từ bộ nhớ, không có round trip nào.',
          en: 'A node leases a number from 0 to 1,023 in etcd (30 s lease). After that every ID comes from memory, with no round trip.',
          ja: 'ノードはetcdで0〜1,023の番号を借ります（リース30秒）。以後すべてのIDはメモリから生成され、往復は発生しません。',
        },
      },
      {
        title: { vi: 'Bố cục bit quyết định giới hạn.', en: 'The bit layout sets the limits.', ja: 'ビット配置が上限を決める。' },
        detail: {
          vi: '41 bit thời gian = 69,7 năm; 10 bit = 1.024 node; 12 bit = 4.096 ID/node/ms ≈ 4,1M/s mỗi node.',
          en: '41 time bits = 69.7 years; 10 bits = 1,024 nodes; 12 bits = 4,096 IDs per node per ms ≈ 4.1M/s per node.',
          ja: '時刻41ビット = 69.7年、10ビット = 1,024ノード、12ビット = ノードあたり1ミリ秒4,096件 ≈ 1ノード410万/秒。',
        },
      },
      {
        title: { vi: 'Đồng hồ là kẻ thù.', en: 'The clock is the enemy.', ja: '時計こそが敵。' },
        detail: {
          vi: 'Đồng hồ lùi có thể lặp timestamp và cấp lại ID cũ. Nhớ timestamp cuối; lùi ít thì chờ, lùi nhiều thì từ chối và cảnh báo.',
          en: 'A clock stepping back can repeat a timestamp and reissue old IDs. Remember the last timestamp; small step back, wait; large step, refuse and alert.',
          ja: '時計が戻るとタイムスタンプが重複し古いIDを再発行し得ます。最後の時刻を記憶し、小さな戻りは待ち、大きな戻りは拒否してアラートします。',
        },
      },
    ],
    resources: [
      { title: 'Announcing Snowflake', source: 'Twitter Engineering', url: 'https://blog.twitter.com/engineering/en_us/a/2010/announcing-snowflake' },
      { title: 'Snowflake ID', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Snowflake_ID' },
      { title: 'RFC 9562 — UUIDs (incl. UUIDv7)', source: 'IETF', url: 'https://www.rfc-editor.org/rfc/rfc9562' },
    ],
    paper: 'Time, Clocks, and the Ordering of Events in a Distributed System, Lamport (CACM 1978)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/359545.359563',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '348K ID/s lúc đỉnh — quá nhanh cho bất kỳ database nào',
          en: '348K IDs/s at peak — too fast for any database',
          ja: 'ピーク348K ID/秒——どのDBにも速すぎる',
        },
        body: [
          {
            vi: '10 tỷ ID/ngày ÷ 86.400 ≈ **116K/s**, đỉnh ×3 là **348K/s**, p99 phải dưới **2 ms**. Một sequence trong database cho mỗi ID sẽ thành điểm nghẽn ngay lập tức.',
            en: '10B IDs/day ÷ 86,400 ≈ **116K/s**, a 3× peak is **348K/s**, and p99 must stay under **2 ms**. A database sequence per ID would be the bottleneck instantly.',
            ja: '1日100億ID ÷ 86,400 ≈ **116K/秒**、ピーク3倍で **348K/秒**、p99は **2 ms未満**。IDごとのDBシーケンスは即座にボトルネックになります。',
          },
          {
            vi: 'Mỗi node tối đa `2^12 × 1,000 ms` ≈ **4,1M/s**, có `2^10` = **1.024 node**, và 41 bit thời gian dùng được `2^41 ÷ 1,000 ÷ 86,400 ÷ 365` ≈ **69,7 năm**.',
            en: 'Each node maxes out at `2^12 × 1,000 ms` ≈ **4.1M/s**, there are `2^10` = **1,024 nodes**, and 41 time bits last `2^41 ÷ 1,000 ÷ 86,400 ÷ 365` ≈ **69.7 years**.',
            ja: '1ノードの上限は `2^12 × 1,000 ms` ≈ **410万/秒**、ノード数は `2^10` = **1,024**、41ビットの時刻は `2^41 ÷ 1,000 ÷ 86,400 ÷ 365` ≈ **69.7年** 持ちます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Một node đã đủ, nhưng cần nhiều để sống sót', en: 'One node is enough, many are for survival', ja: '1ノードで足りるが、冗長性のため複数' },
          body: {
            vi: '4,1M/s mỗi node vượt xa 348K/s. Chạy nhiều node là để chịu lỗi và gần app, không phải vì throughput.',
            en: '4.1M/s per node dwarfs 348K/s. You run many nodes for fault tolerance and locality, not throughput.',
            ja: '1ノード410万/秒は348K/秒を大きく上回ります。複数ノードはスループットではなく耐障害性と近接性のためです。',
          },
        },
      },
      {
        label: { vi: 'Cấp ID', en: 'Issue path', ja: '発行経路' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Thuê số node một lần, rồi ghép bit trong bộ nhớ',
          en: 'Lease a node number once, then pack bits in memory',
          ja: 'ノード番号を一度借り、あとはメモリでビットを詰める',
        },
        body: [
          {
            vi: '**W1** Lúc boot, node thuê một số trống từ 0 đến 1.023 trong etcd. **W2** App hỏi bất kỳ ID node nào — hoặc gọi chính đoạn code đó như một thư viện. **W3** Node ghép thời gian, số node và counter theo ms trong bộ nhớ. **W4** App chèn dòng với ID đó làm khóa chính.',
            en: '**W1** At boot, a node leases a free number from 0 to 1,023 in etcd. **W2** The app asks any ID node — or calls the same code as a library. **W3** The node packs time, node number and a per-ms counter in memory. **W4** The app inserts its row with that ID as the primary key.',
            ja: '**W1** 起動時、ノードはetcdで0〜1,023の空き番号を借りる。**W2** アプリは任意のIDノードに尋ねる（同じコードをライブラリとして呼んでもよい）。**W3** ノードは時刻・ノード番号・ミリ秒内カウンタをメモリで詰める。**W4** アプリはそのIDを主キーとして行を挿入します。',
          },
          {
            vi: 'Công thức: `id = (ms - EPOCH) << 22 | node << 12 | seq`. Ví dụ node 17, seq 5 cho ra `1308622848515969029` — 63 bit dữ liệu cộng 1 bit dấu.',
            en: 'The formula: `id = (ms - EPOCH) << 22 | node << 12 | seq`. With node 17 and seq 5 you get `1308622848515969029` — 63 data bits plus a sign bit.',
            ja: '式は `id = (ms - EPOCH) << 22 | node << 12 | seq`。ノード17、seq 5なら `1308622848515969029`——データ63ビット＋符号1ビットです。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Phối hợp một lần lúc boot rồi không bao giờ nữa. Số node làm ID duy nhất, nên các node không trao đổi cho từng request.',
            en: 'Coordinate once at boot, then never again. The node number makes IDs unique, so nodes don’t talk per request.',
            ja: '起動時に一度だけ調整し、以後は不要。ノード番号がIDを一意にするため、ノード同士はリクエストごとに通信しません。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Read path', ja: '読み取り' },
        badge: { vi: 'R1', en: 'R1', ja: 'R1' },
        badgeTone: 'green',
        title: {
          vi: 'Sắp theo ID là gần như sắp theo thời gian',
          en: 'Sorting by ID is nearly sorting by time',
          ja: 'IDで並べればほぼ時刻順',
        },
        body: [
          {
            vi: '**R1** Thời gian nằm ở các bit cao, nên `ORDER BY id DESC LIMIT 20` trả về bản ghi mới nhất mà **không cần index trên `created_at`**. Feed query đọc thẳng từ khóa chính.',
            en: '**R1** Time sits in the high bits, so `ORDER BY id DESC LIMIT 20` returns the newest rows **with no index on `created_at`**. The feed query reads straight off the primary key.',
            ja: '**R1** 時刻が上位ビットにあるため、`ORDER BY id DESC LIMIT 20` だけで **`created_at` のインデックスなし** に最新行が得られます。フィードは主キーから直接読みます。',
          },
          {
            vi: 'ID tăng dần cũng giúp B-tree: insert luôn rơi vào trang cuối thay vì trang ngẫu nhiên. Thứ tự chỉ là “gần đúng” giữa các node trong cùng ms. Bật nút **tình huống** để xem khi đồng hồ lùi.',
            en: 'Increasing IDs also help the B-tree: inserts land on the last page instead of random pages. Order is only “rough” across nodes within the same ms. Flip the **scenario** toggle to see a clock stepping back.',
            ja: '増加するIDはB-treeにも有利で、挿入がランダムなページではなく末尾ページに入ります。同一ミリ秒内のノード間の順序は「おおよそ」です。**シナリオ** 切替で時計が戻る場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Một index ít hơn', en: 'One less index', ja: 'インデックスが1つ減る' },
          body: {
            vi: 'Khóa chính đã mang thời gian, nên bạn bỏ được index `created_at` và tiết kiệm ghi trên mỗi insert.',
            en: 'The primary key already carries time, so you drop the `created_at` index and save a write on every insert.',
            ja: '主キーが時刻を含むので `created_at` インデックスを省け、挿入ごとの書き込みを節約できます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Đồng hồ lùi lại và cấp lại ID cũ',
          en: 'A clock steps back and reissues old IDs',
          ja: '時計が戻り、古いIDを再発行する',
        },
        body: [
          {
            vi: 'NTP chỉnh đồng hồ của ID node 18 từ `t=12` về `t=9`. Node **lặp lại timestamp** đã dùng, và với cùng node + seq nó **cấp lại đúng ID cũ** — insert vào Orders DB vi phạm khóa chính.',
            en: 'NTP steps ID node 18’s clock from `t=12` back to `t=9`. The node **repeats a timestamp** it already used, and with the same node and seq it **reissues an old ID** — the Orders DB insert breaks the primary key.',
            ja: 'NTPがIDノード18の時計を `t=12` から `t=9` に戻します。ノードは使用済みの **タイムスタンプを繰り返し**、同じノード・seqで **古いIDを再発行**——Orders DBへの挿入が主キー違反になります。',
          },
          {
            vi: 'Lỗi thứ hai: hai node **dùng chung một số node** sẽ va chạm ở mọi millisecond bận rộn, vì phần còn lại của ID chỉ là thời gian và counter.',
            en: 'Second failure: two nodes that **share one node number** collide every busy millisecond, because the rest of the ID is just time and a counter.',
            ja: '第二の障害：**同じノード番号を共有** する2ノードは、IDの残りが時刻とカウンタだけなので、忙しいミリ秒ごとに衝突します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Thời gian không đơn điệu', en: 'Wall time is not monotonic', ja: '壁時計は単調ではない' },
          body: {
            vi: 'NTP, máy ảo di chuyển, giây nhuận — đồng hồ hệ thống có thể nhảy lùi bất cứ lúc nào.',
            en: 'NTP, VM migrations, leap seconds — the system clock can jump backwards at any time.',
            ja: 'NTP、VMの移行、うるう秒——システム時計はいつでも逆戻りし得ます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Nhớ timestamp cuối và thuê số node',
          en: 'Remember the last timestamp, lease node numbers',
          ja: '最後の時刻を記憶し、ノード番号はリースで',
        },
        body: [
          {
            vi: 'Lưu timestamp cuối (`/idgen/last_ms/17`). Lùi ít: **chờ** tới `t=12`. Lùi nhiều: **từ chối và cảnh báo**. Số node được **lease trong etcd** (30 s) nên không bao giờ có hai node dùng chung.',
            en: 'Keep the last timestamp (`/idgen/last_ms/17`). Small step back: **wait** for `t=12`. Large step: **refuse and alert**. Node numbers are **leased in etcd** (30 s), so no two nodes ever share one.',
            ja: '最後の時刻（`/idgen/last_ms/17`）を保持。小さな戻りは `t=12` まで **待つ**。大きな戻りは **拒否してアラート**。ノード番号は **etcdでリース**（30秒）するので、2ノードが共有することはありません。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *sao không dùng UUIDv4?* Nó 128 bit và ngẫu nhiên, nên insert B-tree rơi vào trang ngẫu nhiên. UUIDv7 sửa được thứ tự nhưng vẫn **to gấp đôi**.',
            en: 'Follow-up: *why not UUIDv4?* It is 128 bits and random, so B-tree inserts land on random pages. UUIDv7 fixes the order but is still **twice the size**.',
            ja: '追加質問：*なぜUUIDv4ではない？* 128ビットでランダムなため、B-treeの挿入がランダムなページに入ります。UUIDv7は順序を直しますが、それでも **2倍のサイズ** です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: bộ nhớ + lease etcd · Khóa: `node_id` (10 bit) · Ý tưởng: ghép bit kiểu Snowflake.',
            en: 'Store: in memory + etcd leases · Key: `node_id` (10 bits) · Idea: Snowflake bit packing.',
            ja: 'ストア：メモリ + etcdリース・キー：`node_id`（10ビット）・アイデア：Snowflakeのビット詰め。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Điều gì đảm bảo hai ID node không bao giờ cấp trùng ID trong cùng một millisecond?',
        en: 'What guarantees two ID nodes never issue the same ID in the same millisecond?',
        ja: '2つのIDノードが同じミリ秒に同じIDを発行しないことを保証するのは何ですか？',
      },
      options: [
        {
          vi: 'Mỗi node có số node 10-bit riêng, được lease trong etcd.',
          en: 'Each node has its own 10-bit node number, leased in etcd.',
          ja: '各ノードがetcdでリースした固有の10ビットのノード番号を持つこと。',
        },
        {
          vi: 'Các node hỏi nhau qua etcd trước mỗi ID.',
          en: 'Nodes ask each other through etcd before every ID.',
          ja: 'ノードがIDごとにetcd経由で互いに確認すること。',
        },
        {
          vi: 'NTP giữ mọi đồng hồ khớp nhau tuyệt đối.',
          en: 'NTP keeps every clock perfectly in sync.',
          ja: 'NTPがすべての時計を完全に同期させること。',
        },
        {
          vi: 'Orders DB từ chối ID trùng nên app thử lại.',
          en: 'The Orders DB rejects duplicates and the app retries.',
          ja: 'Orders DBが重複を拒否し、アプリが再試行すること。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Số node nằm ngay trong ID, nên hai node khác số không thể sinh cùng giá trị. Phối hợp chỉ xảy ra một lần lúc boot qua lease etcd, không phải mỗi request.',
        en: 'The node number is embedded in the ID, so two nodes with different numbers cannot produce the same value. Coordination happens once at boot through the etcd lease, not per request.',
        ja: 'ノード番号がIDに埋め込まれているため、番号の異なる2ノードは同じ値を生成できません。調整は起動時のetcdリースで一度だけ行い、リクエストごとではありません。',
      },
    },
  },
  {
    id: 'distributed-cache',
    num: 4,
    moduleId: 'core-infra',
    ext: 'png',
    tag: {
      vi: '100M DAU × 50 LƯỢT ĐỌC · P99 < 5 ms',
      en: '100M DAU × 50 READS · P99 < 5 ms',
      ja: 'DAU 1億 × 50読み取り · P99 < 5 ms',
    },
    title: { vi: 'Cache phân tán', en: 'Distributed Cache', ja: '分散キャッシュ' },
    caption: {
      vi: 'Tỉ lệ hit 95% giữ cho database sống. Nhưng một hot key vẫn có thể quật ngã cả một node.',
      en: 'A 95% hit rate keeps the database alive. One hot key can still take a node down.',
      ja: 'ヒット率95%がデータベースを守ります。それでも1つのホットキーがノードを落とし得ます。',
    },
    idea: {
      vi: 'App kiểm tra L1 trong process (TTL 1 s), rồi hash key vào một node trên Redis ring; khi miss, Coalescer chỉ cho một caller nạp từ Primary DB. Ghi đi vào DB trước, change stream xóa key. Mẹo scale: consistent hashing chỉ di chuyển khoảng 1/N key khi thêm node, còn `hash % N` di chuyển gần hết.',
      en: 'The app checks an in-process L1 (1 s TTL), then hashes the key to one node on a Redis ring; on a miss, the Coalescer lets one caller load from the Primary DB. Writes hit the DB first and a change stream deletes the key. The trick: consistent hashing moves about 1/N of keys when a node joins, while `hash % N` moves almost all of them.',
      ja: 'アプリはプロセス内L1（TTL 1秒）を確認し、次にキーをハッシュしてRedisリング上の1ノードへ。ミス時はCoalescerが1つの呼び出し元だけにPrimary DBから読ませます。書き込みはDBが先で、change streamがキーを削除。鍵はコンシステントハッシュで、ノード追加時に動くキーは約1/N、`hash % N` ならほぼ全部が動きます。',
    },
    points: [
      {
        title: { vi: 'Consistent hashing, không phải hash % N.', en: 'Consistent hashing, not hash % N.', ja: 'hash % Nではなくコンシステントハッシュ。' },
        detail: {
          vi: 'Mỗi server có 150 virtual node trên ring. Thêm một node chỉ di chuyển ~1/N key thay vì làm lạnh gần hết cache.',
          en: 'Each server owns 150 virtual nodes on the ring. Adding a node moves ~1/N of keys instead of chilling almost the whole cache.',
          ja: '各サーバーはリング上に150個の仮想ノードを持ちます。ノード追加で動くのは約1/Nのキーだけで、キャッシュのほぼ全体が冷えることはありません。',
        },
      },
      {
        title: { vi: 'Gộp miss: một lần nạp cho mỗi key.', en: 'Coalesce misses: one load per key.', ja: 'ミスを集約：キーごとに1回の読み込み。' },
        detail: {
          vi: 'Khi key hết hạn, chỉ một caller giữ `lock:{key}` (NX PX 3000) và đọc DB; những caller khác chờ và dùng chung kết quả — 6 request thành 1 query.',
          en: 'When a key expires, one caller holds `lock:{key}` (NX PX 3000) and reads the DB; the rest wait and share the answer — 6 requests become 1 query.',
          ja: 'キー失効時、1つの呼び出し元だけが `lock:{key}`（NX PX 3000）を取りDBを読み、残りは待って結果を共有——6リクエストが1クエリになります。',
        },
      },
      {
        title: { vi: 'Ghi thì xóa key, đừng cập nhật.', en: 'On write, delete the key — don’t update it.', ja: '書き込み時はキーを更新せず削除。' },
        detail: {
          vi: 'Hai writer cập nhật cache sai thứ tự sẽ để lại dữ liệu cũ. Xóa key buộc lần đọc kế tiếp nạp sự thật từ DB.',
          en: 'Two writers updating the cache out of order leave it stale. Deleting forces the next read to load the truth from the DB.',
          ja: '2つの書き手が順不同でキャッシュを更新すると古いデータが残ります。削除なら次の読み取りがDBから真の値を読みます。',
        },
      },
    ],
    resources: [
      { title: 'Consistent hashing', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Consistent_hashing' },
      { title: 'Cache stampede', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cache_stampede' },
      { title: 'singleflight package', source: 'Go · golang.org/x/sync', url: 'https://pkg.go.dev/golang.org/x/sync/singleflight' },
    ],
    paper: 'Consistent Hashing and Random Trees, Karger et al. (STOC 1997)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/258533.258660',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '174K lượt đọc/s, và DB chỉ thấy 5% trong số đó',
          en: '174K reads/s, and the DB sees only 5% of them',
          ja: '174K読み取り/秒、DBに届くのはその5%だけ',
        },
        body: [
          {
            vi: '`100M × 50 ÷ 86,400` ≈ **57,9K lượt đọc/s**, đỉnh ×3 là **174K/s**. Với 95% hit, DB chỉ nhận `174K × 5%` ≈ **8,7K/s** — giảm hit xuống 90% là tải DB tăng gấp đôi.',
            en: '`100M × 50 ÷ 86,400` ≈ **57.9K reads/s**, and a 3× peak is **174K/s**. At a 95% hit rate the DB sees `174K × 5%` ≈ **8.7K/s** — drop to 90% and DB load doubles.',
            ja: '`100M × 50 ÷ 86,400` ≈ **57.9K読み取り/秒**、ピーク3倍で **174K/秒**。ヒット率95%ならDBは `174K × 5%` ≈ **8.7K/秒**——90%に落ちるとDB負荷は2倍です。',
          },
          {
            vi: 'Hot set: `200M × 1 KB` ≈ **200 GB**. Với 25 GB mỗi node, cần **8 node** Redis. Key có dạng `user:{id}:v3`, giá trị JSON khoảng 1 KB.',
            en: 'Hot set: `200M × 1 KB` ≈ **200 GB**. At 25 GB per node that is **8 Redis nodes**. Keys look like `user:{id}:v3`, with a JSON value of about 1 KB.',
            ja: 'ホットセット：`200M × 1 KB` ≈ **200 GB**。1ノード25 GBなら **Redis 8ノード**。キーは `user:{id}:v3`、値は約1 KBのJSONです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Tỉ lệ miss mới là con số thật', en: 'The miss rate is the real number', ja: '本当に重要なのはミス率' },
          body: {
            vi: '95% → 90% hit nghe nhỏ, nhưng miss tăng từ 5% lên 10% — DB phải chịu gấp đôi.',
            en: '95% → 90% hits sounds small, but misses go from 5% to 10% — the DB takes twice the load.',
            ja: 'ヒット率95%→90%は小さく聞こえますが、ミスは5%→10%でDB負荷は2倍になります。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Write path', ja: '書き込み' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Ghi DB trước, change stream xóa key sau',
          en: 'Write the DB first, let the change stream delete the key',
          ja: 'まずDBに書き、change streamがキーを削除',
        },
        body: [
          {
            vi: '**W1** Write API cập nhật database trước. **W2** Commit xuất hiện trên change stream. **W3** Một consumer **xóa key** (`DEL user:42`); lần đọc kế tiếp sẽ nạp dữ liệu mới.',
            en: '**W1** The Write API updates the database first. **W2** The commit shows up on the change stream. **W3** A consumer **deletes the key** (`DEL user:42`); the next read loads fresh data.',
            ja: '**W1** Write APIがまずデータベースを更新。**W2** コミットがchange streamに現れる。**W3** コンシューマーが **キーを削除**（`DEL user:42`）し、次の読み取りが新しいデータを読み込みます。',
          },
          {
            vi: 'Invalidate dựa trên commit thật, không dựa vào code app nhớ gọi. TTL `3600s + random(0..300)` là lưới an toàn nếu một event bị lỡ — và jitter giúp các key không hết hạn cùng lúc.',
            en: 'Invalidation is driven by real commits, not by app code remembering to call it. A TTL of `3600s + random(0..300)` is the safety net if an event is missed — and the jitter stops keys expiring together.',
            ja: '無効化はアプリが呼び忘れないことに頼らず、実際のコミットで駆動します。`3600s + random(0..300)` のTTLはイベント取りこぼし時の安全網で、ジッターでキーの同時失効も防ぎます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Consistent hashing di chuyển khoảng 1/N key khi một node tham gia. `hash % N` sẽ di chuyển gần như tất cả.',
            en: 'Consistent hashing moves about 1/N of the keys when a node joins. `hash % N` would move almost all of them.',
            ja: 'コンシステントハッシュはノード参加時に約1/Nのキーしか動かしません。`hash % N` ではほぼ全部が動きます。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Read path', ja: '読み取り' },
        badge: { vi: 'R1 → R4', en: 'R1 → R4', ja: 'R1 → R4' },
        badgeTone: 'green',
        title: {
          vi: 'L1, rồi ring, rồi đúng một lần nạp',
          en: 'L1, then the ring, then exactly one load',
          ja: 'L1、次にリング、そしてただ1回の読み込み',
        },
        body: [
          {
            vi: '**R1** App kiểm tra bộ nhớ của chính nó — key rất nóng dừng ở đây. **R2** Client hash key vào một node Redis trên ring. **R3** Khi miss, Coalescer cho **một caller** nạp key, phần còn lại chờ. **R4** Caller đó đọc DB và lấp cả hai lớp cache.',
            en: '**R1** The app checks its own memory — very hot keys stop here. **R2** The client hashes the key to one Redis node on the ring. **R3** On a miss, the Coalescer lets **one caller** load the key while the rest wait. **R4** That loader reads the DB and fills both caches.',
            ja: '**R1** アプリは自身のメモリを確認——非常にホットなキーはここで終わる。**R2** クライアントがキーをハッシュしリング上の1つのRedisノードへ。**R3** ミス時、Coalescerは **1つの呼び出し元** だけに読み込ませ、残りは待つ。**R4** その読み込み役がDBを読み、両方のキャッシュを埋めます。',
          },
          {
            vi: 'Single-flight: key hết hạn ở t=0, 6 request cùng tới — không có nó là **6 query DB**, có nó là **1 query**. Bật nút **tình huống** để xem stampede khi không gộp miss.',
            en: 'Single-flight: a key expires at t=0 and 6 requests arrive — without it that is **6 DB queries**, with it **1 query**. Flip the **scenario** toggle to see a stampede with no coalescing.',
            ja: 'Single-flight：t=0でキーが失効し6リクエストが到着——なければ **DBクエリ6回**、あれば **1回**。**シナリオ** 切替で集約なしのスタンピードを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Lock có thời hạn', en: 'A lock with a timeout', ja: 'タイムアウト付きのロック' },
          body: {
            vi: '`SET lock:user:42 pod7 NX PX 3000` — nếu pod nạp bị chết, lock tự hết sau 3 s và caller khác thay thế.',
            en: '`SET lock:user:42 pod7 NX PX 3000` — if the loading pod dies, the lock expires after 3 s and another caller takes over.',
            ja: '`SET lock:user:42 pod7 NX PX 3000`——読み込み中のPodが死んでも、ロックは3秒で切れ別の呼び出し元が引き継ぎます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Hot key hết hạn và hàng nghìn miss cùng đổ xuống',
          en: 'A hot key expires and thousands of misses land at once',
          ja: 'ホットキーが失効し、数千のミスが一斉に押し寄せる',
        },
        body: [
          {
            vi: 'Một hot key hết hạn và **hàng nghìn request miss cùng lúc**. Tất cả chạy cùng một query, DB chậm lại, và miss càng chồng chất — một **cache stampede**.',
            en: 'A hot key expires and **thousands of requests miss at once**. They all run the same query, the DB slows down, and the misses pile up — a **cache stampede**.',
            ja: 'ホットキーが失効し **数千のリクエストが同時にミス**。全員が同じクエリを実行し、DBが遅くなり、ミスがさらに積み上がる——**キャッシュスタンピード** です。',
          },
          {
            vi: 'Node Redis giữ key đó cũng nóng rực: mọi request cho key đều hash về **đúng một node**, dù ring có 8 node.',
            en: 'The Redis node that owns the key runs hot too: every request for it hashes to **exactly one node**, even though the ring has 8.',
            ja: 'そのキーを持つRedisノードも過熱します。リングに8ノードあっても、そのキーへのリクエストは **ちょうど1ノード** にハッシュされます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Miss sinh ra miss', en: 'Misses breed misses', ja: 'ミスがミスを生む' },
          body: {
            vi: 'DB càng chậm, key càng lâu được lấp lại, và càng nhiều request rơi vào khoảng trống đó.',
            en: 'The slower the DB, the longer the key stays empty, and the more requests fall into that gap.',
            ja: 'DBが遅いほどキーが空の時間が延び、その隙間に落ちるリクエストが増えます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Gộp miss, jitter TTL, L1 cho key nóng nhất',
          en: 'Coalesce misses, jitter TTLs, L1 for the hottest keys',
          ja: 'ミス集約、TTLジッター、最もホットなキーはL1',
        },
        body: [
          {
            vi: '**Gộp miss** thành một lần nạp cho mỗi key, thêm **jitter ngẫu nhiên vào TTL**, và giữ các key nóng nhất trong **bộ nhớ process 1 s**. L1 hấp thụ key viral trước khi nó chạm tới ring.',
            en: '**Coalesce misses** to one load per key, add **random jitter to TTLs**, and hold the hottest keys in **process memory for 1 s**. L1 absorbs a viral key before it ever reaches the ring.',
            ja: '**ミスを集約** してキーごとに1回の読み込みにし、**TTLにランダムなジッター** を加え、最もホットなキーを **プロセスメモリに1秒** 保持。L1がバイラルなキーをリングに届く前に吸収します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *sao xóa key mà không cập nhật?* Hai writer có thể cập nhật cache **sai thứ tự** và để lại dữ liệu cũ. Xóa key thì lần đọc kế tiếp nạp **sự thật**.',
            en: 'Follow-up: *why delete the key instead of updating it?* Two writers can update the cache **in the wrong order** and leave it stale. A delete makes the next read load **the truth**.',
            ja: '追加質問：*なぜキーを更新せず削除する？* 2つの書き手が **誤った順序** でキャッシュを更新し古い値を残し得ます。削除なら次の読み取りが **真の値** を読み込みます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis Cluster · Khóa: `hash(key)` trên ring · Ý tưởng: L1 + gộp request.',
            en: 'Store: Redis Cluster · Key: `hash(key)` on a ring · Idea: L1 + request coalescing.',
            ja: 'ストア：Redis Cluster・キー：リング上の `hash(key)`・アイデア：L1 + リクエスト集約。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Một hot key hết hạn và 6 request miss cùng lúc. Với Coalescer, DB nhận bao nhiêu query?',
        en: 'A hot key expires and 6 requests miss at once. With the Coalescer, how many queries reach the DB?',
        ja: 'ホットキーが失効し6リクエストが同時にミスしました。Coalescerがある場合、DBに届くクエリは何件？',
      },
      options: [
        {
          vi: '6 — mỗi request tự nạp key của mình.',
          en: '6 — each request loads the key itself.',
          ja: '6件——各リクエストが自分で読み込む。',
        },
        {
          vi: '0 — Redis tự nạp lại key đã hết hạn.',
          en: '0 — Redis reloads expired keys on its own.',
          ja: '0件——Redisが失効したキーを自動で再読込する。',
        },
        {
          vi: '3 — một nửa chờ, một nửa đọc DB.',
          en: '3 — half wait, half read the DB.',
          ja: '3件——半分は待ち、半分がDBを読む。',
        },
        {
          vi: '1 — một caller nạp, năm caller kia chờ và dùng chung kết quả.',
          en: '1 — one caller loads, the other five wait and share the answer.',
          ja: '1件——1つが読み込み、残り5つは待って結果を共有する。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Single-flight dùng `lock:{key}` để chỉ một caller đọc DB; những caller còn lại chờ câu trả lời đầu tiên. 6 query thành 1.',
        en: 'Single-flight uses `lock:{key}` so only one caller reads the DB; the others wait for the first answer. Six queries become one.',
        ja: 'Single-flightは `lock:{key}` で1つの呼び出し元だけにDBを読ませ、他は最初の結果を待ちます。6クエリが1つになります。',
      },
    },
  },
  {
    id: 'api-gateway',
    num: 5,
    moduleId: 'core-infra',
    ext: 'png',
    tag: {
      vi: '5 TỶ REQUEST/NGÀY · OVERHEAD GATEWAY < 5 ms',
      en: '5B REQUESTS/DAY · GATEWAY OVERHEAD < 5 ms',
      ja: '1日50億リクエスト · ゲートウェイ負荷 < 5 ms',
    },
    title: { vi: 'API Gateway + Load Balancer', en: 'API Gateway + Load Balancer', ja: 'APIゲートウェイ + ロードバランサー' },
    caption: {
      vi: 'L4 chuyển gói tin thật nhanh. L7 đọc request và loại backend hỏng ra khỏi vòng quay.',
      en: 'L4 moves packets fast. L7 reads the request and keeps bad backends out of rotation.',
      ja: 'L4はパケットを高速に転送し、L7はリクエストを読んで不調なバックエンドをローテーションから外します。',
    },
    idea: {
      vi: 'Anycast DNS đưa client tới region gần nhất, L4 chọn pod gateway theo kết nối, và L7 gateway kết thúc TLS, xác thực, định tuyến tới pod backend ít bận nhất. Mỗi backend có pool kết nối riêng, timeout ngắn và circuit breaker; retry budget giới hạn retry ở mức thêm tối đa 10% traffic.',
      en: 'Anycast DNS lands clients in the nearest region, L4 picks a gateway pod by connection, and the L7 gateway ends TLS, authenticates and routes to the least busy backend pod. Each backend gets its own connection pool, a short timeout and a circuit breaker; a retry budget caps retries at 10% extra traffic.',
      ja: 'Anycast DNSでクライアントを最寄りリージョンへ、L4は接続単位でゲートウェイPodを選び、L7ゲートウェイがTLS終端・認証を行い最も空いているバックエンドPodへルーティングします。各バックエンドに専用の接続プール・短いタイムアウト・サーキットブレーカーを持たせ、リトライ予算でリトライを追加トラフィック10%までに抑えます。',
    },
    points: [
      {
        title: { vi: 'L4 nhanh, L7 thông minh.', en: 'L4 is fast, L7 is smart.', ja: 'L4は速く、L7は賢い。' },
        detail: {
          vi: 'L4 chọn pod theo IP + port, không đọc URL. L7 kết thúc TLS, kiểm tra JWT, áp giới hạn 100/s mỗi key và định tuyến theo path.',
          en: 'L4 picks a pod by IP + port and never reads the URL. L7 ends TLS, checks the JWT, applies a 100/s per-key limit and routes by path.',
          ja: 'L4はIP + ポートでPodを選びURLは読みません。L7はTLS終端、JWT検証、キーごと100/秒の制限、パスによるルーティングを行います。',
        },
      },
      {
        title: { vi: 'Retry budget chặn bão retry.', en: 'A retry budget stops retry storms.', ja: 'リトライ予算でリトライの嵐を防ぐ。' },
        detail: {
          vi: 'Retry chỉ được thêm tối đa 10% traffic (và chỉ 1 lần cho GET), nên một service chậm không bị chôn vùi dưới chính các retry.',
          en: 'Retries may add at most 10% extra traffic (and only 1 retry, GET only), so a slow service never gets buried by them.',
          ja: 'リトライは追加トラフィック最大10%（GETのみ1回）に制限されるため、遅いサービスがリトライに埋もれません。',
        },
      },
      {
        title: { vi: 'Bulkhead + circuit breaker cô lập lỗi.', en: 'Bulkheads + breakers isolate failure.', ja: 'バルクヘッド + ブレーカーで障害を隔離。' },
        detail: {
          vi: 'Pool kết nối riêng cho từng backend; 50% lỗi trong 10 s thì breaker mở 30 s và fail fast. Trang vẫn trả về, chỉ thiếu phần reviews.',
          en: 'A separate pool per backend; at 50% errors in 10 s the breaker opens for 30 s and fails fast. The page still returns, just without reviews.',
          ja: 'バックエンドごとに専用プール。10秒で50%エラーならブレーカーが30秒開きフェイルファスト。ページはレビュー抜きで返ります。',
        },
      },
    ],
    resources: [
      { title: 'CircuitBreaker', source: 'martinfowler.com', url: 'https://martinfowler.com/bliki/CircuitBreaker.html' },
      { title: 'Envoy Proxy documentation', source: 'envoyproxy.io', url: 'https://www.envoyproxy.io/docs' },
      { title: 'Anycast', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Anycast' },
    ],
    paper: 'Maglev: A Fast and Reliable Software Network Load Balancer, Eisenbud et al. (NSDI 2016)',
    paperUrl: 'https://www.usenix.org/conference/nsdi16/technical-sessions/presentation/eisenbud',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '174K request/s lúc đỉnh và 17,4K request đang bay',
          en: '174K requests/s at peak and 17.4K in flight',
          ja: 'ピーク174Kリクエスト/秒、処理中17.4K',
        },
        body: [
          {
            vi: '5 tỷ request/ngày ÷ 86.400 ≈ **57,9K/s**, đỉnh ×3 là **174K/s**. Với response 10 KB, egress đỉnh là `174K × 10 KB × 8` ≈ **13,9 Gb/s**; gateway chỉ được thêm **dưới 5 ms**.',
            en: '5B requests/day ÷ 86,400 ≈ **57.9K/s**, and a 3× peak is **174K/s**. With 10 KB responses, peak egress is `174K × 10 KB × 8` ≈ **13.9 Gb/s**; the gateway may add **under 5 ms**.',
            ja: '1日50億リクエスト ÷ 86,400 ≈ **57.9K/秒**、ピーク3倍で **174K/秒**。10 KBのレスポンスならピーク送信量は `174K × 10 KB × 8` ≈ **13.9 Gb/s**。ゲートウェイの追加は **5 ms未満** です。',
          },
          {
            vi: 'Định luật Little: `174K × 0.1 s` ≈ **17,4K request đang xử lý** nếu backend trả lời trong 100 ms. Ở 5K/s mỗi pod, cần `174K ÷ 5K` ≈ **35 pod** gateway.',
            en: 'Little’s law: `174K × 0.1 s` ≈ **17.4K requests in flight** if backends answer in 100 ms. At 5K/s per pod you need `174K ÷ 5K` ≈ **35 gateway pods**.',
            ja: 'リトルの法則：バックエンドが100 msで応答するなら `174K × 0.1 s` ≈ **処理中17.4K**。1 Pod 5K/秒なら `174K ÷ 5K` ≈ **35 Pod** 必要です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Đếm request đang bay', en: 'Count what is in flight', ja: '処理中の数を数える' },
          body: {
            vi: 'Request/s cho biết throughput; request đang bay cho biết cần bao nhiêu kết nối — và đó là thứ sẽ cạn khi backend chậm.',
            en: 'Requests/s tells you throughput; requests in flight tells you how many connections you need — and that is what runs out when a backend slows.',
            ja: 'リクエスト/秒はスループット、処理中の数は必要な接続数を示します。バックエンドが遅くなると尽きるのは後者です。',
          },
        },
      },
      {
        label: { vi: 'Đường request', en: 'Request path', ja: 'リクエスト' },
        badge: { vi: 'Q1 → Q4', en: 'Q1 → Q4', ja: 'Q1 → Q4' },
        badgeTone: 'blue',
        title: {
          vi: 'DNS → L4 → L7 → pod ít bận nhất',
          en: 'DNS → L4 → L7 → the least busy pod',
          ja: 'DNS → L4 → L7 → 最も空いているPod',
        },
        body: [
          {
            vi: '**Q1** DNS trả về một IP anycast, client vào region gần nhất. **Q2** L4 balancer chọn pod gateway **theo kết nối, không theo URL**. **Q3** Gateway kết thúc TLS, kiểm tra token và áp giới hạn. **Q4** Nó khớp path và gọi pod Orders **ít bận nhất**.',
            en: '**Q1** DNS returns an anycast IP, so the client lands in a near region. **Q2** The L4 balancer picks a gateway pod **by connection, not by URL**. **Q3** The gateway ends TLS, checks the token and applies limits. **Q4** It matches the path and calls the **least busy** Orders pod.',
            ja: '**Q1** DNSがanycast IPを返し、クライアントは近いリージョンへ。**Q2** L4バランサーは **URLではなく接続単位** でゲートウェイPodを選ぶ。**Q3** ゲートウェイがTLS終端、トークン検証、制限を適用。**Q4** パスを照合し、**最も空いている** Orders Podを呼びます。',
          },
          {
            vi: 'Route `/v1/orders/*` → `orders-svc`: timeout 800 ms, retry 1 lần (chỉ GET), `balancer: least_request`, auth JWT, giới hạn 100/s mỗi key.',
            en: 'Route `/v1/orders/*` → `orders-svc`: 800 ms timeout, 1 retry (GET only), `balancer: least_request`, JWT auth, 100/s per key.',
            ja: 'ルート `/v1/orders/*` → `orders-svc`：タイムアウト800 ms、リトライ1回（GETのみ）、`balancer: least_request`、JWT認証、キーごと100/秒。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Đặt retry budget: retry chỉ được thêm tối đa 10% traffic, nên một service chậm không bao giờ bị chôn vùi bởi chúng.',
            en: 'Set a retry budget: retries may add at most 10% extra traffic, so a slow service never gets buried by them.',
            ja: 'リトライ予算を設定：リトライは追加トラフィック最大10%まで。遅いサービスがリトライに埋もれることはありません。',
          },
        },
      },
      {
        label: { vi: 'Health check', en: 'Health path', ja: 'ヘルス経路' },
        badge: { vi: 'H1 → H3', en: 'H1 → H3', ja: 'H1 → H3' },
        badgeTone: 'green',
        title: {
          vi: 'Probe, breaker, và đẩy route không cần restart',
          en: 'Probes, breakers, and route pushes without restarts',
          ja: 'プローブ、ブレーカー、再起動なしのルート配信',
        },
        body: [
          {
            vi: '**H1** Gateway probe `GET /healthz` mỗi pod mỗi 5 s; 3 lần lỗi là bị loại. **H2** Reviews vượt 50% lỗi: breaker **mở**, call fail fast. **H3** Control plane đẩy thay đổi route xuống pod — không restart, không rớt call.',
            en: '**H1** The gateway probes `GET /healthz` on each pod every 5 s; 3 fails and it is out. **H2** Reviews passes 50% errors: its breaker **opens**, calls fail fast. **H3** The control plane pushes route changes to pods — no restart, no dropped calls.',
            ja: '**H1** ゲートウェイは各Podに5秒ごとに `GET /healthz` を送り、3回失敗で除外。**H2** Reviewsがエラー50%超：ブレーカーが **開き** フェイルファスト。**H3** コントロールプレーンがルート変更をPodへ配信——再起動なし、コール欠落なし。',
          },
          {
            vi: 'Breaker có ba trạng thái: **CLOSED** → (50% lỗi trong 10 s) → **OPEN** → (sau 30 s) → **HALF-OPEN**; probe qua thì về CLOSED, lỗi thì mở lại. Bật nút **tình huống** để xem khi không có breaker.',
            en: 'The breaker has three states: **CLOSED** → (50% errors in 10 s) → **OPEN** → (after 30 s) → **HALF-OPEN**; a passing probe closes it, a failure reopens it. Flip the **scenario** toggle to see the gateway without breakers.',
            ja: 'ブレーカーは3状態：**CLOSED** →（10秒で50%エラー）→ **OPEN** →（30秒後）→ **HALF-OPEN**。プローブ成功でCLOSED、失敗で再びOPEN。**シナリオ** 切替でブレーカーなしの場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Open = fail fast', en: 'Open = fail fast', ja: 'Open = フェイルファスト' },
          body: {
            vi: 'Khi breaker mở, không thread nào phải chờ một service đã chết.',
            en: 'While the breaker is open, no thread waits on a dead service.',
            ja: 'ブレーカーが開いている間、死んだサービスを待つスレッドはありません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Reviews chậm 10 s kéo cả Orders chết theo',
          en: 'Reviews slows to 10 s and drags Orders down with it',
          ja: 'Reviewsが10秒に遅延し、Ordersも巻き込む',
        },
        body: [
          {
            vi: 'Reviews chậm tới **10 s**. Kết nối của gateway **đầy dần** vì phải chờ nó, và các route khỏe như **Orders cũng bắt đầu timeout**.',
            en: 'Reviews slows to **10 s**. Gateway connections **fill up** waiting for it, and healthy routes such as **Orders start timing out too**.',
            ja: 'Reviewsが **10秒** に遅延。ゲートウェイの接続はそれを待って **埋まっていき**、Ordersのような健全なルートまで **タイムアウトし始めます**。',
          },
          {
            vi: 'Theo định luật Little, latency tăng từ 100 ms lên 10 s nghĩa là số request đang bay của route đó tăng **100 lần** — một pool chung sẽ cạn rất nhanh.',
            en: 'By Little’s law, latency going from 100 ms to 10 s means **100×** more requests in flight for that route — a shared pool drains fast.',
            ja: 'リトルの法則より、レイテンシが100 msから10秒になればそのルートの処理中リクエストは **100倍** ——共有プールはすぐに枯渇します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Chậm tệ hơn chết', en: 'Slow is worse than dead', ja: '遅いのは落ちるより悪い' },
          body: {
            vi: 'Service chết trả lỗi ngay; service chậm giữ kết nối và tài nguyên của bạn làm con tin.',
            en: 'A dead service fails instantly; a slow one holds your connections and resources hostage.',
            ja: '落ちたサービスは即座に失敗しますが、遅いサービスは接続とリソースを人質に取ります。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Bulkhead, timeout ngắn, circuit breaker',
          en: 'Bulkheads, short timeouts, circuit breakers',
          ja: 'バルクヘッド、短いタイムアウト、サーキットブレーカー',
        },
        body: [
          {
            vi: 'Cho mỗi backend **pool kết nối riêng** (bulkhead), **timeout ngắn** và một **circuit breaker**. Khi Reviews hỏng, trả về trang **không có phần reviews** — Orders không hề bị ảnh hưởng.',
            en: 'Give each backend **its own connection pool** (a bulkhead), a **short timeout** and a **circuit breaker**. When Reviews fails, return the page **without reviews** — Orders never notices.',
            ja: '各バックエンドに **専用の接続プール**（バルクヘッド）、**短いタイムアウト**、**サーキットブレーカー** を。Reviewsが壊れたら **レビュー抜き** でページを返し、Ordersは影響を受けません。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *gateway có phải single point of failure?* Một pod thì có. Chạy **35+ pod không trạng thái trên 3 zone** sau L4, với **2 node L4 chia sẻ IP qua BGP**.',
            en: 'Follow-up: *isn’t the gateway a single point of failure?* One pod is. Run **35+ stateless pods over 3 zones** behind L4, with **2 L4 nodes sharing the IP by BGP**.',
            ja: '追加質問：*ゲートウェイは単一障害点では？* 1 Podならそうです。L4の背後で **3ゾーンに35以上のステートレスPod** を動かし、**2台のL4ノードがBGPでIPを共有** します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: config trong etcd · Khóa: không có, pod không trạng thái · Ý tưởng: circuit breaker + bulkhead.',
            en: 'Store: config in etcd · Key: none, stateless pods · Idea: circuit breaker + bulkheads.',
            ja: 'ストア：etcdの設定・キー：なし（ステートレスPod）・アイデア：サーキットブレーカー + バルクヘッド。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Reviews chậm tới 10 s và Orders bắt đầu timeout dù vẫn khỏe. Cách sửa trực tiếp nhất là gì?',
        en: 'Reviews slows to 10 s and Orders starts timing out even though it is healthy. What is the most direct fix?',
        ja: 'Reviewsが10秒に遅延し、健全なOrdersまでタイムアウトし始めました。最も直接的な対策は？',
      },
      options: [
        {
          vi: 'Tăng số lần retry cho mọi route để bù request lỗi.',
          en: 'Raise retries on every route to make up for failed calls.',
          ja: '失敗分を補うため全ルートのリトライ回数を増やす。',
        },
        {
          vi: 'Pool kết nối riêng cho từng backend, timeout ngắn và circuit breaker cho Reviews.',
          en: 'A separate connection pool per backend, short timeouts and a circuit breaker on Reviews.',
          ja: 'バックエンドごとの専用接続プール、短いタイムアウト、Reviewsへのサーキットブレーカー。',
        },
        {
          vi: 'Chuyển L4 balancer sang định tuyến theo URL.',
          en: 'Switch the L4 balancer to route by URL.',
          ja: 'L4バランサーをURLでルーティングするよう変更する。',
        },
        {
          vi: 'Tăng TTL của anycast DNS để client ở yên một region.',
          en: 'Raise the anycast DNS TTL so clients stay in one region.',
          ja: 'クライアントが1リージョンに留まるようanycast DNSのTTLを延ばす。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Lỗi lan sang Orders vì các route dùng chung kết nối. Bulkhead cô lập pool, timeout ngắn giải phóng kết nối, và breaker mở để fail fast — retry thêm chỉ làm Reviews tệ hơn.',
        en: 'The failure spreads to Orders because routes share connections. Bulkheads isolate the pools, short timeouts free connections, and the breaker opens to fail fast — more retries would only bury Reviews further.',
        ja: '障害がOrdersに広がるのはルートが接続を共有しているからです。バルクヘッドでプールを分離し、短いタイムアウトで接続を解放し、ブレーカーでフェイルファスト。リトライを増やすとReviewsをさらに悪化させます。',
      },
    },
  },
];
