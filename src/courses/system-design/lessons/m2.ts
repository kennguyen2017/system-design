import type { LessonData } from '../../../types';

export const SD_LESSONS_M2: LessonData[] = [
  // ───────────────────────────── 06 · WhatsApp-style chat
  {
    id: 'chat-messaging',
    num: 6,
    moduleId: 'social',
    ext: 'png',
    tag: {
      vi: '500M DAU × 40 TIN · ĐỈNH 693K/s · P99 < 500 ms',
      en: '500M DAU × 40 MSGS · PEAK 693K/s · P99 < 500 ms',
      ja: 'DAU 5億 × 40通 · ピーク693K/s · P99 < 500 ms',
    },
    title: { vi: 'Chat kiểu WhatsApp', en: 'WhatsApp-Style Chat', ja: 'WhatsApp型チャット' },
    caption: {
      vi: 'Giữ hàng triệu socket đang mở, tìm đúng socket, và không bao giờ làm mất tin nhắn.',
      en: 'Hold millions of open sockets, find the right one, and never lose a message.',
      ja: '数百万のソケットを開いたまま保ち、正しいソケットを見つけ、メッセージを決して失わない。',
    },
    idea: {
      vi: 'Mỗi điện thoại giữ một WebSocket tới một gateway; Chat service xếp thứ tự tin theo chat, lưu vào Cassandra rồi mới tra Session registry (`user → gateway`) để giao. Mẹo cốt lõi: lưu trước, giao sau — mất socket chỉ có nghĩa là client hỏi lại từ msg_id cuối cùng nó đã thấy.',
      en: 'Each phone holds one WebSocket to a gateway; the Chat service orders messages per chat, saves them to Cassandra, and only then asks the Session registry (`user → gateway`) where to deliver. The core trick: save first, deliver second — a lost socket just means the client asks again from its last seen msg_id.',
      ja: '各端末はゲートウェイと1本のWebSocketを保持し、Chat serviceがチャットごとに順序を付けてCassandraに保存した後、Session registry（`user → gateway`）で配信先を引きます。コアの手法は「先に保存、後で配信」——ソケットが切れても、クライアントは最後に見たmsg_idから再要求するだけです。',
    },
    points: [
      {
        title: { vi: 'Lưu trước, giao sau.', en: 'Save first, deliver second.', ja: '先に保存、後で配信。' },
        detail: {
          vi: 'A chỉ thấy một tick khi tin đã nằm trong Message DB. Socket rớt không làm mất gì: client hỏi lại phần còn thiếu từ msg_id cuối.',
          en: 'A sees one tick only once the message is in the Message DB. A dropped socket loses nothing: the client asks for the rest from its last msg_id.',
          ja: 'Message DBに保存されて初めてAに✓が1つ付きます。ソケットが切れても何も失われず、クライアントは最後のmsg_id以降を要求します。',
        },
      },
      {
        title: { vi: 'Session registry trả lời “B ở đâu?”.', en: 'The session registry answers “where is B?”.', ja: 'Session registryが「Bはどこ？」に答える。' },
        detail: {
          vi: '100M socket trải trên 1.000 pod gateway. Redis giữ `sess:{user_id} → gateway_id` với TTL 60s; offline thì xếp hàng và đẩy qua APNs/FCM.',
          en: '100M sockets spread over 1,000 gateway pods. Redis keeps `sess:{user_id} → gateway_id` with a 60 s TTL; offline users get queued and pushed via APNs/FCM.',
          ja: '1億ソケットを1,000のゲートウェイPodに分散。Redisが `sess:{user_id} → gateway_id` をTTL 60秒で保持し、オフラインならキューに入れてAPNs/FCMで通知します。',
        },
      },
      {
        title: { vi: 'Kẻ thù là bão reconnect.', en: 'The enemy is the reconnect storm.', ja: '敵は再接続の嵐。' },
        detail: {
          vi: 'Một gateway 100K socket chết là 100K máy nối lại trong cùng một giây. Backoff ngẫu nhiên tăng dần và drain từ từ khi deploy sẽ dàn tải ra.',
          en: 'One dead gateway with 100K sockets means 100K phones reconnecting in the same second. Growing random backoff and slow drains on deploy spread the load.',
          ja: '10万ソケットのゲートウェイが1台落ちると、10万台が同じ1秒で再接続します。増加するランダムなbackoffとデプロイ時の緩やかなdrainで負荷を分散します。',
        },
      },
    ],
    resources: [
      { title: 'The WebSocket API', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API' },
      { title: 'Exponential Backoff and Jitter', source: 'AWS Architecture Blog', url: 'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/' },
      { title: 'Apache Cassandra Documentation', source: 'Apache Cassandra', url: 'https://cassandra.apache.org/doc/latest/' },
    ],
    paper: 'Cassandra: A Decentralized Structured Storage System, Lakshman & Malik (LADIS 2009)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/1773912.1773922',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Bài toán thật là số socket đang mở, không phải số tin',
          en: 'The real problem is open sockets, not message count',
          ja: '本当の問題はメッセージ数ではなく、開いているソケット数',
        },
        body: [
          {
            vi: '500M DAU × 40 tin ÷ 86.400 ≈ **231K tin/s**, đỉnh ×3 là **693K/s**. Mỗi tin ~100 B → `20B × 365 × 100 B` ≈ **730 TB/năm**.',
            en: '500M DAU × 40 messages ÷ 86,400 ≈ **231K msgs/s**, and a 3× peak is **693K/s**. At ~100 B each → `20B × 365 × 100 B` ≈ **730 TB/year**.',
            ja: 'DAU 5億 × 40通 ÷ 86,400 ≈ **231K通/秒**、ピーク3倍で **693K/秒**。1通約100Bなら `20B × 365 × 100 B` ≈ **年730TB** です。',
          },
          {
            vi: 'Nếu 20% người dùng online cùng lúc thì có **100M socket** mở. Mỗi gateway giữ 100K socket → cần **1.000 pod** gateway.',
            en: 'If 20% of users are online at once, that is **100M open sockets**. At 100K sockets per gateway you need **1,000 gateway pods**.',
            ja: '20%が同時オンラインなら **1億ソケット** が開いています。1ゲートウェイ10万ソケットとして **1,000 Pod** が必要です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Gateway là có trạng thái', en: 'Gateways are stateful', ja: 'ゲートウェイはステートフル' },
          body: {
            vi: 'Khác với API thường, mỗi gateway “sở hữu” 100K kết nối. Mất một pod là mất cả 100K người dùng cùng lúc.',
            en: 'Unlike a normal API, each gateway “owns” 100K connections. Losing one pod drops 100K users at once.',
            ja: '通常のAPIと違い、各ゲートウェイは10万接続を「所有」します。1 Podを失えば10万人が同時に切断されます。',
          },
        },
      },
      {
        label: { vi: 'Đường gửi', en: 'Send path', ja: '送信' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Tin được lưu xong mới hiện một tick',
          en: 'One tick appears only after the message is saved',
          ja: '保存が終わって初めて✓が1つ付く',
        },
        body: [
          {
            vi: '**W1** A gửi qua WebSocket đang mở, kèm một message ID do client tự tạo. **W2** Gateway chuyển tiếp; Chat service gán thứ tự trong chat. **W3** Tin được lưu trước — chỉ khi đó A mới thấy **✓**.',
            en: '**W1** A sends over its open WebSocket with a client-made message ID. **W2** The gateway forwards it; the Chat service assigns the order within the chat. **W3** The message is saved first — only then does A see **✓**.',
            ja: '**W1** Aは開いているWebSocketで、クライアント生成のメッセージIDを付けて送信。**W2** ゲートウェイが転送し、Chat serviceがチャット内の順序を付与。**W3** 先に保存し、その後で初めてAに **✓** が表示されます。',
          },
          {
            vi: 'Bảng Cassandra có `PRIMARY KEY ((chat_id), msg_id)` với msg_id tăng theo thời gian, sắp `DESC` — mở chat là đọc một partition, tin mới nhất trước. Client ID giúp gửi lại mà không bị trùng.',
            en: 'The Cassandra table uses `PRIMARY KEY ((chat_id), msg_id)` with time-ordered msg_ids sorted `DESC` — opening a chat reads one partition, newest first. The client ID makes resends safe from duplicates.',
            ja: 'Cassandraのテーブルは `PRIMARY KEY ((chat_id), msg_id)` で、時刻順のmsg_idを `DESC` で並べます——チャットを開くと1パーティションを新しい順に読むだけ。クライアントIDで再送しても重複しません。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Ba trạng thái tick', en: 'Three tick states', ja: '3つの✓状態' },
          body: {
            vi: '✓ server đã lưu · ✓✓ máy B đã nhận (B ack “got it”) · ✓✓ màu xanh khi B mở chat. Mỗi tick là một ack riêng chạy ngược về A.',
            en: '✓ server stored it · ✓✓ device B has it (B acks “got it”) · blue ✓✓ when B opens the chat. Each tick is a separate ack flowing back to A.',
            ja: '✓ サーバー保存済み・✓✓ 端末Bが受信（Bが「got it」をack）・Bがチャットを開くと青い✓✓。各✓はAへ戻る個別のackです。',
          },
        },
      },
      {
        label: { vi: 'Giao tin', en: 'Delivery', ja: '配信' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Hỏi registry B đang ở gateway nào',
          en: 'Ask the registry which gateway holds B',
          ja: 'Bを保持するゲートウェイをregistryに聞く',
        },
        body: [
          {
            vi: '**R1** Chat service hỏi Session registry gateway nào đang giữ B. **R2** Gửi tới đúng gateway đó; nếu B offline thì xếp vào hàng đợi và đẩy qua **APNs/FCM** để đánh thức máy. **R3** B ack ID cuối cùng nó có; khi nối lại, B xin phần còn lại.',
            en: '**R1** The Chat service asks the Session registry which gateway holds B. **R2** It sends to that gateway; if B is offline, it queues the message and pushes via **APNs/FCM** to wake the phone. **R3** B acks the last ID it has; on reconnect it asks for the rest.',
            ja: '**R1** Chat serviceがSession registryにBを保持するゲートウェイを問い合わせ。**R2** そのゲートウェイへ送信。Bがオフラインならキューに入れ、**APNs/FCM** で端末を起こします。**R3** Bは手元の最後のIDをackし、再接続時に残りを要求します。',
          },
          {
            vi: 'Registry là Redis `sess:{user_id} → gateway_id` với **TTL 60s**, được gateway gia hạn liên tục — gateway chết thì key tự hết hạn. Bật nút **tình huống** để xem khi một gateway sập.',
            en: 'The registry is Redis `sess:{user_id} → gateway_id` with a **60 s TTL** that gateways keep refreshing — if a gateway dies, its keys expire on their own. Flip the **scenario** toggle to see a gateway crash.',
            ja: 'registryはRedisの `sess:{user_id} → gateway_id` で、ゲートウェイが更新し続ける **TTL 60秒** 付き——ゲートウェイが落ちればキーは自然に失効します。**シナリオ** 切替でゲートウェイ障害を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Ack theo ID, không theo tin', en: 'Ack by ID, not per message', ja: 'メッセージ単位でなくIDでack' },
          body: {
            vi: 'B chỉ cần báo “tôi có tới #41”. Mọi tin sau #41 được gửi lại khi nối lại — đơn giản và không mất tin.',
            en: 'B only needs to say “I have up to #41”. Everything after #41 is resent on reconnect — simple, and nothing is lost.',
            ja: 'Bは「#41まで持っている」と伝えるだけ。再接続時に#41以降をすべて再送するので、シンプルで欠落もありません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một gateway chết, 100K máy nối lại cùng một giây',
          en: 'One gateway dies and 100K phones reconnect in the same second',
          ja: '1台のゲートウェイが落ち、10万台が同じ1秒で再接続',
        },
        body: [
          {
            vi: 'Gateway giữ **100K socket** sập. Tất cả 100K điện thoại phát hiện mất kết nối gần như cùng lúc và **nối lại trong cùng một giây**.',
            en: 'A gateway holding **100K sockets** dies. All 100K phones notice almost at once and **reconnect in the same second**.',
            ja: '**10万ソケット** を持つゲートウェイが停止。10万台すべてがほぼ同時に気づき、**同じ1秒で再接続** します。',
          },
          {
            vi: 'Mỗi lần nối lại là login + ghi registry + tải lịch sử. Ba hệ thống bị **dội cùng lúc**, và gateway kế bên có thể sập theo — một dây chuyền.',
            en: 'Each reconnect means login + a registry write + a history fetch. Three systems get **hit together**, and the neighbouring gateway can fall over too — a cascade.',
            ja: '再接続のたびにログイン＋registry書き込み＋履歴取得が発生。3つのシステムが **同時に叩かれ**、隣のゲートウェイも倒れて連鎖障害になり得ます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Thundering herd', en: 'Thundering herd', ja: 'サンダリングハード' },
          body: {
            vi: 'Retry với khoảng chờ cố định làm cả đàn đồng bộ với nhau. Không có jitter thì mỗi đợt retry lại là một cú dội mới.',
            en: 'Retries with a fixed delay keep the whole herd in sync. Without jitter, every retry wave is a fresh spike.',
            ja: '固定間隔のリトライは群れ全体を同期させたままにします。ジッターがなければ、リトライの波ごとに新たなスパイクが起きます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Backoff ngẫu nhiên + dàn đều + drain chậm',
          en: 'Random backoff + spread + slow drains',
          ja: 'ランダムbackoff + 分散 + 緩やかなdrain',
        },
        body: [
          {
            vi: 'Client nối lại sau một **khoảng chờ ngẫu nhiên tăng dần**. Dàn chúng ra **mọi gateway**, và mỗi lần deploy thì **drain socket từ từ** thay vì cắt hết một lúc.',
            en: 'Clients reconnect after a **random delay that grows**. Spread them over **all gateways**, and **drain sockets slowly** on each deploy instead of cutting them all at once.',
            ja: 'クライアントは **増加するランダムな遅延** の後に再接続。**全ゲートウェイ** に分散し、デプロイ時は一斉切断せず **ソケットを徐々にdrain** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *nhóm 1.000 người thì sao?* Lưu tin **một lần cho mỗi chat**. Tra danh sách thành viên, gom theo gateway, rồi gửi **một bản cho mỗi gateway**.',
            en: 'Follow-up: *how do you handle a 1,000-person group?* Store the message **once per chat**. Look up members, group them by gateway, and send **one copy to each gateway**.',
            ja: '追加質問：*1,000人のグループは？* メッセージは **チャットごとに1回** 保存。メンバーを引いてゲートウェイ単位にまとめ、**ゲートウェイごとに1コピー** 送ります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Cassandra / ScyllaDB · Khóa: `chat_id` · Ý tưởng: Session registry + lưu trước.',
            en: 'Store: Cassandra / ScyllaDB · Key: `chat_id` · Idea: session registry + store first.',
            ja: 'ストア：Cassandra / ScyllaDB・キー：`chat_id`・アイデア：Session registry + 先に保存。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao A chỉ thấy một tick (✓) sau khi tin đã được lưu vào Message DB?',
        en: 'Why does A see one tick (✓) only after the message is saved to the Message DB?',
        ja: 'なぜメッセージがMessage DBに保存された後でのみ、Aに✓が1つ表示されるのですか？',
      },
      options: [
        {
          vi: 'Để giảm số socket cần mở trên gateway.',
          en: 'To reduce the number of sockets open on the gateway.',
          ja: 'ゲートウェイで開くソケット数を減らすため。',
        },
        {
          vi: 'Vì APNs/FCM yêu cầu tin phải nằm trong database.',
          en: 'Because APNs/FCM require the message to be in a database.',
          ja: 'APNs/FCMがメッセージのDB保存を要求するため。',
        },
        {
          vi: 'Để socket có rớt thì tin vẫn an toàn; client chỉ cần hỏi lại từ msg_id cuối.',
          en: 'So a dropped socket never loses the message; the client just asks again from its last msg_id.',
          ja: 'ソケットが切れてもメッセージは失われず、クライアントは最後のmsg_idから再要求するだけで済むため。',
        },
        {
          vi: 'Để Session registry không cần TTL.',
          en: 'So the session registry no longer needs a TTL.',
          ja: 'Session registryにTTLが不要になるため。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Lưu trước, giao sau: khi tin đã bền vững, mọi lỗi mạng hay gateway chỉ là chuyện gửi lại từ ID cuối mà client đã thấy.',
        en: 'Save first, deliver second: once the message is durable, any network or gateway failure is just a resend from the last ID the client saw.',
        ja: '先に保存、後で配信：メッセージが永続化されていれば、ネットワークやゲートウェイの障害は最後に見たIDからの再送で済みます。',
      },
    },
  },

  // ───────────────────────────── 07 · X / Twitter news feed
  {
    id: 'news-feed',
    num: 7,
    moduleId: 'social',
    ext: 'png',
    tag: {
      vi: '200M DAU · 23,1K LƯỢT ĐỌC FEED/s · P99 < 200 ms',
      en: '200M DAU · 23.1K FEED READS/s · P99 < 200 ms',
      ja: 'DAU 2億 · フィード読込23.1K/s · P99 < 200 ms',
    },
    title: { vi: 'News Feed kiểu X / Twitter', en: 'X / Twitter News Feed', ja: 'X / Twitter型ニュースフィード' },
    caption: {
      vi: 'Đẩy bài của người thường vào feed lúc ghi. Kéo bài của celebrity lúc đọc.',
      en: 'Push normal posts into feeds when written. Pull celebrity posts when read.',
      ja: '通常の投稿は書き込み時にフィードへpush。セレブの投稿は読み取り時にpull。',
    },
    idea: {
      vi: 'Bài viết được lưu một lần trong Post DB; fan-out worker đẩy post_id vào timeline Redis (ZSET, giữ 800 ID) của từng follower. Lai push/pull: author dưới 10K follower thì push, trên ngưỡng đó thì bỏ fan-out và gộp bài lúc đọc feed.',
      en: 'A post is saved once in the Post DB; fan-out workers push its post_id into each follower’s Redis timeline (a ZSET capped at 800 IDs). Hybrid push/pull: authors under 10K followers are pushed, and above that you skip fan-out and merge their posts at read time.',
      ja: '投稿はPost DBに1回だけ保存し、fan-out workerがpost_idを各フォロワーのRedisタイムライン（800件上限のZSET）にpushします。push/pullのハイブリッド：フォロワー1万人未満はpush、それ以上はfan-outをせず読み取り時にマージします。',
    },
    points: [
      {
        title: { vi: 'Timeline chỉ chứa ID.', en: 'Timelines hold only IDs.', ja: 'タイムラインはIDだけを持つ。' },
        detail: {
          vi: 'Sửa hay xóa bài chỉ đổi một dòng trong Post DB, không phải hàng triệu bản sao. 200M × 800 × 16 B ≈ 2,56 TB RAM.',
          en: 'An edit or delete changes one row in the Post DB, not millions of copies. 200M × 800 × 16 B ≈ 2.56 TB of RAM.',
          ja: '編集や削除はPost DBの1行を変えるだけで、数百万のコピーは不要。200M × 800 × 16 B ≈ 2.56TBのRAMです。',
        },
      },
      {
        title: { vi: 'Ghi qua queue, author không phải chờ.', en: 'Writes go through a queue, so authors never wait.', ja: '書き込みはキュー経由、投稿者は待たない。' },
        detail: {
          vi: '1.157 bài/s × 200 follower = 231K lần chèn/s. Job fan-out chạy bất đồng bộ sau khi bài đã được lưu.',
          en: '1,157 posts/s × 200 followers = 231K inserts/s. The fan-out job runs asynchronously after the post is saved.',
          ja: '1,157投稿/秒 × フォロワー200人 = 231K挿入/秒。fan-outジョブは投稿保存後に非同期で実行されます。',
        },
      },
      {
        title: { vi: 'Ngưỡng 10K follower.', en: 'The 10K-follower cutoff.', ja: 'フォロワー1万人の閾値。' },
        detail: {
          vi: 'Celebrity 50M follower nếu push sẽ là 50M lần chèn cho một bài. Lai push/pull biến nó thành 1 lần ghi, gộp lúc đọc.',
          en: 'Pushing a 50M-follower celebrity means 50M inserts for one post. Hybrid push/pull turns it into 1 write, merged at read time.',
          ja: 'フォロワー5000万人のセレブをpushすると1投稿で5000万挿入。ハイブリッドなら1回の書き込みで、読み取り時にマージします。',
        },
      },
    ],
    resources: [
      { title: 'Redis sorted sets', source: 'Redis Docs', url: 'https://redis.io/docs/latest/develop/data-types/sorted-sets/' },
      { title: 'The System Design Primer', source: 'GitHub · donnemartin', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'Publish–subscribe pattern', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern' },
    ],
    paper: "TAO: Facebook's Distributed Data Store for the Social Graph, Bronson et al. (USENIX ATC 2013)",
    paperUrl: 'https://www.usenix.org/conference/atc13/technical-sessions/presentation/bronson',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Đọc gấp 20 lần ghi, nhưng fan-out mới là con số lớn',
          en: 'Reads are 20× writes, but fan-out is the big number',
          ja: '読み取りは書き込みの20倍、だが最大の数字はfan-out',
        },
        body: [
          {
            vi: '100M bài/ngày ÷ 86.400 ≈ **1.157 bài/s**. 200M DAU × 10 lần mở feed ≈ **23,1K lượt đọc/s**, đỉnh ×3 là **69,3K/s**.',
            en: '100M posts/day ÷ 86,400 ≈ **1,157 posts/s**. 200M DAU × 10 feed opens ≈ **23.1K reads/s**, and a 3× peak is **69.3K/s**.',
            ja: '1日1億投稿 ÷ 86,400 ≈ **1,157投稿/秒**。DAU 2億 × 1日10回 ≈ **23.1K読み取り/秒**、ピーク3倍で **69.3K/秒**。',
          },
          {
            vi: 'Mỗi bài tới ~200 follower → **231K lần chèn feed/s**. Timeline 800 ID × 16 B cho 200M user ≈ **2,56 TB RAM** — vừa với một cụm Redis.',
            en: 'Each post reaches ~200 followers → **231K feed inserts/s**. Timelines of 800 IDs × 16 B for 200M users ≈ **2.56 TB of RAM** — one Redis cluster.',
            ja: '1投稿が約200人に届く → **231Kフィード挿入/秒**。2億人 × 800 ID × 16 B ≈ **2.56TBのRAM**——Redisクラスタ1つに収まります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Chọn trả giá lúc ghi', en: 'Pay at write time', ja: '書き込み時にコストを払う' },
          body: {
            vi: 'Đọc nhiều hơn ghi, nên dựng sẵn feed lúc ghi giúp mỗi lượt đọc chỉ là một lệnh lấy ZSET.',
            en: 'Reads outnumber writes, so prebuilding feeds at write time makes each read a single ZSET fetch.',
            ja: '読み取りが多いので、書き込み時にフィードを事前構築すれば各読み取りはZSET取得1回で済みます。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Write path', ja: '書き込み' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Ghi bài một lần, fan-out ID qua queue',
          en: 'Write the post once, fan out IDs through a queue',
          ja: '投稿は1回書き、IDはキュー経由でfan-out',
        },
        body: [
          {
            vi: '**W1** Bài được lưu một lần trong Post DB, theo `post_id`. **W2** Một job fan-out được đưa vào queue, nên author không phải chờ. **W3** Worker đọc danh sách follower từ Follow graph và thêm ID vào từng timeline.',
            en: '**W1** The post is saved once in the Post DB, by `post_id`. **W2** A fan-out job goes on the queue, so the author never waits. **W3** Workers read the follower list from the Follow graph and add the ID to each timeline.',
            ja: '**W1** 投稿は `post_id` でPost DBに1回だけ保存。**W2** fan-outジョブをキューに積むので投稿者は待ちません。**W3** workerがFollow graphからフォロワー一覧を読み、各タイムラインにIDを追加します。',
          },
          {
            vi: 'Timeline là Redis ZSET `tl:{user_id}` với score = post_id: `ZADD tl:42 <id>` rồi `ZREMRANGEBYRANK tl:42 0 -801` để chỉ **giữ 800 ID** mới nhất.',
            en: 'A timeline is a Redis ZSET `tl:{user_id}` scored by post_id: `ZADD tl:42 <id>` then `ZREMRANGEBYRANK tl:42 0 -801` to **keep only the newest 800 IDs**.',
            ja: 'タイムラインはscore = post_idのRedis ZSET `tl:{user_id}`。`ZADD tl:42 <id>` の後 `ZREMRANGEBYRANK tl:42 0 -801` で **最新800件だけを保持** します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Chỉ lưu ID trong timeline. Sửa hay xóa bài thay đổi một dòng, không phải hàng triệu bản sao.',
            en: 'Store only IDs in timelines. An edit or delete changes one row, not millions of copies.',
            ja: 'タイムラインにはIDだけを保存。編集や削除は1行の変更で済み、数百万のコピーを触りません。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Read path', ja: '読み取り' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Lấy timeline dựng sẵn, gộp bài celebrity, xếp hạng',
          en: 'Load the prebuilt timeline, merge celebrities, rank',
          ja: '事前構築済みタイムラインを読み、セレブをマージしてランク付け',
        },
        body: [
          {
            vi: '**R1** Người đọc mở app: `GET /feed`. **R2** Feed service tải tối đa 800 post ID từ timeline của user. **R3** Thêm bài gần đây của các celebrity đang theo dõi, xếp hạng, rồi mới lấy nội dung.',
            en: '**R1** The reader opens the app: `GET /feed`. **R2** The Feed service loads up to 800 post IDs from that user’s timeline. **R3** It adds recent posts from followed celebrities, ranks, then fetches the text.',
            ja: '**R1** 読者がアプリを開く：`GET /feed`。**R2** Feed serviceがそのユーザーのタイムラインから最大800件のpost IDを読み込み。**R3** フォロー中のセレブの最近の投稿を加え、ランク付けしてから本文を取得します。',
          },
          {
            vi: 'Phần đắt nhất đã làm sẵn lúc ghi, nên lượt đọc nhanh và đều. Bật nút **tình huống** để xem chuyện gì xảy ra khi push thuần gặp một celebrity.',
            en: 'The expensive work happened at write time, so reads are fast and predictable. Flip the **scenario** toggle to see pure push meet a celebrity.',
            ja: '高コストな処理は書き込み時に済んでいるので、読み取りは高速で安定。**シナリオ** 切替で純pushがセレブに出会う様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Nội dung lấy sau cùng', en: 'Fetch text last', ja: '本文は最後に取得' },
          body: {
            vi: 'Xếp hạng trên ID trước, rồi chỉ hydrate trang đầu (vd 20 bài) từ Post DB/cache. Đừng tải 800 bài đầy đủ.',
            en: 'Rank on IDs first, then hydrate only the first page (say 20 posts) from the Post DB or cache. Never load 800 full posts.',
            ja: '先にIDでランク付けし、最初のページ（例：20件）だけをPost DBやキャッシュから取得。800件の本文を全部読まないこと。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một celebrity đăng bài, cả hàng đợi fan-out đứng hình',
          en: 'One celebrity posts and the whole fan-out queue stalls',
          ja: 'セレブが1回投稿すると、fan-outキュー全体が止まる',
        },
        body: [
          {
            vi: 'Một author có **50M follower** đăng bài. Push thuần nghĩa là **50M lần chèn** cho một bài duy nhất.',
            en: 'An author with **50M followers** posts. Pure push means **50M inserts** for a single post.',
            ja: '**フォロワー5000万人** の投稿者が投稿。純pushでは1投稿に **5000万回の挿入** が必要です。',
          },
          {
            vi: 'Tệ hơn, fan-out của **mọi author khác** phải xếp hàng sau nó. Người dùng bình thường thấy bài của bạn bè trễ hàng phút.',
            en: 'Worse, **every other author’s** fan-out waits behind it. Ordinary users see their friends’ posts minutes late.',
            ja: 'さらに **他のすべての投稿者** のfan-outがその後ろで待たされ、一般ユーザーには友人の投稿が数分遅れて届きます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Head-of-line blocking', en: 'Head-of-line blocking', ja: 'Head-of-lineブロッキング' },
          body: {
            vi: 'Thêm worker không giải quyết gốc rễ: chi phí 50M lần chèn vẫn còn, và mỗi bài celebrity lại tạo một cơn sóng mới.',
            en: 'More workers do not fix the root cause: the 50M-insert cost remains, and every celebrity post creates a new wave.',
            ja: 'workerを増やしても根本は解決しません。5000万挿入のコストは残り、セレブが投稿するたびに新たな波が来ます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Lai: push dưới 10K, pull trên 10K',
          en: 'Hybrid: push under 10K, pull above it',
          ja: 'ハイブリッド：1万未満はpush、それ以上はpull',
        },
        body: [
          {
            vi: 'Push cho author **dưới 10K follower**. Trên ngưỡng đó, **bỏ fan-out**: bài celebrity chỉ là 1 dòng, và Feed service **gộp vào lúc đọc**.',
            en: 'Push for authors **under 10K followers**. Above that, **skip fan-out**: a celebrity post is just 1 row, and the Feed service **merges it at read time**.',
            ja: '**フォロワー1万人未満** はpush。それ以上は **fan-outを省略**：セレブの投稿は1行だけで、Feed serviceが **読み取り時にマージ** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *còn người không bao giờ đăng nhập?* Bỏ qua họ. Chỉ push cho người **hoạt động trong 30 ngày**, và dựng lại timeline nguội từ graph khi họ đăng nhập.',
            en: 'Follow-up: *what about users who never log in?* Skip them. Only push to people **active in the last 30 days**, and rebuild a cold timeline from the graph on login.',
            ja: '追加質問：*ログインしないユーザーは？* スキップします。**過去30日にアクティブ** な人にだけpushし、休眠ユーザーのタイムラインはログイン時にグラフから再構築します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: SQL shard + Redis · Khóa: `user_id` (timeline) · Ý tưởng: push / pull lai.',
            en: 'Store: sharded SQL + Redis · Key: `user_id` (timeline) · Idea: hybrid push / pull.',
            ja: 'ストア：シャードSQL + Redis・キー：`user_id`（タイムライン）・アイデア：push / pullのハイブリッド。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Với author có 50M follower, thiết kế lai xử lý bài mới như thế nào?',
        en: 'In the hybrid design, what happens to a new post from a 50M-follower author?',
        ja: 'ハイブリッド設計では、フォロワー5000万人の投稿者の新規投稿はどう扱われますか？',
      },
      options: [
        {
          vi: 'Lưu một dòng, bỏ fan-out, và gộp vào feed lúc người theo dõi đọc.',
          en: 'Store one row, skip fan-out, and merge it into feeds when followers read.',
          ja: '1行だけ保存し、fan-outを省略して、フォロワーの読み取り時にフィードへマージする。',
        },
        {
          vi: 'Chèn ID vào 50M timeline nhưng với độ ưu tiên cao hơn.',
          en: 'Insert the ID into 50M timelines, but with higher priority.',
          ja: '5000万のタイムラインにIDを挿入するが、優先度を上げる。',
        },
        {
          vi: 'Sao chép toàn bộ nội dung bài vào mỗi timeline để đọc nhanh hơn.',
          en: 'Copy the full post body into every timeline for faster reads.',
          ja: '読み取りを速くするため、投稿本文を全タイムラインにコピーする。',
        },
        {
          vi: 'Chỉ push cho 10K follower đầu tiên, phần còn lại không bao giờ thấy bài.',
          en: 'Push to the first 10K followers only; the rest never see the post.',
          ja: '最初の1万人にだけpushし、残りは投稿を見られない。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Trên ngưỡng 10K, chi phí push quá lớn. Bài celebrity được ghi một lần và Feed service kéo nó vào lúc đọc (R3).',
        en: 'Above the 10K cutoff, push is too expensive. The celebrity post is written once and the Feed service pulls it in at read time (R3).',
        ja: '1万人の閾値を超えるとpushは高すぎます。セレブの投稿は1回書くだけで、Feed serviceが読み取り時（R3）に取り込みます。',
      },
    },
  },

  // ───────────────────────────── 08 · Instagram-style photo feed
  {
    id: 'photo-feed',
    num: 8,
    moduleId: 'social',
    ext: 'png',
    tag: {
      vi: '100M ẢNH/NGÀY · ĐỈNH 3.471/s · ẢNH ĐẦU P95 < 200 ms',
      en: '100M UPLOADS/DAY · PEAK 3,471/s · FIRST IMAGE P95 < 200 ms',
      ja: '1日1億アップロード · ピーク3,471/s · 初回画像P95 < 200 ms',
    },
    title: { vi: 'Photo Feed kiểu Instagram', en: 'Instagram-Style Photo Feed', ja: 'Instagram型フォトフィード' },
    caption: {
      vi: 'Byte ảnh không bao giờ nên đi qua API server của bạn.',
      en: 'Photo bytes should never pass through your API servers.',
      ja: '画像のバイトは決してAPIサーバーを通すべきではない。',
    },
    idea: {
      vi: 'Media API chỉ ký presigned URL; điện thoại upload thẳng vào raw bucket, sự kiện bucket kích hoạt worker tạo 3 cỡ WebP vào public bucket, và CDN phục vụ người xem. Mẹo cốt lõi: đặt tên file theo content hash — file không bao giờ đổi nên CDN cache cả năm mà không cần purge.',
      en: 'The Media API only signs presigned URLs; phones upload straight to a raw bucket, bucket events trigger workers that write 3 WebP sizes to a public bucket, and a CDN serves viewers. The core trick: name files by content hash — they never change, so the CDN caches them for a year with no purge.',
      ja: 'Media APIは署名付きURLを発行するだけ。端末はraw bucketへ直接アップロードし、バケットイベントでworkerが3サイズのWebPをpublic bucketに書き出し、CDNが閲覧者に配信します。コアの手法はコンテンツハッシュでの命名——ファイルは不変なので、CDNはpurgeなしで1年キャッシュできます。',
    },
    points: [
      {
        title: { vi: 'Presigned URL giữ byte ngoài API.', en: 'Presigned URLs keep bytes out of the API.', ja: '署名付きURLでバイトをAPIから外す。' },
        detail: {
          vi: 'Storage nhận 18,5 Gb/s; API chỉ xử lý các lệnh JSON nhỏ. Máy chậm không còn giữ bộ nhớ của pod API.',
          en: 'Storage takes the 18.5 Gb/s; the API handles only small JSON calls. Slow phones no longer pin API pod memory.',
          ja: 'ストレージが18.5 Gb/sを受け、APIは小さなJSONだけを処理。低速端末がAPI Podのメモリを占有しなくなります。',
        },
      },
      {
        title: { vi: 'Một lần upload, ba kích cỡ.', en: 'One upload, three sizes.', ja: '1回のアップロードで3サイズ。' },
        detail: {
          vi: 'Bản gốc giữ riêng tư; worker tạo 1080, 640 và 150 px WebP. Ảnh chỉ “ready” khi cả ba đã có.',
          en: 'The original stays private; workers produce 1080, 640 and 150 px WebP. A photo is “ready” only once all three exist.',
          ja: 'オリジナルは非公開のまま、workerが1080・640・150 pxのWebPを生成。3つ揃って初めて「ready」になります。',
        },
      },
      {
        title: { vi: 'Path theo hash, không bao giờ purge.', en: 'Hashed paths, never purge.', ja: 'ハッシュ付きパスでpurge不要。' },
        detail: {
          vi: '`/p/9f2c/640.webp` không bao giờ đổi nội dung. Ảnh mới có path mới, nên CDN hit 95% và chỉ 5,79K miss/s về bucket.',
          en: '`/p/9f2c/640.webp` never changes content. A new image gets a new path, so the CDN hits 95% and only 5.79K misses/s reach the bucket.',
          ja: '`/p/9f2c/640.webp` の中身は不変。新しい画像は新しいパスになるので、CDNヒット率95%、バケットへのミスは5.79K/秒だけです。',
        },
      },
    ],
    resources: [
      { title: 'Uploading objects with presigned URLs', source: 'AWS S3 Docs', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html' },
      { title: 'Cache-Control', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control' },
      { title: 'Content delivery network', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Content_delivery_network' },
    ],
    paper: "Finding a Needle in Haystack: Facebook's Photo Storage, Beaver et al. (OSDI 2010)",
    paperUrl: 'https://www.usenix.org/conference/osdi10/finding-needle-haystack-facebooks-photo-storage',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Băng thông và petabyte, không phải QPS',
          en: 'Bandwidth and petabytes, not QPS',
          ja: 'QPSではなく帯域とペタバイト',
        },
        body: [
          {
            vi: '100M ảnh/ngày ÷ 86.400 ≈ **1.157 upload/s**, đỉnh ×3 là **3.471/s**. Mỗi ảnh ~2 MB → `1,157 × 2 MB × 8` ≈ **18,5 Gb/s** dữ liệu vào trung bình.',
            en: '100M photos/day ÷ 86,400 ≈ **1,157 uploads/s**, and a 3× peak is **3,471/s**. At ~2 MB each → `1,157 × 2 MB × 8` ≈ **18.5 Gb/s** of average ingest.',
            ja: '1日1億枚 ÷ 86,400 ≈ **1,157アップロード/秒**、ピーク3倍で **3,471/秒**。1枚約2MBなら `1,157 × 2 MB × 8` ≈ 平均 **18.5 Gb/s** の取り込みです。',
          },
          {
            vi: 'Tính cả 3 bản thu nhỏ ~2,5 MB/ảnh → `100M × 365 × 2.5 MB` ≈ **91,3 PB/năm**. Với 10B lượt xem/ngày và 5% miss, CDN đẩy **5,79K req/s** về bucket.',
            en: 'With the 3 resized copies, ~2.5 MB per photo → `100M × 365 × 2.5 MB` ≈ **91.3 PB/year**. At 10B views/day and 5% misses, the CDN sends **5.79K req/s** to the bucket.',
            ja: '3つの縮小版込みで1枚約2.5MB → `100M × 365 × 2.5 MB` ≈ **年91.3PB**。1日100億ビュー・ミス率5%なら、CDNからバケットへ **5.79Kリクエスト/秒**。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: '18,5 Gb/s là tín hiệu', en: '18.5 Gb/s is the signal', ja: '18.5 Gb/sがシグナル' },
          body: {
            vi: 'Con số này cho biết ngay: luồng byte phải đi thẳng vào object storage, không qua tầng ứng dụng.',
            en: 'This number tells you at once: the byte stream must go straight to object storage, not through the app tier.',
            ja: 'この数字が即座に示すのは、バイトの流れはアプリ層を通さずオブジェクトストレージへ直行すべきだということです。',
          },
        },
      },
      {
        label: { vi: 'Upload', en: 'Upload path', ja: 'アップロード' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'API ký URL, điện thoại gửi thẳng vào storage',
          en: 'The API signs a URL, the phone sends straight to storage',
          ja: 'APIはURLに署名、端末はストレージへ直接送信',
        },
        body: [
          {
            vi: '**W1** App xin một slot upload; API ghi dòng `pending` và trả về **signed URL**. **W2** Điện thoại gửi file thẳng tới object storage. **W3** Bucket phát sự kiện; worker tạo 3 cỡ nhỏ hơn. **W4** Worker đánh dấu ảnh `ready` — giờ nó mới xuất hiện trong feed.',
            en: '**W1** The app asks for an upload slot; the API writes a `pending` row and returns a **signed URL**. **W2** The phone sends the file straight to object storage. **W3** The bucket emits an event; workers make 3 smaller sizes. **W4** A worker marks the photo `ready` — now it can appear in feeds.',
            ja: '**W1** アプリがアップロード枠を要求し、APIは `pending` 行を書いて **署名付きURL** を返す。**W2** 端末はファイルをオブジェクトストレージへ直接送信。**W3** バケットがイベントを発行し、workerが3つの縮小版を作成。**W4** workerが写真を `ready` にし、ここで初めてフィードに出せます。',
          },
          {
            vi: 'Bảng `photos` có `PRIMARY KEY (user_id, photo_id)`, shard theo `user_id`, photo_id tăng theo thời gian. S3 giữ `raw/{photo_id}` riêng tư và `pub/{hash}/{width}.webp` công khai.',
            en: 'The `photos` table uses `PRIMARY KEY (user_id, photo_id)`, sharded by `user_id`, with time-ordered photo_ids. S3 holds private `raw/{photo_id}` and public `pub/{hash}/{width}.webp`.',
            ja: '`photos` テーブルは `PRIMARY KEY (user_id, photo_id)` で `user_id` シャード、photo_idは時刻順。S3は非公開の `raw/{photo_id}` と公開の `pub/{hash}/{width}.webp` を持ちます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Một upload, ba kích cỡ', en: 'One upload, three sizes', ja: '1回のアップロード、3サイズ' },
          body: {
            vi: 'Bản gốc riêng tư → 1080 / 640 / 150 px WebP. Path chứa content hash như `/p/9f2c/640.webp`, nên ảnh mới luôn có path mới.',
            en: 'Private original → 1080 / 640 / 150 px WebP. The path holds a content hash like `/p/9f2c/640.webp`, so a new image always gets a new path.',
            ja: '非公開オリジナル → 1080 / 640 / 150 px WebP。パスは `/p/9f2c/640.webp` のようにコンテンツハッシュを含むため、新しい画像は常に新しいパスになります。',
          },
        },
      },
      {
        label: { vi: 'Đường xem', en: 'View path', ja: '閲覧' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: '95% lượt xem kết thúc ở CDN',
          en: '95% of views end at the CDN',
          ja: '閲覧の95%はCDNで完結',
        },
        body: [
          {
            vi: '**R1** Feed trả về URL ảnh; app tải chúng từ CDN. **R2** Nếu miss, CDN kéo từ public bucket và giữ lại. Với **95% hit**, bucket chỉ thấy khoảng **5,79K req/s**.',
            en: '**R1** The feed returns image URLs; the app loads them from the CDN. **R2** On a miss, the CDN pulls from the public bucket and keeps it. With **95% hits**, the bucket sees only about **5.79K req/s**.',
            ja: '**R1** フィードが画像URLを返し、アプリはCDNから読み込む。**R2** ミス時はCDNがpublic bucketから取得して保持。**ヒット率95%** なら、バケットへは約 **5.79Kリクエスト/秒** だけです。',
          },
          {
            vi: 'Vì path theo hash không bao giờ đổi, header có thể đặt `Cache-Control: max-age=31536000, immutable`. Bật nút **tình huống** để xem khi upload đi qua API.',
            en: 'Because hashed paths never change, the header can be `Cache-Control: max-age=31536000, immutable`. Flip the **scenario** toggle to see uploads going through the API.',
            ja: 'ハッシュ付きパスは不変なので、ヘッダーは `Cache-Control: max-age=31536000, immutable` にできます。**シナリオ** 切替でAPI経由アップロードの様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Không bao giờ purge', en: 'Never purge', ja: 'purgeしない' },
          body: {
            vi: 'Purge CDN chậm và tốn kém. Đổi ảnh = path mới; bản cũ cứ để hết hạn tự nhiên.',
            en: 'CDN purges are slow and costly. A changed image = a new path; the old one simply ages out.',
            ja: 'CDNのpurgeは遅く高価です。画像が変われば新しいパス、古いものは自然に期限切れになります。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Upload đi qua API giữ kết nối suốt quá trình truyền',
          en: 'Uploads through the API hold a connection for the whole transfer',
          ja: 'API経由のアップロードは転送中ずっと接続を保持する',
        },
        body: [
          {
            vi: 'Khi byte đi qua API, mỗi upload **giữ một kết nối** suốt thời gian truyền. Điện thoại 3G chậm **giữ bộ nhớ** của pod hàng chục giây.',
            en: 'When bytes pass through the API, every upload **holds a connection** for the whole transfer. Slow 3G phones **pin pod memory** for tens of seconds.',
            ja: 'バイトがAPIを通ると、各アップロードは転送中ずっと **接続を保持** します。遅い3G端末はPodの **メモリを数十秒占有** します。',
          },
          {
            vi: 'Pod đầy kết nối dài nên **request nhỏ bị timeout** — kể cả lệnh JSON vài trăm byte như like hay mở feed.',
            en: 'Pods fill with long connections, so **small requests time out** — even few-hundred-byte JSON calls like a like or a feed open.',
            ja: 'Podが長い接続で埋まり、いいねやフィード表示のような数百バイトのJSONでさえ **小さなリクエストがタイムアウト** します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Scale API không cứu được', en: 'Scaling the API will not save you', ja: 'APIを増やしても救えない' },
          body: {
            vi: 'Thêm pod chỉ là trả tiền để chuyển 18,5 Gb/s qua một tầng không cần thiết. Hãy bỏ tầng đó khỏi luồng byte.',
            en: 'More pods just means paying to move 18.5 Gb/s through a tier that adds nothing. Take that tier out of the byte path.',
            ja: 'Podを増やすのは、何も付加しない層に18.5 Gb/sを通すためにお金を払うだけ。その層をバイト経路から外しましょう。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Presigned URL: storage nhận byte, API nhận JSON',
          en: 'Presigned URLs: storage takes bytes, the API takes JSON',
          ja: '署名付きURL：バイトはストレージ、JSONはAPI',
        },
        body: [
          {
            vi: 'Phát **presigned URL**. Object storage nhận toàn bộ **18,5 Gb/s**, còn API chỉ xử lý các lệnh JSON nhỏ — nó trở lại không trạng thái và rẻ.',
            en: 'Hand out **presigned URLs**. Object storage takes the full **18.5 Gb/s**, and your API handles only small JSON calls — it is stateless and cheap again.',
            ja: '**署名付きURL** を発行。オブジェクトストレージが **18.5 Gb/s** すべてを受け、APIは小さなJSONだけを処理——再びステートレスで安価になります。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *tìm upload không bao giờ hoàn tất thế nào?* Dòng bắt đầu ở `pending`. Một job xóa dòng pending sau **24 giờ**, và **lifecycle rule** của bucket dọn file dở dang.',
            en: 'Follow-up: *how do you find uploads that never finished?* Rows start as `pending`. A job deletes pending rows after **24 h**, and a bucket **lifecycle rule** clears partial files.',
            ja: '追加質問：*完了しなかったアップロードは？* 行は `pending` で始まります。ジョブが **24時間** 後にpending行を削除し、バケットの **ライフサイクルルール** が中途半端なファイルを片付けます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: S3 + SQL shard · Khóa: `user_id` · Ý tưởng: presigned upload + CDN.',
            en: 'Store: S3 + sharded SQL · Key: `user_id` · Idea: presigned upload + CDN.',
            ja: 'ストア：S3 + シャードSQL・キー：`user_id`・アイデア：署名付きアップロード + CDN。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao đặt tên file ảnh theo content hash (vd `/p/9f2c/640.webp`)?',
        en: 'Why name photo files by content hash (e.g. `/p/9f2c/640.webp`)?',
        ja: 'なぜ画像ファイルをコンテンツハッシュで命名するのですか（例：`/p/9f2c/640.webp`）？',
      },
      options: [
        {
          vi: 'Để mã hóa ảnh trên CDN.',
          en: 'To encrypt photos on the CDN.',
          ja: 'CDN上で画像を暗号化するため。',
        },
        {
          vi: 'Để shard Photo DB theo hash thay vì user_id.',
          en: 'To shard the Photo DB by hash instead of user_id.',
          ja: 'Photo DBをuser_idではなくハッシュでシャードするため。',
        },
        {
          vi: 'Để API server có thể nén ảnh trước khi lưu.',
          en: 'So the API servers can compress photos before storing them.',
          ja: 'APIサーバーが保存前に画像を圧縮できるようにするため。',
        },
        {
          vi: 'Vì file không bao giờ đổi, CDN cache cả năm mà không cần purge; ảnh mới có path mới.',
          en: 'Files never change, so the CDN can cache them for a year with no purge; a new image gets a new path.',
          ja: 'ファイルは不変なのでCDNはpurgeなしで1年キャッシュでき、新しい画像は新しいパスになるため。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Content hash làm URL bất biến: cache được vĩnh viễn, và không bao giờ phải purge CDN khi người dùng đổi ảnh.',
        en: 'A content hash makes the URL immutable: it can be cached forever, and you never purge the CDN when a user changes a photo.',
        ja: 'コンテンツハッシュでURLが不変になり、永久にキャッシュでき、ユーザーが画像を変えてもCDNのpurgeは不要です。',
      },
    },
  },

  // ───────────────────────────── 09 · Notification engine
  {
    id: 'notifications',
    num: 9,
    moduleId: 'social',
    ext: 'png',
    tag: {
      vi: '1B THÔNG BÁO/NGÀY · ĐỈNH 34,8K/s · P0 < 5 s',
      en: '1B NOTIFICATIONS/DAY · PEAK 34.8K/s · P0 < 5 s',
      ja: '1日10億通知 · ピーク34.8K/s · P0 < 5 s',
    },
    title: { vi: 'Hệ thống thông báo', en: 'Notification Engine', ja: '通知エンジン' },
    caption: {
      vi: 'Một đợt blast marketing không bao giờ được làm trễ mã đăng nhập.',
      en: 'A marketing blast must never delay a login code.',
      ja: 'マーケティングの一斉配信がログインコードを遅らせてはならない。',
    },
    idea: {
      vi: 'Notify API chặn trùng bằng `SET NX` trên event ID, kiểm tra cài đặt người dùng, rồi chọn một trong ba làn P0 / P1 / P2; worker gọi APNs, FCM hoặc SMS và ghi kết quả vào delivery log. Mẹo cốt lõi: mỗi mức ưu tiên có queue riêng và worker riêng — một pool chung với trường priority vẫn bị nghẽn.',
      en: 'The Notify API dedupes with `SET NX` on the event ID, checks user settings, then picks one of three lanes, P0 / P1 / P2; workers call APNs, FCM or SMS and record the result in a delivery log. The core trick: each priority gets its own queue and its own workers — a shared pool with a priority field still gets clogged.',
      ja: 'Notify APIはイベントIDへの `SET NX` で重複を排除し、ユーザー設定を確認してP0 / P1 / P2の3レーンから1つを選びます。workerがAPNs・FCM・SMSを呼び出し、結果をdelivery logに記録します。コアの手法：優先度ごとに専用のキューと専用のworker——priorityフィールド付きの共有プールでは結局詰まります。',
    },
    points: [
      {
        title: { vi: 'Ba làn, tách từ đầu đến cuối.', en: 'Three lanes, split end to end.', ja: '3レーンを端から端まで分離。' },
        detail: {
          vi: 'P0 (mã đăng nhập, cảnh báo gian lận) không giới hạn, worker riêng. P1 tối đa 20/user/giờ. P2 (khuyến mãi) tối đa 2/user/ngày.',
          en: 'P0 (login codes, fraud alerts) has no cap and its own workers. P1 is capped at 20 per user per hour. P2 (offers) at 2 per user per day.',
          ja: 'P0（ログインコード・不正警告）は上限なし・専用worker。P1は1人1時間20件、P2（販促）は1人1日2件まで。',
        },
      },
      {
        title: { vi: 'Dedupe trước khi làm gì khác.', en: 'Dedupe before anything else.', ja: '何よりも先に重複排除。' },
        detail: {
          vi: '`SET dd:{user}:{event_id} NX EX 86400`: key đã tồn tại là bản lặp, dừng lại. 1B key × 64 B ≈ 64 GB cho 24 giờ.',
          en: '`SET dd:{user}:{event_id} NX EX 86400`: if the key exists, it is a repeat, so stop. 1B keys × 64 B ≈ 64 GB for 24 h.',
          ja: '`SET dd:{user}:{event_id} NX EX 86400`：キーが既にあれば重複なので停止。10億キー × 64 B ≈ 24時間で64GB。',
        },
      },
      {
        title: { vi: 'Inbox đọc từ log, không từ push.', en: 'The inbox reads the log, not the push.', ja: '受信箱はpushではなくログから読む。' },
        detail: {
          vi: 'Push có thể mất. Delivery log (shard theo user_id) là nguồn sự thật, nên app vẫn thấy thông báo dù push bị lỡ.',
          en: 'Pushes can be lost. The delivery log (sharded by user_id) is the source of truth, so the app still shows notifications a push missed.',
          ja: 'pushは失われ得ます。delivery log（user_idシャード）が信頼できる情報源なので、pushを逃しても通知は表示されます。',
        },
      },
    ],
    resources: [
      { title: 'Firebase Cloud Messaging', source: 'Firebase Docs', url: 'https://firebase.google.com/docs/cloud-messaging' },
      { title: 'User Notifications', source: 'Apple Developer', url: 'https://developer.apple.com/documentation/usernotifications' },
      { title: 'SET command', source: 'Redis Docs', url: 'https://redis.io/docs/latest/commands/set/' },
    ],
    paper: 'Kafka: a Distributed Messaging System for Log Processing, Kreps, Narkhede & Rao (NetDB 2011)',
    paperUrl: 'https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Đợt blast lớn hơn cả đỉnh bình thường',
          en: 'A blast is bigger than the normal peak',
          ja: '一斉配信は通常のピークより大きい',
        },
        body: [
          {
            vi: '1B thông báo/ngày ÷ 86.400 ≈ **11,6K/s**, đỉnh ×3 là **34,8K/s**. Nhưng một đợt blast 50M trong 10 phút là `50M ÷ 600` ≈ **83,3K/s** — gấp hơn hai lần đỉnh.',
            en: '1B notifications/day ÷ 86,400 ≈ **11.6K/s**, and a 3× peak is **34.8K/s**. But a 50M blast in 10 minutes is `50M ÷ 600` ≈ **83.3K/s** — more than double the peak.',
            ja: '1日10億通知 ÷ 86,400 ≈ **11.6K/秒**、ピーク3倍で **34.8K/秒**。しかし5000万件を10分で送る一斉配信は `50M ÷ 600` ≈ **83.3K/秒**——ピークの2倍超です。',
          },
          {
            vi: 'Key dedupe 24 giờ: `1B × 64 B` ≈ **64 GB** Redis. Delivery log: `1B × 365 × 200 B` ≈ **73 TB/năm**.',
            en: 'Dedupe keys for 24 h: `1B × 64 B` ≈ **64 GB** of Redis. Delivery log: `1B × 365 × 200 B` ≈ **73 TB/year**.',
            ja: '24時間分の重複排除キー：`1B × 64 B` ≈ Redis **64GB**。delivery log：`1B × 365 × 200 B` ≈ **年73TB**。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'SLA khác nhau theo loại', en: 'Different SLAs per type', ja: '種類ごとに異なるSLA' },
          body: {
            vi: 'Mã đăng nhập cần < 5 s; email khuyến mãi trễ một giờ cũng chẳng sao. Thiết kế phải phản ánh điều đó.',
            en: 'A login code needs < 5 s; a promo email an hour late is fine. The design has to reflect that.',
            ja: 'ログインコードは5秒未満が必要、販促メールは1時間遅れても問題なし。設計はそれを反映すべきです。',
          },
        },
      },
      {
        label: { vi: 'Đường gửi', en: 'Send path', ja: '送信' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Dedupe, kiểm tra cài đặt, chọn làn',
          en: 'Dedupe, check settings, pick a lane',
          ja: '重複排除、設定確認、レーン選択',
        },
        body: [
          {
            vi: '**W1** Một service gửi sự kiện: user, template và priority. **W2** `SET NX` trên event ID — key đã có là bản lặp: dừng. **W3** Kiểm tra cài đặt người dùng và giờ yên lặng, rồi chọn queue. **W4** Worker dành riêng gọi provider và retry với backoff.',
            en: '**W1** A service sends an event: user, template and priority. **W2** `SET NX` on the event ID — if the key exists, it is a repeat: stop. **W3** Check user settings and quiet hours, then pick a queue. **W4** Reserved workers call the provider and retry with backoff.',
            ja: '**W1** サービスがイベント（ユーザー・テンプレート・優先度）を送信。**W2** イベントIDに `SET NX`——キーが既にあれば重複なので停止。**W3** ユーザー設定とおやすみ時間を確認してキューを選択。**W4** 専用workerがプロバイダーを呼び、backoff付きでリトライします。',
          },
          {
            vi: 'Giới hạn khuyến mãi dùng `INCR cap:{user}:promo:{day}` và dừng ở 2. Bảng `deliveries` khóa `(user_id, notif_id)`, trạng thái `queued | sent | failed`.',
            en: 'The promo cap uses `INCR cap:{user}:promo:{day}` and stops at 2. The `deliveries` table is keyed `(user_id, notif_id)` with status `queued | sent | failed`.',
            ja: '販促の上限は `INCR cap:{user}:promo:{day}` で2に達したら停止。`deliveries` テーブルのキーは `(user_id, notif_id)`、状態は `queued | sent | failed` です。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Ba làn', en: 'Three lanes', ja: '3つのレーン' },
          body: {
            vi: 'P0: mã đăng nhập, gian lận — không giới hạn, worker riêng. P1: tin nhắn, mention — 20/user/giờ. P2: khuyến mãi, digest — 2/user/ngày.',
            en: 'P0: login codes, fraud — no cap, own workers. P1: messages, mentions — 20 per user per hour. P2: offers, digests — 2 per user per day.',
            ja: 'P0：ログインコード・不正——上限なし・専用worker。P1：メッセージ・メンション——1人1時間20件。P2：販促・ダイジェスト——1人1日2件。',
          },
        },
      },
      {
        label: { vi: 'Biên nhận', en: 'Receipts', ja: '受信確認' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: 'Delivery log là nguồn sự thật',
          en: 'The delivery log is the source of truth',
          ja: 'delivery logが信頼できる情報源',
        },
        body: [
          {
            vi: '**R1** Biên nhận từ provider cập nhật log: đã gửi, thất bại hay token hỏng. **R2** App đọc inbox từ log, **kể cả khi push bị lỡ**.',
            en: '**R1** Provider receipts update the log: sent, failed or bad token. **R2** The app reads its inbox from the log, **even if a push was missed**.',
            ja: '**R1** プロバイダーの受信確認がログを更新：送信済み・失敗・無効トークン。**R2** アプリは **pushを逃しても** ログから受信箱を読みます。',
          },
          {
            vi: 'Token hỏng thì xóa khỏi danh sách thiết bị để khỏi tốn quota provider. Bật nút **tình huống** để xem một queue chung gặp đợt blast 50M.',
            en: 'Bad tokens get removed from the device list so you stop wasting provider quota. Flip the **scenario** toggle to see one shared queue meet a 50M blast.',
            ja: '無効トークンはデバイス一覧から削除し、プロバイダーのクォータを無駄にしないようにします。**シナリオ** 切替で共有キューが5000万件の一斉配信に遭う様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Push chỉ là gợi ý', en: 'A push is only a hint', ja: 'pushはヒントに過ぎない' },
          body: {
            vi: 'APNs/FCM không đảm bảo giao tới. Hãy coi push là cú huých để app mở ra và đọc inbox.',
            en: 'APNs/FCM do not guarantee delivery. Treat a push as a nudge for the app to open and read its inbox.',
            ja: 'APNs/FCMは配信を保証しません。pushはアプリを開いて受信箱を読ませるきっかけと考えましょう。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: '50M tin khuyến mãi chặn mã đăng nhập',
          en: '50M promos block the login codes',
          ja: '5000万件の販促がログインコードを塞ぐ',
        },
        body: [
          {
            vi: '**50M tin khuyến mãi** vào **một queue chung**. Mã đăng nhập xếp hàng phía sau chúng **hàng phút**.',
            en: '**50M promo messages** enter **one shared queue**. Login codes wait behind them for **minutes**.',
            ja: '**5000万件の販促** が **1つの共有キュー** に入り、ログインコードはその後ろで **数分** 待たされます。',
          },
          {
            vi: 'Người dùng **không đăng nhập được**. Thêm trường priority cũng không cứu: worker chung vẫn đang bận gọi provider cho tin khuyến mãi.',
            en: 'Users **cannot sign in**. A priority field does not save you: the shared workers are still busy calling the provider for promos.',
            ja: 'ユーザーは **ログインできません**。priorityフィールドを足しても無駄で、共有workerは販促のためにプロバイダーを呼び続けています。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Giới hạn provider là trần chung', en: 'The provider limit is a shared ceiling', ja: 'プロバイダー上限は共有の天井' },
          body: {
            vi: '83,3K/s blast có thể vượt quota của APNs/FCM/SMS. Khi bị throttle, mã đăng nhập cũng bị từ chối theo.',
            en: 'An 83.3K/s blast can exceed the APNs/FCM/SMS quota. Once throttled, login codes get rejected too.',
            ja: '83.3K/秒の一斉配信はAPNs/FCM/SMSのクォータを超え得ます。スロットリングされればログインコードも拒否されます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Tách P0, P1, P2 từ đầu đến cuối',
          en: 'Split P0, P1 and P2 end to end',
          ja: 'P0・P1・P2を端から端まで分離',
        },
        body: [
          {
            vi: 'Tách **P0, P1 và P2** từ queue tới worker. **Điều tốc** đợt blast dưới giới hạn provider, và **tạm dừng P2** khi độ trễ P0 tăng.',
            en: 'Split **P0, P1 and P2** from queue to worker. **Pace blasts** below the provider limit, and **pause P2** when P0 lag grows.',
            ja: '**P0・P1・P2** をキューからworkerまで分離。一斉配信はプロバイダー上限未満に **ペース制御** し、P0の遅延が増えたら **P2を一時停止** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *có hứa exactly-once được không?* Không. Worker có thể chết ngay sau khi provider đã nhận. Dedupe theo event ID và truyền **collapse key** để giảm bản lặp.',
            en: 'Follow-up: *can you promise exactly-once delivery?* No. A worker can crash after the provider accepts. Dedupe by event ID and pass a **collapse key** to reduce repeats.',
            ja: '追加質問：*exactly-once配信を約束できる？* いいえ。プロバイダーが受理した直後にworkerが落ちることがあります。イベントIDで重複排除し、**collapse key** を渡して重複を減らします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Kafka / SQS + Cassandra · Khóa: `user_id` · Ý tưởng: làn ưu tiên + dedupe.',
            en: 'Store: Kafka / SQS + Cassandra · Key: `user_id` · Idea: priority lanes + dedupe.',
            ja: 'ストア：Kafka / SQS + Cassandra・キー：`user_id`・アイデア：優先レーン + 重複排除。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao thêm trường priority vào một queue chung là chưa đủ?',
        en: 'Why is adding a priority field to one shared queue not enough?',
        ja: 'なぜ共有キューにpriorityフィールドを追加するだけでは不十分なのですか？',
      },
      options: [
        {
          vi: 'Vì Kafka không hỗ trợ trường priority.',
          en: 'Because Kafka does not support a priority field.',
          ja: 'Kafkaがpriorityフィールドをサポートしないため。',
        },
        {
          vi: 'Vì worker chung vẫn bận với tin khuyến mãi, nên mã đăng nhập vẫn phải chờ.',
          en: 'Because the shared workers are still busy with promos, so login codes still wait.',
          ja: '共有workerが販促で手一杯のままなので、ログインコードは結局待たされるため。',
        },
        {
          vi: 'Vì dedupe bằng SET NX sẽ ngừng hoạt động.',
          en: 'Because SET NX dedupe stops working.',
          ja: 'SET NXによる重複排除が機能しなくなるため。',
        },
        {
          vi: 'Vì delivery log không lưu được priority.',
          en: 'Because the delivery log cannot store the priority.',
          ja: 'delivery logが優先度を保存できないため。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Ưu tiên phải được tách vật lý: queue riêng và worker riêng cho P0, để một P2 đầy không bao giờ làm chậm P0.',
        en: 'Priority has to be physical: a separate queue and separate workers for P0, so a full P2 lane never slows P0.',
        ja: '優先度は物理的に分ける必要があります。P0専用のキューとworkerがあれば、P2が満杯でもP0は遅れません。',
      },
    },
  },

  // ───────────────────────────── 10 · Google Docs-style editor
  {
    id: 'collab-editor',
    num: 10,
    moduleId: 'social',
    ext: 'png',
    tag: {
      vi: '1M NGƯỜI SỬA · ĐỈNH 2M/s · FAN-OUT 6M/s · < 200 ms',
      en: '1M LIVE EDITORS · PEAK 2M/s · FAN-OUT 6M/s · < 200 ms',
      ja: '同時編集100万人 · ピーク2M/s · fan-out 6M/s · < 200 ms',
    },
    title: { vi: 'Trình soạn thảo kiểu Google Docs', en: 'Google Docs-Style Editor', ja: 'Google Docs型エディタ' },
    caption: {
      vi: 'Nhiều người gõ cùng lúc, và mọi màn hình cuối cùng phải hiện cùng một văn bản.',
      en: 'Many people type at once, and every screen must end up with the same text.',
      ja: '多くの人が同時に入力し、最終的にすべての画面が同じテキストにならなければならない。',
    },
    idea: {
      vi: 'WS gateway route theo `doc_id` tới đúng một Doc server sở hữu tài liệu; server transform (OT) từng thao tác, gán rev kế tiếp, ghi vào op log append-only rồi phát cho các peer. Mẹo cốt lõi: một owner cho mỗi tài liệu cho mọi thao tác một thứ tự duy nhất, nhờ đó việc gộp đơn giản hơn nhiều.',
      en: 'The WS gateway routes by `doc_id` to the single Doc server that owns the document; that server transforms each op (OT), assigns the next rev, appends it to an op log, and broadcasts it to peers. The core trick: one owner per document gives every edit a single order, which makes merging far simpler.',
      ja: 'WS gatewayは `doc_id` で文書を所有する唯一のDoc serverへルーティング。サーバーは各操作をOTで変換し、次のrevを付けて追記専用のop logに保存し、他の参加者へ配信します。コアの手法：文書ごとに1オーナーにすることで全編集に単一の順序が付き、マージがはるかに簡単になります。',
    },
    points: [
      {
        title: { vi: 'Một owner, một thứ tự.', en: 'One owner, one order.', ja: '1オーナー、1つの順序。' },
        detail: {
          vi: 'Mọi thao tác trên một doc đi qua đúng một Doc server, nhận rev 1, 2, 3… Thứ tự duy nhất giúp OT đơn giản.',
          en: 'Every op on a doc goes through exactly one Doc server and gets rev 1, 2, 3… A single order keeps OT simple.',
          ja: '文書上のすべての操作は1台のDoc serverを通り、rev 1, 2, 3…が付きます。単一の順序がOTをシンプルに保ちます。',
        },
      },
      {
        title: { vi: 'OT dịch vị trí cho thao tác đồng thời.', en: 'OT shifts positions for concurrent edits.', ja: 'OTが同時編集の位置をずらす。' },
        detail: {
          vi: '“cat”: A chèn h ở 1, B xóa ở 2 cùng lúc. Vì A thêm một ký tự trước vị trí của B, OT dời lệnh xóa của B từ 2 sang 3 → cả hai đều thấy “cha”.',
          en: '“cat”: A inserts h at 1 while B deletes at 2. Since A added a letter before B’s position, OT moves B’s delete from 2 to 3 → both see “cha”.',
          ja: '「cat」でAが1にhを挿入、同時にBが2を削除。AがBの位置より前に1文字足したので、OTはBの削除を2から3へ移し、両者とも「cha」になります。',
        },
      },
      {
        title: { vi: 'Snapshot giới hạn replay.', en: 'Snapshots bound the replay.', ja: 'スナップショットでリプレイを制限。' },
        detail: {
          vi: 'Compactor chụp snapshot mỗi 500 op vào S3. Mở doc = snapshot cuối + tối đa 500 op × 100 B = 50 KB replay.',
          en: 'The compactor writes a snapshot to S3 every 500 ops. Opening a doc = last snapshot + at most 500 ops × 100 B = 50 KB of replay.',
          ja: 'Compactorが500 opごとにS3へスナップショットを保存。文書を開く = 最新スナップショット + 最大500 op × 100 B = 50KBのリプレイ。',
        },
      },
    ],
    resources: [
      { title: 'Operational transformation', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Operational_transformation' },
      { title: 'Conflict-free replicated data type', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type' },
      { title: 'Yjs — shared data types for collaborative software', source: 'GitHub · yjs', url: 'https://github.com/yjs/yjs' },
    ],
    paper: 'Concurrency Control in Groupware Systems, Ellis & Gibbs (SIGMOD 1989)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/67544.66963',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Thao tác nhỏ nhưng nhiều, và fan-out gấp ba',
          en: 'Ops are tiny but many, and fan-out triples them',
          ja: '操作は小さいが大量で、fan-outで3倍に',
        },
        body: [
          {
            vi: '1M người sửa × 2 batch op/giây = **2M op/s** lúc đỉnh. Mỗi op tới trung bình 3 peer → **6M/s** fan-out. Ghi vào: `2M × 100 B` = **200 MB/s**.',
            en: '1M editors × 2 op batches per second = **2M ops/s** at peak. Each op reaches 3 peers on average → **6M/s** fan-out. Ingest: `2M × 100 B` = **200 MB/s**.',
            ja: '100万人 × 毎秒2 opバッチ = ピーク **2M op/秒**。各opは平均3人に届く → fan-out **6M/秒**。取り込み：`2M × 100 B` = **200 MB/秒**。',
          },
          {
            vi: 'Mỗi Doc server giữ 10K socket → **100 server**. Snapshot mỗi 500 op nên replay tối đa `500 × 100 B` = **50 KB** khi mở doc.',
            en: 'At 10K sockets per Doc server → **100 servers**. A snapshot every 500 ops caps replay at `500 × 100 B` = **50 KB** on open.',
            ja: 'Doc server 1台あたり1万ソケット → **100台**。500 opごとのスナップショットで、オープン時のリプレイは最大 `500 × 100 B` = **50KB**。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Độ trễ là sản phẩm', en: 'Latency is the product', ja: 'レイテンシこそがプロダクト' },
          body: {
            vi: 'Chữ của bạn hiện ngay tại máy; chữ của người khác phải tới trong < 200 ms, nếu không cảm giác “cùng gõ” biến mất.',
            en: 'Your own letters show instantly; others’ letters must arrive in < 200 ms, or the feeling of typing together is gone.',
            ja: '自分の文字は即座に表示。他人の文字は200ms未満で届かなければ「一緒に書いている」感覚が失われます。',
          },
        },
      },
      {
        label: { vi: 'Đường sửa', en: 'Edit path', ja: '編集' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Owner transform, gán rev, lưu, rồi phát',
          en: 'The owner transforms, assigns a rev, saves, then broadcasts',
          ja: 'オーナーが変換し、revを付け、保存してから配信',
        },
        body: [
          {
            vi: '**W1** A gõ; chữ hiện ngay, rồi gửi đi kèm **base rev**. **W2** Gateway route theo `doc_id` tới server sở hữu doc. **W3** Server transform thao tác, gán rev kế tiếp, lưu lại. **W4** Gửi thao tác tới B, B áp lên trên các thay đổi cục bộ của mình.',
            en: '**W1** A types; the letter shows at once, then goes out with its **base rev**. **W2** The gateway routes by `doc_id` to the server that owns the doc. **W3** The server transforms the edit, gives it the next rev, saves it. **W4** It sends the edit to B, which applies it on top of local changes.',
            ja: '**W1** Aが入力すると文字は即座に表示され、**base rev** 付きで送信。**W2** ゲートウェイは `doc_id` で文書を所有するサーバーへルーティング。**W3** サーバーが編集を変換し、次のrevを付けて保存。**W4** Bへ送信し、Bはローカル変更の上に適用します。',
          },
          {
            vi: 'Bảng `ops` có `PRIMARY KEY (doc_id, rev)`, mỗi op là JSONB như `{"ins":"h","at":1}`. Partition theo `doc_id` nên một doc luôn nằm trên một partition.',
            en: 'The `ops` table uses `PRIMARY KEY (doc_id, rev)`, each op a JSONB like `{"ins":"h","at":1}`. Partitioning by `doc_id` keeps one doc in one partition.',
            ja: '`ops` テーブルは `PRIMARY KEY (doc_id, rev)`、各opは `{"ins":"h","at":1}` のようなJSONB。`doc_id` でパーティション分割するので1文書は1パーティションに収まります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Hai thao tác, một kết quả', en: 'Two edits, one result', ja: '2つの編集、1つの結果' },
          body: {
            vi: '“cat”: A chèn h ở 1 → “chat”; B xóa ở 2 → “ca”. A thêm chữ trước vị trí của B nên B thành xóa ở 3; A giữ chèn ở 1. Cả hai màn hình: “cha”.',
            en: '“cat”: A inserts h at 1 → “chat”; B deletes at 2 → “ca”. A added a letter before B’s position, so B becomes del 3; A stays ins 1. Both screens: “cha”.',
            ja: '「cat」：Aが1にhを挿入 →「chat」、Bが2を削除 →「ca」。AがBの位置より前に1文字足したのでBは削除3に、Aは挿入1のまま。両画面とも「cha」。',
          },
        },
      },
      {
        label: { vi: 'Mở doc', en: 'Open path', ja: 'オープン' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: 'Tìm owner, tải snapshot, replay tối đa 500 op',
          en: 'Find the owner, load a snapshot, replay at most 500 ops',
          ja: 'オーナーを探し、スナップショットを読み、最大500 opをリプレイ',
        },
        body: [
          {
            vi: '**R1** Khi mở, tra Doc registry xem server nào sở hữu doc. **R2** Tải snapshot gần nhất, rồi replay **tối đa 500 op** — nhiều nhất 50 KB.',
            en: '**R1** On open, look up the doc’s owner in the Doc registry. **R2** Load the last snapshot, then replay **at most 500 ops** — 50 KB at most.',
            ja: '**R1** オープン時にDoc registryで文書のオーナーを引く。**R2** 最新スナップショットを読み、**最大500 op**（最大50KB）をリプレイします。',
          },
          {
            vi: 'Compactor đọc op log bất đồng bộ và ghi `snap/{doc_id}/{rev}.bin` lên S3 mỗi 500 rev. Bật nút **tình huống** để xem hai server cùng nghĩ mình là owner.',
            en: 'The compactor reads the op log asynchronously and writes `snap/{doc_id}/{rev}.bin` to S3 every 500 revs. Flip the **scenario** toggle to see two servers both think they own the doc.',
            ja: 'Compactorはop logを非同期に読み、500 revごとに `snap/{doc_id}/{rev}.bin` をS3へ書きます。**シナリオ** 切替で2台が両方ともオーナーだと思い込む状況を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Op log là sự thật, snapshot là cache', en: 'The op log is truth, snapshots are a cache', ja: 'op logが真実、スナップショットはキャッシュ' },
          body: {
            vi: 'Snapshot hỏng thì dựng lại từ op log. Nhờ vậy compactor có thể chạy chậm hoặc chết mà không mất dữ liệu.',
            en: 'A broken snapshot can be rebuilt from the op log. So the compactor can lag or crash without losing data.',
            ja: 'スナップショットが壊れてもop logから再構築できます。そのためCompactorが遅れたり落ちたりしてもデータは失われません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Owner chết, hoặc có hai owner cùng lúc',
          en: 'The owner dies, or there are two owners at once',
          ja: 'オーナーが落ちる、または同時に2オーナーになる',
        },
        body: [
          {
            vi: 'Doc server chết, hoặc **hai server cùng nghĩ mình sở hữu doc** (split brain sau một lần mạng chập chờn hay GC dài).',
            en: 'The Doc server dies, or **two servers both think they own the doc** (split brain after a network blip or a long GC pause).',
            ja: 'Doc serverが落ちる、または **2台が両方とも文書を所有していると思い込む**（ネットワークの瞬断や長いGC停止後のスプリットブレイン）。',
          },
          {
            vi: 'Thao tác nhận **hai thứ tự khác nhau**, cùng một rev bị gán hai lần, và các màn hình **lệch dần** khỏi nhau mà không ai báo lỗi.',
            en: 'Edits get **two different orders**, the same rev is assigned twice, and screens **drift apart** with no error anywhere.',
            ja: '編集に **2つの異なる順序** が付き、同じrevが2回割り当てられ、エラーも出ないまま画面が **ずれていきます**。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Lỗi im lặng', en: 'A silent failure', ja: 'サイレント障害' },
          body: {
            vi: 'Không có gì crash cả — văn bản chỉ khác nhau giữa các máy. Đây là loại lỗi tệ nhất vì người dùng mất niềm tin.',
            en: 'Nothing crashes — the text just differs between machines. That is the worst kind of bug, because users lose trust.',
            ja: '何もクラッシュしません——端末ごとにテキストが違うだけ。ユーザーの信頼を失う、最悪の種類のバグです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Quyền sở hữu là lease có số epoch',
          en: 'Ownership is a lease with an epoch number',
          ja: '所有権はepoch番号付きのリース',
        },
        body: [
          {
            vi: 'Giữ quyền sở hữu dưới dạng **lease có số epoch** trong registry. Op log **từ chối ghi từ epoch cũ**, và client **gửi lại thao tác chưa được ack**.',
            en: 'Hold ownership as a **lease with an epoch number** in the registry. The op log **rejects writes from an old epoch**, and clients **resend unacked edits**.',
            ja: '所有権はregistry内の **epoch番号付きリース** として保持。op logは **古いepochからの書き込みを拒否** し、クライアントは **未ackの編集を再送** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *OT hay CRDT?* OT gọn nhưng cần một thứ tự trung tâm. **CRDT** gộp không cần server và hợp làm việc offline, đổi lại tốn thêm metadata.',
            en: 'Follow-up: *OT or CRDT?* OT is compact but needs a central order. **CRDTs** merge with no server and suit offline work, at the cost of extra metadata.',
            ja: '追加質問：*OTかCRDTか？* OTはコンパクトだが中央の順序が必要。**CRDT** はサーバーなしでマージでき、オフライン作業に向くが、メタデータが増えます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Postgres / Spanner + S3 · Khóa: `doc_id` · Ý tưởng: một owner + op log.',
            en: 'Store: Postgres / Spanner + S3 · Key: `doc_id` · Idea: one owner + op log.',
            ja: 'ストア：Postgres / Spanner + S3・キー：`doc_id`・アイデア：1オーナー + op log。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Điều gì ngăn một Doc server “owner cũ” ghi đè thứ tự thao tác sau khi đã có owner mới?',
        en: 'What stops a stale “old owner” Doc server from corrupting the edit order after a new owner takes over?',
        ja: '新しいオーナーに交代した後、古いオーナーのDoc serverが編集順序を壊すのを防ぐのは何ですか？',
      },
      options: [
        {
          vi: 'Compactor xóa op của server cũ mỗi 500 op.',
          en: 'The compactor deletes the old server’s ops every 500 ops.',
          ja: 'Compactorが500 opごとに古いサーバーのopを削除する。',
        },
        {
          vi: 'WS gateway gửi mọi thao tác tới cả hai server.',
          en: 'The WS gateway sends every edit to both servers.',
          ja: 'WS gatewayがすべての編集を両方のサーバーへ送る。',
        },
        {
          vi: 'Client chuyển sang CRDT ngay khi phát hiện lỗi.',
          en: 'Clients switch to CRDTs as soon as they detect the error.',
          ja: 'クライアントが障害を検知した瞬間にCRDTへ切り替える。',
        },
        {
          vi: 'Lease có số epoch: op log từ chối mọi lần ghi mang epoch cũ.',
          en: 'A lease with an epoch number: the op log rejects any write carrying an old epoch.',
          ja: 'epoch番号付きリース：op logは古いepochを持つ書き込みをすべて拒否する。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Epoch là fencing token: owner mới có epoch lớn hơn, nên op log chặn mọi lần ghi muộn từ owner cũ, còn client gửi lại thao tác chưa được ack.',
        en: 'The epoch is a fencing token: the new owner has a higher epoch, so the op log blocks any late write from the old owner, and clients resend unacked edits.',
        ja: 'epochはフェンシングトークンです。新オーナーはより大きいepochを持つため、op logは旧オーナーからの遅れた書き込みを拒否し、クライアントは未ackの編集を再送します。',
      },
    },
  },
];
