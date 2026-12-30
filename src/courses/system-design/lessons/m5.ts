import type { LessonData } from '../../../types';

export const SD_LESSONS_M5: LessonData[] = [
  // ───────────────────────────── SD-21 ─────────────────────────────
  {
    id: 'message-log',
    num: 21,
    moduleId: 'data-streaming',
    ext: 'png',
    tag: {
      vi: '1M MSG/s · 1 GB/s · ĐỈNH 3 GB/s · LƯU 7 NGÀY',
      en: '1M MSGS/s · 1 GB/s · PEAK 3 GB/s · 7-DAY RETENTION',
      ja: '毎秒100万件 · 1 GB/s · ピーク3 GB/s · 7日間保持',
    },
    title: { vi: 'Message log kiểu Kafka', en: 'Kafka-Style Message Log', ja: 'Kafka型メッセージログ' },
    caption: {
      vi: 'Một hàng đợi không bao giờ xóa khi đọc. Producer ghi nối vào cuối, consumer giữ một dấu trang.',
      en: 'A queue that never deletes on read. Producers append, consumers keep a bookmark.',
      ja: '読んでも消えないキュー。プロデューサーは追記し、コンシューマーはしおりを持ちます。',
    },
    idea: {
      vi: 'Producer gom batch và nén, key được hash `murmur2(key) % 300` để chọn partition; leader ghi nối, 2 follower sao chép rồi mới ack. Mỗi consumer group giữ offset riêng nên đọc không xóa gì. Mẹo scale: ghi nối là ghi đĩa tuần tự, đọc đi thẳng từ page cache ra socket — đĩa thường là đủ.',
      en: 'Producers batch and compress, and `murmur2(key) % 300` picks the partition; the leader appends and 2 followers copy before the ack. Each consumer group keeps its own offset, so reading deletes nothing. The scaling trick: appends are sequential disk writes and reads go from page cache straight to the socket — plain disks are enough.',
      ja: 'プロデューサーはバッチ化・圧縮し、`murmur2(key) % 300` でパーティションを決めます。リーダーが追記し、2台のフォロワーがコピーしてからackします。各コンシューマーグループが自分のoffsetを持つため、読んでも何も消えません。スケールの鍵は、追記がシーケンシャルなディスク書き込みで、読み取りはページキャッシュから直接ソケットへ流れること——普通のディスクで十分です。',
    },
    points: [
      {
        title: { vi: 'Đọc không xóa gì.', en: 'Reading deletes nothing.', ja: '読んでも何も消えない。' },
        detail: {
          vi: 'Mỗi group có offset riêng: billing ở `next 6, lag 4`, analytics ở `next 2, lag 8`. Một group mới có thể phát lại từ offset 0.',
          en: 'Each group keeps its own offset: billing is at `next 6, lag 4`, analytics at `next 2, lag 8`. A new group can replay from offset 0.',
          ja: '各グループが独自のoffsetを持ちます。billingは `next 6, lag 4`、analyticsは `next 2, lag 8`。新しいグループはoffset 0から再生できます。',
        },
      },
      {
        title: { vi: 'Key chọn partition, partition giữ thứ tự.', en: 'The key picks the partition; the partition keeps order.', ja: 'キーがパーティションを選び、パーティションが順序を守る。' },
        detail: {
          vi: 'Cùng `order_id` luôn vào cùng partition nên giữ đúng thứ tự. Thứ tự chỉ được đảm bảo trong một partition, không phải toàn topic.',
          en: 'The same `order_id` always lands on the same partition, so its order holds. Order is guaranteed within a partition, not across the topic.',
          ja: '同じ `order_id` は常に同じパーティションに入るので順序が保たれます。保証されるのはパーティション内の順序で、トピック全体ではありません。',
        },
      },
      {
        title: { vi: 'Số partition đến từ thông lượng.', en: 'Partition count comes from throughput.', ja: 'パーティション数はスループットから決まる。' },
        detail: {
          vi: 'Đỉnh 3 GB/s ÷ 10 MB/s mỗi partition = 300 partition. Mỗi partition là một file ghi nối tuần tự, nên đĩa thường vẫn theo kịp.',
          en: 'A 3 GB/s peak ÷ 10 MB/s per partition = 300 partitions. Each partition is a sequential append-only file, so plain disks keep up.',
          ja: 'ピーク3 GB/s ÷ パーティションあたり10 MB/s = 300パーティション。各パーティションはシーケンシャルな追記ファイルなので、普通のディスクで追いつけます。',
        },
      },
    ],
    resources: [
      { title: 'Apache Kafka Documentation', source: 'Apache Kafka', url: 'https://kafka.apache.org/documentation/' },
      {
        title: 'The Log: What every software engineer should know about real-time data',
        source: 'LinkedIn Engineering · Jay Kreps',
        url: 'https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying',
      },
      { title: 'Apache Kafka', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Apache_Kafka' },
    ],
    paper: 'Kafka: a Distributed Messaging System for Log Processing, Kreps, Narkhede & Rao (NetDB 2011)',
    paperUrl: 'https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '1 GB/s vào, giữ 7 ngày, nhân 3 bản',
          en: '1 GB/s in, kept 7 days, copied 3 times',
          ja: '1 GB/sで流入、7日保持、3コピー',
        },
        body: [
          {
            vi: '1M message/s × 1 KB = **1 GB/s** trung bình, đỉnh ×3 là **3 GB/s**. Giữ 7 ngày: `1 GB × 86.400 × 7` ≈ **605 TB**, nhân 3 bản sao thành **1,82 PB**.',
            en: '1M messages/s × 1 KB = **1 GB/s** on average, and a 3× peak is **3 GB/s**. Seven days kept: `1 GB × 86,400 × 7` ≈ **605 TB**, and three copies make **1.82 PB**.',
            ja: '毎秒100万件 × 1 KB = 平均 **1 GB/s**、ピーク3倍で **3 GB/s**。7日間保持で `1 GB × 86,400 × 7` ≈ **605 TB**、3コピーで **1.82 PB** になります。',
          },
          {
            vi: 'Nếu mỗi partition chịu được khoảng `10 MB/s`, thì `3 GB ÷ 10 MB` = **300 partition**. Topic `orders` chạy với `replication.factor=3` và `min.insync.replicas=2`.',
            en: 'If one partition handles about `10 MB/s`, then `3 GB ÷ 10 MB` = **300 partitions**. The `orders` topic runs with `replication.factor=3` and `min.insync.replicas=2`.',
            ja: '1パーティションが約 `10 MB/s` を処理できるなら、`3 GB ÷ 10 MB` = **300パーティション**。`orders` トピックは `replication.factor=3`、`min.insync.replicas=2` で動かします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Định cỡ theo đỉnh, không theo trung bình', en: 'Size for the peak, not the average', ja: '平均ではなくピークで見積もる' },
          body: {
            vi: 'Số partition gần như không giảm được về sau mà không xáo trộn key, nên hãy tính từ đỉnh 3 GB/s ngay từ đầu.',
            en: 'You cannot easily shrink partitions later without reshuffling keys, so size from the 3 GB/s peak up front.',
            ja: 'パーティション数は後からキーを入れ替えずに減らすのが困難です。最初からピーク3 GB/sで見積もりましょう。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Produce path', ja: '書き込み' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Gom batch, chọn partition theo key, ghi nối rồi sao chép',
          en: 'Batch, pick a partition by key, append, then replicate',
          ja: 'バッチ化し、キーでパーティションを選び、追記して複製',
        },
        body: [
          {
            vi: '**W1** Producer gom record thành batch và nén. **W2** Key chọn partition qua `murmur2(key) % 300` — cùng key, cùng thứ tự. **W3** Leader ghi nối, follower sao chép, rồi ack mới quay về.',
            en: '**W1** The producer groups records into batches and compresses them. **W2** The key picks the partition via `murmur2(key) % 300` — same key, same order. **W3** The leader appends, followers copy, then the ack goes back.',
            ja: '**W1** プロデューサーがレコードをバッチにまとめて圧縮。**W2** `murmur2(key) % 300` でキーがパーティションを選ぶ——同じキーなら同じ順序。**W3** リーダーが追記し、フォロワーがコピーしてからackが返ります。',
          },
          {
            vi: 'Với `acks=all` và `min.insync.replicas=2`, một ghi chỉ được ack khi ít nhất 2 bản đã có. `enable.idempotence=true` giúp producer retry mà không tạo bản trùng. KRaft quorum giữ danh sách leader và config.',
            en: 'With `acks=all` and `min.insync.replicas=2`, a write is acked only once at least 2 copies have it. `enable.idempotence=true` lets the producer retry without creating duplicates. The KRaft quorum tracks leaders and config.',
            ja: '`acks=all` と `min.insync.replicas=2` により、少なくとも2つのコピーが揃って初めてackされます。`enable.idempotence=true` でリトライしても重複しません。KRaftクォーラムがリーダーと設定を管理します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Ghi nối là ghi đĩa tuần tự, đọc đi thẳng từ page cache ra socket. Vì vậy đĩa thường là đủ.',
            en: 'Appends are sequential disk writes, and reads go from page cache straight to the socket. That is why plain disks are enough.',
            ja: '追記はシーケンシャルなディスク書き込みで、読み取りはページキャッシュから直接ソケットへ。だから普通のディスクで十分です。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Consume path', ja: '読み取り' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Mỗi consumer đọc partition của mình và commit offset',
          en: 'Each consumer reads its own partition and commits an offset',
          ja: '各コンシューマーが自分のパーティションを読み、offsetをコミット',
        },
        body: [
          {
            vi: '**R1** Consumer poll một batch từ partition của mình. **R2** Xử lý xong mới commit offset — hãy chờ đợi bản lặp. **R3** Nếu một consumer chết, partition của nó được chia lại cho các consumer còn lại.',
            en: '**R1** A consumer polls a batch from its own partition. **R2** It does the work, then commits the offset — expect repeats. **R3** If a consumer dies, its partitions move to the others.',
            ja: '**R1** コンシューマーが自分のパーティションからバッチをpoll。**R2** 処理してからoffsetをコミット——重複は起こる前提です。**R3** コンシューマーが落ちると、そのパーティションは他へ移ります。',
          },
          {
            vi: 'Offset lưu theo `(group, topic, partition) → 1042`. Billing và analytics đọc cùng một log với offset khác nhau. Bật nút **tình huống** để xem khi một khách hàng khổng lồ dồn hết vào một partition.',
            en: 'Offsets are stored as `(group, topic, partition) → 1042`. Billing and analytics read the same log at different offsets. Flip the **scenario** toggle to see one huge customer pile onto one partition.',
            ja: 'offsetは `(group, topic, partition) → 1042` として保存。billingとanalyticsは同じログを異なるoffsetで読みます。**シナリオ** 切替で、巨大顧客が1パーティションに集中する様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Commit sau khi xử lý = at-least-once', en: 'Commit after work = at-least-once', ja: '処理後コミット = at-least-once' },
          body: {
            vi: 'Consumer chết giữa xử lý và commit thì batch đó được đọc lại. Hãy làm consumer idempotent.',
            en: 'If a consumer dies between the work and the commit, that batch is read again. Make the consumer idempotent.',
            ja: '処理とコミットの間で落ちると、そのバッチは再度読まれます。コンシューマーを冪等にしましょう。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một key khổng lồ lấp đầy một partition',
          en: 'One giant key fills one partition',
          ja: '1つの巨大キーが1パーティションを埋め尽くす',
        },
        body: [
          {
            vi: 'Một key — ví dụ một khách hàng rất lớn — lấp đầy **một partition**. Consumer của partition đó tụt lại phía sau trong khi các consumer khác **ngồi rảnh**.',
            en: 'One key — say, a huge customer — fills **one partition**. Its consumer falls behind while the others **sit idle**.',
            ja: '1つのキー——例えば巨大な顧客——が **1つのパーティション** を埋めます。そのコンシューマーは遅れ、他のコンシューマーは **暇なまま** です。',
          },
          {
            vi: 'Thêm consumer **không giúp được gì**: trong một group, mỗi partition chỉ được một consumer đọc, và mọi record của key đó đều nằm trên đúng partition ấy.',
            en: 'More consumers **will not help**: within a group each partition is read by only one consumer, and every record for that key sits on that one partition.',
            ja: 'コンシューマーを増やしても **効果はありません**。グループ内で1パーティションを読むのは1コンシューマーだけで、そのキーのレコードはすべてそのパーティションにあるからです。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Song song tối đa = số partition', en: 'Max parallelism = partition count', ja: '最大並列度 = パーティション数' },
          body: {
            vi: 'Consumer thừa so với partition sẽ chỉ đứng chờ. Key nóng giới hạn tốc độ ở mức một consumer.',
            en: 'Consumers beyond the partition count just wait. A hot key caps throughput at one consumer.',
            ja: 'パーティション数を超えるコンシューマーは待つだけです。ホットキーはスループットを1コンシューマー分に制限します。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Thêm hậu tố cho key nóng, hoặc tách topic riêng',
          en: 'Salt the hot key, or give it its own topic',
          ja: 'ホットキーにサフィックスを付けるか、専用トピックに分ける',
        },
        body: [
          {
            vi: 'Nếu không cần thứ tự nghiêm ngặt, thêm **hậu tố** cho key nóng (`customer#0..9`) để nó trải ra 10 partition. Nếu cần thứ tự, cho khách hàng đó **topic riêng**.',
            en: 'If strict order is not needed, add a **suffix** to hot keys (`customer#0..9`) so they spread over 10 partitions. Otherwise give that customer **its own topic**.',
            ja: '厳密な順序が不要なら、ホットキーに **サフィックス** (`customer#0..9`) を付けて10パーティションへ分散。順序が必要なら、その顧客に **専用トピック** を与えます。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *có exactly-once không?* Bên trong Kafka thì có, nhờ **transaction**. Với tác động ra bên ngoài, dùng at-least-once và làm consumer **idempotent**.',
            en: 'Follow-up: *is it exactly-once?* Inside Kafka, yes, with **transactions**. For outside effects, use at-least-once and make the consumer **idempotent**.',
            ja: '追加質問：*exactly-onceですか？* Kafka内部なら **トランザクション** で可能です。外部への副作用はat-least-onceにして、コンシューマーを **冪等** にします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: log append-only trên đĩa · Khóa: record key · Ý tưởng: partition + consumer group.',
            en: 'Store: append-only log on disk · Key: record key · Idea: partitions + groups.',
            ja: 'ストア：ディスク上の追記専用ログ・キー：record key・アイデア：パーティション + グループ。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Một khách hàng khổng lồ làm quá tải một partition. Vì sao thêm consumer vào group không giúp được?',
        en: 'One huge customer overloads a partition. Why does adding consumers to the group not help?',
        ja: '巨大顧客が1パーティションを過負荷にしています。グループにコンシューマーを追加しても効果がないのはなぜですか？',
      },
      options: [
        {
          vi: 'Vì Kafka xóa message ngay khi đọc.',
          en: 'Because Kafka deletes messages as soon as they are read.',
          ja: 'Kafkaは読んだ瞬間にメッセージを削除するから。',
        },
        {
          vi: 'Vì mỗi lần poll phải chờ KRaft quorum duyệt.',
          en: 'Because every poll must wait for the KRaft quorum to approve it.',
          ja: '毎回のpollがKRaftクォーラムの承認を待つ必要があるから。',
        },
        {
          vi: 'Vì trong một group mỗi partition chỉ có một consumer đọc, và mọi record của key đó nằm trên partition ấy.',
          en: 'Because within a group each partition has only one consumer, and every record for that key sits on that partition.',
          ja: 'グループ内では1パーティションを読むのは1コンシューマーだけで、そのキーの全レコードがそのパーティションにあるから。',
        },
        {
          vi: 'Vì replication factor bằng 3.',
          en: 'Because the replication factor is 3.',
          ja: 'レプリケーション係数が3だから。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Partition là đơn vị song song. Key nóng dồn hết vào một partition nên chỉ một consumer làm việc; cách sửa là thêm hậu tố cho key hoặc tách topic riêng.',
        en: 'The partition is the unit of parallelism. A hot key lands on one partition, so only one consumer works; the fix is to salt the key or give it its own topic.',
        ja: 'パーティションが並列化の単位です。ホットキーは1パーティションに集まるため1コンシューマーしか働けません。キーにサフィックスを付けるか専用トピックにするのが解決策です。',
      },
    },
  },

  // ───────────────────────────── SD-22 ─────────────────────────────
  {
    id: 'kv-store',
    num: 22,
    moduleId: 'data-streaming',
    ext: 'png',
    tag: {
      vi: '10B OPS/NGÀY · ĐỈNH 348K/s · P99 < 10 ms',
      en: '10B OPS/DAY · PEAK 348K/s · P99 < 10 ms',
      ja: '1日100億操作 · ピーク348K/s · P99 < 10 ms',
    },
    title: { vi: 'Key-value store kiểu Dynamo', en: 'Dynamo-Style Key-Value Store', ja: 'Dynamo型キーバリューストア' },
    caption: {
      vi: 'Node nào cũng nhận ghi được. Quorum quyết định khi nào bạn tin được một lượt đọc.',
      en: 'Any node can take a write. Quorums decide when you can trust a read.',
      ja: 'どのノードでも書き込みを受けられます。読み取りを信頼できるかはクォーラムが決めます。',
    },
    idea: {
      vi: '`md5(key)` đặt key lên hash ring; đi theo chiều kim đồng hồ lấy 3 node làm owner. Node nào cũng có thể làm coordinator, với `N=3 W=2 R=2` nên tập đọc và tập ghi luôn giao nhau. Mỗi replica là một LSM-tree: ghi vào WAL và memtable, rồi flush thành SSTable — ghi không bao giờ seek.',
      en: '`md5(key)` places the key on a hash ring; walk clockwise and take 3 nodes as owners. Any node can coordinate, and `N=3 W=2 R=2` means read and write sets always overlap. Each replica is an LSM-tree: writes go to a WAL and memtable, then flush to SSTables — writes never seek.',
      ja: '`md5(key)` でキーをハッシュリングに配置し、時計回りに3ノードをオーナーとします。どのノードもコーディネーターになれ、`N=3 W=2 R=2` なので読み書きの集合は必ず重なります。各レプリカはLSM-treeで、WALとmemtableに書いてからSSTableへflushします——書き込みはシークしません。',
    },
    points: [
      {
        title: { vi: 'W + R > N thì tập đọc và ghi giao nhau.', en: 'W + R > N makes the sets overlap.', ja: 'W + R > N なら集合が重なる。' },
        detail: {
          vi: '2 + 2 > 3: mọi tập đọc đều có ít nhất một node giữ bản ghi mới nhất đã ack. So sánh version để tìm ra nó.',
          en: '2 + 2 > 3: at least one node in any read set holds the latest acked write. Compare versions to find it.',
          ja: '2 + 2 > 3：どの読み取り集合にも、最新のack済み書き込みを持つノードが少なくとも1つあります。バージョン比較で見つけます。',
        },
      },
      {
        title: { vi: 'Hinted handoff che các lần sập ngắn.', en: 'Hinted handoff covers short outages.', ja: 'Hinted handoffが短い障害を補う。' },
        detail: {
          vi: 'Replica C sập 5 phút: một node khác giữ "hint" cho C và phát lại khi C quay về, nên ghi vẫn đủ quorum.',
          en: 'Replica C is down for 5 minutes: another node keeps a hint for C and replays it when C returns, so writes still reach quorum.',
          ja: 'Replica Cが5分ダウン：別ノードがC宛てのヒントを保持し、復帰時に再送するので、書き込みはクォーラムを満たし続けます。',
        },
      },
      {
        title: { vi: 'LSM-tree + Bloom filter.', en: 'LSM-tree + Bloom filters.', ja: 'LSM-tree + Bloom filter。' },
        detail: {
          vi: 'Ghi nối vào log và sắp xếp trong RAM nên nhanh hơn B-tree rất nhiều. Khi đọc, Bloom filter bỏ qua các SSTable chắc chắn không chứa key.',
          en: 'Appending to a log and sorting in RAM beats a B-tree on writes by far. On reads, Bloom filters skip SSTables that cannot hold the key.',
          ja: 'ログへの追記とRAM内ソートで、書き込みはB-treeよりはるかに高速。読み取りではBloom filterがキーを含み得ないSSTableをスキップします。',
        },
      },
    ],
    resources: [
      { title: 'Apache Cassandra Documentation', source: 'Apache Cassandra', url: 'https://cassandra.apache.org/doc/latest/' },
      { title: 'Consistent hashing', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Consistent_hashing' },
      { title: 'Log-structured merge-tree', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Log-structured_merge-tree' },
    ],
    paper: "Dynamo: Amazon's Highly Available Key-value Store, DeCandia et al. (SOSP 2007)",
    paperUrl: 'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '116K ops/s, 30 TB sau khi nhân bản, 15 node',
          en: '116K ops/s, 30 TB after replication, 15 nodes',
          ja: '116K ops/s、複製後30 TB、15ノード',
        },
        body: [
          {
            vi: '10B thao tác/ngày ÷ 86.400 ≈ **116K/s**, đỉnh ×3 là **348K/s**, và p99 phải dưới `10 ms`.',
            en: '10B operations/day ÷ 86,400 ≈ **116K/s**, a 3× peak is **348K/s**, and p99 must stay under `10 ms`.',
            ja: '1日100億操作 ÷ 86,400 ≈ **116K/秒**、ピーク3倍で **348K/秒**、p99は `10 ms` 未満が必要です。',
          },
          {
            vi: '10B key × 1 KB = **10 TB**; 3 bản sao thành **30 TB**. Với node 2 TB, `30 TB ÷ 2 TB` = **15 node** tối thiểu.',
            en: '10B keys × 1 KB = **10 TB**; three copies make **30 TB**. With 2 TB nodes, `30 TB ÷ 2 TB` = **15 nodes** at minimum.',
            ja: '100億キー × 1 KB = **10 TB**、3コピーで **30 TB**。2 TBノードなら `30 TB ÷ 2 TB` = 最低 **15ノード** です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: '15 là sàn, không phải trần', en: '15 is the floor, not the target', ja: '15は下限であって目標ではない' },
          body: {
            vi: 'Chừa chỗ cho compaction, tombstone và node sập — thực tế bạn chạy nhiều hơn 15 node.',
            en: 'Leave room for compaction, tombstones and dead nodes — in practice you run more than 15.',
            ja: 'compaction、tombstone、ノード障害の余裕を残すため、実際には15台より多く運用します。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Put path', ja: '書き込み' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Ghi vào 3 owner, trả về sau 2 ack',
          en: 'Write to 3 owners, return after 2 acks',
          ja: '3オーナーに書き、2 ackで応答',
        },
        body: [
          {
            vi: '**W1** Client gửi put; node nào cũng có thể coordinate. **W2** Coordinator ghi vào 3 owner và trả về sau **2 ack**. **W3** Mỗi node ghi nối vào WAL, rồi vào bảng đã sắp xếp trong RAM. **W4** C đang sập, nên một **hint** được giữ lại và phát lại khi C quay về.',
            en: '**W1** The client sends a put; any node can coordinate it. **W2** It writes to the 3 owners and returns after **2 acks**. **W3** A node appends to its WAL, then to a sorted table in RAM. **W4** C is down, so a **hint** is kept and replayed when it returns.',
            ja: '**W1** クライアントがputを送信。どのノードでもコーディネート可能。**W2** 3オーナーに書き、**2 ack** で応答。**W3** ノードはWALに追記し、RAM内のソート済みテーブルへ。**W4** Cはダウン中なので **ヒント** を保持し、復帰時に再送します。',
          },
          {
            vi: 'Vị trí trên ring là `token = md5(key)`; đi theo chiều kim đồng hồ lấy 3 node. Xóa là ghi một **tombstone**, được dọn sau 10 ngày để replica sập lâu không "hồi sinh" dữ liệu đã xóa.',
            en: 'The ring position is `token = md5(key)`; walk clockwise and take 3 nodes. A delete writes a **tombstone**, purged after 10 days so a long-dead replica cannot resurrect deleted data.',
            ja: 'リング上の位置は `token = md5(key)`。時計回りに3ノードを取ります。削除は **tombstone** の書き込みで、10日後に消去されます。長く落ちていたレプリカが削除済みデータを復活させないためです。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Ghi không bao giờ seek. Chúng ghi nối vào log và sắp xếp trong bộ nhớ, nên LSM-tree nhận ghi nhanh hơn B-tree rất nhiều.',
            en: 'Writes never seek. They append to a log and sort in memory, so an LSM-tree takes writes far faster than a B-tree.',
            ja: '書き込みはシークしません。ログに追記しメモリでソートするため、LSM-treeはB-treeよりはるかに速く書き込めます。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Get path', ja: '読み取り' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Chờ 2 câu trả lời, giữ version mới nhất',
          en: 'Wait for 2 answers, keep the newest version',
          ja: '2つの応答を待ち、最新バージョンを残す',
        },
        body: [
          {
            vi: '**R1** Get tới node bất kỳ, node đó tìm ra 3 owner. **R2** Nó chờ **2 câu trả lời** và giữ version mới nhất. **R3** Bloom filter bỏ qua các file không thể chứa key.',
            en: '**R1** A get goes to any node, which finds the 3 owners. **R2** It waits for **2 answers** and keeps the newest version. **R3** Bloom filters skip files that cannot hold the key.',
            ja: '**R1** getは任意のノードへ届き、そのノードが3オーナーを特定。**R2** **2つの応答** を待ち、最新バージョンを採用。**R3** Bloom filterがキーを含み得ないファイルをスキップします。',
          },
          {
            vi: 'Vì `W + R = 2 + 2 > 3`, tập đọc luôn chạm ít nhất một node có bản ghi mới nhất đã ack. Bật nút **tình huống** để xem chuyện gì xảy ra khi chỉ đọc từ C (`R=1`).',
            en: 'Because `W + R = 2 + 2 > 3`, every read set touches at least one node with the latest acked write. Flip the **scenario** toggle to see what happens when you read only from C (`R=1`).',
            ja: '`W + R = 2 + 2 > 3` なので、読み取り集合は必ず最新のack済み書き込みを持つノードに触れます。**シナリオ** 切替で、Cだけを読む (`R=1`) とどうなるかを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'SSTable = block sắp xếp + sparse index', en: 'SSTable = sorted blocks + sparse index', ja: 'SSTable = ソート済みブロック + 疎インデックス' },
          body: {
            vi: 'Bloom filter trả lời "chắc chắn không có" mà không cần đọc đĩa, nên lượt đọc chỉ mở các file đáng mở.',
            en: 'A Bloom filter answers "definitely not here" without touching disk, so a read opens only files worth opening.',
            ja: 'Bloom filterはディスクに触れずに「確実にない」と答えられるので、読み取りは開く価値のあるファイルだけを開きます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Replica C quay lại với dữ liệu cũ',
          en: 'Replica C comes back with old data',
          ja: 'Replica Cが古いデータのまま戻ってくる',
        },
        body: [
          {
            vi: 'Replica C sập 5 phút và bỏ lỡ các lần ghi. Khi nó quay lại, **dữ liệu của nó đã cũ**.',
            en: 'Replica C was down for 5 minutes and missed writes. When it comes back, **its data is old**.',
            ja: 'Replica Cは5分間ダウンし、書き込みを取りこぼしました。復帰した時点で **データは古い** ままです。',
          },
          {
            vi: 'Một lượt đọc chỉ hỏi C sẽ trả về **giá trị bạn đã ghi đè** — một ghi đã được ack nhưng lại vô hình với người đọc.',
            en: 'A read that asks only C returns **a value you already overwrote** — an acked write that is invisible to the reader.',
            ja: 'Cだけに問い合わせる読み取りは **すでに上書きした値** を返します——ackされた書き込みが読み手から見えません。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'R=1 là một canh bạc', en: 'R=1 is a gamble', ja: 'R=1は賭け' },
          body: {
            vi: 'Với `W=2, R=1` thì `W + R = 3`, không lớn hơn N. Tập đọc có thể không giao với tập ghi.',
            en: 'With `W=2, R=1`, `W + R = 3`, which is not greater than N. The read set may miss the write set entirely.',
            ja: '`W=2, R=1` では `W + R = 3` でNを超えません。読み取り集合が書き込み集合と重ならない可能性があります。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'W + R > N, rồi sửa chữa bằng ba cách',
          en: 'W + R > N, then repair three ways',
          ja: 'W + R > N にして、3つの方法で修復',
        },
        body: [
          {
            vi: 'Dùng **W + R > N**. Rồi sửa chữa theo ba cách: **hint** cho các lần sập ngắn, **read repair** khi có truy cập, và **Merkle tree** chạy nền để đồng bộ phần còn lại.',
            en: 'Use **W + R > N**. Then repair three ways: **hints** for short outages, **read repair** on access, and **Merkle trees** in the background.',
            ja: '**W + R > N** を使います。そして3通りで修復します：短い障害には **ヒント**、アクセス時の **read repair**、バックグラウンドの **Merkle tree**。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *hai client cùng ghi một key một lúc?* **Last write wins** đơn giản nhưng làm mất một bản. **Version vector** giữ cả hai và để app gộp lại — như gộp hai giỏ hàng.',
            en: 'Follow-up: *two clients write the same key at once?* **Last write wins** is simple but drops one. **Version vectors** keep both, and the app merges them, like two carts.',
            ja: '追加質問：*2つのクライアントが同時に同じキーへ書いたら？* **Last write wins** は簡単ですが片方を失います。**Version vector** は両方を保持し、2つのカートのようにアプリがマージします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: LSM-tree trên SSD cục bộ · Khóa: hash(key) trên ring · Ý tưởng: quorum + hinted handoff.',
            en: 'Store: LSM-tree on local SSD · Key: hash(key) on a ring · Idea: quorum + hinted handoff.',
            ja: 'ストア：ローカルSSD上のLSM-tree・キー：リング上のhash(key)・アイデア：クォーラム + hinted handoff。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Với N=3, cấu hình nào đảm bảo lượt đọc luôn thấy bản ghi mới nhất đã được ack?',
        en: 'With N=3, which setting guarantees a read always sees the latest acked write?',
        ja: 'N=3のとき、読み取りが常に最新のack済み書き込みを見られる設定はどれですか？',
      },
      options: [
        { vi: 'W=2, R=2', en: 'W=2, R=2', ja: 'W=2, R=2' },
        { vi: 'W=1, R=1', en: 'W=1, R=1', ja: 'W=1, R=1' },
        { vi: 'W=1, R=2', en: 'W=1, R=2', ja: 'W=1, R=2' },
        { vi: 'W=2, R=1', en: 'W=2, R=1', ja: 'W=2, R=1' },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Chỉ W=2, R=2 cho W + R = 4 > 3, nên mọi tập đọc giao với tập ghi. Các lựa chọn khác có W + R ≤ 3 và có thể đọc trúng replica cũ.',
        en: 'Only W=2, R=2 gives W + R = 4 > 3, so every read set overlaps the write set. The others have W + R ≤ 3 and can hit only stale replicas.',
        ja: 'W=2, R=2だけがW + R = 4 > 3となり、すべての読み取り集合が書き込み集合と重なります。他はW + R ≤ 3で、古いレプリカだけを読む可能性があります。',
      },
    },
  },

  // ───────────────────────────── SD-23 ─────────────────────────────
  {
    id: 'top-k-trending',
    num: 23,
    moduleId: 'data-streaming',
    ext: 'png',
    tag: {
      vi: '5B EVENT/NGÀY · ĐỈNH 174K/s · ĐỘ TƯƠI < 10 s',
      en: '5B EVENTS/DAY · PEAK 174K/s · FRESHNESS < 10 s',
      ja: '1日50億イベント · ピーク174K/s · 鮮度 < 10 s',
    },
    title: { vi: 'Top-K trending thời gian thực', en: 'Real-Time Top-K Trending', ja: 'リアルタイムTop-Kトレンド' },
    caption: {
      vi: 'Không cần đếm chính xác mới biết cái gì đang đứng đầu.',
      en: 'You do not need exact counts to know what is on top.',
      ja: '何が上位かを知るのに、正確な件数は必要ありません。',
    },
    idea: {
      vi: 'Event API gom batch vào stream; sketch worker đếm từng partition bằng một count-min sketch nhỏ (`5 × 2.718` ô int32 = 54,4 KB thay vì map chính xác 5 GB). Cứ 5 giây, mỗi worker gửi sketch và top 1.000 của nó cho merger, merger cộng các sketch và cập nhật Redis sorted set. Mẹo scale: sketch cộng được với nhau.',
      en: 'The Event API batches events into a stream; sketch workers count each partition in a small count-min sketch (`5 × 2,718` int32 cells = 54.4 KB instead of a 5 GB exact map). Every 5 s each worker sends its sketch and its top 1,000 to a merger, which adds the sketches and updates a Redis sorted set. The scaling trick: sketches add up.',
      ja: 'Event APIがイベントをバッチでストリームへ送り、sketch workerが各パーティションを小さなcount-min sketch（`5 × 2,718` のint32セル = 54.4 KB、正確なマップなら5 GB）で数えます。5秒ごとに各ワーカーがsketchと自分のtop 1,000をmergerへ送り、mergerがsketchを合算してRedisのsorted setを更新します。スケールの鍵：sketchは足し合わせられます。',
    },
    points: [
      {
        title: { vi: 'Sketch chỉ đếm dư, nên lấy min.', en: 'A sketch only overcounts, so take the min.', ja: 'sketchは過大にしか数えないので最小値を取る。' },
        detail: {
          vi: 'Mỗi item tăng một ô trên mỗi hàng; item khác dùng chung ô nên mỗi hàng chỉ có thể đếm dư. `min(12, 9, 11) = 9` là gần sự thật nhất.',
          en: 'Each item bumps one cell per row; other items share cells, so each row can only overcount. `min(12, 9, 11) = 9` is closest to the truth.',
          ja: '各アイテムは行ごとに1セルを加算します。他のアイテムとセルを共有するので各行は過大にしか数えられず、`min(12, 9, 11) = 9` が最も真値に近くなります。',
        },
      },
      {
        title: { vi: 'Sketch cộng được với nhau.', en: 'Sketches add up.', ja: 'sketchは足し合わせられる。' },
        detail: {
          vi: 'Cộng các ô của 100 worker cho ra đúng sketch mà một worker khổng lồ sẽ tạo ra — nên đếm song song rồi gộp là an toàn.',
          en: 'Summing the cells from 100 workers gives the same sketch one big worker would have built — so counting in parallel and merging is safe.',
          ja: '100ワーカーのセルを合計すると、1台の巨大ワーカーが作るのと同じsketchになります——並列で数えてマージしても安全です。',
        },
      },
      {
        title: { vi: 'Cửa sổ trượt = 60 sketch 1 phút.', en: 'Sliding window = 60 one-minute sketches.', ja: 'スライディングウィンドウ = 1分sketch × 60。' },
        detail: {
          vi: '`54,4 KB × 60` = 3,26 MB cho "60 phút gần nhất". Mỗi phút thêm sketch mới, bỏ sketch cũ nhất rồi cộng lại — không lưu event nào.',
          en: '`54.4 KB × 60` = 3.26 MB for "the last 60 minutes". Each minute add the newest, drop the oldest, and sum — no event is stored.',
          ja: '「直近60分」は `54.4 KB × 60` = 3.26 MB。毎分、最新を足して最古を捨て、合計します——イベントは一切保存しません。',
        },
      },
    ],
    resources: [
      { title: 'Count–min sketch', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Count%E2%80%93min_sketch' },
      { title: 'Redis sorted sets', source: 'Redis Docs', url: 'https://redis.io/docs/latest/develop/data-types/sorted-sets/' },
      { title: 'Apache Parquet', source: 'Apache Parquet', url: 'https://parquet.apache.org/' },
    ],
    paper: 'An Improved Data Stream Summary: The Count-Min Sketch and its Applications, Cormode & Muthukrishnan (J. Algorithms 2005)',
    paperUrl: 'https://doi.org/10.1016/j.jalgor.2003.12.001',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '174K event/s ở đỉnh, nhưng sketch chỉ 54,4 KB',
          en: '174K events/s at peak, but the sketch is 54.4 KB',
          ja: 'ピーク174Kイベント/秒、しかしsketchは54.4 KB',
        },
        body: [
          {
            vi: '5B event/ngày ÷ 86.400 ≈ **57,9K/s**, đỉnh ×3 là **174K/s**. Trang trending phải tươi trong vòng **10 giây**.',
            en: '5B events/day ÷ 86,400 ≈ **57.9K/s**, and a 3× peak is **174K/s**. The trending page must be fresh within **10 seconds**.',
            ja: '1日50億イベント ÷ 86,400 ≈ **57.9K/秒**、ピーク3倍で **174K/秒**。トレンドページは **10秒以内** の鮮度が必要です。',
          },
          {
            vi: 'Map chính xác cho 100M item: `100M × 50 B` = **5 GB**. Count-min sketch `5 × 2.718 × 4 B` = **54,4 KB**, sai số 0,1% của N; 60 cửa sổ 1 phút chỉ tốn **3,26 MB**.',
            en: 'An exact map for 100M items: `100M × 50 B` = **5 GB**. A count-min sketch is `5 × 2,718 × 4 B` = **54.4 KB** with 0.1% of N error; 60 one-minute windows cost just **3.26 MB**.',
            ja: '1億アイテムの正確なマップは `100M × 50 B` = **5 GB**。count-min sketchは `5 × 2,718 × 4 B` = **54.4 KB** で誤差はNの0.1%、1分ウィンドウ60個でもわずか **3.26 MB** です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Xấp xỉ là yêu cầu, không phải thỏa hiệp', en: 'Approximate is the requirement', ja: '近似こそが要件' },
          body: {
            vi: 'Người xem cần biết thứ tự top 10, không cần con số tuyệt đối. Nhỏ hơn 100.000 lần là đáng đổi.',
            en: 'Viewers need the order of the top 10, not exact numbers. Being 100,000× smaller is worth it.',
            ja: '視聴者に必要なのはtop 10の順位で、正確な数ではありません。10万分の1のサイズは十分に見合います。',
          },
        },
      },
      {
        label: { vi: 'Đường đếm', en: 'Count path', ja: 'カウント' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Đếm cục bộ trong sketch, gộp mỗi 5 giây',
          en: 'Count locally in a sketch, merge every 5 s',
          ja: 'sketchでローカルに数え、5秒ごとにマージ',
        },
        body: [
          {
            vi: '**W1** API gom batch event và ghi nối vào stream. **W2** Mỗi worker nhận một partition và đếm trong một sketch nhỏ. **W3** Cứ 5 giây mỗi worker gửi sketch và top 1.000 của nó. **W4** Merger cộng các sketch và cập nhật sorted set.',
            en: '**W1** The API batches events and appends them to the stream. **W2** Workers take a partition and count in a small sketch. **W3** Every 5 s each worker sends its sketch and its top 1,000. **W4** The merger adds the sketches and updates the sorted set.',
            ja: '**W1** APIがイベントをバッチ化してストリームへ追記。**W2** ワーカーがパーティションを受け持ち小さなsketchで数える。**W3** 5秒ごとに各ワーカーがsketchとtop 1,000を送信。**W4** mergerがsketchを合算しsorted setを更新します。',
          },
          {
            vi: '`add(x)`: với mỗi hàng r, `cms[r][h_r(x)] += 1`. `est(x)`: lấy min trên các hàng. Ví dụ `count("cat")` từ 3 hàng hash là `min(12, 9, 11) = 9`.',
            en: '`add(x)`: for each row r, `cms[r][h_r(x)] += 1`. `est(x)`: take the min over the rows. For example `count("cat")` from 3 hash rows is `min(12, 9, 11) = 9`.',
            ja: '`add(x)`：各行rで `cms[r][h_r(x)] += 1`。`est(x)`：行全体の最小値を取る。例えば3つのハッシュ行からの `count("cat")` は `min(12, 9, 11) = 9` です。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Sketch cộng được. Cộng các ô từ 100 worker và bạn có đúng sketch mà một worker lớn sẽ tạo ra.',
            en: 'Sketches add up. Sum the cells from 100 workers and you get the same sketch one big worker would have built.',
            ja: 'sketchは足し合わせられます。100ワーカーのセルを合計すれば、1台の大きなワーカーが作るのと同じsketchになります。',
          },
        },
      },
      {
        label: { vi: 'Đường đọc', en: 'Read path', ja: '読み取り' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Một lệnh ZREVRANGE, cache 5 giây',
          en: 'One ZREVRANGE, cached for 5 s',
          ja: 'ZREVRANGE 1回、5秒キャッシュ',
        },
        body: [
          {
            vi: '**R1** Trang hỏi top 10 trong một vùng. **R2** Một lệnh `ZREVRANGE` trả về kết quả; API cache 5 giây. **R3** Một lần đếm chính xác hằng đêm sửa lại bảng xếp hạng cuối ngày.',
            en: '**R1** The page asks for the top 10 in a region. **R2** One `ZREVRANGE` returns it; the API caches it for 5 s. **R3** A nightly exact count fixes the final daily chart.',
            ja: '**R1** ページが地域のtop 10を要求。**R2** `ZREVRANGE` 1回で返り、APIが5秒キャッシュ。**R3** 夜間の正確な集計が最終的な日次チャートを修正します。',
          },
          {
            vi: 'Key Redis là `top:{region}:{minute}` (ZSET, TTL 2h): merger chạy `ZINCRBY top:in:1207 420 video:88`, còn trang đọc `ZREVRANGE top:in:last60 0 9 WITHSCORES`. Bật nút **tình huống** để xem khi partition theo `video_id`.',
            en: 'The Redis key is `top:{region}:{minute}` (ZSET, TTL 2h): the merger runs `ZINCRBY top:in:1207 420 video:88`, and the page reads `ZREVRANGE top:in:last60 0 9 WITHSCORES`. Flip the **scenario** toggle to see partitioning by `video_id`.',
            ja: 'Redisキーは `top:{region}:{minute}`（ZSET、TTL 2h）。mergerは `ZINCRBY top:in:1207 420 video:88` を実行し、ページは `ZREVRANGE top:in:last60 0 9 WITHSCORES` で読みます。**シナリオ** 切替で `video_id` によるパーティション分割を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Live xấp xỉ, cuối ngày chính xác', en: 'Approximate live, exact at night', ja: 'ライブは近似、夜に正確化' },
          body: {
            vi: 'Event thô được ghi ra Parquet trên S3. Job đếm lại hằng đêm cho ra bảng xếp hạng ngày chính xác.',
            en: 'Raw events land in Parquet on S3. A nightly recount produces the exact daily chart.',
            ja: '生イベントはS3上のParquetに保存。夜間の再集計で正確な日次チャートを作ります。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một video viral là một key — và một worker chết đuối',
          en: 'One viral video is one key — and one worker drowns',
          ja: '1本のバイラル動画は1キー——1ワーカーが溺れる',
        },
        body: [
          {
            vi: 'Nếu partition theo video, một video viral là **một key**. Mọi event của nó dồn vào **một partition**.',
            en: 'If you partition by video, one viral video is **one key**. All its events hit **one partition**.',
            ja: '動画単位でパーティションを分けると、1本のバイラル動画は **1つのキー** です。そのイベントはすべて **1つのパーティション** に集中します。',
          },
          {
            vi: 'Một worker **chết đuối** trong khi các worker còn lại ngồi rảnh, và độ tươi vượt quá 10 giây đúng lúc video đó đáng lên trending nhất.',
            en: 'A single worker **drowns** while the rest are idle, and freshness slips past 10 s exactly when that video matters most.',
            ja: '1台のワーカーが **溺れ**、残りは暇なまま。その動画が最も重要なタイミングで、鮮度が10秒を超えてしまいます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Hash theo thứ được đếm = hot spot', en: 'Hashing by the counted thing = hot spot', ja: '数える対象でハッシュ = ホットスポット' },
          body: {
            vi: 'Thứ bạn đếm chính là thứ bị lệch. Đừng dùng nó làm partition key.',
            en: 'The thing you count is exactly the thing that is skewed. Do not use it as the partition key.',
            ja: '数える対象こそが偏っています。それをパーティションキーにしてはいけません。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Rải ngẫu nhiên, rồi gộp số đếm từng phần',
          en: 'Spread randomly, then merge partial counts',
          ja: 'ランダムに分散し、部分集計をマージ',
        },
        body: [
          {
            vi: 'Rải event **ngẫu nhiên**, không theo video. Mỗi worker đếm mọi video nó thấy, và merger **cộng các số đếm từng phần** — điều này đúng vì sketch cộng được.',
            en: 'Spread events **randomly**, not by video. Each worker counts all videos it sees, and the merger **adds the partial counts** — which works because sketches add up.',
            ja: 'イベントは動画単位ではなく **ランダム** に分散。各ワーカーは見たすべての動画を数え、mergerが **部分集計を合算** します——sketchが足し合わせられるから成立します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *làm "60 phút gần nhất" thế nào?* Giữ **60 sketch 1 phút**. Mỗi phút thêm cái mới nhất, bỏ cái cũ nhất, rồi cộng lại. Không lưu event nào.',
            en: 'Follow-up: *how do you do "last 60 minutes"?* Keep **60 one-minute sketches**. Add the newest and drop the oldest each minute, then sum. No event is stored.',
            ja: '追加質問：*「直近60分」はどうする？* **1分sketchを60個** 保持します。毎分、最新を追加し最古を捨てて合計。イベントは保存しません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis ZSET + S3 · Khóa: ngẫu nhiên, rồi gộp · Ý tưởng: count-min sketch.',
            en: 'Store: Redis ZSET + S3 · Key: random, then merge · Idea: count-min sketch.',
            ja: 'ストア：Redis ZSET + S3・キー：ランダム後にマージ・アイデア：count-min sketch。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao an toàn khi để 100 worker mỗi worker đếm một phần event ngẫu nhiên?',
        en: 'Why is it safe for 100 workers to each count a random slice of the events?',
        ja: '100台のワーカーがそれぞれランダムなイベントの一部を数えても安全なのはなぜですか？',
      },
      options: [
        {
          vi: 'Vì Redis tự loại event trùng.',
          en: 'Because Redis deduplicates events by itself.',
          ja: 'Redisが自動でイベントの重複を除くから。',
        },
        {
          vi: 'Vì mỗi worker chỉ thấy một video.',
          en: 'Because each worker only ever sees one video.',
          ja: '各ワーカーは1本の動画しか見ないから。',
        },
        {
          vi: 'Vì job đếm lại hằng đêm sửa số liệu live mỗi 5 giây.',
          en: 'Because the nightly recount fixes the live numbers every 5 s.',
          ja: '夜間の再集計がライブの数値を5秒ごとに修正するから。',
        },
        {
          vi: 'Vì count-min sketch cộng được: cộng các ô cho ra đúng sketch của một worker lớn.',
          en: 'Because count-min sketches add up: summing cells gives the same sketch as one big worker.',
          ja: 'count-min sketchは足し合わせられ、セルの合計が1台の大きなワーカーのsketchと同じになるから。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Sketch là phép cộng tuyến tính trên các ô, nên đếm phân tán rồi cộng lại cho kết quả y hệt đếm tập trung — đó là lý do rải ngẫu nhiên phá được hot key.',
        en: 'A sketch is linear addition over cells, so counting in pieces and summing gives exactly the centralized result — that is why random spreading defeats the hot key.',
        ja: 'sketchはセル上の線形な加算なので、分散して数えて合計すれば集中集計とまったく同じ結果になります——だからランダム分散でホットキーを解消できます。',
      },
    },
  },

  // ───────────────────────────── SD-24 ─────────────────────────────
  {
    id: 'ad-click-aggregator',
    num: 24,
    moduleId: 'data-streaming',
    ext: 'png',
    tag: {
      vi: '1B CLICK/NGÀY · ĐỈNH 34,8K/s · BÁO CÁO < 2 phút',
      en: '1B CLICKS/DAY · PEAK 34.8K/s · REPORTS < 2 min OLD',
      ja: '1日10億クリック · ピーク34.8K/s · レポート遅延 < 2分',
    },
    title: { vi: 'Bộ tổng hợp click quảng cáo', en: 'Ad Click Aggregator', ja: '広告クリック集計' },
    caption: {
      vi: 'Click là tiền. Đếm mỗi click đúng một lần, kể cả khi máy sập.',
      en: 'Clicks are money. Count each one once, even when machines crash.',
      ja: 'クリックはお金です。マシンが落ちても、1回のクリックは1回だけ数えます。',
    },
    idea: {
      vi: 'Click API kiểm tra `click_id` có ký, ghi click vào stream rồi trả 302. Flink loại ID trùng và đếm theo ad × cửa sổ 1 phút theo event time, checkpoint state cùng offset mỗi 30 giây; cửa sổ đã đóng được ghi vào ClickHouse theo key `(ad_id, minute)` nên replay sẽ ghi đè. Mẹo scale: state và offset nằm trong cùng một checkpoint.',
      en: 'The Click API checks a signed `click_id`, writes the click to the stream, then returns a 302. Flink drops repeated IDs and counts per ad per 1-minute event-time window, checkpointing state with offsets every 30 s; closed windows are written to ClickHouse by `(ad_id, minute)`, so a replay overwrites. The scaling trick: state and offsets live in one checkpoint.',
      ja: 'Click APIが署名付き `click_id` を検証し、クリックをストリームへ書いてから302を返します。Flinkは重複IDを除き、イベント時刻の1分ウィンドウで広告ごとに数え、30秒ごとにstateとoffsetをまとめてチェックポイントします。閉じたウィンドウは `(ad_id, minute)` をキーにClickHouseへ書くため、再実行は上書きになります。スケールの鍵：stateとoffsetを1つのチェックポイントに入れること。',
    },
    points: [
      {
        title: { vi: 'State và offset chung một checkpoint.', en: 'State and offsets share one checkpoint.', ja: 'stateとoffsetは同じチェックポイントに。' },
        detail: {
          vi: 'Sau khi sập, cả hai cùng tua về một điểm, nên không gì bị đếm hai lần. Flink checkpoint mỗi 30 giây.',
          en: 'After a crash, both rewind to the same point, so nothing is counted twice. Flink checkpoints every 30 s.',
          ja: 'クラッシュ後、両方が同じ地点へ巻き戻るため、二重計上は起きません。Flinkは30秒ごとにチェックポイントします。',
        },
      },
      {
        title: { vi: 'Sink ghi đè, không cộng dồn.', en: 'The sink overwrites, never adds.', ja: 'シンクは上書きし、加算しない。' },
        detail: {
          vi: '`ReplacingMergeTree(window_version)` với `ORDER BY (ad_id, minute)`: ghi lại cùng cửa sổ chỉ thay dòng cũ, không cộng thêm.',
          en: '`ReplacingMergeTree(window_version)` with `ORDER BY (ad_id, minute)`: rewriting the same window replaces the row instead of adding to it.',
          ja: '`ReplacingMergeTree(window_version)` と `ORDER BY (ad_id, minute)`：同じウィンドウを書き直すと行が置き換わり、加算されません。',
        },
      },
      {
        title: { vi: 'Event time + watermark cho click trễ.', en: 'Event time + watermark for late clicks.', ja: '遅延クリックにはイベント時刻 + ウォーターマーク。' },
        detail: {
          vi: 'Click trễ ≤ 5 phút thì sửa lại dòng; trễ hơn thì để job đếm lại hằng đêm xử lý. Click trễ vẫn được tính tiền đúng một lần.',
          en: 'A click up to 5 minutes late fixes the row; anything later goes to the nightly recount. Late clicks still get billed once.',
          ja: '5分以内の遅延なら行を修正し、それ以降は夜間再集計へ。遅延クリックも1回だけ請求されます。',
        },
      },
    ],
    resources: [
      { title: 'Apache Flink Documentation', source: 'Apache Flink', url: 'https://nightlies.apache.org/flink/flink-docs-stable/' },
      { title: 'ClickHouse Docs', source: 'ClickHouse', url: 'https://clickhouse.com/docs' },
      { title: 'Streaming 101: The world beyond batch', source: "O'Reilly · Tyler Akidau", url: 'https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/' },
    ],
    paper: 'Lightweight Asynchronous Snapshots for Distributed Dataflows, Carbone et al. (2015)',
    paperUrl: 'https://arxiv.org/abs/1506.08603',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Lưu lượng vừa phải, nhưng sai 0,1% tốn $100K/ngày',
          en: 'Modest traffic, but 0.1% error costs $100K/day',
          ja: 'トラフィックは中程度、だが誤差0.1%で1日$100K',
        },
        body: [
          {
            vi: '1B click/ngày ÷ 86.400 ≈ **11,6K/s**, đỉnh ×3 là **34,8K/s**. Click thô `1B × 365 × 200 B` ≈ **73 TB/năm**.',
            en: '1B clicks/day ÷ 86,400 ≈ **11.6K/s**, and a 3× peak is **34.8K/s**. Raw clicks: `1B × 365 × 200 B` ≈ **73 TB/year**.',
            ja: '1日10億クリック ÷ 86,400 ≈ **11.6K/秒**、ピーク3倍で **34.8K/秒**。生クリックは `1B × 365 × 200 B` ≈ **年73 TB**。',
          },
          {
            vi: 'Tối đa `1M ad × 1.440 phút` = **1,44B dòng/ngày**. Còn con số đáng sợ: sai 0,1% với giá $0,10 mỗi click là `1B × 0,1% × $0,10` = **$100K mỗi ngày**.',
            en: 'At most `1M ads × 1,440 minutes` = **1.44B rows/day**. And the scary number: 0.1% error at $0.10 a click is `1B × 0.1% × $0.10` = **$100K per day**.',
            ja: '最大 `1M広告 × 1,440分` = **1日14.4億行**。そして怖い数字：1クリック$0.10で誤差0.1%なら `1B × 0.1% × $0.10` = **1日$100K** です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Độ chính xác có giá tiền', en: 'Accuracy has a price tag', ja: '正確さには値段がある' },
          body: {
            vi: 'Ở đây khó không phải là thông lượng mà là đếm đúng một lần. Hãy nói con số $100K/ngày trong phỏng vấn.',
            en: 'The hard part is not throughput but counting exactly once. Say the $100K/day number in the interview.',
            ja: '難しいのはスループットではなく、ちょうど1回数えることです。面接では$100K/日という数字を伝えましょう。',
          },
        },
      },
      {
        label: { vi: 'Đường click', en: 'Click path', ja: 'クリック' },
        badge: { vi: 'W1 → W5', en: 'W1 → W5', ja: 'W1 → W5' },
        badgeTone: 'blue',
        title: {
          vi: 'Loại trùng, đếm theo phút, checkpoint, ghi theo key',
          en: 'Dedupe, count per minute, checkpoint, write by key',
          ja: '重複排除、分単位で集計、チェックポイント、キーで書き込み',
        },
        body: [
          {
            vi: '**W1** User click; API kiểm tra `click_id` có ký. **W2** Ghi click vào stream rồi mới trả 302. **W3** Flink loại ID lặp và đếm theo ad × phút. **W4** Cứ 30 giây lưu số đếm và offset stream cùng nhau. **W5** Cửa sổ đã đóng được ghi theo key, nên replay sẽ ghi đè.',
            en: '**W1** The user clicks; the API checks the signed `click_id`. **W2** It writes the click to the stream, then returns a 302. **W3** Flink drops repeated IDs and counts per ad and minute. **W4** Every 30 s it saves counts and stream offsets together. **W5** Closed windows are written by key, so a replay overwrites.',
            ja: '**W1** ユーザーがクリック。APIが署名付き `click_id` を検証。**W2** クリックをストリームへ書いてから302を返す。**W3** Flinkが重複IDを除き、広告×分で集計。**W4** 30秒ごとに集計値とストリームoffsetを一緒に保存。**W5** 閉じたウィンドウはキーで書くので、再実行は上書きになります。',
          },
          {
            vi: 'Khóa dedupe là `click_id`, được ký ngay khi render quảng cáo nên không giả mạo được. Bảng `ad_minute` dùng `ReplacingMergeTree(window_version)` với `ORDER BY (ad_id, minute)`.',
            en: 'The dedupe key is `click_id`, signed when the ad is rendered so it cannot be forged. The `ad_minute` table uses `ReplacingMergeTree(window_version)` with `ORDER BY (ad_id, minute)`.',
            ja: '重複排除キーは `click_id` で、広告の表示時に署名されるため偽造できません。`ad_minute` テーブルは `ReplacingMergeTree(window_version)` と `ORDER BY (ad_id, minute)` を使います。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Lưu state và offset trong một checkpoint. Sau khi sập, cả hai cùng tua về một điểm, nên không gì bị đếm hai lần.',
            en: 'Save state and offsets in one checkpoint. After a crash, both rewind to the same point, so nothing is counted twice.',
            ja: 'stateとoffsetを1つのチェックポイントに保存。クラッシュ後は両方が同じ地点へ巻き戻るので、二重計上されません。',
          },
        },
      },
      {
        label: { vi: 'Báo cáo', en: 'Report path', ja: 'レポート' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Báo cáo đọc dòng đã gộp, hóa đơn chờ đếm lại',
          en: 'Reports read rolled-up rows; invoices wait for the recount',
          ja: 'レポートは集約済みの行を読み、請求は再集計を待つ',
        },
        body: [
          {
            vi: '**R1** Advertiser mở báo cáo. **R2** API cộng tối đa **1.440 dòng** mỗi ad mỗi ngày. **R3** Job hằng đêm đếm lại click thô trước khi xuất bất kỳ hóa đơn nào.',
            en: '**R1** An advertiser opens the report. **R2** The API sums at most **1,440 rows** per ad per day. **R3** A nightly job recounts raw clicks before any invoice.',
            ja: '**R1** 広告主がレポートを開く。**R2** APIは広告1件あたり1日最大 **1,440行** を合計。**R3** 請求書を出す前に、夜間ジョブが生クリックを再集計します。',
          },
          {
            vi: 'Cửa sổ 1 phút tính theo **event time**, đóng khi watermark đi qua. Một click xảy ra lúc 12:00 nhưng tới sau khi cửa sổ đóng là click trễ. Bật nút **tình huống** để xem khi sink cộng dồn gặp sự cố sập.',
            en: 'One-minute windows use **event time** and close when the watermark passes. A click that happened at 12:00 but arrived after the window closed is late. Flip the **scenario** toggle to see a crash with an additive sink.',
            ja: '1分ウィンドウは **イベント時刻** で区切り、ウォーターマーク通過で閉じます。12:00に発生しウィンドウ終了後に届いたクリックは遅延クリックです。**シナリオ** 切替で加算型シンクでのクラッシュを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Báo cáo đọc dòng, không đọc click', en: 'Reports read rows, not clicks', ja: 'レポートはクリックではなく行を読む' },
          body: {
            vi: 'Gộp trước theo ad × phút nên báo cáo một ngày chỉ là cộng ≤ 1.440 dòng — nhanh và luôn dưới 2 phút tuổi.',
            en: 'Pre-aggregating by ad × minute means a day report sums ≤ 1,440 rows — fast, and always under 2 minutes old.',
            ja: '広告×分で事前集約するので、1日のレポートは ≤ 1,440行の合計だけ——高速で、常に遅延2分未満です。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Sập giữa lúc ghi cửa sổ và lưu offset',
          en: 'A crash between writing the window and saving the offset',
          ja: 'ウィンドウ書き込みとoffset保存の間でクラッシュ',
        },
        body: [
          {
            vi: 'Một Flink worker sập **sau khi đã ghi một cửa sổ** nhưng **trước khi lưu offset**. Khi khởi động lại, nó đọc lại từ offset cũ.',
            en: 'A Flink worker crashes **after it wrote a window** but **before it saved its offset**. On restart, it reads again from the old offset.',
            ja: 'Flinkワーカーが **ウィンドウを書いた後**、**offsetを保存する前** にクラッシュ。再起動すると古いoffsetから読み直します。',
          },
          {
            vi: 'Nếu sink **cộng dồn** vào dòng, cùng những click đó bị **cộng hai lần** — và hóa đơn của advertiser tăng theo.',
            en: 'If the sink **adds** to the row, the same clicks are **counted twice** — and the advertiser invoice grows with them.',
            ja: 'シンクが行に **加算** する方式なら、同じクリックが **二重に計上** され、広告主への請求も膨らみます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Sink cộng dồn = đếm trùng', en: 'Additive sinks double-count', ja: '加算型シンクは二重計上する' },
          body: {
            vi: 'At-least-once cộng với `+=` luôn cho ra số dư. Retry là chắc chắn xảy ra, không phải có thể.',
            en: 'At-least-once plus `+=` always overcounts. Retries are a certainty, not a possibility.',
            ja: 'at-least-onceと `+=` の組み合わせは必ず過大計上になります。リトライは「起こり得る」ではなく「必ず起こる」ものです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Checkpoint số đếm cùng offset, sink ghi đè theo (ad, minute)',
          en: 'Checkpoint counts with offsets; overwrite by (ad, minute)',
          ja: '集計値とoffsetを一緒にチェックポイントし、(ad, minute)で上書き',
        },
        body: [
          {
            vi: '**Checkpoint số đếm cùng offset**, và để sink **ghi đè** theo `(ad, minute)` thay vì cộng thêm. Replay khi đó chỉ ghi lại đúng con số cũ.',
            en: '**Checkpoint counts with offsets**, and make the sink **overwrite** by `(ad, minute)` instead of adding to it. A replay then just rewrites the same number.',
            ja: '**集計値をoffsetと一緒にチェックポイント** し、シンクは加算ではなく `(ad, minute)` で **上書き** します。再実行しても同じ数字を書き直すだけです。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *click tới trễ thì sao?* Dùng **event time**. Chấp nhận trễ 5 phút và ghi lại dòng đó. Trễ hơn nữa thì để job đếm lại hằng đêm xử lý.',
            en: 'Follow-up: *what about clicks that arrive late?* Use **event time**. Accept 5 minutes late and rewrite the row. Anything later goes to the nightly recount.',
            ja: '追加質問：*遅れて届くクリックは？* **イベント時刻** を使います。5分までの遅延は受け入れて行を書き直し、それ以降は夜間再集計に回します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: ClickHouse + S3 · Khóa: `ad_id` · Ý tưởng: checkpoint + sink idempotent.',
            en: 'Store: ClickHouse + S3 · Key: `ad_id` · Idea: checkpoints + idempotent sink.',
            ja: 'ストア：ClickHouse + S3・キー：`ad_id`・アイデア：チェックポイント + 冪等シンク。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Một Flink worker sập sau khi ghi cửa sổ nhưng trước khi lưu offset. Điều gì ngăn việc đếm hai lần?',
        en: 'A Flink worker crashes after writing a window but before saving its offset. What prevents double-counting?',
        ja: 'Flinkワーカーがウィンドウを書いた後、offset保存前にクラッシュしました。二重計上を防ぐのは何ですか？',
      },
      options: [
        {
          vi: 'Nới watermark lên 1 giờ.',
          en: 'Raise the watermark delay to 1 hour.',
          ja: 'ウォーターマークの遅延を1時間に延ばす。',
        },
        {
          vi: 'Checkpoint số đếm cùng offset, và sink ghi đè theo (ad, minute).',
          en: 'Checkpoint counts with offsets, and have the sink overwrite by (ad, minute).',
          ja: '集計値とoffsetを一緒にチェックポイントし、シンクを(ad, minute)で上書きにする。',
        },
        {
          vi: 'Trả 301 thay vì 302.',
          en: 'Return a 301 instead of a 302.',
          ja: '302の代わりに301を返す。',
        },
        {
          vi: 'Thêm partition cho click stream.',
          en: 'Add more partitions to the click stream.',
          ja: 'クリックストリームのパーティションを増やす。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Checkpoint chung đưa state và offset về cùng một điểm; sink ghi đè biến replay thành thao tác idempotent. Hai thứ kết hợp mới cho kết quả đếm đúng một lần.',
        en: 'A shared checkpoint rewinds state and offsets together; an overwriting sink makes the replay idempotent. Together they give exactly-once counts.',
        ja: '共通のチェックポイントでstateとoffsetが一緒に巻き戻り、上書き型シンクで再実行が冪等になります。この2つでexactly-onceの集計になります。',
      },
    },
  },

  // ───────────────────────────── SD-25 ─────────────────────────────
  {
    id: 'monitoring',
    num: 25,
    moduleId: 'data-streaming',
    ext: 'png',
    tag: {
      vi: '100K HOST × 100 SERIES · GHI 1M/s · CẢNH BÁO < 60 s',
      en: '100K HOSTS × 100 SERIES · WRITE 1M/s · ALERT < 60 s',
      ja: '10万ホスト × 100系列 · 書き込み1M/s · アラート < 60 s',
    },
    title: { vi: 'Monitoring kiểu Datadog', en: 'Datadog-Style Monitoring', ja: 'Datadog型モニタリング' },
    caption: {
      vi: 'Ghi một triệu điểm mỗi giây, giữ dữ liệu gần đây thật sắc nét, và gọi đúng người kịp lúc.',
      en: 'Write a million points a second, keep recent ones sharp, and page someone in time.',
      ja: '毎秒100万ポイントを書き込み、直近のデータは鮮明に保ち、間に合うように担当者を呼び出します。',
    },
    idea: {
      vi: 'Agent gửi batch mỗi 10 giây; gateway chặn label vượt giới hạn; writer chia theo series hash giữ 2 giờ trong RAM kèm WAL rồi flush block nén vào hot TSDB (giữ raw 30 ngày); rollup job thu gọn thành điểm 1 phút / 1 giờ và chuyển sang S3. Mẹo scale: các điểm liền kề rất giống nhau, lưu phần chênh lệch giúp 16 byte còn khoảng 1,5 byte.',
      en: 'Agents send batches every 10 s; the gateway rejects runaway labels; writers sharded by series hash keep 2 h in RAM with a WAL, then flush compressed blocks to a hot TSDB (raw for 30 days); a rollup job shrinks old data to 1-minute and 1-hour points in S3. The scaling trick: neighboring points look alike, so storing differences cuts 16 bytes to about 1.5.',
      ja: 'エージェントが10秒ごとにバッチを送り、ゲートウェイが暴走するラベルを拒否します。series hashでシャードしたライターがRAMに2時間分をWAL付きで保持し、圧縮ブロックをホットTSDB（raw 30日）へflush。ロールアップジョブが古いデータを1分・1時間粒度に縮めてS3へ移します。スケールの鍵：隣り合う点は似ているので、差分を保存すると16バイトが約1.5バイトになります。',
    },
    points: [
      {
        title: { vi: 'Lưu chênh lệch: 16 B → 1,5 B.', en: 'Store differences: 16 B → 1.5 B.', ja: '差分を保存：16 B → 1.5 B。' },
        detail: {
          vi: 'Thời gian lưu bằng delta-of-delta, giá trị float bằng XOR với điểm trước. Mỗi chunk là `(series_id, 2h_block) → compressed`.',
          en: 'Timestamps use delta-of-delta, float values are XORed with the previous point. Each chunk is `(series_id, 2h_block) → compressed`.',
          ja: 'タイムスタンプはdelta-of-delta、浮動小数値は前の点とのXORで保存。各チャンクは `(series_id, 2h_block) → compressed` です。',
        },
      },
      {
        title: { vi: 'Cardinality là kẻ thù: label nhân lên.', en: 'Cardinality is the enemy: labels multiply.', ja: 'カーディナリティが敵：ラベルは掛け算で増える。' },
        detail: {
          vi: '5 region × 20 route × 10 status code = 1.000 series. Thêm 1M `user_id` thành 1B series.',
          en: '5 regions × 20 routes × 10 status codes = 1,000 series. Add 1M `user_id`s and it becomes 1B series.',
          ja: '5リージョン × 20ルート × 10ステータスコード = 1,000系列。100万の `user_id` を足すと10億系列になります。',
        },
      },
      {
        title: { vi: 'Rollup thu nhỏ dữ liệu cũ.', en: 'Rollups shrink old data.', ja: 'ロールアップで古いデータを縮小。' },
        detail: {
          vi: '10 s = 8.640 điểm/ngày, 1 phút = 1.440, 1 giờ = 24. Query API chọn độ phân giải theo khoảng thời gian của biểu đồ.',
          en: '10 s = 8,640 points/day, 1 min = 1,440, 1 h = 24. The Query API picks the resolution from the chart time range.',
          ja: '10秒 = 1日8,640点、1分 = 1,440点、1時間 = 24点。Query APIはチャートの期間に応じて解像度を選びます。',
        },
      },
    ],
    resources: [
      { title: 'Prometheus Overview', source: 'Prometheus Docs', url: 'https://prometheus.io/docs/introduction/overview/' },
      { title: 'Metric and label naming', source: 'Prometheus Docs', url: 'https://prometheus.io/docs/practices/naming/' },
      { title: 'Monitoring Distributed Systems', source: 'Google SRE Book', url: 'https://sre.google/sre-book/monitoring-distributed-systems/' },
    ],
    paper: 'Gorilla: A Fast, Scalable, In-Memory Time Series Database, Pelkonen et al. (VLDB 2015)',
    paperUrl: 'https://www.vldb.org/pvldb/vol8/p1816-teller.pdf',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: '10M series, 1M điểm/s, 3,9 TB raw cho 30 ngày',
          en: '10M series, 1M points/s, 3.9 TB raw for 30 days',
          ja: '1,000万系列、1M点/秒、30日分raw 3.9 TB',
        },
        body: [
          {
            vi: '100K host × 100 series = **10M series sống**. Mỗi series một điểm mỗi 10 giây: `10M ÷ 10` = **1M điểm/s**.',
            en: '100K hosts × 100 series = **10M live series**. One point per series every 10 s: `10M ÷ 10` = **1M points/s**.',
            ja: '10万ホスト × 100系列 = **1,000万のライブ系列**。各系列10秒に1点で `10M ÷ 10` = **毎秒100万点**。',
          },
          {
            vi: 'Ở ~1,5 B/điểm: `1M × 86.400 × 1,5 B` ≈ **130 GB/ngày**, 30 ngày là **3,9 TB**. Rollup 1 phút ít hơn **6 lần** (`60 s ÷ 10 s`).',
            en: 'At ~1.5 B per point: `1M × 86,400 × 1.5 B` ≈ **130 GB/day**, and 30 days is **3.9 TB**. A 1-minute rollup is **6× fewer** points (`60 s ÷ 10 s`).',
            ja: '1点約1.5 Bで `1M × 86,400 × 1.5 B` ≈ **1日130 GB**、30日で **3.9 TB**。1分ロールアップなら点数は **6分の1** (`60 s ÷ 10 s`) です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Số series, không phải số host, quyết định quy mô', en: 'Series count, not host count, sizes it', ja: '規模を決めるのはホスト数ではなく系列数' },
          body: {
            vi: 'Mọi chi phí — RAM, index, lưu trữ — tăng theo số series. Hãy hỏi về cardinality trước tiên.',
            en: 'Every cost — RAM, index, storage — scales with series count. Ask about cardinality first.',
            ja: 'RAM、インデックス、ストレージ——すべてのコストは系列数に比例します。まずカーディナリティを確認しましょう。',
          },
        },
      },
      {
        label: { vi: 'Đường ghi', en: 'Write path', ja: '書き込み' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Gom batch, kiểm label, giữ 2 giờ trong RAM, rồi rollup',
          en: 'Batch, check labels, keep 2 h in RAM, then roll up',
          ja: 'バッチ化、ラベル検査、RAMに2時間保持、そしてロールアップ',
        },
        body: [
          {
            vi: '**W1** Agent gom điểm và gửi mỗi 10 giây. **W2** Gateway kiểm tra key và từ chối label mất kiểm soát. **W3** Writer giữ 2 giờ trong RAM kèm WAL, rồi flush một block. **W4** Block cũ được thu gọn thành điểm 1 phút và 1 giờ, chuyển sang S3.',
            en: '**W1** Agents batch points and send them every 10 s. **W2** The gateway checks the key and rejects runaway labels. **W3** Writers keep 2 h in RAM with a WAL, then flush a block. **W4** Old blocks shrink to 1-minute and 1-hour points and move to S3.',
            ja: '**W1** エージェントが点をバッチ化し10秒ごとに送信。**W2** ゲートウェイがキーを検査し、暴走ラベルを拒否。**W3** ライターはRAMに2時間分をWAL付きで保持し、ブロックをflush。**W4** 古いブロックは1分・1時間粒度に縮められS3へ移ります。',
          },
          {
            vi: 'Một series như `http_ms{svc="api",route="/pay",code="500"}` có `series_id = hash(name + sorted labels)`; writer được chia theo hash này. Label index ánh xạ `route="/pay" → [series ids]` để truy vấn nhanh.',
            en: 'A series like `http_ms{svc="api",route="/pay",code="500"}` gets `series_id = hash(name + sorted labels)`; writers are sharded by this hash. A label index maps `route="/pay" → [series ids]` for fast queries.',
            ja: '`http_ms{svc="api",route="/pay",code="500"}` のような系列は `series_id = hash(name + sorted labels)` を持ち、ライターはこのハッシュでシャードされます。ラベルインデックスが `route="/pay" → [series ids]` を引き、高速に検索します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Các điểm liền kề trông giống nhau. Lưu phần chênh lệch giúp một điểm 16 byte còn khoảng 1,5 byte.',
            en: 'Neighboring points look alike. Storing differences cuts a 16-byte point to about 1.5 bytes.',
            ja: '隣り合う点は似ています。差分を保存すると16バイトの点が約1.5バイトになります。',
          },
        },
      },
      {
        label: { vi: 'Truy vấn', en: 'Query + alert', ja: 'クエリ' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Rule chạy mỗi 15 giây, phải fail 2 phút mới gọi người',
          en: 'Rules run every 15 s and must fail for 2 minutes to page',
          ja: 'ルールは15秒ごと、2分間失敗して初めて呼び出し',
        },
        body: [
          {
            vi: '**R1** Alert engine chạy mỗi rule sau mỗi 15 giây. **R2** Một rule phải fail liên tục **2 phút** rồi mới page. **R3** Biểu đồ chọn điểm raw, 1 phút hay 1 giờ theo khoảng thời gian của nó.',
            en: '**R1** The alert engine runs each rule every 15 s. **R2** A rule must fail for **2 minutes** before it pages. **R3** A chart picks raw, 1-minute or 1-hour points by its time range.',
            ja: '**R1** アラートエンジンが各ルールを15秒ごとに評価。**R2** ルールが **2分間** 失敗し続けて初めて呼び出し。**R3** チャートは期間に応じてraw・1分・1時間の点を選びます。',
          },
          {
            vi: 'Ví dụ rule: `avg(err_rate, 5m) > 2% for 2m → page`. Điều kiện `for 2m` đổi một chút tốc độ lấy việc không bị page chập chờn. Bật nút **tình huống** để xem khi ai đó thêm label `user_id`.',
            en: 'An example rule: `avg(err_rate, 5m) > 2% for 2m → page`. The `for 2m` clause trades a little speed for no flapping pages. Flip the **scenario** toggle to see someone add a `user_id` label.',
            ja: 'ルール例：`avg(err_rate, 5m) > 2% for 2m → page`。`for 2m` の条件は少しの速さと引き換えに、ばたつく呼び出しを防ぎます。**シナリオ** 切替で誰かが `user_id` ラベルを追加した場合を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Độ phân giải theo khoảng thời gian', en: 'Resolution follows the time range', ja: '解像度は期間に従う' },
          body: {
            vi: 'Biểu đồ 1 giờ dùng raw 10 s; biểu đồ 30 ngày dùng điểm 1 giờ (24/ngày) — nhanh mà vẫn đủ nét.',
            en: 'A 1-hour chart uses raw 10 s points; a 30-day chart uses 1-hour points (24/day) — fast and still sharp enough.',
            ja: '1時間のチャートはraw 10秒、30日のチャートは1時間粒度（1日24点）——高速で十分鮮明です。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Thêm label user_id: 1.000 series thành 1 tỷ',
          en: 'A user_id label turns 1,000 series into a billion',
          ja: 'user_idラベルで1,000系列が10億に',
        },
        body: [
          {
            vi: 'Ai đó thêm `user_id` làm label. **1.000 series thành một tỷ**: `5 × 20 × 10 × 1M`.',
            en: 'Someone adds `user_id` as a label. **1,000 series become a billion**: `5 × 20 × 10 × 1M`.',
            ja: '誰かが `user_id` をラベルに追加。**1,000系列が10億に**：`5 × 20 × 10 × 1M`。',
          },
          {
            vi: 'Label index **vượt quá RAM**, và database **ngừng hoạt động** — đúng lúc bạn cần nó để cảnh báo về chính sự cố đó.',
            en: 'The label index **outgrows RAM**, and the database **stops** — right when you need it to alert on that very incident.',
            ja: 'ラベルインデックスが **RAMを超え**、データベースが **停止** します——まさにその障害をアラートしてほしい時に。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Label nhân lên, không cộng lên', en: 'Labels multiply, they do not add', ja: 'ラベルは足し算ではなく掛け算' },
          body: {
            vi: 'Một label có cardinality cao (user, request ID, email) đủ sức đánh sập cả TSDB.',
            en: 'A single high-cardinality label (user, request ID, email) is enough to take down the whole TSDB.',
            ja: '高カーディナリティのラベル（ユーザー、リクエストID、メール）1つでTSDB全体を落とせます。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Giới hạn series ở gateway, user ID vào log',
          en: 'Cap series at the gateway, put user IDs in logs',
          ja: 'ゲートウェイで系列数を制限し、ユーザーIDはログへ',
        },
        body: [
          {
            vi: '**Giới hạn số series mỗi metric** ở gateway và bỏ label làm vượt giới hạn. Đưa user ID vào **log hoặc trace** thay vì metric.',
            en: '**Cap series per metric** at the gateway and drop the label that broke the limit. Put user IDs in **logs or traces** instead.',
            ja: 'ゲートウェイで **メトリクスごとの系列数に上限** を設け、上限を破ったラベルを捨てます。ユーザーIDは代わりに **ログやトレース** に入れます。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *ai cảnh báo khi chính monitoring sập?* Một **dead man\'s switch**: một cảnh báo test luôn bật được gửi tới dịch vụ bên ngoài. Nếu nó ngừng tới, dịch vụ đó sẽ page bạn.',
            en: "Follow-up: *who alerts you when monitoring is down?* A **dead man's switch**: an always-on test alert goes to an outside service. If it stops arriving, that service pages you.",
            ja: '追加質問：*モニタリング自体が落ちたら誰が知らせる？* **デッドマンスイッチ** です。常に発火するテストアラートを外部サービスへ送り、届かなくなればそのサービスがあなたを呼び出します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: TSDB + S3 · Khóa: `series_id` hash · Ý tưởng: rollup + giới hạn label.',
            en: 'Store: TSDB + S3 · Key: `series_id` hash · Idea: rollups + label limits.',
            ja: 'ストア：TSDB + S3・キー：`series_id` ハッシュ・アイデア：ロールアップ + ラベル上限。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Ai đó thêm `user_id` làm label cho `http_ms`. Cách sửa đúng là gì?',
        en: 'Someone adds `user_id` as a label on `http_ms`. What is the right fix?',
        ja: '誰かが `http_ms` に `user_id` ラベルを追加しました。正しい対処はどれですか？',
      },
      options: [
        {
          vi: 'Thêm TSDB writer cho đến khi chịu được.',
          en: 'Add TSDB writers until it fits.',
          ja: '収まるまでTSDBライターを増やす。',
        },
        {
          vi: 'Rút thời gian giữ raw xuống 7 ngày.',
          en: 'Cut raw retention to 7 days.',
          ja: 'rawの保持期間を7日に短縮する。',
        },
        {
          vi: 'Giới hạn series mỗi metric ở gateway, bỏ label đó, và đưa user ID vào log/trace.',
          en: 'Cap series per metric at the gateway, drop the label, and put user IDs in logs/traces.',
          ja: 'ゲートウェイでメトリクスごとの系列数を制限し、そのラベルを捨て、ユーザーIDはログ/トレースへ。',
        },
        {
          vi: 'Chạy rule cảnh báo mỗi 60 giây thay vì 15 giây.',
          en: 'Evaluate alert rules every 60 s instead of 15 s.',
          ja: 'アラートルールの評価を15秒から60秒ごとに変える。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Label nhân số series lên; 1M user biến 1.000 series thành 1B và label index vượt RAM. Thêm máy hay giảm retention không chữa được cardinality — phải chặn ở gateway.',
        en: 'Labels multiply series; 1M users turn 1,000 series into 1B and the label index outgrows RAM. More machines or shorter retention do not fix cardinality — block it at the gateway.',
        ja: 'ラベルは系列数を掛け算で増やします。100万ユーザーで1,000系列が10億になり、ラベルインデックスがRAMを超えます。マシン追加や保持期間短縮ではカーディナリティは直らず、ゲートウェイで止める必要があります。',
      },
    },
  },
];
