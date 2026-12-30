import type { LessonData } from '../../../types';

export const SD_LESSONS_M6: LessonData[] = [
  // ─────────────────────────────────────────────────────────────
  // SD-26 — Dropbox-Style File Sync
  // ─────────────────────────────────────────────────────────────
  {
    id: 'file-sync',
    num: 26,
    moduleId: 'storage-ai',
    ext: 'png',
    tag: {
      vi: '100M FILE/NGÀY · COMMIT 1,157/s · SYNC P95 < 5 s',
      en: '100M FILES/DAY · 1,157 COMMITS/s · SYNC P95 < 5 s',
      ja: '1日1億ファイル · コミット1,157/s · 同期P95 < 5 s',
    },
    title: { vi: 'Đồng bộ file kiểu Dropbox', en: 'Dropbox-Style File Sync', ja: 'Dropbox型ファイル同期' },
    caption: {
      vi: 'Lưu mỗi chunk đúng một lần, đặt tên theo hash của nó. Rồi chỉ đồng bộ phần đã thay đổi.',
      en: 'Store each chunk once, named by its hash. Then sync only what changed.',
      ja: '各チャンクはハッシュを名前にして1回だけ保存する。そして変わった部分だけを同期します。',
    },
    idea: {
      vi: 'Client cắt file thành chunk 4 MB và lấy SHA-256 làm địa chỉ trong block store (S3), nên chỉ upload chunk mà server chưa có. Metadata (path + danh sách hash có thứ tự) nằm trong SQL shard theo `ns_id`. Mẹo cốt lõi: upload chunk trước, commit metadata sau cùng — một lần upload dở dang sẽ vô hình với mọi người.',
      en: 'The client cuts files into 4 MB chunks and uses each SHA-256 as its address in the block store (S3), so it uploads only chunks the server lacks. Metadata (path + ordered hash list) lives in SQL sharded by `ns_id`. The core trick: upload chunks first, commit metadata last — a half-finished upload stays invisible to everyone.',
      ja: 'クライアントはファイルを4 MBのチャンクに分け、SHA-256をブロックストア（S3）上のアドレスにするので、サーバーにないチャンクだけをアップロードします。メタデータ（パス+順序付きハッシュ列）は `ns_id` でシャードしたSQLに置きます。コアの手法は、チャンクを先に、メタデータのコミットを最後にすること——途中のアップロードは誰にも見えません。',
    },
    points: [
      {
        title: { vi: 'Hash chính là địa chỉ.', en: 'The hash is the address.', ja: 'ハッシュがアドレスになる。' },
        detail: {
          vi: 'Hai người lưu cùng một file thì chunk chỉ được lưu một lần. Dedupe 30% kéo 36,5 PB/năm xuống 25,6 PB.',
          en: 'Two people saving the same file store its chunks once. A 30% dedupe turns 36.5 PB/year into 25.6 PB.',
          ja: '2人が同じファイルを保存してもチャンクは1回だけ保存されます。30%の重複排除で年36.5 PBが25.6 PBになります。',
        },
      },
      {
        title: { vi: 'Chunk trước, metadata sau.', en: 'Chunks first, metadata last.', ja: 'チャンクが先、メタデータは最後。' },
        detail: {
          vi: 'Commit chỉ là path + danh sách hash, và chỉ thành công nếu revision cha vẫn là bản hiện tại.',
          en: 'A commit is just a path plus a hash list, and it succeeds only if the parent revision is still current.',
          ja: 'コミットはパスとハッシュ列だけで、親リビジョンが最新である場合にのみ成功します。',
        },
      },
      {
        title: { vi: 'Đồng bộ bằng change feed + long poll.', en: 'Sync with a change feed + long poll.', ja: '変更フィード+ロングポーリングで同期。' },
        detail: {
          vi: 'Thiết bị nghe một tín hiệu "có thay đổi", rồi hỏi các thay đổi kể từ `seq` cuối và chỉ tải chunk còn thiếu.',
          en: 'Devices hear a "something changed" signal, then ask for changes since their last `seq` and fetch only missing chunks.',
          ja: 'デバイスは「何か変わった」という通知を受け、最後の `seq` 以降の変更を取得し、不足チャンクだけをダウンロードします。',
        },
      },
    ],
    resources: [
      { title: 'Dropbox Tech Blog', source: 'Dropbox', url: 'https://dropbox.tech/' },
      { title: 'Content-addressable storage', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Content-addressable_storage' },
      { title: 'rsync', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rsync' },
    ],
    paper: 'A Low-bandwidth Network File System, Muthitacharoen, Chen & Mazières (SOSP 2001)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/502034.502052',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Hai lớp lưu trữ khác nhau cả nghìn lần về kích thước',
          en: 'Two storage tiers, a thousand times apart in size',
          ja: 'サイズが千倍違う2つのストレージ層',
        },
        body: [
          {
            vi: '100M file/ngày ÷ 86.400 ≈ **1.157 commit/s**, đỉnh ×3 là **3.471/s**. Mỗi file mới trung bình ~1 MB → `100M × 365 × 1 MB` = **36,5 PB/năm**, dedupe 30% còn **25,6 PB**.',
            en: '100M files/day ÷ 86,400 ≈ **1,157 commits/s**, and a 3× peak is **3,471/s**. About 1 MB of new data per file → `100M × 365 × 1 MB` = **36.5 PB/year**, or **25.6 PB** after 30% dedupe.',
            ja: '1日1億ファイル ÷ 86,400 ≈ **1,157コミット/秒**、ピーク3倍で **3,471/秒**。1ファイルあたり新規約1 MB → `100M × 365 × 1 MB` = **年36.5 PB**、30%重複排除後は **25.6 PB** です。',
          },
          {
            vi: 'Metadata chỉ ~500 B/file → `100M × 365 × 500 B` ≈ **18,3 TB/năm**. Petabyte đi vào object store; terabyte đi vào SQL. Đó là hai hệ thống riêng.',
            en: 'Metadata is only ~500 B per file → `100M × 365 × 500 B` ≈ **18.3 TB/year**. Petabytes go to an object store; terabytes go to SQL. They are two separate systems.',
            ja: 'メタデータは1ファイル約500 Bだけ → `100M × 365 × 500 B` ≈ **年18.3 TB**。ペタバイトはオブジェクトストアへ、テラバイトはSQLへ。別々のシステムです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Tách data plane và metadata plane', en: 'Split the data and metadata planes', ja: 'データ面とメタデータ面を分ける' },
          body: {
            vi: 'Byte thì to nhưng bất biến; metadata thì nhỏ nhưng cần giao dịch. Mỗi bên chọn kho phù hợp với mình.',
            en: 'Bytes are huge but immutable; metadata is tiny but needs transactions. Each side gets the store that fits it.',
            ja: 'バイトは巨大だが不変、メタデータは小さいがトランザクションが必要。それぞれに合うストアを選びます。',
          },
        },
      },
      {
        label: { vi: 'Upload', en: 'Upload path', ja: 'アップロード' },
        badge: { vi: 'W1 → W4', en: 'W1 → W4', ja: 'W1 → W4' },
        badgeTone: 'blue',
        title: {
          vi: 'Hỏi "có hay cần?", gửi chunk thiếu, rồi mới commit',
          en: 'Ask "have or need?", send missing chunks, then commit',
          ja: '「持っている？必要？」と聞き、不足分を送り、最後にコミット',
        },
        body: [
          {
            vi: '**W1** Laptop cắt file thành chunk 4 MB và gửi danh sách hash tới Block API. **W2** Nó chỉ upload những chunk server chưa có, lưu ở `blocks/{sha256}`.',
            en: '**W1** The laptop cuts the file into 4 MB chunks and sends the hashes to the Block API. **W2** It uploads only the chunks the server does not have, stored at `blocks/{sha256}`.',
            ja: '**W1** ラップトップはファイルを4 MBのチャンクに分け、ハッシュをBlock APIへ送る。**W2** サーバーにないチャンクだけを `blocks/{sha256}` にアップロードします。',
          },
          {
            vi: '**W3** Nó commit phiên bản mới: path + danh sách hash có thứ tự. **W4** Commit chỉ thành công nếu **revision cha** vẫn là bản hiện tại — một phép compare-and-set trên dòng `files(ns_id, path)`.',
            en: '**W3** It commits a new file version: the path plus the ordered hash list. **W4** The commit succeeds only if the **parent revision** is still current — a compare-and-set on the `files(ns_id, path)` row.',
            ja: '**W3** 新しいファイルバージョン（パス+順序付きハッシュ列）をコミット。**W4** **親リビジョン** が最新のときだけ成功します——`files(ns_id, path)` 行へのcompare-and-setです。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Upload chunk trước, commit metadata sau cùng. Khi đó một lần upload làm dở sẽ vô hình với tất cả mọi người.',
            en: 'Upload chunks first, commit metadata last. A half-finished upload is then invisible to everyone.',
            ja: 'チャンクを先にアップロードし、メタデータは最後にコミット。途中のアップロードは誰からも見えません。',
          },
        },
      },
      {
        label: { vi: 'Đồng bộ', en: 'Sync path', ja: '同期' },
        badge: { vi: 'R1 → R2', en: 'R1 → R2', ja: 'R1 → R2' },
        badgeTone: 'green',
        title: {
          vi: 'Điện thoại nghe "có thay đổi" rồi chỉ kéo phần delta',
          en: 'The phone hears "changed" and pulls only the delta',
          ja: 'スマホは「変更あり」を受け、差分だけを取得',
        },
        body: [
          {
            vi: '**R1** Điện thoại giữ một long poll tới Notifier và nghe "có gì đó đã đổi". **R2** Nó hỏi các thay đổi kể từ `seq` cuối trong `journal(ns_id, seq)`, rồi tải những chunk còn thiếu.',
            en: '**R1** The phone holds a long poll to the Notifier and hears "something changed". **R2** It asks for changes since its last `seq` in `journal(ns_id, seq)`, then fetches the missing chunks.',
            ja: '**R1** スマホはNotifierへのロングポーリングを保持し「何か変わった」を受け取る。**R2** `journal(ns_id, seq)` で最後の `seq` 以降の変更を聞き、不足チャンクを取得します。',
          },
          {
            vi: 'Ví dụ `report.psd` = 5 chunk 4 MB. Sửa một layer chỉ đổi hash của một chunk (`0b3d` → `e20f`): **delta sync 4 MB** thay vì upload lại **20 MB**. Bật nút **tình huống** để xem 10.000 thiết bị cùng đồng bộ.',
            en: 'Example: `report.psd` = 5 chunks of 4 MB. Editing one layer changes one chunk hash (`0b3d` → `e20f`): a **4 MB delta sync** instead of a **20 MB full upload**. Flip the **scenario** toggle to see 10,000 devices sync at once.',
            ja: '例：`report.psd` = 4 MBのチャンク5個。1レイヤーを編集すると1チャンクのハッシュだけが変わる（`0b3d` → `e20f`）：**20 MBの全体アップロード** ではなく **4 MBの差分同期**。**シナリオ** 切替で1万台が同時に同期する様子を確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Undo 30 ngày gần như miễn phí', en: '30-day undo is almost free', ja: '30日間の取り消しはほぼ無料' },
          body: {
            vi: 'Một phiên bản cũ chỉ là một danh sách hash cũ. GC job chỉ xóa block có `refcount` = 0 sau khi hết hạn giữ.',
            en: 'An old version is just an old hash list. The GC job deletes only blocks whose `refcount` hits 0 after the retention window.',
            ja: '古いバージョンは古いハッシュ列にすぎません。GCジョブは保持期間後に `refcount` が0のブロックだけを削除します。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Một thư mục chia sẻ 10.000 thành viên đánh thức mọi thiết bị cùng lúc',
          en: 'A 10,000-member shared folder wakes every device at once',
          ja: '1万人の共有フォルダがすべてのデバイスを同時に起こす',
        },
        body: [
          {
            vi: 'Một thư mục chia sẻ có **10.000 thành viên** nhận một thay đổi. Mọi thiết bị đều nghe ping trong cùng một giây và **cùng poll một shard metadata**.',
            en: 'A shared folder with **10,000 members** gets one change. Every device hears the ping in the same second and **polls the same metadata shard** at the same moment.',
            ja: '**1万人のメンバー** がいる共有フォルダに変更が1つ入る。すべてのデバイスが同じ秒に通知を受け、**同じメタデータシャード** を一斉にポーリングします。',
          },
          {
            vi: 'Vì shard theo `ns_id`, cả thư mục sống trên **một shard**. Đây là thundering herd: tải tăng vọt đúng lúc, đúng chỗ, và các namespace khác trên shard đó cũng chậm theo.',
            en: 'Because you shard by `ns_id`, the whole folder lives on **one shard**. This is a thundering herd: load spikes at one instant in one place, and other namespaces on that shard slow down too.',
            ja: '`ns_id` でシャードしているので、フォルダ全体が **1つのシャード** にあります。これはthundering herdで、1点・1瞬間に負荷が集中し、同じシャード上の他の名前空間も遅くなります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Ping đồng loạt = DDoS tự gây', en: 'A synchronized ping is a self-DDoS', ja: '一斉通知は自作DDoS' },
          body: {
            vi: '10.000 request trong cùng một khoảnh khắc nhắm vào một shard. Vấn đề là sự đồng bộ thời gian, không phải tổng lưu lượng.',
            en: '10,000 requests at one instant aimed at one shard. The problem is the timing alignment, not the total traffic.',
            ja: '1万件のリクエストが同じ瞬間に1シャードへ。問題は総量ではなくタイミングの揃いです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Ping nhỏ + độ trễ ngẫu nhiên + đọc từ replica',
          en: 'Tiny ping + random delay + replica reads',
          ja: '小さな通知 + ランダム遅延 + レプリカ読み取り',
        },
        body: [
          {
            vi: 'Chỉ gửi một ping **"đã đổi"** rất nhỏ và để thiết bị tự fetch sau một **độ trễ ngẫu nhiên**. Đọc change feed từ **replica**, và shard theo namespace để các thư mục khác không bị kéo theo.',
            en: 'Send a tiny **"changed"** ping and let devices fetch after a **random delay**. Read the change feed from **replicas**, and shard by namespace so other folders are not dragged along.',
            ja: '小さな **「変更あり」** 通知だけを送り、デバイスは **ランダムな遅延** の後に取得します。変更フィードは **レプリカ** から読み、名前空間でシャードして他のフォルダを巻き込まないようにします。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *hai người sửa cùng file khi offline?* Commit đầu tiên thắng. Người thứ hai có revision cha cũ, nên lưu thành **"conflicted copy"**. Không bao giờ làm mất dữ liệu.',
            en: 'Follow-up: *two people edit the same file offline?* The first commit wins. The second has an old parent revision, so save it as a **"conflicted copy"**. Never drop data.',
            ja: '追加質問：*2人がオフラインで同じファイルを編集したら？* 最初のコミットが勝ちます。2人目は親リビジョンが古いので **「競合コピー」** として保存。データは決して捨てません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: SQL shard + S3 · Khóa: `ns_id` (thư mục) · Ý tưởng: chunk định địa chỉ theo nội dung.',
            en: 'Store: sharded SQL + S3 · Key: `ns_id` (folder) · Idea: content-addressed chunks.',
            ja: 'ストア：シャードSQL + S3・キー：`ns_id`（フォルダ）・アイデア：コンテンツアドレス型チャンク。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao client upload chunk trước rồi mới commit metadata?',
        en: 'Why does the client upload chunks before committing metadata?',
        ja: 'なぜクライアントはメタデータのコミット前にチャンクをアップロードするのですか？',
      },
      options: [
        {
          vi: 'Để server nén chunk tốt hơn.',
          en: 'So the server can compress the chunks better.',
          ja: 'サーバーがチャンクをより良く圧縮できるようにするため。',
        },
        {
          vi: 'Để server tự chọn kích thước chunk.',
          en: 'So the server can choose the chunk size.',
          ja: 'サーバーがチャンクサイズを選べるようにするため。',
        },
        {
          vi: 'Để metadata chỉ trỏ tới chunk đã tồn tại — upload dở dang vô hình với mọi người.',
          en: 'So metadata only ever points to chunks that exist — a half-finished upload stays invisible.',
          ja: 'メタデータが常に存在するチャンクだけを指すように——途中のアップロードは見えないままになるため。',
        },
        {
          vi: 'Để GC job xóa chunk nhanh hơn.',
          en: 'So the GC job can delete chunks faster.',
          ja: 'GCジョブがチャンクを速く削除できるようにするため。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Commit là bước cuối và nguyên tử. Nếu laptop mất mạng giữa chừng, chỉ còn vài chunk mồ côi (GC sẽ dọn), còn không ai thấy một file hỏng.',
        en: 'The commit is the last, atomic step. If the laptop drops mid-upload, only a few orphan chunks remain (GC cleans them up) and nobody ever sees a broken file.',
        ja: 'コミットは最後のアトミックな手順です。途中で切断されても孤立チャンクが残るだけ（GCが掃除）で、壊れたファイルは誰にも見えません。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // SD-27 — Job Scheduler + Cron
  // ─────────────────────────────────────────────────────────────
  {
    id: 'job-scheduler',
    num: 27,
    moduleId: 'storage-ai',
    ext: 'png',
    tag: {
      vi: '100M LƯỢT CHẠY/NGÀY · ĐỈNH 3,471/s · BẮT ĐẦU TRONG 5 s',
      en: '100M RUNS/DAY · PEAK 3,471/s · START WITHIN 5 s',
      ja: '1日1億実行 · ピーク3,471/s · 5秒以内に開始',
    },
    title: { vi: 'Job Scheduler + Cron', en: 'Job Scheduler + Cron', ja: 'ジョブスケジューラ + Cron' },
    caption: {
      vi: 'Chạy mỗi job đúng giờ, sống sót khi worker chết, và chấp nhận rằng vài job sẽ chạy hai lần.',
      en: 'Run each job on time, survive a dead worker, and expect some jobs to run twice.',
      ja: '各ジョブを時間通りに実行し、ワーカーの死を乗り越え、一部のジョブは2回実行されると想定します。',
    },
    idea: {
      vi: 'Job API lưu lần chạy kế tiếp với `due_at`; các scheduler quét shard của mình bằng `FOR UPDATE SKIP LOCKED` và đẩy run vào ready queue. Worker giữ lease 30 s và gia hạn liên tục. Mẹo cốt lõi: lease là một lock tự hết hạn — worker chết thì reaper trả run về queue, không ai phải để ý.',
      en: 'The Job API stores the next run with its `due_at`; schedulers scan their own shards with `FOR UPDATE SKIP LOCKED` and push runs onto a ready queue. Workers hold a 30 s lease and keep renewing it. The core trick: a lease is a lock that expires — if a worker dies, the reaper puts the run back and nobody has to notice.',
      ja: 'Job APIは次回の実行を `due_at` 付きで保存し、スケジューラは自分のシャードを `FOR UPDATE SKIP LOCKED` で走査してready queueへ送ります。ワーカーは30秒のリースを持ち、更新し続けます。コアの手法：リースは期限付きのロック——ワーカーが死ねばreaperが実行をキューに戻し、誰も気づく必要がありません。',
    },
    points: [
      {
        title: { vi: 'Lease là lock có hạn dùng.', en: 'A lease is a lock that expires.', ja: 'リースは期限付きのロック。' },
        detail: {
          vi: 'Worker gia hạn lease 30 s bằng heartbeat. Heartbeat dừng thì lease hết, reaper đưa run quay lại ready queue.',
          en: 'Workers renew a 30 s lease with heartbeats. When heartbeats stop, the lease runs out and the reaper re-queues the run.',
          ja: 'ワーカーはハートビートで30秒のリースを更新します。止まればリースが切れ、reaperが実行を再投入します。',
        },
      },
      {
        title: { vi: 'SKIP LOCKED để scheduler không chặn nhau.', en: 'SKIP LOCKED keeps schedulers from blocking.', ja: 'SKIP LOCKEDでスケジューラ同士が詰まらない。' },
        detail: {
          vi: 'Dòng đã bị scheduler khác khóa sẽ bị bỏ qua chứ không phải chờ. Mỗi lần lấy tối đa 500 run đến hạn.',
          en: 'Rows locked by another scheduler are skipped, not waited on. Each scan claims up to 500 due runs.',
          ja: '他のスケジューラがロックした行は待たずに飛ばします。1回の走査で最大500件の期限到来分を取得します。',
        },
      },
      {
        title: { vi: 'At-least-once + khóa idempotency.', en: 'At-least-once + an idempotency key.', ja: 'at-least-once + 冪等キー。' },
        detail: {
          vi: 'Một worker chậm có thể sống lâu hơn lease của nó, nên job có thể chạy hai lần. Task kiểm tra `job_id + scheduled_time` trước khi làm việc tốn tiền.',
          en: 'A slow worker can outlive its lease, so a job may run twice. The task checks `job_id + scheduled_time` before doing anything that costs money.',
          ja: '遅いワーカーはリースより長く生き残ることがあり、ジョブは2回実行され得ます。タスクはお金がかかる処理の前に `job_id + scheduled_time` を確認します。',
        },
      },
    ],
    resources: [
      { title: 'SELECT — FOR UPDATE SKIP LOCKED', source: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/current/sql-select.html' },
      { title: 'CronJob', source: 'Kubernetes Docs', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/' },
      { title: 'cron', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cron' },
    ],
    paper: 'Large-scale cluster management at Google with Borg, Verma et al. (EuroSys 2015)',
    paperUrl: 'https://dl.acm.org/doi/10.1145/2741948.2741964',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Trung bình thì dễ; nửa đêm mới là bài toán',
          en: 'The average is easy; midnight is the problem',
          ja: '平均は簡単、問題は真夜中',
        },
        body: [
          {
            vi: '100M lượt chạy/ngày ÷ 86.400 ≈ **1.157/s**, đỉnh ×3 là **3.471/s**. Job trung bình 10 s nên cần `3.471 × 10` ≈ **34,7K slot** chạy song song.',
            en: '100M runs/day ÷ 86,400 ≈ **1,157/s**, and a 3× peak is **3,471/s**. With 10 s jobs you need `3,471 × 10` ≈ **34.7K slots** running at once.',
            ja: '1日1億実行 ÷ 86,400 ≈ **1,157/秒**、ピーク3倍で **3,471/秒**。10秒のジョブなら `3,471 × 10` ≈ **34.7Kスロット** が同時に必要です。',
          },
          {
            vi: 'Nhưng 5M job đặt lúc 0 giờ dồn vào một phút: `5M ÷ 60` = **83,3K/s** — gấp ~72 lần trung bình. Có cửa sổ jitter 10 phút thì còn `5M ÷ 600` = **8,33K/s**.',
            en: 'But 5M jobs set for midnight land in one minute: `5M ÷ 60` = **83.3K/s** — about 72× the average. With a 10 min jitter window it is `5M ÷ 600` = **8.33K/s**.',
            ja: 'しかし真夜中設定の500万ジョブが1分に集中：`5M ÷ 60` = **83.3K/秒**——平均の約72倍。10分のジッター窓なら `5M ÷ 600` = **8.33K/秒** です。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Thiết kế cho cú burst', en: 'Design for the burst', ja: 'バーストに合わせて設計する' },
          body: {
            vi: 'Con số trung bình nói dối. Hệ thống cron phải sống được phút 00:00, không phải phút 14:37.',
            en: 'The average lies. A cron system must survive 00:00, not 14:37.',
            ja: '平均値は嘘をつきます。cronシステムは14:37ではなく00:00を乗り切る必要があります。',
          },
        },
      },
      {
        label: { vi: 'Lên lịch', en: 'Schedule path', ja: 'スケジュール' },
        badge: { vi: 'W1 → R2', en: 'W1 → R2', ja: 'W1 → R2' },
        badgeTone: 'blue',
        title: {
          vi: 'Lưu run kế tiếp, rồi các scheduler giành run đến hạn',
          en: 'Store the next run, then schedulers claim due rows',
          ja: '次回実行を保存し、スケジューラが期限到来行を取得',
        },
        body: [
          {
            vi: '**W1** App của bạn tạo job: một luật cron, một target, một giới hạn retry. **W2** API lưu lần chạy kế tiếp với `due_at`. **R1** Mỗi scheduler quét shard của chính nó tìm dòng đến hạn. **R2** Nó đánh dấu `queued` và lưu luôn lần chạy cron tiếp theo.',
            en: '**W1** Your app creates a job: a cron rule, a target, a retry limit. **W2** The API stores the next run with its `due_at`. **R1** Each scheduler scans its own shards for due rows. **R2** It marks them `queued` and saves the next cron run.',
            ja: '**W1** アプリがジョブを作成：cronルール、ターゲット、リトライ上限。**W2** APIが次回実行を `due_at` 付きで保存。**R1** 各スケジューラが自分のシャードで期限到来行を走査。**R2** `queued` にし、次のcron実行を保存します。',
          },
          {
            vi: 'Câu quét: `WHERE shard = :s AND state = \'waiting\' AND due_at <= now() ORDER BY due_at LIMIT 500 FOR UPDATE SKIP LOCKED`, phục vụ bởi `INDEX (shard, state, due_at)`.',
            en: 'The scan: `WHERE shard = :s AND state = \'waiting\' AND due_at <= now() ORDER BY due_at LIMIT 500 FOR UPDATE SKIP LOCKED`, served by `INDEX (shard, state, due_at)`.',
            ja: '走査クエリ：`WHERE shard = :s AND state = \'waiting\' AND due_at <= now() ORDER BY due_at LIMIT 500 FOR UPDATE SKIP LOCKED`。`INDEX (shard, state, due_at)` で処理します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'SKIP LOCKED', en: 'SKIP LOCKED', ja: 'SKIP LOCKED' },
          body: {
            vi: 'Hai scheduler chạy cùng câu query sẽ lấy hai lô khác nhau thay vì xếp hàng chờ lock của nhau.',
            en: 'Two schedulers running the same query take two different batches instead of queueing on each other\'s locks.',
            ja: '同じクエリを実行する2つのスケジューラは、互いのロックを待たずに別々のバッチを取ります。',
          },
        },
      },
      {
        label: { vi: 'Chạy job', en: 'Run path', ja: '実行' },
        badge: { vi: 'R3 → R5', en: 'R3 → R5', ja: 'R3 → R5' },
        badgeTone: 'green',
        title: {
          vi: 'Worker giữ lease 30 s; chết thì reaper lo phần còn lại',
          en: 'Workers hold a 30 s lease; if one dies, the reaper handles it',
          ja: 'ワーカーは30秒リースを保持、死ねばreaperが処理',
        },
        body: [
          {
            vi: '**R3** Một worker lấy run với **lease 30 s** và gia hạn liên tục. **R4** Nó gọi task của bạn, truyền run ID làm **khóa idempotency**; xong thì báo `done` về Job DB. **R5** Sau 5 lần thất bại, run đi vào dead letters để on-call xem và replay.',
            en: '**R3** A worker takes a run with a **30 s lease** and keeps renewing it. **R4** It calls your task with the run ID as an **idempotency key**, then reports `done` to the Job DB. **R5** After 5 failed tries, the run goes to dead letters for on-call to inspect and replay.',
            ja: '**R3** ワーカーが **30秒リース** 付きで実行を取得し更新し続ける。**R4** 実行IDを **冪等キー** としてタスクを呼び、Job DBへ `done` を報告。**R5** 5回失敗するとdead lettersへ送られ、on-callが確認・再実行します。',
          },
          {
            vi: 'Worker A chết ở giây 12, heartbeat ngừng, lease hết ở giây 30; reaper trả run về queue và worker B chạy lần 2. Nhưng A có thể chỉ **chậm chứ chưa chết** — vậy job chạy hai lần. Bật nút **tình huống** để xem cú burst nửa đêm.',
            en: 'Worker A dies at 12 s, heartbeats stop, and the lease ends at 30 s; the reaper re-queues the run and worker B makes try 2. But A may be **alive, just slow** — so the job runs twice. Flip the **scenario** toggle to see the midnight burst.',
            ja: 'ワーカーAが12秒で死に、ハートビートが止まり、30秒でリース終了。reaperが再投入し、ワーカーBが2回目を実行。しかしAは **生きていて遅いだけ** かもしれず、ジョブは2回実行されます。**シナリオ** 切替で真夜中のバーストを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Khóa cho mỗi lần chạy', en: 'A key per run', ja: '実行ごとのキー' },
          body: {
            vi: 'Dùng `job_id + scheduled_time`. Task kiểm tra khóa này trước bất kỳ việc gì tốn tiền (trừ tiền thẻ, gửi email).',
            en: 'Use `job_id + scheduled_time`. The task checks it before anything that costs money (charging a card, sending an email).',
            ja: '`job_id + scheduled_time` を使います。タスクはお金がかかる処理（カード課金、メール送信）の前にこれを確認します。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Ai cũng viết "0 0 * * *" — và index `due_at` bị dội',
          en: 'Everyone writes "0 0 * * *" — and the `due_at` index gets hammered',
          ja: '誰もが「0 0 * * *」と書き、`due_at` インデックスが叩かれる',
        },
        body: [
          {
            vi: 'Mọi người đều viết `0 0 * * *`. **5M job** cùng đến hạn lúc nửa đêm, tất cả dồn vào **một dải index** `(state, due_at)` và các scheduler tranh nhau đúng những trang đó.',
            en: 'Everyone writes `0 0 * * *`. **5M jobs** come due at midnight, all landing on **one index range** `(state, due_at)`, and schedulers fight over the same pages.',
            ja: '誰もが `0 0 * * *` と書きます。**500万ジョブ** が真夜中に期限を迎え、すべてが **1つのインデックス範囲** `(state, due_at)` に集中し、スケジューラが同じページを奪い合います。',
          },
          {
            vi: '83,3K/s vượt xa 3.471/s mà hệ thống được thiết kế. Job bắt đầu **trễ cả tiếng**, phá vỡ SLO "bắt đầu trong 5 s".',
            en: '83.3K/s is far beyond the 3,471/s the system was built for. Jobs start **late for an hour**, breaking the "start within 5 s" SLO.',
            ja: '83.3K/秒は設計値3,471/秒を大きく超えます。ジョブは **1時間遅れ** で始まり、「5秒以内に開始」のSLOを破ります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Cron là một bầy đàn', en: 'Cron is a herd', ja: 'cronは群れ' },
          body: {
            vi: 'Con người thích số tròn. Không có jitter, lịch của hàng triệu người dùng sẽ thẳng hàng vào cùng một giây.',
            en: 'Humans love round numbers. Without jitter, millions of users\' schedules line up on the same second.',
            ja: '人は切りの良い数字が好きです。ジッターがなければ、何百万人のスケジュールが同じ秒に揃います。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Shard theo hash(job_id) + cửa sổ jitter + scale trước nửa đêm',
          en: 'Shard by hash(job_id) + jitter window + pre-scale for midnight',
          ja: 'hash(job_id)でシャード + ジッター窓 + 真夜中前にスケール',
        },
        body: [
          {
            vi: 'Shard bảng runs theo `hash(job_id)` để 5M dòng nửa đêm rải đều. Cho job không cần đúng từng giây một **cửa sổ jitter** (10 phút → 8,33K/s), và **scale worker trước** nửa đêm.',
            en: 'Shard runs by `hash(job_id)` so the 5M midnight rows spread evenly. Offer a **jitter window** for jobs that do not need the exact second (10 min → 8.33K/s), and **scale workers before** midnight.',
            ja: 'runsを `hash(job_id)` でシャードし、真夜中の500万行を均等に分散。秒単位の正確さが不要なジョブには **ジッター窓**（10分 → 8.33K/秒）を提供し、真夜中の **前にワーカーをスケール** します。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *chạy job đúng một lần được không?* Không thể đảm bảo. Worker chậm có thể sống lâu hơn lease. Hãy chạy **ít nhất một lần**, và để task kiểm tra run ID.',
            en: 'Follow-up: *can you run a job exactly once?* You cannot guarantee it. A slow worker may outlive its lease. Run **at least once**, and have the task check the run ID.',
            ja: '追加質問：*ジョブを正確に1回だけ実行できる？* 保証はできません。遅いワーカーはリースより長く生きることがあります。**少なくとも1回** 実行し、タスク側で実行IDを確認します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: PostgreSQL + queue · Khóa: `hash(job_id)` · Ý tưởng: lease + SKIP LOCKED.',
            en: 'Store: PostgreSQL + queue · Key: `hash(job_id)` · Idea: leases + SKIP LOCKED.',
            ja: 'ストア：PostgreSQL + キュー・キー：`hash(job_id)`・アイデア：リース + SKIP LOCKED。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Lease của worker A hết hạn và worker B chạy lại run, nhưng A chỉ chậm chứ chưa chết. Điều gì ngăn việc trừ tiền khách hai lần?',
        en: 'Worker A\'s lease expired and worker B re-ran the job, but A was only slow. What prevents charging the customer twice?',
        ja: 'ワーカーAのリースが切れBが再実行したが、Aは遅いだけだった。顧客への二重課金を防ぐのは何ですか？',
      },
      options: [
        {
          vi: 'Task kiểm tra khóa idempotency `job_id + scheduled_time` trước khi trừ tiền.',
          en: 'The task checks the idempotency key `job_id + scheduled_time` before charging.',
          ja: 'タスクが課金前に冪等キー `job_id + scheduled_time` を確認する。',
        },
        {
          vi: 'Tăng lease lên 5 phút để không bao giờ hết hạn.',
          en: 'Raise the lease to 5 minutes so it never expires.',
          ja: 'リースを5分に延ばして期限切れを起こさない。',
        },
        {
          vi: 'Reaper kill process của worker A.',
          en: 'The reaper kills worker A\'s process.',
          ja: 'reaperがワーカーAのプロセスを強制終了する。',
        },
        {
          vi: '`FOR UPDATE SKIP LOCKED` khóa run cho tới khi task xong.',
          en: '`FOR UPDATE SKIP LOCKED` locks the run until the task finishes.',
          ja: '`FOR UPDATE SKIP LOCKED` がタスク完了まで実行をロックする。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Scheduler chỉ hứa at-least-once; lease dài hơn chỉ giảm xác suất, còn reaper không chạm được vào worker khác. Chỉ task kiểm tra khóa mới biến lần chạy thứ hai thành vô hại.',
        en: 'The scheduler only promises at-least-once; a longer lease just lowers the odds, and the reaper cannot reach into another worker. Only the task checking the key makes the second run harmless.',
        ja: 'スケジューラが約束するのはat-least-onceだけ。リースを延ばしても確率が下がるだけで、reaperは他のワーカーに手を出せません。タスクがキーを確認して初めて2回目が無害になります。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // SD-28 — Lock Service + Config Store
  // ─────────────────────────────────────────────────────────────
  {
    id: 'lock-service',
    num: 28,
    moduleId: 'storage-ai',
    ext: 'png',
    tag: {
      vi: '50K CLIENT · KEEPALIVE 5K/s · 5 NODE · COMMIT P99 < 20 ms',
      en: '50K CLIENTS · 5K KEEPALIVES/s · 5 NODES · COMMIT P99 < 20 ms',
      ja: '5万クライアント · keepalive 5K/s · 5ノード · コミットP99 < 20 ms',
    },
    title: { vi: 'Dịch vụ khóa + Config Store', en: 'Lock Service + Config Store', ja: 'ロックサービス + 設定ストア' },
    caption: {
      vi: 'Một nhóm nhỏ node đồng thuận trên mọi thay đổi, để phần còn lại có thể tin vào câu trả lời.',
      en: 'A small group of nodes agrees on every change, so the rest can trust the answer.',
      ja: '少数のノードがすべての変更に合意するので、残りはその答えを信頼できます。',
    },
    idea: {
      vi: 'Năm node chạy Raft: leader sắp thứ tự mọi lần ghi và commit khi 3/5 node đã ghi log xuống đĩa. Lock là một key có lease 30 s, chỉ tạo được nếu `create_revision == 0`; revision trả về chính là fencing token. Mẹo cốt lõi: revision chỉ tăng, nên nó làm fencing token miễn phí — và store từ chối mọi token cũ.',
      en: 'Five nodes run Raft: the leader orders every write and commits once 3 of 5 nodes have the log entry on disk. A lock is a key with a 30 s lease, created only if `create_revision == 0`; the returned revision is the fencing token. The core trick: revisions only go up, so they double as fencing tokens for free — and the store refuses any older token.',
      ja: '5ノードがRaftを実行し、リーダーがすべての書き込みを順序付け、5台中3台がログをディスクに書いた時点でコミットします。ロックは30秒リース付きのキーで、`create_revision == 0` のときだけ作成でき、返るリビジョンがフェンシングトークンです。コアの手法：リビジョンは増える一方なので無料でフェンシングトークンになり、ストアは古いトークンを拒否します。',
    },
    points: [
      {
        title: { vi: 'Quorum: 5 node, 3 phiếu, chịu được 2 lỗi.', en: 'Quorum: 5 nodes, 3 votes, survive 2 failures.', ja: 'クォーラム：5ノード、3票、2台の故障に耐える。' },
        detail: {
          vi: '`(5 + 1) ÷ 2` = 3 node phải có entry trên đĩa trước khi commit. `5 − 3` = 2 node có thể chết mà vẫn chạy.',
          en: '`(5 + 1) ÷ 2` = 3 nodes must have the entry on disk before commit. `5 − 3` = 2 nodes can die and it keeps working.',
          ja: 'コミット前に `(5 + 1) ÷ 2` = 3ノードがエントリをディスクに持つ必要があります。`5 − 3` = 2ノードが落ちても動き続けます。',
        },
      },
      {
        title: { vi: 'Lock giúp nhanh, token giúp an toàn.', en: 'The lock helps speed; the token gives safety.', ja: 'ロックは速さ、トークンは安全性。' },
        detail: {
          vi: 'Revision tăng đơn điệu là fencing token. Store chỉ chấp nhận token ≥ token cao nhất nó từng thấy.',
          en: 'The monotonic revision is the fencing token. The store accepts only tokens ≥ the highest it has seen.',
          ja: '単調増加するリビジョンがフェンシングトークンです。ストアはこれまでの最大値以上のトークンだけを受け入れます。',
        },
      },
      {
        title: { vi: 'Watch prefix thay vì poll.', en: 'Watch a prefix instead of polling.', ja: 'ポーリングせずprefixをwatch。' },
        detail: {
          vi: 'Config client watch `/config/` từ một revision và nhận mỗi thay đổi như một event. Một thay đổi tỏa ra `50K × 1 KB` = 50 MB.',
          en: 'Config clients watch `/config/` from a revision and get each change as an event. One change fans out `50K × 1 KB` = 50 MB.',
          ja: '設定クライアントは `/config/` をあるリビジョンからwatchし、変更をイベントで受け取ります。1回の変更で `50K × 1 KB` = 50 MBが配信されます。',
        },
      },
    ],
    resources: [
      { title: 'etcd Documentation', source: 'etcd.io', url: 'https://etcd.io/docs/' },
      { title: 'How to do distributed locking', source: 'Martin Kleppmann', url: 'https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html' },
      { title: 'The Raft Consensus Algorithm', source: 'raft.github.io', url: 'https://raft.github.io/' },
    ],
    paper: 'The Chubby lock service for loosely-coupled distributed systems, Burrows (OSDI 2006)',
    paperUrl: 'https://www.usenix.org/legacy/event/osdi06/tech/burrows.html',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Dữ liệu nhỏ, đồng thuận mạnh',
          en: 'Small data, strong agreement',
          ja: '小さなデータ、強い合意',
        },
        body: [
          {
            vi: '50K client gửi keepalive mỗi 10 s → `50K ÷ 10` = **5K/s**. Năm node cần quorum `(5 + 1) ÷ 2` = **3 node** và chịu được `5 − 3` = **2 node** hỏng.',
            en: '50K clients send a keepalive every 10 s → `50K ÷ 10` = **5K/s**. Five nodes need a quorum of `(5 + 1) ÷ 2` = **3 nodes** and survive `5 − 3` = **2 node** failures.',
            ja: '5万クライアントが10秒ごとにkeepalive → `50K ÷ 10` = **5K/秒**。5ノードのクォーラムは `(5 + 1) ÷ 2` = **3ノード** で、`5 − 3` = **2ノード** の故障に耐えます。',
          },
          {
            vi: 'Toàn bộ dữ liệu `100K × 1 KB` = **100 MB** — nằm gọn trong RAM. Thứ tốn kém là fan-out: một thay đổi config gửi `50K × 1 KB` = **50 MB** ra ngoài.',
            en: 'All data is `100K × 1 KB` = **100 MB** — it fits in RAM. The expensive part is fan-out: one config change sends `50K × 1 KB` = **50 MB** out.',
            ja: '全データは `100K × 1 KB` = **100 MB**——RAMに収まります。高くつくのはファンアウトで、設定変更1回で `50K × 1 KB` = **50 MB** を送信します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Scale ở đây không phải là dung lượng', en: 'Scale here is not about size', ja: 'ここでのスケールは容量ではない' },
          body: {
            vi: 'Một Raft group duy nhất, không shard. Giới hạn là độ trễ commit (p99 < 20 ms) và số watcher, không phải số byte.',
            en: 'One Raft group, no sharding. The limits are commit latency (p99 < 20 ms) and watcher count, not bytes.',
            ja: 'Raftグループは1つでシャードなし。制約はバイト数ではなく、コミット遅延（p99 < 20 ms）とwatcher数です。',
          },
        },
      },
      {
        label: { vi: 'Lấy khóa', en: 'Lock path', ja: 'ロック取得' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Lấy lock, nhận revision 33, mang nó theo mọi lần ghi',
          en: 'Take the lock, get revision 33, carry it on every write',
          ja: 'ロックを取りリビジョン33を受け取り、すべての書き込みに添える',
        },
        body: [
          {
            vi: '**W1** A xin lock với lease 30 s: `PUT /lock/report value=worker-a lease=30s` chỉ khi `create_revision == 0`, và nhận **token 33**. **W2** Leader commit khi **3/5 node** đã ghi entry xuống đĩa.',
            en: '**W1** A asks for the lock with a 30 s lease: `PUT /lock/report value=worker-a lease=30s` only if `create_revision == 0`, and gets **token 33**. **W2** The leader commits once **3 of 5 nodes** have the entry on disk.',
            ja: '**W1** Aが30秒リースでロックを要求：`create_revision == 0` のときだけ `PUT /lock/report value=worker-a lease=30s` が成功し **トークン33** を得る。**W2** **5台中3台** がエントリをディスクに書いた時点でリーダーがコミットします。',
          },
          {
            vi: '**W3** A gửi token của nó kèm **mọi lần ghi** tới protected store. Mọi lần ghi đều đi qua một leader, nên có một thứ tự tuyến tính duy nhất cho cả cluster.',
            en: '**W3** A sends its token with **every write** to the protected store. All writes funnel through one leader, so the whole cluster shares a single linear order.',
            ja: '**W3** Aは保護対象ストアへの **すべての書き込み** にトークンを添えます。書き込みはすべて1つのリーダーを通るので、クラスタ全体で単一の線形な順序になります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Revision chỉ có tăng, nên nó kiêm luôn vai trò fencing token mà không tốn gì thêm.',
            en: 'The revision number only goes up, so it doubles as a fencing token for free.',
            ja: 'リビジョン番号は増える一方なので、追加コストなしでフェンシングトークンを兼ねます。',
          },
        },
      },
      {
        label: { vi: 'Chuyển giao', en: 'Takeover', ja: '引き継ぎ' },
        badge: { vi: 'R1 → R3', en: 'R1 → R3', ja: 'R1 → R3' },
        badgeTone: 'green',
        title: {
          vi: 'Lease hết, B nhận token 34, client config nghe event',
          en: 'The lease ends, B gets token 34, config clients hear events',
          ja: 'リース終了、Bがトークン34、設定クライアントはイベントを受信',
        },
        body: [
          {
            vi: '**R1** A im lặng và lease của nó hết hạn. B lấy được lock với **token 34**. **R2** Config client `WATCH /config/ from revision 1042` và nhận mỗi thay đổi như một event. **R3** B ghi với 34 — từ giờ store từ chối 33.',
            en: '**R1** A goes silent and its lease ends. B gets the lock with **token 34**. **R2** Config clients `WATCH /config/ from revision 1042` and get each change as an event. **R3** B writes with 34 — from now on the store refuses 33.',
            ja: '**R1** Aが沈黙しリースが切れる。Bが **トークン34** でロックを取得。**R2** 設定クライアントは `WATCH /config/ from revision 1042` で変更をイベントとして受け取る。**R3** Bが34で書き込み——以降ストアは33を拒否します。',
          },
          {
            vi: 'Store kiểm tra bằng `UPDATE jobs SET ..., token = 34 WHERE id = 7 AND token <= 34`. Bật nút **tình huống** để xem chuyện gì xảy ra khi store bỏ qua bước kiểm tra này.',
            en: 'The store checks with `UPDATE jobs SET ..., token = 34 WHERE id = 7 AND token <= 34`. Flip the **scenario** toggle to see what happens when the store skips this check.',
            ja: 'ストアは `UPDATE jobs SET ..., token = 34 WHERE id = 7 AND token <= 34` で確認します。**シナリオ** 切替で、ストアがこの確認を省いた場合を見られます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Watch từ một revision', en: 'Watch from a revision', ja: 'リビジョンからwatchする' },
          body: {
            vi: 'Client kết nối lại sẽ tiếp tục từ revision cuối nó thấy, nên không bỏ sót thay đổi nào.',
            en: 'A reconnecting client resumes from the last revision it saw, so it never misses a change.',
            ja: '再接続したクライアントは最後に見たリビジョンから再開するので、変更を取りこぼしません。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'A ngủ 40 s vì GC rồi tỉnh dậy, vẫn tưởng mình giữ lock',
          en: 'A sleeps 40 s in GC, wakes up, and still thinks it holds the lock',
          ja: 'AがGCで40秒止まり、目覚めてもロックを持っていると信じる',
        },
        body: [
          {
            vi: 'A dừng **40 s** vì garbage collection. Lease 30 s của nó hết, B nhận lock, rồi A tỉnh dậy và **vẫn tin mình giữ lock**.',
            en: 'A pauses for **40 s** in garbage collection. Its 30 s lease ends, B takes over, then A wakes up and **still believes it holds the lock**.',
            ja: 'Aがガベージコレクションで **40秒** 停止。30秒のリースが切れBが引き継いだ後、Aは目覚めても **まだロックを持っていると信じています**。',
          },
          {
            vi: 'A gửi một lần **ghi muộn với token 33** sau khi B đã ghi với 34. Nếu store không kiểm tra số, dữ liệu của B bị ghi đè bởi một chủ lock đã cũ.',
            en: 'A sends a **late write with token 33** after B already wrote with 34. If the store does not check the number, B\'s data is overwritten by a stale owner.',
            ja: 'Bが34で書き込んだ後、Aが **トークン33で遅れた書き込み** を送ります。ストアが番号を確認しなければ、Bのデータが古い所有者に上書きされます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Chỉ có lock là chưa đủ', en: 'A lock alone is not enough', ja: 'ロックだけでは不十分' },
          body: {
            vi: 'Dịch vụ khóa không thể với vào process của A. A không biết thời gian đã trôi qua — chỉ store mới chặn được nó.',
            en: 'The lock service cannot reach into A\'s process. A has no idea time passed — only the store can stop it.',
            ja: 'ロックサービスはAのプロセスに手を出せません。Aは時間が経ったことを知らず、止められるのはストアだけです。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Store từ chối mọi token thấp hơn token cao nhất đã thấy',
          en: 'The store rejects any token lower than the highest it has seen',
          ja: 'ストアは既知の最大値より小さいトークンをすべて拒否',
        },
        body: [
          {
            vi: 'Protected store ghi nhớ token cao nhất và **từ chối 33 < 34**. Lock giúp tránh việc làm trùng (tốc độ); **token mới mang lại an toàn**.',
            en: 'The protected store remembers the highest token and **rejects 33 < 34**. The lock avoids duplicate work (speed); **the token gives safety**.',
            ja: '保護対象ストアは最大トークンを記憶し **33 < 34 を拒否** します。ロックは重複作業を避ける（速さ）ためのもので、**安全性はトークンが与えます**。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *sao 5 node mà không phải 4 hay 6?* 4 node cần 3 phiếu và chỉ chịu được 1 lỗi — y như 3 node. 5 node chịu được 2. Thêm node chỉ làm mỗi commit chậm hơn.',
            en: 'Follow-up: *why 5 nodes and not 4 or 6?* 4 nodes need 3 votes and survive 1 failure, same as 3 nodes. 5 survive 2. More nodes only make each commit slower.',
            ja: '追加質問：*なぜ4や6ではなく5ノード？* 4ノードは3票が必要で耐えられる故障は1台——3ノードと同じ。5ノードなら2台に耐えます。ノードを増やすと各コミットが遅くなるだけです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: etcd / ZooKeeper · Khóa: không có, một Raft group · Ý tưởng: lease + fencing token.',
            en: 'Store: etcd / ZooKeeper · Key: none, one Raft group · Idea: leases + fencing tokens.',
            ja: 'ストア：etcd / ZooKeeper・キー：なし（Raftグループ1つ）・アイデア：リース + フェンシングトークン。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao chạy 5 node thay vì 4?',
        en: 'Why run 5 nodes instead of 4?',
        ja: 'なぜ4ノードではなく5ノードで運用するのですか？',
      },
      options: [
        {
          vi: 'Vì 4 node không thể bầu được leader.',
          en: 'Because 4 nodes cannot elect a leader.',
          ja: '4ノードではリーダーを選出できないため。',
        },
        {
          vi: 'Vì 4 node commit chậm hơn 5 node.',
          en: 'Because 4 nodes commit more slowly than 5.',
          ja: '4ノードは5ノードよりコミットが遅いため。',
        },
        {
          vi: 'Vì 4 node không đủ RAM cho 100 MB dữ liệu.',
          en: 'Because 4 nodes lack RAM for 100 MB of data.',
          ja: '4ノードでは100 MBのデータ用RAMが足りないため。',
        },
        {
          vi: 'Vì 4 node cần 3 phiếu và chỉ chịu được 1 lỗi như 3 node; 5 node chịu được 2.',
          en: 'Because 4 nodes need 3 votes and survive only 1 failure, like 3 nodes; 5 survive 2.',
          ja: '4ノードは3票が必要で3ノードと同じく1台の故障にしか耐えられないが、5ノードは2台に耐えるため。',
        },
      ],
      correctIndex: 3,
      explanation: {
        vi: 'Quorum là đa số tuyệt đối: 4 node cần 3, nên chỉ mất được 1. Node thứ 5 mới mua thêm một lần chịu lỗi; node thứ 6 lại không mua thêm gì mà còn làm commit chậm.',
        en: 'A quorum is a strict majority: 4 nodes need 3, so they can lose only 1. The 5th node buys one more failure; a 6th buys nothing and slows commits.',
        ja: 'クォーラムは過半数です。4ノードは3票が必要なので1台しか失えません。5台目で耐障害性が1つ増えますが、6台目は何も増やさずコミットを遅くします。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // SD-29 — LLM Inference Gateway
  // ─────────────────────────────────────────────────────────────
  {
    id: 'llm-gateway',
    num: 29,
    moduleId: 'storage-ai',
    ext: 'png',
    tag: {
      vi: '10M REQUEST/NGÀY · ĐỈNH 348/s · TOKEN ĐẦU P95 < 1 s',
      en: '10M REQUESTS/DAY · PEAK 348/s · FIRST TOKEN P95 < 1 s',
      ja: '1日1,000万リクエスト · ピーク348/s · 初トークンP95 < 1 s',
    },
    title: { vi: 'Gateway suy luận LLM', en: 'LLM Inference Gateway', ja: 'LLM推論ゲートウェイ' },
    caption: {
      vi: 'Giới hạn theo token, không theo request. Gửi prompt lặp lại tới đúng GPU còn nhớ nó.',
      en: 'Limit by tokens, not requests. Send repeat prompts to the GPU that remembers them.',
      ja: 'リクエスト数ではなくトークン数で制限する。繰り返しのプロンプトは、それを覚えているGPUへ送ります。',
    },
    idea: {
      vi: 'Gateway xác thực, giữ chỗ token trong token bucket theo từng key, trả lời FAQ từ semantic cache, rồi prefix router băm 1.024 token đầu của prompt để chọn pod GPU đã có KV cache của prefix đó. Mẹo cốt lõi: prefix affinity có lối thoát — dùng pod "ấm" trừ khi hàng đợi của nó quá dài, khi đó chọn pod rảnh nhất.',
      en: 'The gateway authenticates, reserves tokens from a per-key token bucket, answers FAQs from a semantic cache, then a prefix router hashes the first 1,024 prompt tokens to pick the GPU pod whose KV cache already holds that prefix. The core trick: prefix affinity with an escape — use the warm pod unless its queue is too long, then take the least busy one.',
      ja: 'ゲートウェイは認証し、キーごとのトークンバケットからトークンを予約し、FAQはセマンティックキャッシュで返し、プレフィックスルーターがプロンプト先頭1,024トークンをハッシュして、そのプレフィックスのKVキャッシュを持つGPU Podを選びます。コアの手法：逃げ道付きのプレフィックス親和性——キューが長すぎない限りウォームなPodを使い、長ければ最も空いているPodへ。',
    },
    points: [
      {
        title: { vi: 'Rate limit theo token.', en: 'Rate-limit in tokens.', ja: 'トークン単位でレート制限。' },
        detail: {
          vi: 'Giữ chỗ prompt + max output từ `tpm:{api_key}:{minute}`, cuối stream thì hoàn lại phần không dùng.',
          en: 'Reserve prompt + max output from `tpm:{api_key}:{minute}`, then refund what was unused at the end of the stream.',
          ja: '`tpm:{api_key}:{minute}` からプロンプト+最大出力を予約し、ストリーム終了時に未使用分を返却します。',
        },
      },
      {
        title: { vi: 'KV cache là tài nguyên khan hiếm.', en: 'KV cache is the scarce resource.', ja: 'KVキャッシュが希少資源。' },
        detail: {
          vi: '~328 KB mỗi token; một system prompt 10K token chiếm ~3,3 GB bộ nhớ GPU. Đừng tính lại nó ở mọi pod.',
          en: '~328 KB per token; a 10K-token system prompt takes ~3.3 GB of GPU memory. Do not recompute it on every pod.',
          ja: '1トークン約328 KB。1万トークンのシステムプロンプトはGPUメモリ約3.3 GBを占めます。全Podで再計算してはいけません。',
        },
      },
      {
        title: { vi: 'Phần cố định đặt trước, câu hỏi đặt sau.', en: 'Fixed text first, user words last.', ja: '固定テキストを先に、ユーザーの言葉は最後に。' },
        detail: {
          vi: 'System, tools, docs đứng đầu prompt để prefix khớp. Một thay đổi sớm làm vỡ cả chuỗi khớp.',
          en: 'Put system, tools and docs at the start so prefixes match. One early change breaks the match.',
          ja: 'system・tools・docsを先頭に置けばプレフィックスが一致します。前方の1か所の変更で一致が崩れます。',
        },
      },
    ],
    resources: [
      { title: 'vLLM Documentation', source: 'vLLM', url: 'https://docs.vllm.ai/' },
      { title: 'SGLang', source: 'GitHub · sgl-project', url: 'https://github.com/sgl-project/sglang' },
      { title: 'Server-sent events', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events' },
    ],
    paper: 'Efficient Memory Management for Large Language Model Serving with PagedAttention, Kwon et al. (SOSP 2023)',
    paperUrl: 'https://arxiv.org/abs/2309.06180',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'Đếm token, đừng đếm request',
          en: 'Count tokens, not requests',
          ja: 'リクエストではなくトークンを数える',
        },
        body: [
          {
            vi: '10M request/ngày ÷ 86.400 ≈ **116/s**, đỉnh ×3 là **348/s**. Mỗi câu trả lời ~500 token → `348 × 500` = **174K token/s**; mỗi replica làm 5K token/s nên cần **35 replica**.',
            en: '10M requests/day ÷ 86,400 ≈ **116/s**, and a 3× peak is **348/s**. At ~500 output tokens each → `348 × 500` = **174K tokens/s**; at 5K tokens/s per replica you need **35 replicas**.',
            ja: '1日1,000万リクエスト ÷ 86,400 ≈ **116/秒**、ピーク3倍で **348/秒**。出力約500トークン → `348 × 500` = **174Kトークン/秒**。1レプリカ5Kトークン/秒なので **35レプリカ** が必要です。',
          },
          {
            vi: 'KV cache mỗi token = `2 × 80 × 8 × 128 × 2 B` ≈ **328 KB** (80 layer, 8 KV head, 128 chiều, 16-bit). Bộ nhớ GPU, không phải compute, mới là giới hạn thật.',
            en: 'KV cache per token = `2 × 80 × 8 × 128 × 2 B` ≈ **328 KB** (80 layers, 8 KV heads, 128 dims, 16-bit). GPU memory, not compute, is the real limit.',
            ja: '1トークンのKVキャッシュ = `2 × 80 × 8 × 128 × 2 B` ≈ **328 KB**（80層、KVヘッド8、128次元、16ビット）。本当の制約は計算ではなくGPUメモリです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Request là sai đơn vị', en: 'Requests are the wrong unit', ja: 'リクエストは誤った単位' },
          body: {
            vi: 'Một request có thể là 50 token hoặc 50K token. Giới hạn theo request sẽ để một key nuốt hết GPU.',
            en: 'One request can be 50 tokens or 50K. Limiting by requests lets one key swallow the GPUs.',
            ja: '1リクエストは50トークンかもしれず5万トークンかもしれません。リクエスト数で制限すると1つのキーがGPUを独占します。',
          },
        },
      },
      {
        label: { vi: 'Request', en: 'Request path', ja: 'リクエスト' },
        badge: { vi: 'Q1 → Q4', en: 'Q1 → Q4', ja: 'Q1 → Q4' },
        badgeTone: 'blue',
        title: {
          vi: 'Giữ chỗ token, thử cache, rồi băm prefix để chọn pod',
          en: 'Reserve tokens, try the cache, then hash the prefix to pick a pod',
          ja: 'トークンを予約し、キャッシュを試し、プレフィックスをハッシュしてPodを選ぶ',
        },
        body: [
          {
            vi: '**Q1** Client mở stream `POST /v1/chat {stream: true}`. **Q2** Giữ chỗ prompt + max output token trong bucket của key. **Q3** Câu hỏi giống lần trước? Trả câu trả lời đã lưu, không dùng GPU. **Q4** Băm `hash(1.024 token đầu)` và chọn pod đã cache prefix đó.',
            en: '**Q1** The client opens a stream `POST /v1/chat {stream: true}`. **Q2** Reserve prompt + max output tokens from the key\'s bucket. **Q3** Same question as before? Return the saved answer, no GPU. **Q4** Compute `hash(first 1,024 tokens)` and pick the pod that has it cached.',
            ja: '**Q1** クライアントが `POST /v1/chat {stream: true}` でストリームを開く。**Q2** キーのバケットからプロンプト+最大出力トークンを予約。**Q3** 以前と同じ質問？保存済みの回答を返しGPUは使わない。**Q4** `hash(先頭1,024トークン)` を計算し、それをキャッシュ済みのPodを選びます。',
          },
          {
            vi: 'Request 1 và 2 có chung `sys, sys, doc, doc`, chỉ khác câu hỏi cuối. Các block chung đã nằm trong bộ nhớ GPU, nên pod **bỏ qua prefill** cho chúng.',
            en: 'Requests 1 and 2 share `sys, sys, doc, doc` and differ only in the final question. The shared blocks are already in GPU memory, so the pod **skips their prefill**.',
            ja: 'リクエスト1と2は `sys, sys, doc, doc` を共有し、最後の質問だけが違います。共有ブロックはすでにGPUメモリにあるので、Podはその **prefillを省略** します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Prefix affinity có lối thoát: dùng pod ấm trừ khi hàng đợi của nó quá dài, khi đó lấy pod rảnh nhất.',
            en: 'Prefix affinity with an escape: use the warm pod unless its queue is too long, then take the least busy one.',
            ja: '逃げ道付きのプレフィックス親和性：キューが長すぎない限りウォームなPodを使い、長ければ最も空いているPodへ。',
          },
        },
      },
      {
        label: { vi: 'Stream', en: 'Stream path', ja: 'ストリーム' },
        badge: { vi: 'S1 → S3', en: 'S1 → S3', ja: 'S1 → S3' },
        badgeTone: 'green',
        title: {
          vi: 'Dùng lại KV, decode theo batch, stream qua SSE',
          en: 'Reuse KV, decode in a batch, stream over SSE',
          ja: 'KVを再利用し、バッチでデコードし、SSEで配信',
        },
        body: [
          {
            vi: '**S1** Pod dùng lại KV đã cache, rồi decode trong một batch dùng chung. **S2** Token được stream về ngay khi sinh ra, qua SSE. **S3** Kết thúc thì hoàn lại token chưa dùng và ghi usage `(tokens_in, tokens_cached, tokens_out)`.',
            en: '**S1** The pod reuses the cached KV, then decodes in a shared batch. **S2** Tokens stream back as they are made, over SSE. **S3** At the end, refund unused tokens and record usage `(tokens_in, tokens_cached, tokens_out)`.',
            ja: '**S1** PodはキャッシュされたKVを再利用し、共有バッチでデコード。**S2** トークンは生成され次第SSEで返る。**S3** 最後に未使用トークンを返却し、usage `(tokens_in, tokens_cached, tokens_out)` を記録します。',
          },
          {
            vi: 'Cùng prefix mà định tuyến ngẫu nhiên → **cold**; cùng prefix mà định tuyến theo hash → **warm**. Bật nút **tình huống** để xem round robin.',
            en: 'Same prefix with random routing → **cold**; same prefix with hash routing → **warm**. Flip the **scenario** toggle to see round robin.',
            ja: '同じプレフィックスでもランダムルーティングなら **cold**、ハッシュルーティングなら **warm**。**シナリオ** 切替でラウンドロビンを確認できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Ghi riêng token đã cache', en: 'Record cached tokens separately', ja: 'キャッシュ済みトークンを別記録' },
          body: {
            vi: '`tokens_cached` cho biết affinity có hiệu quả không — và cho phép tính giá rẻ hơn cho phần prefix dùng lại.',
            en: '`tokens_cached` tells you whether affinity works — and lets you bill reused prefixes at a lower price.',
            ja: '`tokens_cached` で親和性が効いているか分かり、再利用されたプレフィックスを安く課金することもできます。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: 'Round robin bắt mọi pod tính lại cùng một prompt 10K token',
          en: 'Round robin makes every pod recompute the same 10K-token prompt',
          ja: 'ラウンドロビンで全Podが同じ1万トークンのプロンプトを再計算',
        },
        body: [
          {
            vi: 'Round robin gửi cùng một **system prompt 10K token** tới mọi pod. Pod nào cũng phải **tính lại** từ đầu, và KV của nó chiếm ~3,3 GB ở mỗi pod.',
            en: 'Round robin sends the same **10K-token system prompt** to every pod. Each one **computes it again**, and its KV takes ~3.3 GB on every pod.',
            ja: 'ラウンドロビンは同じ **1万トークンのシステムプロンプト** を全Podへ送ります。各Podが **再計算** し、そのKVが各Podで約3.3 GBを占めます。',
          },
          {
            vi: 'Bộ nhớ KV đầy, và **prompt dài chặn prompt ngắn** trong cùng batch. Thời gian ra token đầu vượt mục tiêu P95 < 1 s.',
            en: 'KV memory fills up, and **long prompts block short ones** in the same batch. Time to first token blows past the P95 < 1 s target.',
            ja: 'KVメモリが埋まり、同じバッチ内で **長いプロンプトが短いものを塞ぎます**。初トークンまでの時間がP95 < 1 sの目標を超えます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'GPU % nói dối', en: 'GPU % lies', ja: 'GPU使用率は嘘をつく' },
          body: {
            vi: 'GPU có thể báo bận 100% chỉ vì đang prefill trùng lặp. Bộ nhớ KV và độ dài hàng đợi mới là tín hiệu thật.',
            en: 'A GPU can show 100% busy doing duplicate prefill. KV memory and queue length are the real signals.',
            ja: 'GPUは重複したprefillで100%使用中と表示され得ます。本当の指標はKVメモリとキュー長です。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'Định tuyến theo hash prefix, theo dõi bộ nhớ KV, xả tải khi đầy',
          en: 'Route by prefix hash, watch KV memory, shed when full',
          ja: 'プレフィックスハッシュでルーティング、KVメモリを監視、満杯なら負荷を逃がす',
        },
        body: [
          {
            vi: 'Định tuyến theo **hash prefix**. Theo dõi **bộ nhớ KV và độ dài hàng đợi**, không phải GPU %. Khi đầy, xếp hàng một chút, rồi **shed** hoặc chuyển sang **backup model** của nhà cung cấp khác.',
            en: 'Route by **prefix hash**. Watch **KV memory and queue length**, not GPU %. When full, queue briefly, then **shed** or fall back to a **backup model** at another provider.',
            ja: '**プレフィックスハッシュ** でルーティング。GPU使用率ではなく **KVメモリとキュー長** を監視。満杯なら少しだけ待たせ、その後 **shed** するか別プロバイダーの **バックアップモデル** へ。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *khi nào semantic cache không an toàn?* Khi câu trả lời phụ thuộc vào người dùng, thời gian hay dữ liệu riêng tư. Đặt khóa theo tenant, ngưỡng khớp nghiêm ngặt, và bỏ qua chat cá nhân.',
            en: 'Follow-up: *when is a semantic cache unsafe?* When answers depend on the user, the time or private data. Key it by tenant, set a strict match score, and skip personal chats.',
            ja: '追加質問：*セマンティックキャッシュが危険なのはいつ？* 回答がユーザー・時刻・プライベートデータに依存するとき。テナントをキーにし、一致スコアを厳しくし、個人的なチャットは対象外にします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: Redis + bộ nhớ GPU · Khóa: `hash(prompt prefix)` · Ý tưởng: KV-cache affinity.',
            en: 'Store: Redis + GPU memory · Key: `hash(prompt prefix)` · Idea: KV-cache affinity.',
            ja: 'ストア：Redis + GPUメモリ・キー：`hash(prompt prefix)`・アイデア：KVキャッシュ親和性。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao gateway định tuyến theo hash của prefix prompt thay vì round robin?',
        en: 'Why does the gateway route by a hash of the prompt prefix instead of round robin?',
        ja: 'なぜゲートウェイはラウンドロビンではなくプロンプトプレフィックスのハッシュでルーティングするのですか？',
      },
      options: [
        {
          vi: 'Để GPU % đều nhau giữa các pod.',
          en: 'To keep GPU % even across pods.',
          ja: 'Pod間でGPU使用率を均等にするため。',
        },
        {
          vi: 'Để prefix lặp lại rơi vào pod có sẵn KV cache của nó, bỏ qua prefill.',
          en: 'So repeated prefixes land on the pod whose KV cache already holds them, skipping prefill.',
          ja: '繰り返されるプレフィックスを、そのKVキャッシュを持つPodへ送り、prefillを省くため。',
        },
        {
          vi: 'Để rate limit được tính theo request.',
          en: 'So rate limits can be counted per request.',
          ja: 'レート制限をリクエスト単位で数えられるようにするため。',
        },
        {
          vi: 'Để không cần SSE nữa.',
          en: 'So SSE is no longer needed.',
          ja: 'SSEが不要になるため。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Prefill một prompt dài là phần đắt nhất. Cùng prefix về cùng pod thì KV đã nằm sẵn trong bộ nhớ; lối thoát (pod rảnh nhất khi hàng đợi quá dài) ngăn một pod bị quá tải.',
        en: 'Prefilling a long prompt is the expensive part. Sending the same prefix to the same pod means its KV is already in memory; the escape (least busy pod when the queue is too long) keeps one pod from melting.',
        ja: '長いプロンプトのprefillが最も高コストです。同じプレフィックスを同じPodへ送ればKVはすでにメモリにあり、逃げ道（キューが長ければ最も空いたPod）で1台への集中を防ぎます。',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // SD-30 — Production RAG Platform
  // ─────────────────────────────────────────────────────────────
  {
    id: 'rag-platform',
    num: 30,
    moduleId: 'storage-ai',
    ext: 'png',
    tag: {
      vi: '10M TÀI LIỆU · ĐỈNH 348/s · RETRIEVAL P95 < 300 ms',
      en: '10M DOCS · PEAK 348/s · RETRIEVAL P95 < 300 ms',
      ja: '1,000万文書 · ピーク348/s · 検索P95 < 300 ms',
    },
    title: { vi: 'Nền tảng RAG production', en: 'Production RAG Platform', ja: '本番RAGプラットフォーム' },
    caption: {
      vi: 'Truy xuất rộng bằng hai phương pháp, rerank thật gắt, và chỉ đưa cho model năm chunk tốt.',
      en: 'Retrieve wide with two methods, rerank hard, and give the model only five good chunks.',
      ja: '2つの手法で広く検索し、厳しくリランクし、モデルには良質な5チャンクだけを渡します。',
    },
    idea: {
      vi: 'Đường index: tài liệu đổi → queue → cắt theo heading ~500 token → embed theo batch → ghi vào cả HNSW và BM25 kèm ACL. Đường hỏi: nạp group của user, vector + BM25 lấy 100, gộp bằng RRF, cross-encoder rerank còn 5, LLM trả lời và trích dẫn. Mẹo cốt lõi: vector bỏ sót mã số và tên riêng, BM25 bỏ sót từ đồng nghĩa — gộp theo thứ hạng, không theo điểm, nên không cần tinh chỉnh.',
      en: 'Index path: a doc changes → queue → split by heading into ~500-token chunks → batch embed → write both HNSW and BM25 with the ACL. Ask path: load the user\'s groups, vectors + BM25 take 100, merge with RRF, a cross-encoder reranks to 5, the LLM answers with citations. The core trick: vectors miss part numbers and names, BM25 misses synonyms — merging ranks, not scores, needs no tuning.',
      ja: 'インデックス経路：文書変更 → キュー → 見出しで約500トークンに分割 → バッチで埋め込み → ACL付きでHNSWとBM25の両方に書き込み。質問経路：ユーザーのグループを読み込み、ベクトル+BM25で100件取得、RRFで統合、cross-encoderで5件にリランク、LLMが引用付きで回答。コアの手法：ベクトルは型番や名前を逃し、BM25は同義語を逃す——スコアでなく順位で統合すれば調整は不要です。',
    },
    points: [
      {
        title: { vi: 'Hai retriever bù điểm mù cho nhau.', en: 'Two retrievers cover each other\'s blind spots.', ja: '2つの検索器が互いの死角を補う。' },
        detail: {
          vi: 'Vector tìm theo nghĩa, BM25 tìm theo từ chính xác. Lấy rộng 100 ứng viên rồi mới lọc.',
          en: 'Vectors find meaning, BM25 finds exact words. Retrieve a wide 100 candidates before narrowing.',
          ja: 'ベクトルは意味を、BM25は正確な語を見つけます。まず100件を広く取ってから絞ります。',
        },
      },
      {
        title: { vi: 'RRF: gộp thứ hạng, không gộp điểm.', en: 'RRF: merge ranks, not scores.', ja: 'RRF：スコアでなく順位を統合。' },
        detail: {
          vi: '`score = Σ 1 / (60 + rank)`. Tài liệu có mặt ở cả hai danh sách (d2 0,0325, d7 0,0323) thắng mọi kết quả chỉ ở một danh sách.',
          en: '`score = Σ 1 / (60 + rank)`. Docs on both lists (d2 0.0325, d7 0.0323) beat any one-list hit.',
          ja: '`score = Σ 1 / (60 + rank)`。両方のリストにある文書（d2 0.0325、d7 0.0323）が片方だけのヒットに勝ちます。',
        },
      },
      {
        title: { vi: 'Bộ nhớ là giới hạn, không phải QPS.', en: 'Memory is the limit, not QPS.', ja: '制約はQPSではなくメモリ。' },
        detail: {
          vi: '100M vector float32 = 307 GB; int8 còn 76,8 GB. Shard theo tenant để bộ lọc quyền truy cập rẻ.',
          en: '100M float32 vectors = 307 GB; int8 brings it to 76.8 GB. Shard by tenant so access filters stay cheap.',
          ja: '1億のfloat32ベクトル = 307 GB、int8で76.8 GBに。テナントでシャードしてアクセスフィルタを安く保ちます。',
        },
      },
    ],
    resources: [
      { title: 'pgvector', source: 'GitHub · pgvector', url: 'https://github.com/pgvector/pgvector' },
      { title: 'Okapi BM25', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Okapi_BM25' },
      { title: 'HNSW: Efficient and robust approximate nearest neighbor search', source: 'arXiv · Malkov & Yashunin', url: 'https://arxiv.org/abs/1603.09320' },
    ],
    paper: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis et al. (NeurIPS 2020)',
    paperUrl: 'https://arxiv.org/abs/2005.11401',
    steps: [
      {
        label: { vi: 'Yêu cầu', en: 'Requirements', ja: '要件' },
        badge: { vi: 'CAPACITY', en: 'CAPACITY', ja: '容量計算' },
        badgeTone: 'sand',
        title: {
          vi: 'QPS thấp, nhưng vector thì khổng lồ',
          en: 'Low QPS, but enormous vectors',
          ja: 'QPSは低いが、ベクトルは巨大',
        },
        body: [
          {
            vi: '10M tài liệu × 10 chunk = **100M vector**. Mỗi vector 768 float × 4 B → `100M × 768 × 4 B` ≈ **307 GB** dữ liệu thô.',
            en: '10M docs × 10 chunks = **100M vectors**. Each is 768 floats × 4 B → `100M × 768 × 4 B` ≈ **307 GB** raw.',
            ja: '1,000万文書 × 10チャンク = **1億ベクトル**。各768 float × 4 B → `100M × 768 × 4 B` ≈ 生データ **307 GB**。',
          },
          {
            vi: 'Lưu lượng hỏi chỉ `10M ÷ 86.400` ≈ **116/s**, đỉnh **348/s**. Truy vấn không khó; giữ 307 GB vector trong RAM để tìm nhanh mới khó.',
            en: 'Query traffic is only `10M ÷ 86,400` ≈ **116/s**, peaking at **348/s**. Queries are not the hard part; keeping 307 GB of vectors in RAM for fast search is.',
            ja: '質問トラフィックは `10M ÷ 86,400` ≈ **116/秒**、ピーク **348/秒** にすぎません。難しいのはクエリではなく、高速検索のために307 GBのベクトルをRAMに置くことです。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Hỏi "nó nằm ở đâu?"', en: 'Ask "where does it live?"', ja: '「どこに置くか？」を問う' },
          body: {
            vi: 'Với RAG, con số quyết định kiến trúc là dung lượng vector trong RAM, không phải request/giây.',
            en: 'For RAG, the number that shapes the architecture is vector bytes in RAM, not requests per second.',
            ja: 'RAGでアーキテクチャを決める数字は、秒間リクエスト数ではなくRAM上のベクトルのバイト数です。',
          },
        },
      },
      {
        label: { vi: 'Index', en: 'Index path', ja: 'インデックス' },
        badge: { vi: 'W1 → W3', en: 'W1 → W3', ja: 'W1 → W3' },
        badgeTone: 'blue',
        title: {
          vi: 'Cắt theo heading, embed theo batch, ghi cả hai index kèm ACL',
          en: 'Split by heading, embed in batches, write both indexes with the ACL',
          ja: '見出しで分割し、バッチで埋め込み、ACL付きで両インデックスに書く',
        },
        body: [
          {
            vi: '**W1** Một tài liệu thay đổi và ID của nó vào change queue. **W2** Parse, cắt theo heading, mỗi chunk khoảng 500 token. **W3** Embed từng chunk (batch trên GPU) và ghi vào **cả hai index** kèm access list của nó.',
            en: '**W1** A document changes and its ID goes on the change queue. **W2** Parse it, split by heading, keep about 500 tokens each. **W3** Embed each chunk (batched on GPU) and write **both indexes** with its access list.',
            ja: '**W1** 文書が変わり、そのIDが変更キューに入る。**W2** パースして見出しで分割し、各約500トークンに。**W3** 各チャンクを（GPUでバッチ）埋め込み、アクセスリスト付きで **両方のインデックス** に書き込みます。',
          },
          {
            vi: 'Bảng `chunks(chunk_id, doc_id, tenant_id, text, heading, acl[], embed_model, doc_version)`; HNSW đặt `M=16`, `ef_construction=200`, `ef_search=100`.',
            en: 'Table `chunks(chunk_id, doc_id, tenant_id, text, heading, acl[], embed_model, doc_version)`; HNSW uses `M=16`, `ef_construction=200`, `ef_search=100`.',
            ja: 'テーブル `chunks(chunk_id, doc_id, tenant_id, text, heading, acl[], embed_model, doc_version)`。HNSWは `M=16`、`ef_construction=200`、`ef_search=100` です。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Lưu embed_model + doc_version', en: 'Store embed_model + doc_version', ja: 'embed_modelとdoc_versionを保存' },
          body: {
            vi: 'Đổi model embedding hay sửa tài liệu thì bạn biết chính xác chunk nào phải embed lại hoặc xóa đi.',
            en: 'When you switch embedding models or a doc changes, you know exactly which chunks to re-embed or drop.',
            ja: '埋め込みモデルの変更や文書の更新時に、どのチャンクを再埋め込み・削除すべきか正確に分かります。',
          },
        },
      },
      {
        label: { vi: 'Hỏi đáp', en: 'Ask path', ja: '質問' },
        badge: { vi: 'R1 → R4', en: 'R1 → R4', ja: 'R1 → R4' },
        badgeTone: 'green',
        title: {
          vi: 'Lấy rộng 100, gộp bằng RRF, rerank còn 5',
          en: 'Retrieve 100 wide, merge with RRF, rerank to 5',
          ja: '100件を広く取り、RRFで統合し、5件にリランク',
        },
        body: [
          {
            vi: '**R1** User hỏi; API nạp group của họ trước. **R2** Vector tìm nghĩa, BM25 tìm từ chính xác — lấy 100, lọc `tenant_id = :t AND acl && :groups`. **R3** Cross-encoder đọc từng cặp (câu hỏi, chunk) và giữ 5 cái tốt nhất. **R4** Model trả lời từ 5 chunk đó và trích dẫn chúng.',
            en: '**R1** The user asks; the API loads their groups first. **R2** Vectors find meaning, BM25 finds exact words — take 100, filtered by `tenant_id = :t AND acl && :groups`. **R3** A cross-encoder reads each (question, chunk) pair and keeps the best 5. **R4** The model answers from those 5 chunks and cites them.',
            ja: '**R1** ユーザーが質問し、APIはまずそのグループを読み込む。**R2** ベクトルは意味を、BM25は正確な語を見つける——`tenant_id = :t AND acl && :groups` で絞って100件。**R3** cross-encoderが（質問, チャンク）の各ペアを読み上位5件を残す。**R4** モデルはその5チャンクから回答し引用します。',
          },
          {
            vi: 'Ví dụ: BM25 cho d7, d2, d9; vector cho d2, d5, d7. RRF ra **d2 = 0,0325**, **d7 = 0,0323**, d5 = 0,0161 — tài liệu có mặt ở cả hai danh sách thắng. Bật nút **tình huống** để xem vector thô + bộ lọc chặt.',
            en: 'Example: BM25 gives d7, d2, d9; vectors give d2, d5, d7. RRF yields **d2 = 0.0325**, **d7 = 0.0323**, d5 = 0.0161 — docs on both lists win. Flip the **scenario** toggle to see raw vectors + strict filters.',
            ja: '例：BM25はd7, d2, d9、ベクトルはd2, d5, d7。RRFで **d2 = 0.0325**、**d7 = 0.0323**、d5 = 0.0161——両方のリストにある文書が勝ちます。**シナリオ** 切替で生ベクトル+厳しいフィルタを確認できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mẹo scale cốt lõi', en: 'Core scaling trick', ja: 'コアのスケール手法' },
          body: {
            vi: 'Vector bỏ sót mã linh kiện và tên riêng. BM25 bỏ sót từ đồng nghĩa. Gộp theo thứ hạng, không theo điểm, nên không cần tinh chỉnh.',
            en: 'Vectors miss part numbers and names. BM25 misses synonyms. Merging ranks, not scores, needs no tuning.',
            ja: 'ベクトルは型番や名前を逃し、BM25は同義語を逃します。スコアでなく順位で統合するので調整は不要です。',
          },
        },
      },
      {
        label: { vi: 'Điểm nghẽn', en: 'Bottleneck', ja: 'ボトルネック' },
        badge: { vi: 'NƠI GÃY', en: 'WHERE IT BREAKS', ja: '破綻点' },
        badgeTone: 'red',
        title: {
          vi: '307 GB vector thô phải nằm trong RAM, và bộ lọc quyền làm đói HNSW',
          en: '307 GB of raw vectors must sit in RAM, and access filters starve HNSW',
          ja: '307 GBの生ベクトルをRAMに置く必要があり、アクセスフィルタがHNSWを飢えさせる',
        },
        body: [
          {
            vi: '**307 GB** vector thô phải nằm trong RAM để tìm nhanh — đó là rất nhiều máy chỉ để giữ một index.',
            en: '**307 GB** of raw vectors must sit in RAM for fast search — that is a lot of machines just to hold one index.',
            ja: '高速検索には **307 GB** の生ベクトルをRAMに置く必要があり、1つのインデックスを保持するだけで多くのマシンが要ります。',
          },
          {
            vi: 'Bộ lọc quyền truy cập chặt còn để lại cho HNSW **quá ít hàng xóm hợp lệ**: đồ thị dẫn tới các chunk user không được xem, recall rơi mạnh.',
            en: 'Strict access filters also leave HNSW with **too few good neighbors**: the graph leads to chunks the user may not see, and recall collapses.',
            ja: '厳しいアクセスフィルタにより、HNSWには **有効な近傍が少なすぎる** 状態になります。グラフはユーザーが見られないチャンクへ導き、再現率が崩れます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Lọc sau khi tìm = mất kết quả', en: 'Filtering after search loses results', ja: '検索後のフィルタは結果を失う' },
          body: {
            vi: 'Nếu phần lớn top-100 bị ACL loại, bạn chỉ còn vài chunk yếu để rerank — model trả lời từ dữ liệu kém.',
            en: 'If most of the top 100 are removed by the ACL, you rerank a handful of weak chunks — and the model answers from poor data.',
            ja: '上位100件の大半がACLで除外されると、わずかな弱いチャンクをリランクすることになり、モデルは質の低いデータから回答します。',
          },
        },
      },
      {
        label: { vi: 'Cách scale', en: 'Scale fix', ja: 'スケール策' },
        badge: { vi: 'SCALE FIX', en: 'SCALE FIX', ja: 'SCALE FIX' },
        badgeTone: 'green',
        title: {
          vi: 'int8 trong RAM + chấm lại bằng float + shard theo tenant',
          en: 'int8 in RAM + full-float rescoring + shard by tenant',
          ja: 'RAMにint8 + フル精度で再スコア + テナントでシャード',
        },
        body: [
          {
            vi: 'Giữ **vector int8** trong RAM (`307 GB ÷ 4` = **76,8 GB**) và **chấm điểm lại** top hit bằng float đầy đủ. **Shard theo tenant** để bộ lọc luôn rẻ và hàng xóm trong đồ thị đều hợp lệ.',
            en: 'Keep **int8 vectors** in RAM (`307 GB ÷ 4` = **76.8 GB**) and **rescore** the top hits with full floats. **Shard by tenant** so filters stay cheap and graph neighbors are valid.',
            ja: '**int8ベクトル** をRAMに置き（`307 GB ÷ 4` = **76.8 GB**）、上位ヒットをフル精度で **再スコア** します。**テナントでシャード** すればフィルタは安く、グラフの近傍も有効なままです。',
          },
          {
            vi: 'Câu hỏi nối tiếp: *làm sao biết nó chạy đúng?* Giữ **200 câu hỏi thật** với chunk nguồn đã biết. Theo dõi recall@100, rồi recall@5, rồi câu trả lời có được nguồn chứng minh không.',
            en: 'Follow-up: *how do you know it works?* Keep **200 real questions** with known source chunks. Track recall@100, then recall@5, then whether the answer is supported.',
            ja: '追加質問：*うまく動いているとどう分かる？* 出典チャンクが分かっている **実際の質問200件** を保持し、recall@100、次にrecall@5、最後に回答が裏付けられているかを追跡します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nói trong 10 giây', en: 'Say it in 10 seconds', ja: '10秒で言う' },
          body: {
            vi: 'Lưu: pgvector / vector DB + BM25 · Khóa: `tenant_id` · Ý tưởng: hybrid search + rerank.',
            en: 'Store: pgvector / vector DB + BM25 · Key: `tenant_id` · Idea: hybrid search + rerank.',
            ja: 'ストア：pgvector / ベクトルDB + BM25・キー：`tenant_id`・アイデア：ハイブリッド検索 + リランク。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao nền tảng gộp kết quả BM25 và vector bằng thứ hạng (RRF) thay vì cộng điểm?',
        en: 'Why does the platform merge BM25 and vector results by rank (RRF) instead of adding scores?',
        ja: 'なぜBM25とベクトルの結果をスコアの加算ではなく順位（RRF）で統合するのですか？',
      },
      options: [
        {
          vi: 'Vì điểm BM25 tính nhanh hơn điểm cosine.',
          en: 'Because BM25 scores are faster to compute than cosine scores.',
          ja: 'BM25スコアの方がコサインスコアより速く計算できるため。',
        },
        {
          vi: 'Vì vector luôn chính xác hơn BM25.',
          en: 'Because vectors are always more accurate than BM25.',
          ja: 'ベクトルの方が常にBM25より正確なため。',
        },
        {
          vi: 'Vì hai loại điểm khác thang đo; thứ hạng không cần tinh chỉnh và tài liệu ở cả hai danh sách sẽ thắng.',
          en: 'Because the two scores live on different scales; ranks need no tuning, and docs on both lists win.',
          ja: '2種類のスコアは尺度が異なり、順位なら調整不要で、両方のリストにある文書が勝つため。',
        },
        {
          vi: 'Vì reranker chỉ đọc được thứ hạng.',
          en: 'Because the reranker can only read ranks.',
          ja: 'リランカーは順位しか読めないため。',
        },
      ],
      correctIndex: 2,
      explanation: {
        vi: 'Điểm BM25 không giới hạn, còn cosine nằm trong [-1, 1], nên cộng thẳng cần trọng số phải tinh chỉnh. `1 / (60 + rank)` bỏ qua thang đo và thưởng cho sự đồng thuận giữa hai retriever.',
        en: 'BM25 scores are unbounded while cosine sits in [-1, 1], so adding them needs hand-tuned weights. `1 / (60 + rank)` ignores scale and rewards agreement between the two retrievers.',
        ja: 'BM25スコアは上限がなく、コサインは[-1, 1]なので、そのまま足すには重みの調整が必要です。`1 / (60 + rank)` は尺度を無視し、2つの検索器の一致を評価します。',
      },
    },
  },
];
