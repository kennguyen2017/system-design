import type { LessonData } from '../../../types';

export const SD_LESSONS_M4: LessonData[] = [
  // ───────────────────────────── 16 · Payments ─────────────────────────────
  {
    id: 'payments',
    num: 16,
    moduleId: 'commerce',
    ext: 'png',
    tag: {
      vi: '10M THANH TOÁN/NGÀY · ĐỈNH 348/s · TRỪ TIỀN 2 LẦN: 0',
      en: '10M PAYMENTS/DAY · PEAK 348/s · DOUBLE CHARGES: 0',
      ja: '1日1,000万決済 · ピーク348/s · 二重請求: 0',
    },
    title: { vi: 'Thanh toán kiểu Stripe', en: 'Stripe-Style Payments', ja: 'Stripe型決済' },
    caption: {
      vi: 'Một lần retry không bao giờ được trừ tiền hai lần, và từng xu phải nằm trong sổ cái.',
      en: 'A retry must never charge twice, and every cent must be in the ledger.',
      ja: '再試行で二重に請求してはならず、1セント残らず台帳に記録されなければなりません。',
    },
    idea: {
      vi: 'Mỗi `POST /payments` mang một Idempotency-Key được chèn vào DB **trước tiên**, nên retry chỉ nhận lại response đã lưu chứ không trừ tiền lần hai. Trạng thái mới, các dòng ledger ghi sổ kép và một dòng outbox commit trong **một transaction PostgreSQL**, nên sự kiện có thể trễ hoặc lặp nhưng không bao giờ mất.',
      en: 'Every `POST /payments` carries an Idempotency-Key that is inserted **first**, so a retry gets the saved response instead of a second charge. The new state, the double-entry ledger rows and an outbox row commit in **one PostgreSQL transaction**, so events can be late or repeated but never lost.',
      ja: 'すべての `POST /payments` はIdempotency-Keyを持ち、それを **最初に** 挿入するため、再試行は二重請求ではなく保存済みレスポンスを受け取ります。新しい状態、複式簿記の台帳行、outbox行は **1つのPostgreSQLトランザクション** でコミットされるので、イベントは遅れたり重複したりしても失われません。',
    },
    points: [
      {
        title: { vi: 'Chèn key trước khi làm bất cứ gì.', en: 'Insert the key before anything else.', ja: '何よりも先にキーを挿入する。' },
        detail: {
          vi: '`(merchant_id, key)` là primary key; key trùng thì trả response đã lưu. Giữ key 24h chỉ tốn 10M × 1 KB ≈ 10 GB.',
          en: '`(merchant_id, key)` is the primary key; a duplicate returns the saved response. Keeping keys 24 h costs only 10M × 1 KB ≈ 10 GB.',
          ja: '`(merchant_id, key)` が主キーで、重複時は保存済みレスポンスを返します。キーを24h保持しても10M × 1 KB ≈ 10 GBです。',
        },
      },
      {
        title: { vi: 'Timeout là "chưa rõ", không phải "thất bại".', en: 'A timeout is unknown, not failed.', ja: 'タイムアウトは「失敗」ではなく「不明」。' },
        detail: {
          vi: 'Mạng thẻ có thể đã trừ tiền rồi mới timeout. Retry với cùng key hoặc hỏi trạng thái, phần còn lại để reconciliation bắt.',
          en: 'The card network may have charged before timing out. Retry with the same key or query the status, and let reconciliation catch the rest.',
          ja: 'カードネットワークは請求後にタイムアウトしている可能性があります。同じキーで再試行するか状態を照会し、残りは照合処理に任せます。',
        },
      },
      {
        title: { vi: 'Ledger chỉ append, ghi sổ kép.', en: 'The ledger is append-only double entry.', ja: '台帳は追記のみの複式簿記。' },
        detail: {
          vi: 'Khách trả $50.00: mạng thẻ nợ 50.00 (debit) = merchant 48.50 + phí 1.50 (credit). Hoàn tiền là thêm dòng mới, không bao giờ UPDATE số dư.',
          en: 'Customer pays $50.00: network owes 50.00 (debit) = merchant 48.50 + our fee 1.50 (credit). A refund is new rows — never UPDATE a balance.',
          ja: '顧客が$50.00支払う：ネットワーク債権50.00（借方）= 加盟店48.50 + 手数料1.50（貸方）。返金は新しい行で、残高をUPDATEしません。',
        },
      },
    ],
    resources: [
      { title: 'Designing robust and predictable APIs with idempotency', source: 'Stripe Blog', url: 'https://stripe.com/blog/idempotency' },
      { title: 'Idempotent requests', source: 'Stripe API Docs', url: 'https://docs.stripe.com/api/idempotent_requests' },
      { title: 'Pattern: Transactional outbox', source: 'microservices.io', url: 'https://microservices.io/patterns/data/transactional-outbox.html' },
    ],
    paper: "Life beyond Distributed Transactions: an Apostate's Opinion, Pat Helland (CIDR 2007)",
    paperUrl: 'https://www.cidrdb.org/cidr2007/papers/cidr07p15.pdf',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'QPS thấp, cái giá của sai sót thì rất cao',
          en: 'Low QPS, very high stakes',
          ja: 'QPSは低いが、ミスの代償は非常に大きい',
        },
        body: [
          {
            vi: '10M thanh toán/ngày ÷ 86.400 ≈ **116/s**, đỉnh ×3 là **348/s**. Mỗi thanh toán sinh ~3 dòng ledger: `10M × 3 × 365 × 200 B` ≈ **2,19 TB/năm**. Giữ idempotency key 24h: `10M × 1 KB` = **10 GB**.',
            en: '10M payments/day ÷ 86,400 ≈ **116/s**, and a 3× peak is **348/s**. Each payment writes ~3 ledger rows: `10M × 3 × 365 × 200 B` ≈ **2.19 TB/year**. Keeping idempotency keys for 24 h: `10M × 1 KB` = **10 GB**.',
            ja: '1日1,000万決済 ÷ 86,400 ≈ **116/秒**、ピーク3倍で **348/秒**。1決済あたり台帳行は約3行：`10M × 3 × 365 × 200 B` ≈ **年2.19TB**。冪等キーを24h保持：`10M × 1 KB` = **10GB**。',
          },
          {
            vi: 'Con số đáng sợ là cái này: chỉ **0,01%** trừ tiền hai lần đã là `10M × 0,01%` = **1.000 khách bị trừ oan mỗi ngày**. Vì vậy mục tiêu là 0, không phải "ít".',
            en: 'The scary number is this one: a mere **0.01%** double-charge rate is `10M × 0.01%` = **1,000 wrongly charged customers a day**. So the target is zero, not "small".',
            ja: '怖いのはこの数字です。二重請求率がわずか **0.01%** でも `10M × 0.01%` = **1日1,000人** が誤請求されます。だから目標は「少ない」ではなくゼロです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Bài toán đúng đắn, không phải thông lượng', en: 'Correctness, not throughput', ja: 'スループットではなく正しさの問題' },
          body: {
            vi: '348/s vừa sức một primary PostgreSQL. Phần khó là đảm bảo mỗi đồng tiền đi đúng một lần.',
            en: '348/s fits on one PostgreSQL primary. The hard part is making every cent move exactly once.',
            ja: '348/秒は1台のPostgreSQLプライマリで足ります。難しいのは、すべてのお金をちょうど1回だけ動かすことです。',
          },
        },
      },
      {
        label: { vi: 'Trừ tiền', en: 'Charge path', ja: '請求経路' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Chèn key trước, rồi mới gọi mạng thẻ',
          en: 'Insert the key first, then call the network',
          ja: 'まずキーを挿入し、それからネットワークを呼ぶ',
        },
        body: [
          {
            vi: '**W1** `POST /payments` đến kèm header `Idempotency-Key`. **W2** Chèn key trước; nếu đã tồn tại thì trả response đã lưu. **W3** Lưu trạng thái "pending", rồi gọi mạng thẻ **với cùng key**. **W4** Trong một transaction: trạng thái mới, các dòng ledger và một dòng outbox.',
            en: '**W1** `POST /payments` arrives with an `Idempotency-Key` header. **W2** Insert the key first; if it exists, return the saved response. **W3** Save "pending", then call the network **with the same key**. **W4** In one transaction: the new state, the ledger rows and an outbox row.',
            ja: '**W1** `POST /payments` が `Idempotency-Key` ヘッダ付きで届く。**W2** まずキーを挿入し、既にあれば保存済みレスポンスを返す。**W3** 「pending」を保存し、**同じキーで** ネットワークを呼ぶ。**W4** 1トランザクションで新しい状態、台帳行、outbox行を書きます。',
          },
          {
            vi: 'Ví dụ ledger khi khách trả $50.00: `network owes` debit **50.00**; `merchant` credit **48.50** và `our fee` credit **1.50**. Tổng debit phải bằng tổng credit — mọi thanh toán đều cân.',
            en: 'Ledger example for a $50.00 payment: `network owes` debit **50.00**; `merchant` credit **48.50** and `our fee` credit **1.50**. Total debits must equal total credits — every payment balances.',
            ja: '$50.00の支払いの台帳例：`network owes` 借方 **50.00**、`merchant` 貸方 **48.50**、`our fee` 貸方 **1.50**。借方合計と貸方合計は一致しなければならず、すべての決済が釣り合います。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Dòng outbox commit cùng ledger, nên sự kiện có thể trễ hoặc lặp nhưng không bao giờ mất.',
            en: 'The outbox row commits with the ledger, so an event can be late or repeated but never lost.',
            ja: 'outbox行は台帳と一緒にコミットされるため、イベントは遅延・重複しても決して失われません。',
          },
        },
      },
      {
        label: { vi: 'Sự kiện', en: 'Event path', ja: 'イベント' },
        badge: { vi: 'E1 → E3', en: 'E1 → E3', ja: 'E1 → E3' },
        badgeTone: 'green',
        title: {
          vi: 'Relay đẩy sự kiện, reconciler đối soát mỗi ngày',
          en: 'The relay publishes, the reconciler checks daily',
          ja: 'リレーが配信し、照合処理が毎日チェック',
        },
        body: [
          {
            vi: '**E1** Relay đọc các dòng outbox chưa gửi và publish chúng. **E2** Merchant nhận webhook có ký số, được retry đến khi trả về 2xx. **E3** Mỗi ngày, so file của mạng thẻ với ledger và đánh dấu mọi chỗ lệch.',
            en: '**E1** The relay reads unsent outbox rows and publishes them. **E2** The merchant gets a signed webhook, retried until it returns 2xx. **E3** Each day, compare the network files with the ledger and flag any gap.',
            ja: '**E1** リレーが未送信のoutbox行を読んで配信。**E2** 加盟店は署名付きwebhookを受け取り、2xxが返るまで再送されます。**E3** 毎日ネットワークのファイルと台帳を突き合わせ、差異を検出します。',
          },
          {
            vi: 'Giao hàng là **at-least-once**, nên merchant phải khử trùng theo event id. Bật nút **tình huống** để xem retry mù với key mới làm lệch sổ ra sao.',
            en: 'Delivery is **at-least-once**, so merchants must dedupe by event id. Flip the **scenario** toggle to see how a blind retry with a new key opens a gap.',
            ja: '配信は **at-least-once** なので、加盟店はイベントIDで重複排除が必要です。**シナリオ** 切替で、新キーでの盲目的な再試行が差異を生む様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Hoàn tiền = dòng mới', en: 'Refund = new rows', ja: '返金 = 新しい行' },
          body: {
            vi: 'Không bao giờ UPDATE số dư. Append bút toán rồi cộng lại; lịch sử chính là audit trail, và mọi lỗ hổng hiện ra dưới dạng debit ≠ credit.',
            en: 'Never UPDATE a balance. Append entries and sum them; the history is your audit trail, and any gap shows up as debit ≠ credit.',
            ja: '残高をUPDATEしない。仕訳を追記して合計します。履歴が監査証跡となり、欠落は借方 ≠ 貸方として現れます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Mạng thẻ timeout sau khi đã trừ tiền',
          en: 'The network times out after charging the card',
          ja: 'カード請求後にネットワークがタイムアウト',
        },
        body: [
          {
            vi: 'Mạng thẻ timeout **sau khi đã trừ tiền**. Bạn không biết kết quả. Một lần retry mù với **key mới** sẽ trừ tiền hai lần.',
            en: 'The network times out **after it charged the card**. You do not know the result. A blind retry with **a new key** charges twice.',
            ja: 'ネットワークは **カードに請求した後で** タイムアウトします。結果は分かりません。**新しいキー** で盲目的に再試行すると二重請求になります。',
          },
          {
            vi: 'Bảng idempotency vô dụng nếu client sinh key mới mỗi lần retry — với tỉ lệ 0,01% đó là **1.000 lần trừ tiền đôi mỗi ngày**.',
            en: 'The idempotency table is useless if the client mints a new key per retry — at 0.01% that is **1,000 double charges a day**.',
            ja: 'クライアントが再試行ごとに新しいキーを作れば冪等テーブルは無意味です。0.01%なら **1日1,000件の二重請求** です。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Timeout ≠ thất bại', en: 'Timeout ≠ failure', ja: 'タイムアウト ≠ 失敗' },
          body: {
            vi: 'Coi timeout là thất bại rồi thử lại "cho chắc" chính là cách gây ra trừ tiền đôi.',
            en: 'Treating a timeout as a failure and retrying "to be safe" is exactly how double charges happen.',
            ja: 'タイムアウトを失敗とみなして「念のため」再試行することこそ、二重請求の原因です。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Cùng key, hỏi trạng thái, để reconciliation bắt phần còn lại',
          en: 'Same key, query status, let reconciliation catch the rest',
          ja: '同じキー・状態照会・残りは照合処理に',
        },
        body: [
          {
            vi: 'Coi timeout là **chưa rõ**, không phải thất bại. Retry với **cùng key**, hoặc hỏi trạng thái ở mạng thẻ, và để **reconciliation hằng ngày** bắt những gì còn sót.',
            en: 'Treat a timeout as **unknown**, not failed. Retry with **the same key**, or query the status, and let **daily reconciliation** catch the rest.',
            ja: 'タイムアウトは失敗ではなく **不明** として扱います。**同じキー** で再試行するか状態を照会し、残りは **日次照合** に任せます。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *vì sao lưu tiền bằng số nguyên?* Float không biểu diễn chính xác 0,10, nên tổng bị trôi. Lưu đơn vị nhỏ nhất (cent) bằng `BIGINT` kèm mã tiền tệ.',
            en: 'Follow-up: *why store money as integers?* Floats cannot hold 0.10 exactly, so sums drift. Store minor units (cents) as `BIGINT` plus a currency code.',
            ja: '追加質問：*なぜお金を整数で保存する？* 浮動小数点は0.10を正確に表せず合計がずれます。最小単位（セント）を `BIGINT` で、通貨コードと一緒に保存します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: PostgreSQL · Khóa: `merchant_id` · Ý tưởng: idempotency key + outbox.',
            en: 'Store: PostgreSQL · Key: `merchant_id` · Idea: idempotency key + outbox.',
            ja: 'ストア：PostgreSQL・キー：`merchant_id`・アイデア：冪等キー + outbox。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Mạng thẻ timeout khi đang trừ tiền. Payment API nên làm gì?',
        en: 'The card network times out mid-charge. What should the Payment API do?',
        ja: '請求中にカードネットワークがタイムアウトしました。Payment APIはどうすべき？',
      },
      options: [
        {
          vi: 'Đánh dấu thất bại để merchant retry với key mới.',
          en: 'Mark it failed so the merchant retries with a new key.',
          ja: '失敗とし、加盟店に新しいキーで再試行させる。',
        },
        {
          vi: 'Retry ngay lập tức với một key vừa sinh.',
          en: 'Retry immediately with a freshly generated key.',
          ja: '新たに生成したキーですぐ再試行する。',
        },
        {
          vi: 'Coi là chưa rõ: retry cùng key hoặc hỏi trạng thái, rồi đối soát sau.',
          en: 'Treat it as unknown: retry with the same key or query status, then reconcile.',
          ja: '不明として扱い、同じキーで再試行または状態照会し、後で照合する。',
        },
        {
          vi: 'Hoàn tiền trước cho khách để an toàn.',
          en: 'Refund the customer up front to be safe.',
          ja: '安全のため先に顧客へ返金する。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Mạng thẻ có thể đã trừ tiền. Cùng key giúp mạng thẻ và bảng idempotency nhận ra lần retry; reconciliation hằng ngày bắt mọi chỗ lệch còn lại.',
        en: 'The network may already have charged. The same key lets the network and the idempotency table recognise the retry; daily reconciliation catches any remaining gap.',
        ja: 'ネットワークは既に請求済みかもしれません。同じキーならネットワークと冪等テーブルが再試行を認識でき、残りの差異は日次照合が検出します。',
      },
    },
  },

  // ───────────────────────────── 17 · Flash sale ─────────────────────────────
  {
    id: 'flash-sale',
    num: 17,
    moduleId: 'commerce',
    ext: 'png',
    tag: {
      vi: '5M FAN · 50K GHẾ · 83,3K/s ĐỔ VÀO · BÁN LỐ: 0',
      en: '5M FANS · 50K SEATS · 83.3K/s ARRIVALS · OVERSOLD: 0',
      ja: 'ファン500万 · 座席5万 · 到着83.3K/s · 過剰販売: 0',
    },
    title: { vi: 'Flash sale kiểu Ticketmaster', en: 'Ticketmaster-Style Flash Sale', ja: 'Ticketmaster型フラッシュセール' },
    caption: {
      vi: 'Cầu gấp 200 lần cung, nên hãy bảo vệ database và làm cho việc chờ trở nên công bằng.',
      en: 'Demand is 200 times supply, so protect the database and make the wait fair.',
      ja: '需要は供給の200倍。だからデータベースを守り、待ち時間を公平にします。',
    },
    idea: {
      vi: 'Fan vào **phòng chờ** và nhận số thứ tự ngẫu nhiên (`ZADD NX`); mỗi phút chỉ 500 người nhận vé vào có ký để tới Booking API. Ghế được giữ bằng Redis `SET NX EX 300` cho nhanh, còn `PRIMARY KEY (event_id, seat_id)` trong PostgreSQL là sự thật — Redis mất hold cũng không thể bán trùng.',
      en: 'Fans enter a **waiting room** and get a random queue number (`ZADD NX`); only 500 buyers a minute get a signed pass to the Booking API. Seats are held with Redis `SET NX EX 300` for speed, while `PRIMARY KEY (event_id, seat_id)` in PostgreSQL is the truth — losing a Redis hold can never double-sell.',
      ja: 'ファンは **待合室** に入りランダムな順番（`ZADD NX`）を受け取ります。Booking APIへの署名付きパスは毎分500人だけ。座席は速度のためRedisの `SET NX EX 300` で確保し、真実はPostgreSQLの `PRIMARY KEY (event_id, seat_id)` が担うので、Redisがホールドを失っても二重販売は起きません。',
    },
    points: [
      {
        title: { vi: 'Chặn cầu bằng năng lực checkout.', en: 'Gate demand to checkout capacity.', ja: '需要をチェックアウト能力に合わせて絞る。' },
        detail: {
          vi: '83,3K/s đổ vào nhưng chỉ có 25K người mua được. Cho vào 500/phút → bán hết trong 50 phút, DB không bao giờ quá tải.',
          en: '83.3K/s arrive but only 25K can buy. Admitting 500/min sells out in 50 min and the DB is never overloaded.',
          ja: '83.3K/秒が到着しても購入できるのは25K人。毎分500人を入場させれば50分で完売し、DBは過負荷になりません。',
        },
      },
      {
        title: { vi: 'Hai lớp bảo vệ: tốc độ và sự thật.', en: 'Two guards: speed and truth.', ja: '2つのガード：速度と真実。' },
        detail: {
          vi: 'Hold Redis (TTL 5 phút) là kiểm tra nhanh; primary key trong DB chặn mọi lần bán trùng.',
          en: 'The Redis hold (5 min TTL) is the fast check; the DB primary key blocks any double sale.',
          ja: 'Redisホールド（TTL 5分）が高速チェック、DBの主キーがあらゆる二重販売を防ぎます。',
        },
      },
      {
        title: { vi: 'Đợt đầu là tĩnh.', en: 'The first wave is static.', ja: '第一波は静的に。' },
        detail: {
          vi: 'Trang sự kiện do CDN phục vụ; sơ đồ ghế được phép cũ tối đa 1 s — hold mới là kiểm tra thật.',
          en: 'The event page is served by the CDN; the seat map may be up to 1 s old — the hold is the real check.',
          ja: 'イベントページはCDNが配信し、座席マップは最大1秒古くて構いません。本当のチェックはホールドです。',
        },
      },
    ],
    resources: [
      { title: 'SET command (NX, EX)', source: 'Redis Docs', url: 'https://redis.io/docs/latest/commands/set/' },
      { title: 'Waiting Room', source: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/waiting-room/' },
      { title: 'Constraints', source: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html' },
    ],
    paper: 'How to do distributed locking, Martin Kleppmann (2016)',
    paperUrl: 'https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '5 triệu người, 50 nghìn ghế, tất cả lúc 10:00',
          en: '5 million fans, 50 thousand seats, all at 10:00',
          ja: '500万人、5万席、全員10:00に',
        },
        body: [
          {
            vi: '5M fan đổ vào trong 1 phút: `5M ÷ 60` ≈ **83,3K/s**. Mỗi người muốn 2 ghế: `5M × 2 ÷ 50K` = cầu gấp **200×** cung.',
            en: '5M fans arriving within 1 minute: `5M ÷ 60` ≈ **83.3K/s**. Each wants 2 seats: `5M × 2 ÷ 50K` = demand is **200×** supply.',
            ja: '500万人が1分以内に到着：`5M ÷ 60` ≈ **83.3K/秒**。各自2席希望：`5M × 2 ÷ 50K` = 需要は供給の **200倍**。',
          },
          {
            vi: '50K ghế ÷ 2 = **25K người mua**. Cho vào 500/phút → `25K ÷ 500` = **bán hết trong 50 phút**. Key giữ ghế: `50K × 100 B` = **5 MB** — vừa gọn trong Redis.',
            en: '50K seats ÷ 2 = **25K buyers**. Admitting 500/min → `25K ÷ 500` = **sellout in 50 min**. Hold keys: `50K × 100 B` = **5 MB** — tiny for Redis.',
            ja: '5万席 ÷ 2 = **2.5万人の購入者**。毎分500人入場 → `25K ÷ 500` = **50分で完売**。ホールドキー：`50K × 100 B` = **5MB**——Redisには小さな量です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Con số là 200×', en: 'The number is 200×', ja: '数字は200倍' },
          body: {
            vi: '199/200 người sẽ ra về tay trắng. Hãy thiết kế để phục vụ họ thật rẻ.',
            en: '199 of every 200 people leave without a ticket. Design so serving them is cheap.',
            ja: '200人中199人はチケットなしで帰ります。彼らへの対応を安くする設計にします。',
          },
        },
      },
      {
        label: { vi: 'Đường mua', en: 'Buy path', ja: '購入経路' },
        badge: { vi: 'W1 → W5', en: 'W1 → W5', ja: 'W1 → W5' },
        badgeTone: 'blue',
        title: {
          vi: 'Phòng chờ, giữ ghế, trả tiền, rồi chèn vé',
          en: 'Waiting room, hold, pay, then insert the ticket',
          ja: '待合室・ホールド・支払い・チケット挿入',
        },
        body: [
          {
            vi: '**W1** Fan vào phòng chờ và nhận số thứ tự ngẫu nhiên. **W2** Phòng chờ cho 500 người/phút vào với vé ngắn hạn. **W3** `SET NX` giữ ghế 5 phút — người thứ hai nhận "đã có người". **W4** Thanh toán bằng idempotency key khi hold còn sống. **W5** Chèn vé; primary key chặn mọi lần bán trùng.',
            en: '**W1** Fans enter a waiting room and get a random queue number. **W2** The room lets in 500 buyers a minute with a short-lived pass. **W3** `SET NX` holds the seat for 5 minutes — a second buyer gets "taken". **W4** Pay with an idempotency key while the hold is alive. **W5** Insert the ticket; the primary key blocks any double sale.',
            ja: '**W1** ファンは待合室に入りランダムな順番を得る。**W2** 待合室は短命のパスで毎分500人を入場させる。**W3** `SET NX` で座席を5分確保——2人目は「取得済み」。**W4** ホールド有効中に冪等キーで支払う。**W5** チケットを挿入。主キーが二重販売を防ぎます。',
          },
          {
            vi: 'Vòng đời ghế: **free → held → sold**. Hết TTL 5 phút thì quay về free — nếu app crash giữa checkout, Redis tự giải phóng ghế.',
            en: 'Seat lifecycle: **free → held → sold**. When the 5 min TTL ends it returns to free — if the app crashes mid-checkout, Redis frees the seat by itself.',
            ja: '座席の状態遷移：**free → held → sold**。5分のTTLが切れるとfreeに戻ります。チェックアウト中にアプリが落ちても、Redisが自動で座席を解放します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Hai lớp bảo vệ: hold Redis cho tốc độ, key DB cho sự thật. Redis mất hold thì cũng không ai bị bán trùng.',
            en: 'Two guards: Redis holds give speed, and the database key gives truth. If Redis loses a hold, nobody gets double-sold.',
            ja: '2つのガード：Redisホールドが速度を、DBキーが真実を担います。Redisがホールドを失っても二重販売は起きません。',
          },
        },
      },
      {
        label: { vi: 'Đường xem', en: 'Browse path', ja: '閲覧経路' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: 'CDN đỡ đợt sóng đầu, sơ đồ ghế được phép cũ',
          en: 'The CDN takes the first wave, the seat map may be stale',
          ja: 'CDNが第一波を受け、座席マップは古くてよい',
        },
        body: [
          {
            vi: '**R1** Trang sự kiện là tĩnh, nên CDN đỡ đợt sóng đầu tiên. **R2** Sơ đồ ghế cũ tối đa 1 s, được làm mới từ các hold trong Redis — hold mới là kiểm tra thật.',
            en: '**R1** The event page is static, so the CDN takes the first wave. **R2** The seat map is up to 1 s old, refreshed from the Redis holds — the hold is the real check.',
            ja: '**R1** イベントページは静的なのでCDNが第一波を受けます。**R2** 座席マップは最大1秒古く、Redisのホールドから更新されます。本当のチェックはホールドです。',
          },
          {
            vi: 'Hàng triệu lượt refresh không bao giờ chạm database. Bật nút **tình huống** để xem chuyện gì xảy ra khi không có cổng.',
            en: 'Millions of refreshes never touch the database. Flip the **scenario** toggle to see what happens with no gate.',
            ja: '数百万回のリロードはDBに届きません。**シナリオ** 切替でゲートがない場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Cũ một chút cũng không sao', en: 'Stale is fine here', ja: 'ここでは古くてもOK' },
          body: {
            vi: 'Fan bấm vào ghế "trống" mà vừa bị giữ chỉ nhận "đã có người" từ `SET NX` — không ai bị bán nhầm.',
            en: 'A fan who clicks a "free" seat that was just held simply gets "taken" from `SET NX` — nobody is sold the wrong seat.',
            ja: '直前に確保された「空き」席を押しても `SET NX` が「取得済み」を返すだけで、誤販売は起きません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: '5 triệu người cùng lock những hàng ghế đầu',
          en: '5 million people lock the same front rows',
          ja: '500万人が同じ前方の列をロック',
        },
        body: [
          {
            vi: '5M người refresh lúc 10:00. Không có cổng, tất cả **truy vấn ghế và lock cùng những hàng đầu**, và DB dừng lại với tất cả mọi người.',
            en: '5M people refresh at 10:00. Without a gate, they all **query seats and lock the same front rows**, and the DB stops for everyone.',
            ja: '500万人が10:00にリロード。ゲートがないと全員が **座席を照会し同じ前方の列をロック** し、DBは全員に対して止まります。',
          },
          {
            vi: 'Vấn đề là **tranh chấp**, không phải khối lượng: ai cũng muốn hàng A–C, hàng đợi lock dài ra, và ngay cả người có thể mua xong cũng bị timeout.',
            en: 'The problem is **contention**, not volume: everyone wants rows A–C, lock queues grow, and even buyers who could finish time out.',
            ja: '問題は量ではなく **競合** です。全員がA〜C列を狙い、ロック待ちが伸び、購入を完了できたはずの人までタイムアウトします。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Scale DB không cứu được', en: 'Scaling the DB does not fix this', ja: 'DBを増強しても解決しない' },
          body: {
            vi: 'Hàng ghế đầu là những dòng nóng. Thêm replica hay shard không làm một dòng bị lock nhanh hơn.',
            en: 'The front rows are hot rows. Adding replicas or shards does not make one locked row any faster.',
            ja: '前方の列はホット行です。レプリカやシャードを増やしても、ロックされた1行は速くなりません。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Chỉ cho vào số người checkout kịp xử lý',
          en: 'Admit only as many buyers as checkout can finish',
          ja: 'チェックアウトが処理できる人数だけ入場させる',
        },
        body: [
          {
            vi: 'Chỉ cho vào **đúng số người mà checkout xử lý kịp**. Những người còn lại thấy một trang tĩnh rẻ tiền với vị trí của họ trong hàng.',
            en: 'Admit **only as many buyers as checkout can finish**. Everyone else sees a cheap static page with their place in line.',
            ja: '**チェックアウトが完了できる人数だけ** 入場させます。それ以外の人は、自分の順番が載った安価な静的ページを見ます。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *hold hết hạn giữa lúc thanh toán thì sao?* Gia hạn một lần khi bắt đầu thanh toán. Nếu vẫn mất, lệnh chèn vé thất bại và bạn hoàn tiền ngay.',
            en: 'Follow-up: *the hold expires during payment — now what?* Extend it once when payment starts. If it is still lost, the ticket insert fails and you refund at once.',
            ja: '追加質問：*支払い中にホールドが切れたら？* 支払い開始時に1回だけ延長します。それでも失われたらチケット挿入が失敗するので、即座に返金します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: PostgreSQL + Redis · Khóa: `event_id` · Ý tưởng: phòng chờ + giữ ghế.',
            en: 'Store: PostgreSQL + Redis · Key: `event_id` · Idea: waiting room + seat hold.',
            ja: 'ストア：PostgreSQL + Redis・キー：`event_id`・アイデア：待合室 + 座席ホールド。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Redis restart và mất toàn bộ hold giữa đợt bán. Điều gì ngăn hai fan cùng nhận một ghế?',
        en: 'Redis restarts and loses every seat hold mid-sale. What stops two fans from getting the same seat?',
        ja: 'セール中にRedisが再起動し全ホールドが消えました。2人が同じ席を得るのを防ぐものは？',
      },
      options: [
        {
          vi: '`PRIMARY KEY (event_id, seat_id)` trong bảng tickets từ chối lệnh chèn thứ hai.',
          en: '`PRIMARY KEY (event_id, seat_id)` on the tickets table rejects the second insert.',
          ja: 'ticketsテーブルの `PRIMARY KEY (event_id, seat_id)` が2件目の挿入を拒否する。',
        },
        {
          vi: 'CDN cache sơ đồ ghế.',
          en: 'The CDN caches the seat map.',
          ja: 'CDNが座席マップをキャッシュしている。',
        },
        {
          vi: 'Phòng chờ chỉ cho 500 người/phút vào.',
          en: 'The waiting room admits only 500 buyers a minute.',
          ja: '待合室が毎分500人しか入場させない。',
        },
        {
          vi: 'TTL 5 phút của hold.',
          en: 'The 5-minute TTL on holds.',
          ja: 'ホールドの5分TTL。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Hold Redis chỉ để nhanh. Sự thật nằm ở primary key của database: lệnh chèn vé thứ hai cho cùng ghế luôn thất bại.',
        en: 'Redis holds are only for speed. The truth is the database primary key: a second ticket insert for the same seat always fails.',
        ja: 'Redisホールドは速度のためだけです。真実はDBの主キーで、同じ席への2件目のチケット挿入は必ず失敗します。',
      },
    },
  },

  // ───────────────────────────── 18 · Ride dispatch ─────────────────────────────
  {
    id: 'ride-dispatch',
    num: 18,
    moduleId: 'commerce',
    ext: 'png',
    tag: {
      vi: '1M TÀI XẾ · 250K PING/s · GHÉP P95 < 5 s',
      en: '1M DRIVERS · 250K PINGS/s · MATCH P95 < 5 s',
      ja: 'ドライバー100万 · 250K ping/s · マッチP95 < 5 s',
    },
    title: { vi: 'Điều phối xe kiểu Uber', en: 'Uber-Style Ride Dispatch', ja: 'Uber型配車ディスパッチ' },
    caption: {
      vi: 'Một phần tư triệu lượt cập nhật vị trí mỗi giây, và một tài xế tốt chỉ trong vài giây.',
      en: 'A quarter million location updates a second, and one good driver in a few seconds.',
      ja: '毎秒25万件の位置更新と、数秒で見つける1人の良いドライバー。',
    },
    idea: {
      vi: 'Tài xế ping mỗi 4 s qua một WebSocket sticky; driver service giữ vị trí mới nhất trong bộ nhớ và chỉ chuyển driver ID giữa các set cell trong Redis (H3 res 8) khi tài xế đổi cell. Ghép chuyến trở thành **7 lần đọc set** (cell của khách + 6 lân cận), xếp hạng theo ETA đường thật, với mỗi thành phố một matcher và trip shard theo `city_id`.',
      en: 'Drivers ping every 4 s over a sticky WebSocket; the driver service keeps the latest position in memory and moves the driver ID between Redis cell sets (H3 res 8) only when it crosses a cell. Matching becomes **7 set reads** (the rider\'s cell + 6 neighbours), ranked by road ETA, with one matcher per city and trips sharded by `city_id`.',
      ja: 'ドライバーはスティッキーなWebSocketで4秒ごとにpingし、Driver serviceは最新位置をメモリに保持し、セルを跨いだときだけRedisのセル集合（H3 res 8）間でドライバーIDを移動します。マッチングは **7回の集合読み取り**（乗客のセル + 隣接6）になり、道路ETAで順位付け。都市ごとに1つのMatcher、トリップは `city_id` でシャードします。',
    },
    points: [
      {
        title: { vi: 'Cell ID chỉ là một key.', en: 'A cell ID is just a key.', ja: 'セルIDはただのキー。' },
        detail: {
          vi: '`cell:{h3_res8}` → SET driver_id; tìm kiếm = 7 lần đọc. Ít hơn 5 tài xế thì mở thêm vòng kế tiếp.',
          en: '`cell:{h3_res8}` → SET of driver_id; search = 7 reads. Fewer than 5 drivers? Add the next ring and repeat.',
          ja: '`cell:{h3_res8}` → driver_idのSET。検索は7回の読み取り。5人未満なら次のリングを追加して繰り返します。',
        },
      },
      {
        title: { vi: 'Vị trí sống trong RAM.', en: 'Live positions live in RAM.', ja: '現在位置はRAMに置く。' },
        detail: {
          vi: '`drv:{id}` với TTL 15 s; lịch sử vị trí (2,16 TB/ngày) đi vào queue. Không bao giờ ghi 250K/s vào index geo SQL.',
          en: '`drv:{id}` with a 15 s TTL; the trail (2.16 TB/day) goes to a queue. Never write 250K/s into a SQL geo index.',
          ja: '`drv:{id}` はTTL 15秒、位置履歴（1日2.16TB）はキューへ。250K/秒をSQL地理インデックスに書きません。',
        },
      },
      {
        title: { vi: 'Một offer, một version.', en: 'One offer, one version.', ja: '1つのオファー、1つのバージョン。' },
        detail: {
          vi: 'Gửi offer 10 s cho tài xế có ETA tốt nhất; khi nhận, chỉ cập nhật trip nếu `version` khớp.',
          en: 'Send a 10 s offer to the best-ETA driver; on accept, update the trip only if the `version` matches.',
          ja: 'ETAが最良のドライバーに10秒のオファーを送り、承諾時は `version` が一致する場合のみトリップを更新します。',
        },
      },
    ],
    resources: [
      { title: 'H3: Uber’s Hexagonal Hierarchical Spatial Index', source: 'Uber Engineering Blog', url: 'https://www.uber.com/blog/h3/' },
      { title: 'H3 Documentation', source: 'h3geo.org', url: 'https://h3geo.org/' },
      { title: 'Redis geospatial', source: 'Redis Docs', url: 'https://redis.io/docs/latest/develop/data-types/geospatial/' },
    ],
    paper: 'R-Trees: A Dynamic Index Structure for Spatial Searching, Guttman (SIGMOD 1984)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/602259.602266',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Ghi áp đảo: ping nhiều gấp ~2.000 lần chuyến',
          en: 'Writes dominate: ~2,000 pings per ride',
          ja: '書き込みが支配的：1配車あたり約2,000 ping',
        },
        body: [
          {
            vi: '1M tài xế ping mỗi 4 s: `1M ÷ 4` = **250K ping/s**. 10M chuyến/ngày ÷ 86.400 ≈ **116 chuyến/s**, đỉnh ×3 là **348/s**.',
            en: '1M drivers pinging every 4 s: `1M ÷ 4` = **250K pings/s**. 10M rides/day ÷ 86,400 ≈ **116 rides/s**, and a 3× peak is **348/s**.',
            ja: '100万人が4秒ごとにping：`1M ÷ 4` = **250K ping/秒**。1日1,000万配車 ÷ 86,400 ≈ **116配車/秒**、ピーク3倍で **348/秒**。',
          },
          {
            vi: 'Ingest: `250K × 100 B × 8` = **200 Mb/s**. Lịch sử vị trí: `250K × 86.400 × 100 B` ≈ **2,16 TB/ngày** — quá lớn để nằm trong đường nóng.',
            en: 'Ingest: `250K × 100 B × 8` = **200 Mb/s**. Trail: `250K × 86,400 × 100 B` ≈ **2.16 TB/day** — far too much for the hot path.',
            ja: '取り込み：`250K × 100 B × 8` = **200 Mb/s**。位置履歴：`250K × 86,400 × 100 B` ≈ **1日2.16TB**——ホットパスに置くには大きすぎます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Thiết kế cho ping, không phải cho chuyến', en: 'Design for pings, not rides', ja: '配車ではなくpingのために設計' },
          body: {
            vi: '348 chuyến/s thì dễ. 250K vị trí/s mới quyết định kiến trúc.',
            en: '348 rides/s is easy. 250K positions/s is what decides the architecture.',
            ja: '348配車/秒は簡単です。アーキテクチャを決めるのは250K位置/秒です。',
          },
        },
      },
      {
        label: { vi: 'Tài xế', en: 'Driver path', ja: 'ドライバー' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Giữ vị trí trong bộ nhớ, chỉ ghi cell khi đổi cell',
          en: 'Keep positions in memory, write the cell only on change',
          ja: '位置はメモリに、セルは変化時のみ書く',
        },
        body: [
          {
            vi: '**W1** App tài xế gửi vị trí mỗi 4 s trên một socket. **W2** Driver service giữ vị trí cuối cùng trong bộ nhớ. **W3** Nếu tài xế đổi cell, chuyển ID sang set của cell mới.',
            en: '**W1** The driver app sends its position every 4 s on one socket. **W2** The driver service keeps the last position in memory. **W3** If the driver changed cells, move the ID to the new cell set.',
            ja: '**W1** ドライバーアプリは1本のソケットで4秒ごとに位置を送る。**W2** Driver serviceは最新位置をメモリに保持。**W3** セルが変わったら、IDを新しいセル集合へ移します。',
          },
          {
            vi: 'Phần lớn ping không đổi cell, nên ghi set rất hiếm. `drv:{id}` chỉ bị ghi đè với **TTL 15 s** — tài xế im lặng sẽ tự biến mất. Lịch sử vị trí đi **bất đồng bộ** vào queue.',
            en: 'Most pings stay in the same cell, so set writes are rare. `drv:{id}` is simply overwritten with a **15 s TTL** — a silent driver drops off by itself. The trail goes to a queue **asynchronously**.',
            ja: 'ほとんどのpingは同じセル内なので集合への書き込みは稀です。`drv:{id}` は **TTL 15秒** で上書きされるだけで、沈黙したドライバーは自然に消えます。位置履歴は **非同期** でキューへ送ります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Biến "ai ở gần tôi?" thành tra cứu set. Cell ID chỉ là một key, nên tìm kiếm geo thành 7 lần đọc.',
            en: 'Turn "who is near me?" into a set lookup. A cell ID is just a key, so geo search becomes 7 reads.',
            ja: '「近くに誰がいる？」を集合の参照に変える。セルIDはただのキーなので、地理検索は7回の読み取りになります。',
          },
        },
      },
      {
        label: { vi: 'Đường khách', en: 'Rider path', ja: '乗客経路' },
        badge: { vi: 'R1 → R4', en: 'R1 → R4', ja: 'R1 → R4' },
        badgeTone: 'green',
        title: {
          vi: '7 cell, xếp theo ETA, một offer, một version',
          en: '7 cells, rank by ETA, one offer, one version',
          ja: '7セル・ETA順・1オファー・1バージョン',
        },
        body: [
          {
            vi: '**R1** Khách yêu cầu chuyến; Ride API tạo trip. **R2** Matcher đọc cell của khách và 6 cell lân cận. **R3** Xếp tài xế theo ETA đường thật và gửi **một offer trong 10 s**. **R4** Khi nhận, chỉ cập nhật trip nếu `version` khớp.',
            en: '**R1** A rider asks for a trip; the Ride API creates it. **R2** The matcher reads the rider\'s cell and its 6 neighbours. **R3** It ranks drivers by road ETA and sends **one offer for 10 s**. **R4** On accept, it updates the trip only if the `version` matches.',
            ja: '**R1** 乗客が配車を依頼し、Ride APIがトリップを作成。**R2** Matcherは乗客のセルと隣接6セルを読む。**R3** 道路ETAで順位付けし **10秒のオファーを1件** 送る。**R4** 承諾時は `version` が一致する場合のみトリップを更新します。',
          },
          {
            vi: 'Lục giác có 6 lân cận cách đều nhau; ít hơn 5 tài xế thì thêm vòng kế tiếp. Bật nút **tình huống** để xem matcher chậm lại thế nào khi vị trí nằm trong index geo SQL.',
            en: 'Hexagons have 6 equidistant neighbours; fewer than 5 drivers means adding the next ring. Flip the **scenario** toggle to see the matcher slow down when positions live in a SQL geo index.',
            ja: '六角形は6つの等距離の隣接セルを持ち、5人未満なら次のリングを追加します。**シナリオ** 切替で、位置がSQL地理インデックスにある場合にMatcherが遅くなる様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Đường chim bay đánh lừa bạn', en: 'Straight lines lie', ja: '直線距離はあてにならない' },
          body: {
            vi: 'Xếp theo ETA đường thật, không theo khoảng cách: tài xế cách 300 m bên kia sông có thể mất 10 phút.',
            en: 'Rank by road ETA, not distance: a driver 300 m away across a river may be 10 minutes out.',
            ja: '距離ではなく道路ETAで順位付けします。川の向こう300mのドライバーは10分かかるかもしれません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: '250K ping/s ghi vào một index geo SQL',
          en: '250K pings a second written to a SQL geo index',
          ja: '毎秒25万pingをSQL地理インデックスに書く',
        },
        body: [
          {
            vi: '250K ping mỗi giây ghi vào **index geo SQL**. Mỗi lần ghi lại viết lại các trang index, và truy vấn ghép chuyến **chậm dần khi hệ thống lớn lên**.',
            en: '250K pings a second written to a **SQL geo index**. Each one rewrites index pages, and the match query **slows down as you grow**.',
            ja: '毎秒25万pingを **SQL地理インデックス** に書き込みます。1件ごとにインデックスページが書き換わり、マッチングクエリは **成長とともに遅く** なります。',
          },
          {
            vi: 'Tệ nhất là thời điểm: tranh chấp lock và vacuum dâng cao đúng giờ cao điểm, khi P95 ghép chuyến vượt quá 5 s.',
            en: 'The timing is the worst part: lock contention and vacuum pressure peak exactly at rush hour, when match P95 blows past 5 s.',
            ja: '最悪なのはタイミングです。ロック競合とvacuum負荷はまさにラッシュ時にピークとなり、マッチP95が5秒を超えます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Vị trí không phải bản ghi', en: 'A position is not a record', ja: '位置はレコードではない' },
          body: {
            vi: 'Sau 4 s nó đã cũ. Đừng trả giá độ bền (durability) cho dữ liệu sắp bị ghi đè.',
            en: 'It is stale in 4 s. Do not pay for durability on data that is about to be overwritten.',
            ja: '4秒で古くなります。すぐ上書きされるデータに耐久性のコストを払わないこと。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Vị trí trong RAM, lịch sử vào queue, mỗi thành phố một matcher',
          en: 'Positions in RAM, trail to a queue, one matcher per city',
          ja: '位置はRAM、履歴はキュー、都市ごとにMatcher',
        },
        body: [
          {
            vi: 'Chỉ giữ vị trí sống **trong bộ nhớ với TTL 15 s**. Đẩy lịch sử vào queue. Chạy **mỗi thành phố một matcher**, để tải tự chia ra; Trip DB shard theo `city_id`.',
            en: 'Keep live positions **only in memory with a 15 s TTL**. Send the trail to a queue. Run **one matcher per city**, so load splits; the Trip DB is sharded by `city_id`.',
            ja: '現在位置は **TTL 15秒でメモリのみ** に保持。履歴はキューへ。**都市ごとに1つのMatcher** を動かして負荷を分割し、Trip DBは `city_id` でシャードします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *hai khách cùng ghép một tài xế?* Đặt trước: `SET NX` trên tài xế trong cửa sổ offer. Matcher thứ hai thất bại và lấy lựa chọn kế tiếp.',
            en: 'Follow-up: *two riders match the same driver?* Reserve first: `SET NX` on the driver for the offer window. The second matcher fails and takes its next choice.',
            ja: '追加質問：*2人の乗客が同じドライバーにマッチしたら？* 先に予約：オファー期間中ドライバーに `SET NX`。2つ目のMatcherは失敗し、次の候補を選びます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis + SQL shard · Khóa: H3 cell / `city_id` · Ý tưởng: cell geo trong bộ nhớ.',
            en: 'Store: Redis + sharded SQL · Key: H3 cell / `city_id` · Idea: in-memory geo cells.',
            ja: 'ストア：Redis + シャードSQL・キー：H3セル / `city_id`・アイデア：インメモリ地理セル。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao matcher đọc đúng 7 cell?',
        en: 'Why does the matcher read exactly 7 cells?',
        ja: 'なぜMatcherはちょうど7セルを読むのですか？',
      },
      options: [
        {
          vi: 'Vì Redis cluster có 7 shard.',
          en: 'Because the Redis cluster has 7 shards.',
          ja: 'Redisクラスタが7シャードだから。',
        },
        {
          vi: 'Vì luôn chỉ lấy 7 tài xế gần nhất.',
          en: 'Because it always takes the 7 nearest drivers.',
          ja: '常に最寄りの7人を取るから。',
        },
        {
          vi: 'Vì dùng H3 resolution 7.',
          en: 'Because it uses H3 resolution 7.',
          ja: 'H3の解像度7を使うから。',
        },
        {
          vi: 'Cell lục giác của khách cộng 6 lân cận phủ được tài xế gần đó, kể cả khi khách đứng sát mép cell.',
          en: 'The rider\'s hexagon plus its 6 neighbours cover nearby drivers, even when the rider is near a cell edge.',
          ja: '乗客の六角形と隣接6セルで、セルの端にいても近くのドライバーをカバーできるから。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Mỗi lục giác có đúng 6 lân cận. Đọc cell của khách và 6 cell quanh nó biến tìm kiếm geo thành 7 lần đọc set; thiếu tài xế thì mở thêm một vòng.',
        en: 'Every hexagon has exactly 6 neighbours. Reading the rider\'s cell and the 6 around it turns geo search into 7 set reads; if there are too few drivers, add another ring.',
        ja: '六角形には必ず6つの隣接セルがあります。乗客のセルと周囲6セルを読めば地理検索は7回の集合読み取りになり、足りなければリングを追加します。',
      },
    },
  },

  // ───────────────────────────── 19 · Nearby search ─────────────────────────────
  {
    id: 'nearby-search',
    num: 19,
    moduleId: 'commerce',
    ext: 'png',
    tag: {
      vi: '200M ĐỊA ĐIỂM · ĐỈNH 17,4K/s · P99 < 100 ms',
      en: '200M PLACES · PEAK 17.4K/s · P99 < 100 ms',
      ja: '2億スポット · ピーク17.4K/s · P99 < 100 ms',
    },
    title: { vi: 'Tìm quanh đây kiểu Yelp', en: 'Yelp-Style Nearby Search', ja: 'Yelp型周辺検索' },
    caption: {
      vi: 'Địa điểm hiếm khi di chuyển, nên index chúng một lần theo ô lưới và phục vụ đọc từ replica.',
      en: 'Places rarely move, so index them once by grid cell and serve reads from replicas.',
      ja: 'スポットはめったに動かないので、グリッドのセルで一度インデックスし、読み取りはレプリカから返します。',
    },
    idea: {
      vi: 'Mỗi địa điểm có khóa `(geohash5, place_id)`; một lượt tìm biến điểm thành cell của nó + 8 cell lân cận, đọc `WHERE geohash5 IN (...)` rồi lọc theo khoảng cách thật. Toàn bộ index geo chỉ **6 GB**, vừa RAM trên mọi replica, nên scale đọc chỉ bằng cách thêm bản sao; chỉnh sửa đi từ Places DB qua change stream trong vài giây.',
      en: 'Each place is keyed by `(geohash5, place_id)`; a search turns the point into its cell + 8 neighbours, reads `WHERE geohash5 IN (...)` and filters by true distance. The whole geo index is **6 GB**, so it fits in RAM on every replica and reads scale by adding copies; edits flow from the Places DB through a change stream within seconds.',
      ja: '各スポットは `(geohash5, place_id)` をキーに持ち、検索は地点をそのセル + 隣接8セルに変換し、`WHERE geohash5 IN (...)` で読んで実距離で絞り込みます。地理インデックス全体は **6GB** なので全レプリカのRAMに収まり、読み取りはコピーを足すだけでスケールします。編集はPlaces DBから変更ストリーム経由で数秒以内に反映されます。',
    },
    points: [
      {
        title: { vi: 'Một key cho hai chiều.', en: 'One key for two dimensions.', ja: '2次元を1つのキーに。' },
        detail: {
          vi: 'Geohash gộp lat và lng vào một key. Hai index riêng thì DB chỉ dùng tốt một cái và quét cả một dải hành tinh.',
          en: 'A geohash joins lat and lng into one key. With two separate indexes the DB uses one well and scans a whole strip of the planet.',
          ja: 'geohashは緯度と経度を1つのキーに結合します。別々の2インデックスではDBは1つしか活かせず、地球の帯全体を走査します。',
        },
      },
      {
        title: { vi: 'Luôn truy vấn 9 cell.', en: 'Always query 9 cells.', ja: '常に9セルを照会する。' },
        detail: {
          vi: '5 ký tự ≈ một ô rộng 4,9 km. Gần mép ô, quán cà phê gần nhất có thể nằm ở ô bên cạnh.',
          en: '5 characters ≈ a box about 4.9 km wide. Near an edge, the closest cafe can sit in the next box.',
          ja: '5文字 ≈ 幅約4.9kmの箱。端の近くでは最寄りのカフェが隣の箱にあることがあります。',
        },
      },
      {
        title: { vi: 'Đọc nhiều, nên nhân bản index.', en: 'Read-heavy, so copy the index.', ja: '読み取り中心なのでインデックスを複製。' },
        detail: {
          vi: '5,79K tìm/s so với 11,6 sửa/s — đọc gấp ~500 lần. Index 6 GB nằm gọn trên mọi replica.',
          en: '5.79K searches/s against 11.6 edits/s — ~500× more reads. The 6 GB index sits on every replica.',
          ja: '検索5.79K/秒に対し編集11.6/秒——読み取りは約500倍。6GBのインデックスを全レプリカに置きます。',
        },
      },
    ],
    resources: [
      { title: 'Geohash', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Geohash' },
      { title: 'PostGIS Documentation', source: 'PostGIS', url: 'https://postgis.net/documentation/' },
      { title: 'Quadtree', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Quadtree' },
    ],
    paper: 'Quad Trees: A Data Structure for Retrieval on Composite Keys, Finkel & Bentley (Acta Informatica 1974)',
    paperUrl: 'https://doi.org/10.1007/BF00288933',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Con số 6 GB quyết định mọi thứ',
          en: 'The 6 GB number decides everything',
          ja: '6GBという数字がすべてを決める',
        },
        body: [
          {
            vi: '100M người dùng × 5 lượt tìm ÷ 86.400 ≈ **5,79K/s**, đỉnh ×3 là **17,4K/s**. Sửa đổi: 1M/ngày ÷ 86.400 ≈ **11,6/s** — đọc áp đảo.',
            en: '100M users × 5 searches ÷ 86,400 ≈ **5.79K/s**, and a 3× peak is **17.4K/s**. Edits: 1M/day ÷ 86,400 ≈ **11.6/s** — reads dominate.',
            ja: '1億ユーザー × 5検索 ÷ 86,400 ≈ **5.79K/秒**、ピーク3倍で **17.4K/秒**。編集：1日100万 ÷ 86,400 ≈ **11.6/秒**——読み取りが圧倒的です。',
          },
          {
            vi: 'Dữ liệu địa điểm: `200M × 1 KB` = **200 GB**. Nhưng index geo chỉ cần `200M × 30 B` = **6 GB** — vừa RAM của một máy.',
            en: 'Place data: `200M × 1 KB` = **200 GB**. But the geo index needs only `200M × 30 B` = **6 GB** — it fits in one machine\'s RAM.',
            ja: 'スポットデータ：`200M × 1 KB` = **200GB**。しかし地理インデックスは `200M × 30 B` = **6GB** だけで、1台のRAMに収まります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Tách index khỏi dữ liệu', en: 'Split the index from the data', ja: 'インデックスとデータを分ける' },
          body: {
            vi: 'Index nhỏ (6 GB) phục vụ tìm kiếm; dữ liệu lớn (200 GB) chỉ được lấy theo `place_id` cho vài kết quả cuối.',
            en: 'The small index (6 GB) serves the search; the big data (200 GB) is fetched by `place_id` only for the final few results.',
            ja: '小さなインデックス（6GB）が検索を担い、大きなデータ（200GB）は最後の数件だけ `place_id` で取得します。',
          },
        },
      },
      {
        label: { vi: 'Đường sửa', en: 'Edit path', ja: '編集経路' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Places DB là sự thật, index được dẫn xuất',
          en: 'The Places DB is the truth, the index is derived',
          ja: 'Places DBが真実、インデックスは派生物',
        },
        body: [
          {
            vi: '**W1** Chủ quán đổi địa chỉ hoặc thêm địa điểm. **W2** Business API kiểm tra hợp lệ rồi ghi vào Places DB. **W3** Change stream cập nhật index trong vài giây.',
            en: '**W1** An owner changes an address or adds a place. **W2** The Business API validates and writes to the Places DB. **W3** The change stream updates the index within seconds.',
            ja: '**W1** オーナーが住所を変更、またはスポットを追加。**W2** Business APIが検証してPlaces DBに書く。**W3** 変更ストリームが数秒以内にインデックスを更新します。',
          },
          {
            vi: 'Index là dữ liệu dẫn xuất — hỏng thì dựng lại từ Places DB. Trễ vài giây hoàn toàn chấp nhận được vì địa điểm hiếm khi di chuyển.',
            en: 'The index is derived data — if it breaks, rebuild it from the Places DB. A few seconds of lag is fine because places rarely move.',
            ja: 'インデックスは派生データで、壊れたらPlaces DBから再構築できます。スポットはめったに動かないので数秒の遅延は問題ありません。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Toàn bộ index geo chỉ 6 GB. Nó vừa RAM trên mọi replica, nên bạn scale đọc bằng cách thêm bản sao.',
            en: 'The whole geo index is 6 GB. It fits in RAM on every replica, so you scale reads by adding copies.',
            ja: '地理インデックス全体はわずか6GB。全レプリカのRAMに収まるので、コピーを足して読み取りをスケールします。',
          },
        },
      },
      {
        label: { vi: 'Đường tìm', en: 'Search path', ja: '検索経路' },
        badge: { vi: 'R1 → R4', en: 'R1 → R4', ja: 'R1 → R4' },
        badgeTone: 'green',
        title: {
          vi: 'Một điểm thành 9 cell, rồi lọc theo khoảng cách',
          en: 'One point becomes 9 cells, then filter by distance',
          ja: '1地点を9セルにし、距離で絞り込む',
        },
        body: [
          {
            vi: '**R1** App gửi vị trí và bán kính, ví dụ 2 km. **R2** Nearby service biến điểm thành 9 cell ID. **R3** Đọc các cell đó, bỏ điểm quá xa và sắp theo khoảng cách. **R4** Place service thêm tên, ảnh, giờ mở cửa từ cache.',
            en: '**R1** The app sends its position and a radius, such as 2 km. **R2** The Nearby service turns the point into 9 cell IDs. **R3** It reads those cells, drops far points and sorts by distance. **R4** The Place service adds names, photos and hours from cache.',
            ja: '**R1** アプリが位置と半径（例：2km）を送る。**R2** Nearby serviceが地点を9つのセルIDに変換。**R3** それらのセルを読み、遠い点を除いて距離順に並べる。**R4** Place serviceがキャッシュから名前・写真・営業時間を付けます。',
          },
          {
            vi: 'Ví dụ: người dùng ở ô `9q8yy` sát mép phải — vòng tìm chạm 4 ô, nên luôn đọc đủ 8 lân cận. Bật nút **tình huống** để xem một ô dày đặc ở trung tâm thành phố.',
            en: 'Example: a user in cell `9q8yy` near its right edge — the search circle touches 4 cells, so always read all 8 neighbours. Flip the **scenario** toggle to see a dense downtown cell.',
            ja: '例：セル `9q8yy` の右端近くにいるユーザー——検索円は4セルにまたがるので、常に隣接8セルを読みます。**シナリオ** 切替で都心の過密セルを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Lọc sau khi đọc cell', en: 'Filter after the cell read', ja: 'セル読み取り後に絞り込む' },
          body: {
            vi: 'Cell là hình hộp, không phải hình tròn. Luôn bỏ điểm ngoài bán kính và sắp theo khoảng cách thật.',
            en: 'Cells are boxes, not circles. Always drop points outside the radius and sort by true distance.',
            ja: 'セルは円ではなく箱です。半径外の点を必ず除き、実距離で並べます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một ô ở trung tâm Tokyo nặng hơn cả sa mạc',
          en: 'One central Tokyo cell outweighs a whole desert',
          ja: '東京都心の1セルは砂漠全体より重い',
        },
        body: [
          {
            vi: 'Một ô ở trung tâm Tokyo chứa nhiều địa điểm hơn hẳn một ô sa mạc. Ô **cố định kích thước** khiến vùng đông đúc vừa chậm vừa nóng.',
            en: 'One cell in central Tokyo holds far more places than a desert cell. **Fixed-size** cells make dense areas slow and hot.',
            ja: '東京都心の1セルは砂漠のセルよりはるかに多くのスポットを持ちます。**固定サイズ** のセルでは、密集地域が遅く、ホットになります。',
          },
          {
            vi: 'Một request phải quét hàng nghìn dòng chỉ để giữ lại vài chục kết quả, và những ô phổ biến nhất lại bị hỏi nhiều nhất — P99 vượt 100 ms.',
            en: 'One request scans thousands of rows to keep a few dozen results, and the most popular cells are also the most queried — P99 passes 100 ms.',
            ja: '1リクエストが数十件の結果のために数千行を走査し、人気のセルほど最も多く照会されます——P99は100msを超えます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Lưới đều, thế giới không đều', en: 'Uniform grid, non-uniform world', ja: '均一なグリッド、不均一な世界' },
          body: {
            vi: 'Thêm replica giúp tổng thông lượng, nhưng không làm một lần quét ô dày đặc nhanh hơn.',
            en: 'More replicas help total throughput, but they do not make one dense-cell scan any faster.',
            ja: 'レプリカを増やせば総スループットは上がりますが、過密セル1回の走査は速くなりません。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Ô nhỏ hơn ở nơi đông, cache ô phổ biến',
          en: 'Smaller cells where dense, cache popular cells',
          ja: '密集地は小さなセルに、人気セルはキャッシュ',
        },
        body: [
          {
            vi: 'Dùng ô nhỏ hơn ở nơi đông: **6 ký tự trong thành phố**, hoặc một **quadtree tách khi vượt 500 địa điểm**. Cache các ô phổ biến.',
            en: 'Use smaller cells where it is dense: **6 characters in cities**, or a **quadtree that splits at 500 places**. Cache popular cells.',
            ja: '密集地では小さなセルを使います：**都市部は6文字**、または **500件で分割するquadtree**。人気のセルはキャッシュします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *sao không dùng hai index trên lat và lng?* DB chỉ dùng tốt một index và lọc phần còn lại, nên nó quét cả một dải hành tinh. Cell ID gộp cả hai vào một key.',
            en: 'Follow-up: *why not two indexes, on lat and lng?* The database uses one well and filters the rest, so it scans a whole strip of the planet. A cell ID joins both into one key.',
            ja: '追加質問：*緯度と経度に2つのインデックスでは？* DBは1つしか有効に使えず残りはフィルタするため、地球の帯全体を走査します。セルIDは両方を1つのキーに結合します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: PostGIS / SQL + replica · Khóa: tiền tố geohash · Ý tưởng: read replica + 9 cell.',
            en: 'Store: PostGIS / SQL + replicas · Key: geohash prefix · Idea: read replicas + 9 cells.',
            ja: 'ストア：PostGIS / SQL + レプリカ・キー：geohashプレフィックス・アイデア：リードレプリカ + 9セル。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao Nearby service truy vấn cả 8 ô lân cận chứ không chỉ ô của người dùng?',
        en: 'Why does the Nearby service query the 8 neighbouring cells, not just the user\'s own cell?',
        ja: 'なぜNearby serviceはユーザーのセルだけでなく隣接8セルも照会するのですか？',
      },
      options: [
        {
          vi: 'Để cân bằng tải giữa các replica.',
          en: 'To balance load across the replicas.',
          ja: 'レプリカ間で負荷を分散するため。',
        },
        {
          vi: 'Vì địa điểm gần nhất có thể nằm ngay bên kia mép ô.',
          en: 'Because the closest place can sit just across a cell edge.',
          ja: '最寄りのスポットがセルの境界のすぐ向こうにある可能性があるため。',
        },
        {
          vi: 'Vì các ô geohash5 chồng lên nhau.',
          en: 'Because geohash5 cells overlap each other.',
          ja: 'geohash5のセル同士が重なっているため。',
        },
        {
          vi: 'Để làm nóng place cache.',
          en: 'To warm up the place cache.',
          ja: 'Place cacheを温めるため。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Ô 4,9 km có mép cứng. Người dùng đứng sát mép thì quán gần nhất có thể ở ô bên cạnh, nên luôn đọc ô hiện tại + 8 lân cận rồi lọc theo khoảng cách thật.',
        en: 'A 4.9 km cell has hard edges. A user near an edge may have the closest place in the next box, so always read the cell + 8 neighbours, then filter by true distance.',
        ja: '4.9kmのセルには明確な境界があります。端の近くのユーザーにとって最寄りのスポットは隣の箱にあるかもしれないので、常に自セル + 隣接8セルを読み、実距離で絞り込みます。',
      },
    },
  },

  // ───────────────────────────── 20 · Checkout ─────────────────────────────
  {
    id: 'checkout',
    num: 20,
    moduleId: 'commerce',
    ext: 'png',
    tag: {
      vi: '50M DAU · 11,6 ĐƠN/s · 11,6K ĐỌC/s · BÁN LỐ: 0',
      en: '50M DAU · 11.6 ORDERS/s · 11.6K READS/s · OVERSELLS: 0',
      ja: 'DAU 5,000万 · 注文11.6/s · 読み取り11.6K/s · 過剰販売: 0',
    },
    title: { vi: 'Checkout thương mại điện tử', en: 'E-Commerce Checkout', ja: 'ECチェックアウト' },
    caption: {
      vi: 'Giữ hàng, trừ tiền, rồi giao. Nếu một bước thất bại, hoàn tác các bước trước nó.',
      en: 'Reserve stock, charge, then ship. If a step fails, undo the ones before it.',
      ja: '在庫を確保し、請求し、出荷する。どこかで失敗したら、それ以前のステップを取り消します。',
    },
    idea: {
      vi: 'Một **checkout saga** lưu state trước mỗi lần gọi: giữ hàng bằng UPDATE có kiểm tra version, trừ tiền idempotent, đánh dấu đơn đã trả, rồi phát sự kiện cho kho — thất bại thì chạy ngược các bước hoàn tác (release, refund, cancel). SKU nóng được chia thành **20 dòng bucket tồn kho** để một sản phẩm không bị kẹt sau một row lock 5 ms.',
      en: 'A **checkout saga** saves its state before every call: reserve stock with a versioned UPDATE, charge the card idempotently, mark the order paid and emit an event for fulfilment — on failure it runs the undo steps in reverse (release, refund, cancel). Hot SKUs are split into **20 stock bucket rows** so one product is not stuck behind one 5 ms row lock.',
      ja: '**チェックアウトsaga** は各呼び出しの前に状態を保存します：バージョン付きUPDATEで在庫を確保し、冪等に請求し、注文を支払い済みにして、出荷用イベントを発行。失敗時は取り消しステップ（release・refund・cancel）を逆順に実行します。人気SKUは **20個の在庫バケット行** に分割し、1商品が5msの行ロック1つに詰まらないようにします。',
    },
    points: [
      {
        title: { vi: 'Saga, không phải 2PC.', en: 'Saga, not 2PC.', ja: '2PCではなくSaga。' },
        detail: {
          vi: 'Mỗi bước commit riêng và có bước hoàn tác: reserve↔release, charge↔refund, ship↔cancel. State được lưu nên worker mới có thể tiếp tục sau crash.',
          en: 'Each step commits on its own and has an undo: reserve↔release, charge↔refund, ship↔cancel. State is saved, so a new worker can continue after a crash.',
          ja: '各ステップは個別にコミットされ、取り消しを持ちます：reserve↔release、charge↔refund、ship↔cancel。状態が保存されるので、クラッシュ後も新しいワーカーが続行できます。',
        },
      },
      {
        title: { vi: 'Kiểm tra version lạc quan.', en: 'Optimistic version check.', ja: '楽観的バージョンチェック。' },
        detail: {
          vi: 'Hai người mua, món cuối, version 7: A `WHERE version=7` → 1 dòng; B → 0 dòng, đọc lại thấy hết hàng. Không giữ lock nào.',
          en: 'Two buyers, last unit, version 7: A `WHERE version=7` → 1 row; B → 0 rows, rereads and sees sold out. No lock held.',
          ja: '2人の購入者、最後の1個、version 7：Aの `WHERE version=7` → 1行、Bは0行で再読込し売り切れを確認。ロックは保持しません。',
        },
      },
      {
        title: { vi: 'Chia dòng nóng thành bucket.', en: 'Split hot rows into buckets.', ja: 'ホット行をバケットに分割。' },
        detail: {
          vi: 'Một dòng với lock 5 ms: `1 ÷ 0,005` = 200/s. 20 bucket: `200 × 20` = 4.000/s.',
          en: 'One row with a 5 ms lock: `1 ÷ 0.005` = 200/s. Twenty buckets: `200 × 20` = 4,000/s.',
          ja: '5msロックの1行：`1 ÷ 0.005` = 200/秒。20バケット：`200 × 20` = 4,000/秒。',
        },
      },
    ],
    resources: [
      { title: 'Pattern: Saga', source: 'microservices.io', url: 'https://microservices.io/patterns/data/saga.html' },
      { title: 'Optimistic concurrency control', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Optimistic_concurrency_control' },
      { title: 'Two-phase commit protocol', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Two-phase_commit_protocol' },
    ],
    paper: 'Sagas, Garcia-Molina & Salem (SIGMOD 1987)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/38713.38742',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Đơn hàng ít, nhưng giới hạn nằm ở từng dòng',
          en: 'Few orders, but the limit is per row',
          ja: '注文は少ないが、上限は行ごとにある',
        },
        body: [
          {
            vi: '50M DAU × 2% đặt hàng ÷ 86.400 ≈ **11,6 đơn/s**, đỉnh ×3 là **34,8/s**. Đọc catalog: `50M × 20 ÷ 86.400` ≈ **11,6K/s** — đọc gấp 1.000 lần đặt.',
            en: '50M DAU × 2% ordering ÷ 86,400 ≈ **11.6 orders/s**, and a 3× peak is **34.8/s**. Catalog reads: `50M × 20 ÷ 86,400` ≈ **11.6K/s** — 1,000× more reads than orders.',
            ja: 'DAU 5,000万 × 注文率2% ÷ 86,400 ≈ **11.6注文/秒**、ピーク3倍で **34.8/秒**。カタログ読み取り：`50M × 20 ÷ 86,400` ≈ **11.6K/秒**——注文の1,000倍です。',
          },
          {
            vi: 'Nhưng một dòng nóng với lock 5 ms chỉ bán được `1 ÷ 0,005` = **200/s**. Một flash deal dễ dàng vượt con số đó cho **một sản phẩm duy nhất**.',
            en: 'But one hot row with a 5 ms lock can sell only `1 ÷ 0.005` = **200/s**. A flash deal easily exceeds that for **a single product**.',
            ja: 'しかし5msロックのホット行1つでは `1 ÷ 0.005` = **200/秒** しか売れません。フラッシュセールなら **1商品だけで** 簡単に超えます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Trung bình đánh lừa', en: 'Averages lie', ja: '平均はあてにならない' },
          body: {
            vi: '11,6 đơn/s cho cả hệ thống chẳng là gì. Điểm nghẽn tính theo từng dòng, không theo toàn hệ thống.',
            en: '11.6 orders/s across the system is nothing. The bottleneck is per row, not per system.',
            ja: 'システム全体で11.6注文/秒は何でもありません。ボトルネックはシステム単位ではなく行単位です。',
          },
        },
      },
      {
        label: { vi: 'Đặt hàng', en: 'Order path', ja: '注文経路' },
        badge: { vi: 'W1 → W5', en: 'W1 → W5', ja: 'W1 → W5' },
        badgeTone: 'blue',
        title: {
          vi: 'Saga lưu state sau mỗi bước, mỗi bước có bước hoàn tác',
          en: 'The saga saves state after each step, and each step has an undo',
          ja: 'Sagaは各ステップ後に状態を保存し、各ステップに取り消しがある',
        },
        body: [
          {
            vi: '**W1** Checkout khởi động saga và lưu state sau mỗi bước. **W2** Giữ hàng với kiểm tra version — 0 dòng nghĩa là thử lại. **W3** Trừ tiền; nếu thất bại, release hàng. **W4** Đánh dấu đơn đã thanh toán. **W5** Sự kiện báo kho đóng gói.',
            en: '**W1** Checkout starts a saga and saves its state after each step. **W2** Reserve stock with a version check — 0 rows means try again. **W3** Charge the card; if it fails, release the stock. **W4** Mark the order paid. **W5** The event tells the warehouse to pack it.',
            ja: '**W1** チェックアウトがsagaを開始し、各ステップ後に状態を保存。**W2** バージョンチェック付きで在庫確保——0行なら再試行。**W3** カードに請求し、失敗したら在庫をrelease。**W4** 注文を支払い済みにする。**W5** イベントで倉庫に梱包を指示します。',
          },
          {
            vi: 'Lệnh giữ hàng: `UPDATE inventory SET available = available - 1, reserved = reserved + 1, version = version + 1 WHERE sku = :s AND bucket = :b AND version = :v AND available >= 1`.',
            en: 'The reserve statement: `UPDATE inventory SET available = available - 1, reserved = reserved + 1, version = version + 1 WHERE sku = :s AND bucket = :b AND version = :v AND available >= 1`.',
            ja: '在庫確保の文：`UPDATE inventory SET available = available - 1, reserved = reserved + 1, version = version + 1 WHERE sku = :s AND bucket = :b AND version = :v AND available >= 1`。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Lưu state của saga trước mỗi lần gọi. Sau crash, một worker mới đọc nó và tiếp tục hoặc hoàn tác.',
            en: 'Save the saga state before each call. After a crash, a new worker reads it and continues or undoes.',
            ja: '各呼び出しの前にsagaの状態を保存。クラッシュ後、新しいワーカーがそれを読んで続行または取り消します。',
          },
        },
      },
      {
        label: { vi: 'Đường xem', en: 'Browse path', ja: '閲覧経路' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Giỏ hàng từ KV store, nhãn tồn kho từ cache',
          en: 'Cart from a key-value store, stock labels from cache',
          ja: 'カートはKVストア、在庫表示はキャッシュから',
        },
        body: [
          {
            vi: '**R1** Người mua mở giỏ hàng, trên bất kỳ thiết bị nào. **R2** Giỏ được tải từ KV store theo `user_id` (TTL 30 ngày, gộp khi đăng nhập). **R3** Nhãn tồn kho lấy từ cache, được cập nhật bằng stock events.',
            en: '**R1** The shopper opens the cart, on any device. **R2** The cart loads from a key-value store by `user_id` (TTL 30 days, merged on login). **R3** Stock labels come from cache, kept fresh by stock events.',
            ja: '**R1** 買い物客がどの端末でもカートを開く。**R2** カートは `user_id` でKVストアから読み込む（TTL 30日、ログイン時に統合）。**R3** 在庫表示はキャッシュから取り、在庫イベントで更新されます。',
          },
          {
            vi: '11,6K lượt đọc/s không bao giờ chạm bảng inventory. Bật nút **tình huống** để xem chuyện gì xảy ra khi một sản phẩm nóng chỉ có một dòng.',
            en: '11.6K reads/s never touch the inventory table. Flip the **scenario** toggle to see what happens when a hot product has only one row.',
            ja: '11.6K/秒の読み取りはinventoryテーブルに届きません。**シナリオ** 切替で、人気商品が1行しかない場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Cache nhãn, kiểm tra thật', en: 'Cache the label, check for real', ja: '表示はキャッシュ、確認は本物で' },
          body: {
            vi: '"Còn hàng" trên trang chỉ là gợi ý. Checkout mới là nơi kiểm tra thật với version.',
            en: '"In stock" on the page is only a hint. Checkout is where the real, versioned check happens.',
            ja: 'ページの「在庫あり」はヒントにすぎません。本当のバージョン付きチェックはチェックアウトで行います。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một sản phẩm nóng là một dòng inventory',
          en: 'One hot product means one inventory row',
          ja: '人気商品1つ = inventory行1つ',
        },
        body: [
          {
            vi: 'Một sản phẩm nóng nghĩa là **một dòng inventory**. Với lock 5 ms, nó chỉ bán được **200 món mỗi giây**, và mọi người mua khác phải chờ.',
            en: 'One hot product means **one inventory row**. With a 5 ms lock, it can sell only **200 a second**, and all other buyers wait.',
            ja: '人気商品1つは **inventory行1つ** です。5msのロックでは **毎秒200個** しか売れず、他の購入者は全員待たされます。',
          },
          {
            vi: 'Hàng đợi dài ra, saga timeout, người dùng bấm thử lại và làm mọi thứ tệ hơn — trong khi phần còn lại của database gần như rảnh.',
            en: 'The queue grows, sagas time out, users hit retry and make it worse — while the rest of the database sits nearly idle.',
            ja: '待ち行列が伸び、sagaがタイムアウトし、ユーザーが再試行してさらに悪化します——DBの残りはほぼ暇なのに。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Dòng nóng', en: 'Hot row', ja: 'ホット行' },
          body: {
            vi: 'Thêm shard hay replica vô ích: tất cả người mua vẫn tranh nhau đúng một dòng.',
            en: 'Shards and replicas do not help: every buyer still fights over exactly one row.',
            ja: 'シャードやレプリカは役に立ちません。全購入者が依然としてちょうど1行を奪い合います。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Chia tồn kho thành 20 bucket, chọn ngẫu nhiên',
          en: 'Split stock into 20 buckets, pick one at random',
          ja: '在庫を20バケットに分け、ランダムに選ぶ',
        },
        body: [
          {
            vi: 'Chia tồn kho của món nóng thành **20 dòng bucket** và chọn ngẫu nhiên một dòng. Bucket hết thì thử bucket khác. `200 × 20` = **4.000/s**.',
            en: 'Split the stock of hot items into **20 bucket rows** and pick one at random. When a bucket is empty, try another. `200 × 20` = **4,000/s**.',
            ja: '人気商品の在庫を **20個のバケット行** に分け、ランダムに1つ選びます。バケットが空なら別のものを試します。`200 × 20` = **4,000/秒**。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *vì sao saga mà không phải 2PC?* 2PC giữ lock trong lúc chờ nhà cung cấp thanh toán — mà họ không tham gia transaction của bạn. Saga commit từng bước và có thể hoàn tác.',
            en: 'Follow-up: *why a saga and not two-phase commit?* 2PC holds locks while it waits on the payment provider, who will not join your transaction. A saga commits each step and can undo it.',
            ja: '追加質問：*なぜ2PCではなくsaga？* 2PCは決済プロバイダを待つ間ロックを保持しますが、プロバイダはあなたのトランザクションに参加しません。sagaは各ステップをコミットし、取り消せます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: PostgreSQL + Redis · Khóa: `user_id` / `sku` · Ý tưởng: saga + bucket tồn kho.',
            en: 'Store: PostgreSQL + Redis · Key: `user_id` / `sku` · Idea: saga + stock buckets.',
            ja: 'ストア：PostgreSQL + Redis・キー：`user_id` / `sku`・アイデア：saga + 在庫バケット。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Một sản phẩm nóng chỉ bán được ~200/s vì một dòng inventory. Cách nào nâng trần lên ~4.000/s?',
        en: 'A hot product sells only ~200/s because of its single inventory row. What raises the ceiling to ~4,000/s?',
        ja: '人気商品がinventory行1つのせいで約200/秒しか売れません。上限を約4,000/秒に上げるには？',
      },
      options: [
        {
          vi: 'Bọc checkout trong 2PC cùng nhà cung cấp thanh toán.',
          en: 'Wrap checkout in 2PC with the payment provider.',
          ja: '決済プロバイダを含めてチェックアウトを2PCで包む。',
        },
        {
          vi: 'Cache nhãn tồn kho lâu hơn.',
          en: 'Cache the stock label for longer.',
          ja: '在庫表示をより長くキャッシュする。',
        },
        {
          vi: 'Chia tồn kho thành 20 dòng bucket và chọn ngẫu nhiên một dòng.',
          en: 'Split the stock into 20 bucket rows and pick one at random.',
          ja: '在庫を20個のバケット行に分け、ランダムに1つ選ぶ。',
        },
        {
          vi: 'Dùng `SELECT ... FOR UPDATE` trên dòng đó.',
          en: 'Use `SELECT ... FOR UPDATE` on that row.',
          ja: 'その行に `SELECT ... FOR UPDATE` を使う。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Mỗi dòng vẫn giới hạn ~200/s với lock 5 ms, nhưng 20 dòng độc lập cho `200 × 20` = 4.000/s. 2PC và FOR UPDATE chỉ giữ lock lâu hơn.',
        en: 'Each row is still capped at ~200/s with a 5 ms lock, but 20 independent rows give `200 × 20` = 4,000/s. 2PC and FOR UPDATE only hold locks longer.',
        ja: '各行は5msロックで約200/秒が上限のままですが、独立した20行なら `200 × 20` = 4,000/秒です。2PCやFOR UPDATEはロックを長く保持するだけです。',
      },
    },
  },
];
