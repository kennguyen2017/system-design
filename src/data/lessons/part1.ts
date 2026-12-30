import type { LessonData } from '../../types';

export const LESSONS_PART1: LessonData[] = [
  {
    id: 'agent-swarms',
    num: 1,
    moduleId: 'multi-agent',
    ext: 'jpg',
    tag: {
      vi: 'CHIA NHÁNH / GỘP LẠI',
      en: 'FAN-OUT / FAN-IN',
      ja: 'ファンアウト / ファンイン',
    },
    title: {
      vi: 'Bầy agent',
      en: 'Agent Swarms',
      ja: 'エージェント・スウォーム',
    },
    caption: {
      vi: 'Các worker nhận việc từ một bảng chung, và bước phân xử giải quyết xung đột trước khi gộp kết quả.',
      en: 'Workers claim tasks from one board, and arbitration settles conflicts before the result is merged.',
      ja: 'ワーカーは共有ボードからタスクを取得し、結果統合の前に調停ステップで衝突を解決します。',
    },
    idea: {
      vi: 'Một bầy agent (agent swarm) chạy song song nhiều agent chuyên biệt dưới sự điều phối của một coordinator. Các worker lấy việc từ một bảng chung, rồi bước gộp (merge) hoặc phân xử (arbitration) kết hợp kết quả thành một câu trả lời duy nhất.',
      en: 'An agent swarm runs many specialized agents in parallel under a coordinator. Workers pull tasks from a shared board, and a merge or arbitration step combines their results into one answer.',
      ja: 'エージェント・スウォームは、コーディネーターの下で多数の専門エージェントを並列実行します。各ワーカーは共有ボードからタスクを引き取り、統合（マージ）や調停（アービトレーション）によって一つの回答へまとめます。',
    },
    points: [
      {
        title: {
          vi: 'Chỉ chia nhánh những việc độc lập.',
          en: 'Fan out only independent work.',
          ja: '独立した作業だけを並列化する。',
        },
        detail: {
          vi: 'Hãy tách tác vụ thành các phần không cần kết quả trung gian của nhau, nếu không các worker sẽ chờ nhau và làm trùng việc.',
          en: 'Split a task into pieces that do not need each other’s intermediate results, or the workers will block and duplicate effort.',
          ja: '途中結果を互いに必要としない単位に分解しないと、ワーカー同士が待ち状態になったり作業が重複したりします。',
        },
      },
      {
        title: {
          vi: 'Bảng chung chính là bản hợp đồng.',
          en: 'The shared board is the contract.',
          ja: '共有ボードが契約になる。',
        },
        detail: {
          vi: 'Mỗi tác vụ cần có người phụ trách, trạng thái và định dạng kết quả, để hai worker không nhận cùng một việc.',
          en: 'Each task needs an owner, a status and a result format, so two workers do not claim the same job.',
          ja: '各タスクに担当者・状態・出力形式を定義し、2つのワーカーが同じ作業を重複取得しないようにします。',
        },
      },
      {
        title: {
          vi: 'Lường trước các kiểu lỗi của bầy.',
          en: 'Plan for swarm failure modes.',
          ja: 'スウォーム特有の障害に備える。',
        },
        detail: {
          vi: 'Worker chậm (straggler), việc bị làm trùng, câu trả lời mâu thuẫn và chi phí vượt kiểm soát cần có timeout, khử trùng lặp, phân xử và ngân sách.',
          en: 'Stragglers, duplicate work, conflicting answers and runaway cost need timeouts, dedupe, arbitration and a budget.',
          ja: '遅延ワーカー、重複作業、矛盾する回答、コスト暴走に対して、タイムアウト・重複排除・調停・予算上限が必要です。',
        },
      },
    ],
    resources: [
      {
        title: 'How we built our multi-agent research system',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      },
      {
        title: 'AutoGen: multi-agent conversation framework',
        source: 'Microsoft Research',
        url: 'https://microsoft.github.io/autogen/',
      },
      {
        title: 'Building effective agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
    ],
    paper: 'AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation, Wu et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2308.08155',
    steps: [
      {
        label: { vi: 'Chia việc', en: 'Split work', ja: 'タスク分割' },
        badge: { vi: 'COORDINATOR', en: 'COORDINATOR', ja: '統括' },
        badgeTone: 'blue',
        title: {
          vi: 'Coordinator tách mục tiêu thành tác vụ độc lập',
          en: 'Coordinator decomposes the goal into independent tasks',
          ja: 'コーディネーターが目標を独立タスクへ分割',
        },
        body: [
          {
            vi: 'Thay vì giao cả bài toán lớn cho một agent đơn lẻ, **coordinator** phân rã nó thành 5 tác vụ rõ ranh giới và ghi lên **shared task board**.',
            en: 'Instead of handing a giant prompt to one agent, the **coordinator** splits the job into 5 bounded tasks and writes them onto the **shared task board**.',
            ja: '巨大なプロンプトを単一エージェントに渡す代わりに、**コーディネーター**が境界の明確な5つのタスクに分解し、**共有タスクボード**へ登録します。',
          },
          {
            vi: 'Mỗi dòng trên bảng mang schema cố định: `owner`, `status` và định dạng kết quả đầu ra để mọi worker hiểu giống nhau.',
            en: 'Each row carries a strict schema: `owner`, `status`, and expected result format so every worker reads the same contract.',
            ja: '各行には `owner`・`status`・出力形式という契約を持たせ、どのワーカーも同じ前提で処理できるようにします。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Độc lập là điều kiện tiên quyết', en: 'Independence comes first', ja: '独立性が前提条件' },
          body: {
            vi: 'Nếu task 3 phải chờ đầu ra chưa rõ của task 2, chạy song song chỉ làm tăng độ trễ và token lãng phí.',
            en: 'If task 3 needs an unfinished output from task 2, parallelizing only wastes latency and tokens.',
            ja: 'タスク3がタスク2の未完了出力に依存する場合、並列化しても待機時間とトークンを浪費するだけです。',
          },
        },
      },
      {
        label: { vi: 'Nhận việc', en: 'Claim board', ja: '取得・割当' },
        badge: { vi: 'CONTRACT', en: 'CONTRACT', ja: '契約' },
        badgeTone: 'violet',
        title: {
          vi: 'Bảng tác vụ chung khóa quyền sở hữu',
          en: 'Shared board locks task ownership',
          ja: '共有ボードで所有権をロック',
        },
        body: [
          {
            vi: 'Các worker chuyên biệt lấy từng việc đang ở trạng thái `queued` và đổi ngay sang `running` cùng với tên chủ sở hữu.',
            en: 'Specialized workers atomically claim `queued` rows and flip them to `running` under their own owner handle.',
            ja: '専門ワーカーは `queued` の行を原子的に取得し、自分の担当名とともに `running` へ切り替えます。',
          },
          {
            vi: 'Nếu bảng không có cơ chế **dedupe**, hai worker có thể sửa cùng một tệp hoặc gọi lại cùng một API tốn tiền.',
            en: 'Without **dedupe**, two workers can edit the same file or duplicate expensive API calls.',
            ja: '**重複排除（dedupe）**がないと、2つのワーカーが同じファイルを編集したり高価なAPIを二重呼び出ししたりします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Trạng thái rõ ràng giúp dễ khôi phục', en: 'Explicit status aids recovery', ja: '明示的な状態で復旧容易' },
          body: {
            vi: 'Phân biệt rõ `queued`, `running`, `done`, `failed` giúp biết ngay việc nào cần thử lại mà không chạy lại cả bầy.',
            en: 'Tracking `queued`, `running`, `done`, and `failed` lets you retry one task instead of the entire swarm.',
            ja: '`queued`・`running`・`done`・`failed` を区別すれば、全体を再実行せず失敗したタスクだけ再試行できます。',
          },
        },
      },
      {
        label: { vi: 'Chạy song song', en: 'Fan-out', ja: '並列実行' },
        badge: { vi: 'FAN-OUT', en: 'FAN-OUT', ja: '並列' },
        badgeTone: 'amber',
        title: {
          vi: 'Worker chuyên biệt thực thi đồng thời',
          en: 'Specialized workers execute in parallel',
          ja: '専門ワーカーが同時に実行',
        },
        body: [
          {
            vi: '**Fan-out** đẩy việc tới `researcher`, `coder`, `reviewer` và `tester`. Mỗi worker giữ context nhỏ gọn, đúng vai trò.',
            en: '**Fan-out** dispatches work to `researcher`, `coder`, `reviewer`, and `tester`. Each runs with a lean, role-specific context.',
            ja: '**ファンアウト**で `researcher`・`coder`・`reviewer`・`tester` へ配分します。各ワーカーは役割に特化した小さなコンテキストで動きます。',
          },
          {
            vi: 'Hãy bật nút tình huống lỗi trên sơ đồ để xem điều gì xảy ra khi có `task 5` bị **failed** hoặc worker chạy chậm (straggler).',
            en: 'Try the failure-mode toggle above to see what happens when `task 5` hits **failed** or a worker stalls as a straggler.',
            ja: '右上の障害ケース切替を押すと、`task 5` の **failed** や遅延ワーカー発生時の挙動を確認できます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đặt timeout & ngân sách token', en: 'Set timeouts & token budgets', ja: 'タイムアウトと予算上限' },
          body: {
            vi: 'Một worker bị kẹt trong vòng lặp có thể ngốn hết ngân sách trước khi coordinator kịp gộp kết quả.',
            en: 'A single stuck worker can burn the whole budget before the coordinator ever merges anything.',
            ja: '1つのワーカーがループにハマるだけで、結果統合の前に全予算を使い果たす恐れがあります。',
          },
        },
      },
      {
        label: { vi: 'Gộp & phân xử', en: 'Arbitrate', ja: '統合・調停' },
        badge: { vi: 'FAN-IN', en: 'FAN-IN', ja: '統合' },
        badgeTone: 'green',
        title: {
          vi: 'Merge và phân xử chốt một câu trả lời cuối',
          en: 'Merge & arbitration produce one coherent answer',
          ja: 'マージと調停で一貫した回答を生成',
        },
        body: [
          {
            vi: 'Ở pha **fan-in**, các đầu ra không được ghép cơ học. Bước **arbitration** so sánh bằng chứng, giải quyết điểm mâu thuẫn giữa `coder` và `reviewer`, và kiểm tra đủ tiêu chí.',
            en: 'During **fan-in**, outputs are not blindly concatenated. **Arbitration** weighs evidence, settles disagreements between `coder` and `reviewer`, and checks completeness.',
            ja: '**ファンイン**では出力を単純に連結しません。**調停（arbitration）**で根拠を比較し、`coder` と `reviewer` の意見の相違や漏れを解消します。',
          },
          {
            vi: 'Kết quả chỉ được trả về khi mọi nhánh bắt buộc đều `done` hoặc lỗi đã được xử lý tường minh.',
            en: 'The final answer ships only after required branches are `done` or failures are explicitly handled.',
            ja: '必須ブランチがすべて `done` になるか、失敗が明示的に処理されてから最終結果を返します。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Khi nào đừng dùng swarm?', en: 'When NOT to use a swarm', ja: '使わない方がよい場面' },
          body: {
            vi: 'Với tác vụ tuyến tính nhỏ, 1 agent + harness tốt luôn rẻ hơn, nhanh hơn và dễ debug hơn một bầy agent.',
            en: 'For small sequential tasks, one well-harnessed agent is cheaper, faster, and far easier to debug.',
            ja: '小さな逐次タスクなら、優れたハーネスを持つ単一エージェントの方が安く・速く・デバッグも容易です。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao bảng tác vụ chung (shared task board) được gọi là "bản hợp đồng" trong agent swarm?',
        en: 'Why is the shared task board considered the "contract" in an agent swarm?',
        ja: 'エージェント・スウォームで共有タスクボードが「契約」と呼ばれる理由は？',
      },
      options: [
        {
          vi: 'Vì nó thay thế hoàn toàn mô hình LLM của coordinator.',
          en: 'Because it completely replaces the coordinator LLM.',
          ja: 'コーディネーターLLMを完全に置き換えるから。',
        },
        {
          vi: 'Vì nó định nghĩa người phụ trách, trạng thái và định dạng kết quả để các worker không nhận trùng việc.',
          en: 'Because it defines owner, status, and result format so workers do not claim duplicate jobs.',
          ja: '担当者・状態・出力形式を定義し、重複取得を防ぐから。',
        },
        {
          vi: 'Vì nó đảm bảo mọi worker đều kết thúc trong đúng 1 giây.',
          en: 'Because it guarantees every worker finishes in exactly 1 second.',
          ja: '全ワーカーが必ず1秒以内に完了することを保証するから。',
        },
        {
          vi: 'Vì nó tự động huấn luyện lại trọng số của các worker.',
          en: 'Because it automatically retrains worker model weights.',
          ja: 'ワーカーのモデル重みを自動で再学習するから。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Bảng chung là hợp đồng dữ liệu: mỗi task có owner, status và schema kết quả rõ ràng giúp tránh làm trùng, xử lý lỗi từng phần và dễ gộp kết quả.',
        en: 'The board is the data contract: explicit owner, status, and output format prevent duplicate claims, isolate retries, and make fan-in merging reliable.',
        ja: '共有ボードが担当者・状態・出力形式を明確にする契約となることで、重複実行を防ぎ、部分再試行や統合が確実になります。',
      },
    },
  },

  {
    id: 'persistent-agents',
    num: 2,
    moduleId: 'multi-agent',
    ext: 'jpg',
    tag: {
      vi: 'TRẠNG THÁI BỀN VỮNG',
      en: 'DURABLE STATE',
      ja: '永続状態',
    },
    title: {
      vi: 'Agent bền vững',
      en: 'Persistent Agents',
      ja: '永続エージェント',
    },
    caption: {
      vi: 'Agent ngủ giữa các lần thức dậy, lưu checkpoint vào trạng thái bền vững và tiếp tục sau khi gặp sự cố.',
      en: 'The agent sleeps between wakes, saves checkpoints to durable state, and resumes after a crash.',
      ja: 'エージェントは起動の合間に休止し、チェックポイントを永続状態へ保存し、クラッシュ後も再開します。',
    },
    idea: {
      vi: 'Persistent agent (agent bền vững) làm việc liên tục trong nhiều giờ hoặc nhiều ngày. Nó lưu trạng thái bền vững, thức dậy theo lịch, routine hoặc sự kiện, và sau khi bị crash thì tiếp tục từ checkpoint gần nhất thay vì làm lại từ đầu.',
      en: 'A persistent agent keeps working across hours or days. It stores durable state, wakes on a schedule, a routine or an event, and picks up from its last checkpoint after a crash instead of starting over.',
      ja: '永続エージェントは数時間から数日にわたって動作し続けます。永続状態へ記録を残し、スケジュール・ルーチン・イベントで起動し、障害時は最初からやり直さず直近のチェックポイントから再開します。',
    },
    points: [
      {
        title: {
          vi: 'Trạng thái nằm ngoài tiến trình.',
          en: 'State lives outside the process.',
          ja: '状態はプロセスの外に置く。',
        },
        detail: {
          vi: 'Ghi tiến độ, kế hoạch và việc đang chờ vào kho bền vững, để khởi động lại không làm mất lượt chạy.',
          en: 'Write progress, plans and pending work to a durable store, so a restart does not lose the run.',
          ja: '進捗・計画・保留タスクを永続ストアへ書き出し、プロセス再起動で実行内容を失わないようにします。',
        },
      },
      {
        title: {
          vi: 'Các lần thức dậy thay cho một vòng lặp dài.',
          en: 'Wakes replace one long loop.',
          ja: '長い単一ループを起動サイクルで置き換える。',
        },
        detail: {
          vi: 'Lịch cron, routine và event trigger khởi động lượt chạy ngắn: đọc trạng thái, hành động rồi lưu lại.',
          en: 'Cron schedules, routines and event triggers start a short run, which reads state, acts and saves it again.',
          ja: 'cron・ルーチン・イベントトリガーで短い実行を開始し、状態読み込み→行動→保存を繰り返します。',
        },
      },
      {
        title: {
          vi: 'Mọi bước đều phải an toàn khi thử lại.',
          en: 'Make every step safe to retry.',
          ja: 'すべてのステップを再試行安全にする。',
        },
        detail: {
          vi: 'Tạo checkpoint trước và sau các tác dụng phụ, và dùng hành động idempotent để chạy lại không gửi hay thanh toán hai lần.',
          en: 'Checkpoint before and after side effects, and use idempotent actions so a replay does not send or pay twice.',
          ja: '副作用の前後でチェックポイントを取り、冪等な操作にすることで再実行時の二重送信や二重課金を防ぎます。',
        },
      },
    ],
    resources: [
      {
        title: 'Durable execution concepts',
        source: 'Temporal Docs',
        url: 'https://docs.temporal.io/temporal',
      },
      {
        title: 'Persistence and checkpointing',
        source: 'LangGraph Docs',
        url: 'https://langchain-ai.github.io/langgraph/concepts/persistence/',
      },
      {
        title: 'Effective harnesses for long-running agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
      },
    ],
    paper: 'Generative Agents: Interactive Simulacra of Human Behavior, Park et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2304.03442',
    steps: [
      {
        label: { vi: 'Kích hoạt', en: 'Wake triggers', ja: '起動トリガー' },
        badge: { vi: 'TRIGGERS', en: 'TRIGGERS', ja: '起動' },
        badgeTone: 'blue',
        title: {
          vi: 'Ba loại trigger đánh thức agent',
          en: 'Three triggers wake the agent on demand',
          ja: '3種類のトリガーで必要時に起動',
        },
        body: [
          {
            vi: 'Thay vì giữ tiến trình sống suốt 3 ngày (rất dễ mất bộ nhớ hoặc crash), agent chỉ thức dậy khi có **cron schedule**, **routine** định kỳ hoặc **event trigger** (webhook, email, PR mới).',
            en: 'Instead of keeping one process alive for 3 days, the agent wakes on a **cron schedule**, a periodic **routine**, or an **event trigger** such as a webhook or new PR.',
            ja: 'プロセスを3日間動かし続ける代わりに、**cronスケジュール**・**定期ルーチン**・**イベントトリガー**（Webhookや新規PR）で起動します。',
          },
          {
            vi: 'Giữa các lần thức dậy, agent chuyển sang `sleep` — không tốn compute, không chiếm RAM.',
            en: 'Between wakes it enters `sleep` — zero idle compute, zero memory leak risk.',
            ja: '起動の合間は `sleep` になり、アイドル計算コストもメモリリークのリスクも抑えられます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Mỗi lượt chạy nên ngắn & rõ', en: 'Keep each run short', ja: '1回の実行を短く保つ' },
          body: {
            vi: 'Chu trình chuẩn: đọc trạng thái bền vững → thực hiện bước tiếp → ghi checkpoint → quay lại ngủ.',
            en: 'Standard cycle: load durable state → perform next action → commit checkpoint → return to sleep.',
            ja: '基本サイクル：永続状態を読む → 次の行動 → チェックポイント保存 → 再び休止。',
          },
        },
      },
      {
        label: { vi: 'Checkpoint', en: 'Checkpoint', ja: 'チェックポイント' },
        badge: { vi: 'DURABLE', en: 'DURABLE', ja: '永続化' },
        badgeTone: 'violet',
        title: {
          vi: 'Lưu tiến độ ra kho trạng thái bền vững',
          en: 'Save progress outside process memory',
          ja: 'プロセス外の永続ストアへ保存',
        },
        body: [
          {
            vi: 'Kết thúc `run 1`, agent ghi một **checkpoint** xuống **durable state** chứa `plan`, `progress`, `pending work` và ghi chú `handoffs`.',
            en: 'At the end of `run 1`, the agent commits a **checkpoint** to **durable state**: `plan`, `progress`, `pending work`, and `handoffs`.',
            ja: '`run 1` の終わりに、`plan`・`progress`・`pending work`・`handoffs` を含む **チェックポイント**を **永続状態**へ保存します。',
          },
          {
            vi: 'Dù container bị thu hồi ngay lúc `sleep`, toàn bộ trí nhớ làm việc vẫn còn nguyên vẹn.',
            en: 'Even if the container dies during `sleep`, the entire working state survives intact.',
            ja: '`sleep` 中にコンテナが破棄されても、作業状態は完全に保たれます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Không tin biến trong RAM', en: 'Never trust in-RAM state', ja: 'RAM上の状態を信用しない' },
          body: {
            vi: 'Mọi thứ chưa ghi xuống database/storage coi như chưa từng xảy ra nếu server khởi động lại.',
            en: 'Anything not flushed to durable storage vanishes the moment a worker restarts.',
            ja: '永続ストレージへフラッシュされていない情報は、再起動の瞬間に失われます。',
          },
        },
      },
      {
        label: { vi: 'Sự cố & khôi phục', en: 'Crash & resume', ja: '障害・再開' },
        badge: { vi: 'CRASH', en: 'CRASH', ja: '障害' },
        badgeTone: 'red',
        title: {
          vi: 'Tiếp tục từ checkpoint gần nhất sau crash',
          en: 'Resume from the last checkpoint after a crash',
          ja: 'クラッシュ後は直近ポイントから再開',
        },
        body: [
          {
            vi: 'Trong `run 2`, sự cố đột ngột (mất mạng, OOM, timeout) xảy ra. Nhờ checkpoint đã lưu trước đó, agent **không làm lại từ đầu** mà đọc lại **durable state** và nhảy thẳng vào `run 3`.',
            en: 'Midway through `run 2`, a crash strikes (network drop, OOM, timeout). Instead of restarting from zero, the agent reloads **durable state** from the last checkpoint and resumes in `run 3`.',
            ja: '`run 2` の途中で障害（通信断・OOM・タイムアウト）が発生しても、最初からやり直さず直近チェックポイントを読み込み、`run 3` として再開します。',
          },
          {
            vi: 'Đây chính là lý do các bước phải mang tính **idempotent** — có thể chạy lặp an toàn.',
            en: 'This is why side-effect steps must be **idempotent** — safe to replay without doubling effects.',
            ja: 'だからこそ副作用を伴う処理は、再実行しても安全な **冪等（idempotent）** 設計が必要です。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Nguy cơ tác dụng phụ kép', en: 'Beware double side effects', ja: '二重実行リスクに注意' },
          body: {
            vi: 'Dùng `idempotency_key` khi gửi email, tạo giao dịch hoặc mở PR để replay không tạo bản sao.',
            en: 'Attach an `idempotency_key` to emails, payments, or PR creation so replays never duplicate them.',
            ja: 'メール送信・決済・PR作成には `idempotency_key` を付け、リプレイ時の重複を防ぎます。',
          },
        },
      },
      {
        label: { vi: 'Hoàn tất an toàn', en: 'Commit final', ja: '完了保存' },
        badge: { vi: 'COMMITTED', en: 'COMMITTED', ja: '完了' },
        badgeTone: 'green',
        title: {
          vi: 'run 3 chốt checkpoint cuối và đóng vòng',
          en: 'run 3 commits the final checkpoint cleanly',
          ja: 'run 3 が最終チェックポイントを確定',
        },
        body: [
          {
            vi: 'Khi `run 3` hoàn tất, checkpoint cuối đánh dấu `pending work = []` và xuất kết quả bền vững trước khi quay về chế độ chờ.',
            en: 'Once `run 3` finishes, the final checkpoint clears `pending work` and records the completed artifact before going idle.',
            ja: '`run 3` が完了すると、最終チェックポイントで `pending work` を空にし、成果物を永続記録してから待機状態へ戻ります。',
          },
          {
            vi: 'Nhờ kiến trúc wake–act–checkpoint–sleep, agent vận hành đáng tin cậy suốt nhiều ngày liền.',
            en: 'With the wake–act–checkpoint–sleep pattern, agents run reliably across days instead of minutes.',
            ja: '起動→行動→チェックポイント→休止の型により、数分ではなく数日単位の安定稼働が実現します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Checkpoint trước & sau tác dụng phụ', en: 'Bracket side effects', ja: '副作用の前後を挟む' },
          body: {
            vi: 'Ghi ý định trước khi gọi API ngoài và ghi kết quả ngay sau đó để không rơi vào trạng thái mù mờ.',
            en: 'Record intent before an external call and record the receipt immediately after to eliminate ambiguity.',
            ja: '外部API呼び出しの前に意図を、直後に応答結果を記録し、不明確な中間状態をなくします。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Mục đích chính của việc thiết kế hành động idempotent trong persistent agent là gì?',
        en: 'What is the main purpose of making actions idempotent in a persistent agent?',
        ja: '永続エージェントで操作を冪等（idempotent）にする主な目的は？',
      },
      options: [
        {
          vi: 'Làm cho agent không bao giờ gặp lỗi mạng hay OOM.',
          en: 'So the agent never hits network errors or OOM.',
          ja: 'ネットワーク障害やOOMが起きないようにするため。',
        },
        {
          vi: 'Đảm bảo chạy lại sau crash không gửi email, tạo PR hay thanh toán hai lần.',
          en: 'So replaying a step after a crash does not send, create, or charge twice.',
          ja: '障害後の再実行で二重送信や二重課金が起きないようにするため。',
        },
        {
          vi: 'Tăng kích thước cửa sổ ngữ cảnh của mô hình.',
          en: 'To increase the model’s context window size.',
          ja: 'モデルのコンテキスト長を拡張するため。',
        },
        {
          vi: 'Loại bỏ hoàn toàn nhu cầu dùng database.',
          en: 'To eliminate the need for a database entirely.',
          ja: 'データベースを完全に不要にするため。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Khi resume từ checkpoint, bước đang dở có thể chạy lại; tính idempotent đảm bảo kết quả tác dụng phụ chỉ xảy ra đúng một lần.',
        en: 'When resuming from a checkpoint, an in-flight step may replay; idempotency guarantees its external effect happens only once.',
        ja: 'チェックポイントから再開する際、途中だったステップが再実行され得ます。冪等性があれば外部への副作用は1回で済みます。',
      },
    },
  },

  {
    id: 'formal-verification',
    num: 3,
    moduleId: 'verification',
    ext: 'jpg',
    tag: {
      vi: 'LEAN 4, TLA+, Z3',
      en: 'LEAN 4, TLA+, Z3',
      ja: 'LEAN 4・TLA+・Z3',
    },
    title: {
      vi: 'Xác minh hình thức: Lean 4, TLA+, Z3',
      en: 'Formal Verification: Lean 4, TLA+, Z3',
      ja: '形式検証：Lean 4・TLA+・Z3',
    },
    caption: {
      vi: 'Mô hình đề xuất code kèm chứng minh, và bộ kiểm tra chấp nhận hoặc trả về chỗ bị lỗi.',
      en: 'The model proposes code and a proof, and the checker accepts it or sends back what failed.',
      ja: 'モデルがコードと証明を提案し、チェッカーが受理するか失敗したゴールを差し戻します。',
    },
    idea: {
      vi: 'Xác minh hình thức (formal verification) kiểm tra code hoặc thiết kế theo một đặc tả viết sẵn bằng chứng minh do máy kiểm tra. Lean 4 kiểm tra chứng minh tương tác, TLA+ kiểm tra thiết kế và giao thức, còn Z3 và các bộ giải SMT tự động quyết định điều kiện logic.',
      en: 'Formal verification checks code or a design against a written specification using machine-checked proofs. Lean 4 checks proofs interactively, TLA+ checks designs and protocols, and Z3 and other SMT solvers decide logical conditions automatically.',
      ja: '形式検証は、書かれた仕様に対してコードや設計を機械検証可能な証明で確認する手法です。Lean 4 は対話的な証明検証、TLA+ は設計やプロトコル検証、Z3 などの SMT ソルバーは論理条件の自動判定を行います。',
    },
    points: [
      {
        title: {
          vi: 'Test lấy mẫu, chứng minh bao phủ.',
          en: 'Tests sample, proofs cover.',
          ja: 'テストは標本検査、証明は全網羅。',
        },
        detail: {
          vi: 'Unit test chỉ kiểm tra một số đầu vào được chọn, còn chứng minh cho thấy tính chất đúng với mọi đầu vào mà đặc tả cho phép.',
          en: 'A unit test checks chosen inputs, while a proof shows a property holds for every input the spec allows.',
          ja: '単体テストは選んだ入力だけを確認しますが、証明は仕様が許すあらゆる入力で性質が成り立つことを示します。',
        },
      },
      {
        title: {
          vi: 'Đặc tả mới là phần khó.',
          en: 'The spec is the hard part.',
          ja: '最も難しいのは仕様定義。',
        },
        detail: {
          vi: 'Chứng minh chỉ cho thấy code đáp ứng đặc tả, nên đặc tả sai hoặc yếu vẫn để lọt lỗi.',
          en: 'A proof only shows the code meets the spec, so a wrong or weak spec still lets bugs through.',
          ja: '証明はコードが仕様を満たすことしか示さないため、仕様が間違っているか弱ければバグはすり抜けます。',
        },
      },
      {
        title: {
          vi: 'Khép kín vòng từ đặc tả đến chứng minh.',
          en: 'Close the spec-to-proof loop.',
          ja: '仕様から証明までのループを閉じる。',
        },
        detail: {
          vi: 'Mô hình viết code và chứng minh ứng viên, bộ kiểm tra chấp nhận hoặc trả về mục tiêu bị lỗi, rồi mô hình sửa lại.',
          en: 'The model writes the code and a candidate proof, the checker accepts or returns the failing goal, and the model revises.',
          ja: 'モデルがコードと証明候補を書き、チェッカーが受理または失敗ゴールを返却し、モデルが修正を繰り返します。',
        },
      },
    ],
    resources: [
      {
        title: 'Theorem Proving in Lean 4',
        source: 'Avigad, de Moura et al.',
        url: 'https://lean-lang.org/theorem_proving_in_lean4/',
      },
      {
        title: 'Learn TLA+',
        source: 'Leslie Lamport',
        url: 'https://lamport.azurewebsites.net/tla/tla.html',
      },
      {
        title: 'Z3 guide',
        source: 'Microsoft Research',
        url: 'https://microsoft.github.io/z3guide/',
      },
    ],
    paper: 'Lean 4: A Theorem Prover and Programming Language, de Moura and Ullrich (2021)',
    paperUrl: 'https://lean-lang.org/papers/lean4.pdf',
    steps: [
      {
        label: { vi: 'Viết đặc tả', en: 'Spec invariants', ja: '仕様・不変条件' },
        badge: { vi: 'SPEC', en: 'SPEC', ja: '仕様' },
        badgeTone: 'blue',
        title: {
          vi: 'Khởi đầu bằng bất biến và đặc tả rõ ràng',
          en: 'Start from written invariants and specs',
          ja: '不変条件と厳密な仕様から始める',
        },
        body: [
          {
            vi: 'Con người định nghĩa **spec invariants** — những tính chất bắt buộc luôn đúng, ví dụ: "tổng số dư không bao giờ âm" hoặc "không bao giờ xảy ra deadlock giữa 2 node".',
            en: 'Humans define **spec invariants** — properties that must always hold, e.g. "balance never goes negative" or "no two leaders hold the lock simultaneously".',
            ja: 'まず人間が**不変条件（spec invariants）**を定義します。例：「残高が負にならない」「同時に2つのリーダーがロックを持たない」。',
          },
          {
            vi: 'Đặc tả càng chặt và phản ánh đúng nghiệp vụ, chứng minh càng có giá trị.',
            en: 'The tighter and truer the spec, the more trustworthy the resulting proof.',
            ja: '仕様が的確で厳密であるほど、得られる証明の信頼価値が高まります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đặc tả yếu = an toàn giả', en: 'Weak spec = false confidence', ja: '弱い仕様は偽の安心' },
          body: {
            vi: 'Một hàm luôn trả về `0` vẫn có thể "chứng minh đạt" nếu đặc tả chỉ viết `result >= 0`.',
            en: 'A stub returning `0` passes proof checking if your spec only requires `result >= 0`.',
            ja: '仕様が `result >= 0` だけなら、常に `0` を返すだけの関数でも証明を通過してしまいます。',
          },
        },
      },
      {
        label: { vi: 'Đề xuất chứng minh', en: 'Propose proof', ja: 'コード+証明生成' },
        badge: { vi: 'PROPOSE', en: 'PROPOSE', ja: '提案' },
        badgeTone: 'violet',
        title: {
          vi: 'Mô hình sinh code kèm chứng minh ứng viên',
          en: 'Model generates code plus candidate proof',
          ja: 'モデルがコードと証明候補を同時生成',
        },
        body: [
          {
            vi: 'LLM rất giỏi tìm kiếm chiến lược chứng minh (tactics) — nó đề xuất cả mã nguồn lẫn **candidate proof** để bộ kiểm tra đánh giá.',
            en: 'LLMs excel at proposing tactics — drafting both implementation code and a **candidate proof** for the checker to inspect.',
            ja: 'LLMは証明戦略（タクティク）の提案が得意です。実装コードと**証明候補**を同時に作成します。',
          },
          {
            vi: 'Khác với review bằng mắt, ta **không cần tin mô hình** vì kernel kiểm tra sẽ soi từng bước suy luận.',
            en: 'Unlike code review, you **do not have to trust the model** — the checker verifies every logical step mechanically.',
            ja: '人間によるレビューと異なり、**モデルを信頼する必要はありません**。チェッカーが全論理ステップを機械検証します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: '3 công cụ, 3 tầng bài toán', en: 'Three tools, three layers', ja: '3ツールと適用領域' },
          body: {
            vi: '`Lean 4`: chứng minh hàm/định lý; `TLA+`: giao thức & hệ phân tán; `Z3 / SMT`: ràng buộc logic tự động.',
            en: '`Lean 4`: interactive proofs; `TLA+`: protocols & distributed design; `Z3 / SMT`: automatic logical constraints.',
            ja: '`Lean 4`：対話的証明、`TLA+`：分散プロトコル、`Z3 / SMT`：論理制約の自動判定。',
          },
        },
      },
      {
        label: { vi: 'Kiểm tra / trả lỗi', en: 'Proof checker', ja: 'チェッカー判定' },
        badge: { vi: 'FEEDBACK', en: 'FEEDBACK', ja: '差し戻し' },
        badgeTone: 'amber',
        title: {
          vi: 'Bộ kiểm tra trả lại đúng mục tiêu bị lỗi',
          en: 'Checker rejects and returns the exact failing goal',
          ja: '失敗したゴールを正確に差し戻す',
        },
        body: [
          {
            vi: 'Khi có bước suy luận thiếu hoặc phản ví dụ, **proof checker** không nói mơ hồ "sai rồi" mà trả lại chính xác `failing goal` hoặc counterexample trace.',
            en: 'When a step is incomplete or invalid, the **proof checker** returns the exact `failing goal` or counterexample trace.',
            ja: '論理の飛躍や反例があると、**証明チェッカー**は曖昧な指摘ではなく、正確な `failing goal` や反例トレースを返します。',
          },
          {
            vi: 'Tín hiệu phản hồi chính xác tuyệt đối này giúp LLM sửa lại chứng minh qua nhiều vòng rất hiệu quả.',
            en: 'That razor-sharp signal makes iterative proof repair far more reliable than self-critique.',
            ja: 'この明確なフィードバックにより、LLMの自己反省よりはるかに確実に反復修正できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Tìm kiếm có kiểm chứng', en: 'Search with a sound oracle', ja: '健全なオラクル付き探索' },
          body: {
            vi: 'LLM đề xuất (sáng tạo, nhanh) + Checker xác minh (tất định, tuyệt đối) là cặp bài trùng cực mạnh.',
            en: 'Pairing creative LLM search with a sound deterministic checker eliminates hallucinated correctness.',
            ja: '創造的なLLM探索と決定的チェッカーの組み合わせが、ハルシネーションによる誤認を排除します。',
          },
        },
      },
      {
        label: { vi: 'Chấp nhận', en: 'Accepted', ja: '受理・証明付' },
        badge: { vi: 'VERIFIED', en: 'VERIFIED', ja: '証明済' },
        badgeTone: 'green',
        title: {
          vi: 'Xuất code mang chứng minh (proof-carrying code)',
          en: 'Emit proof-carrying code, accepted by machine',
          ja: '機械検証済みの証明付きコードとして受理',
        },
        body: [
          {
            vi: 'Khi tất cả goal đều được giải quyết, đầu ra là **proof-carrying code**: tính chất trong đặc tả giờ được đảm bảo cho **mọi đầu vào hợp lệ**, không chỉ 10 test case.',
            en: 'Once zero goals remain, the output is **proof-carrying code**: the spec holds across **every allowed input**, not just 10 test cases.',
            ja: '未解決ゴールがゼロになると、**証明付きコード**として受理されます。10件のテストではなく**仕様内の全入力**で性質が保証されます。',
          },
          {
            vi: 'Trong hệ thống thực tế, hãy ưu tiên xác minh hình thức cho các lõi nhạy cảm (thanh toán, khóa đồng bộ, policy bảo mật).',
            en: 'In production, focus formal verification on high-stakes cores: ledgers, locks, compilers, and security policies.',
            ja: '実運用では台帳処理・ロック・コンパイラ・セキュリティポリシーなど重要コアに集中投入すると効果的です。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Test và Proof bổ trợ nhau', en: 'Tests + proofs complement', ja: 'テストと証明の併用' },
          body: {
            vi: 'Dùng proof để khóa logic lõi, và vẫn dùng integration test để bắt lỗi môi trường/spec.',
            en: 'Use proofs for core invariants and integration tests to catch environment and spec mismatches.',
            ja: 'コアの不変条件は証明で固め、環境依存や仕様ズレは結合テストで補完しましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao ngay cả khi code đã vượt qua Lean 4 / TLA+ proof checker, lỗi vẫn có thể lọt ra thực tế?',
        en: 'Why can a bug still slip into production even after passing a formal proof checker?',
        ja: '形式証明チェッカーを通過しても本番でバグが起き得る理由は？',
      },
      options: [
        {
          vi: 'Vì chứng minh chỉ xác nhận code khớp với đặc tả, nên đặc tả sai hoặc yếu vẫn để lọt lỗi.',
          en: 'Because a proof only verifies code matches the spec, so a wrong or weak spec still lets bugs through.',
          ja: '証明はコードが仕様に合致することしか保証せず、仕様の誤りや弱さは防げないから。',
        },
        {
          vi: 'Vì bộ kiểm tra chứng minh cũng dùng LLM để đoán kết quả.',
          en: 'Because proof checkers use an LLM to guess results.',
          ja: '証明チェッカーがLLMで結果を推測しているから。',
        },
        {
          vi: 'Vì chứng minh chỉ kiểm tra tối đa 100 đầu vào ngẫu nhiên.',
          en: 'Because proofs only test at most 100 random inputs.',
          ja: '証明はランダムな100入力しか検証しないから。',
        },
        {
          vi: 'Vì Z3 không thể kiểm tra điều kiện logic.',
          en: 'Because Z3 cannot decide logical conditions.',
          ja: 'Z3は論理条件を判定できないから。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Chứng minh máy kiểm tra đảm bảo tuyệt đối mối quan hệ code ↔ spec, chứ không tự biết liệu spec đó có diễn đạt đúng ý muốn thực tế của con người hay không.',
        en: 'A machine-checked proof guarantees code ↔ spec equivalence, not that the spec captures real-world intent.',
        ja: '機械検証はコードと仕様の整合性を保証しますが、その仕様自体が本来の意図を正しく表しているかは人間が確認する必要があります。',
      },
    },
  },

  {
    id: 'graders-meta-verification',
    num: 4,
    moduleId: 'verification',
    ext: 'jpg',
    tag: {
      vi: 'GRADER TẤT ĐỊNH',
      en: 'DETERMINISTIC GRADERS',
      ja: '決定的グレーダー',
    },
    title: {
      vi: 'Grader và siêu xác minh',
      en: 'Graders & Meta-Verification',
      ja: 'グレーダーとメタ検証',
    },
    caption: {
      vi: 'Ưu tiên các kiểm tra mà máy chạy được, chỉ dùng judge khi cần, và phải kiểm thử chính grader.',
      en: 'Prefer checks a machine can run, use a judge only where needed, and test the grader itself.',
      ja: '機械実行できる検証を優先し、必要な場面のみJudgeを使い、グレーダー自体もテストします。',
    },
    idea: {
      vi: 'Grader quyết định đầu ra của agent có tốt hay không. Grader tất định (deterministic) dùng compiler, test và kiểm tra chứng minh, còn LLM judge chấm các câu trả lời mở. Meta-verification (siêu xác minh) đánh giá chính bộ đánh giá, để bạn biết khi nào grader sai.',
      en: 'A grader decides whether an agent’s output is good. Deterministic graders use compilers, tests and proof checks, while an LLM judge scores open-ended answers. Meta-verification evaluates the evaluator, so you know when the grader itself is wrong.',
      ja: 'グレーダーはエージェントの出力が適切かを判定します。決定的グレーダーはコンパイラ・テスト・証明検証を使い、LLM-as-a-Judge は自由記述を採点します。メタ検証は評価器そのものを評価し、採点ミスを検知します。',
    },
    points: [
      {
        title: {
          vi: 'Ưu tiên các kiểm tra mà máy chạy được.',
          en: 'Prefer checks a machine can run.',
          ja: '機械が実行できる検証を優先する。',
        },
        detail: {
          vi: 'Nếu compiler, bộ test hay bộ kiểm tra chứng minh quyết định được kết quả, thì nó hơn ý kiến của một mô hình.',
          en: 'If a compiler, test suite or proof checker can decide the result, it beats a model’s opinion.',
          ja: 'コンパイラ・テストスイート・証明チェッカーで決着するなら、モデルの意見より常に信頼できます。',
        },
      },
      {
        title: {
          vi: 'Judge cũng có các kiểu lỗi.',
          en: 'Judges have error modes.',
          ja: 'Judgeにも固有のバイアスがある。',
        },
        detail: {
          vi: 'Thiên vị vị trí, thiên vị độ dài và những điểm sai nhưng tự tin cần một phân loại có tên gọi rõ ràng, chứ không chỉ một con số.',
          en: 'Position bias, verbosity bias and confident wrong grades need a named taxonomy, not a single score.',
          ja: '位置バイアス・冗長さバイアス・自信満々な誤採点は、単一の数値ではなく明確な分類で管理します。',
        },
      },
      {
        title: {
          vi: 'Kiểm tra chính grader.',
          en: 'Check the grader itself.',
          ja: 'グレーダー自体を検証する。',
        },
        detail: {
          vi: 'Đưa vào các ca đã biết tốt và đã biết xấu, rồi so điểm của nó với các kiểm tra tất định.',
          en: 'Feed it known-good and known-bad cases, and compare its grades against deterministic checks.',
          ja: '既知の正解・不正解ケースを入力し、決定的検証の結果と照合して評価器の妥当性を測ります。',
        },
      },
    ],
    resources: [
      {
        title: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena',
        source: 'Zheng et al.',
        url: 'https://arxiv.org/abs/2306.05685',
      },
      {
        title: 'Who Validates the Validators?',
        source: 'Shankar et al.',
        url: 'https://arxiv.org/abs/2404.12272',
      },
      {
        title: 'Your AI Product Needs Evals',
        source: 'Hamel Husain',
        url: 'https://hamel.dev/blog/posts/evals/',
      },
    ],
    paper: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena, Zheng et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2306.05685',
    steps: [
      {
        label: { vi: 'Nhánh tất định', en: 'Deterministic', ja: '決定的検証' },
        badge: { vi: 'MACHINE CHECK', en: 'MACHINE CHECK', ja: '機械検証' },
        badgeTone: 'blue',
        title: {
          vi: 'Đưa đầu ra qua compiler, test và proof trước',
          en: 'Run compiler, tests, and proofs first',
          ja: 'まずコンパイラ・テスト・証明を通す',
        },
        body: [
          {
            vi: 'Với mọi tín hiệu có thể kiểm tra khách quan, hãy dùng **deterministic checks**: `compiler`, `tests`, `proof`, schema validator, hoặc regex.',
            en: 'For anything objectively verifiable, use **deterministic checks**: `compiler`, `tests`, `proof`, schema validators, or assertions.',
            ja: '客観的に検証できる項目には**決定的チェック**（`compiler`・`tests`・`proof`・スキーマ検証）を使います。',
          },
          {
            vi: 'Chúng nhanh, rẻ, lặp lại ổn định 100% và không bị thuyết phục bởi giọng văn trôi chảy.',
            en: 'They are fast, cheap, reproducible, and immune to fluent nonsense.',
            ja: '高速・安価・再現性100%であり、もっともらしい文章に騙されません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Quy tắc vàng của eval', en: 'Golden rule of evals', ja: '評価の鉄則' },
          body: {
            vi: 'Chỉ gọi LLM judge cho phần thực sự mở (độ rõ ràng, giọng điệu, phù hợp ngữ cảnh).',
            en: 'Reserve LLM judges strictly for open-ended qualities like tone, clarity, or rubric fit.',
            ja: 'LLM Judgeはトーンや明瞭さなど、本質的に自由度が高い観点にだけ使います。',
          },
        },
      },
      {
        label: { vi: 'LLM Judge', en: 'LLM-as-Judge', ja: 'LLM Judge' },
        badge: { vi: 'RUBRIC', en: 'RUBRIC', ja: 'ルーブリック' },
        badgeTone: 'violet',
        title: {
          vi: 'Dùng rubric có tên lỗi cho câu trả lời mở',
          en: 'Score open-ended answers with a named rubric',
          ja: '自由回答には分類付きルーブリックを使う',
        },
        body: [
          {
            vi: 'Khi test máy không đủ, **LLM-as-a-Judge** chấm theo **rubric** tường minh cho từng tiêu chí cụ thể thay vì chấm điểm 1–10 cảm tính.',
            en: 'When code checks fall short, an **LLM-as-a-Judge** grades against explicit **rubric** criteria rather than a vague 1–10 vibe score.',
            ja: '機械検証が及ばない場合、曖昧な10点満点ではなく明確な**ルーブリック**に沿って **LLM-as-a-Judge** が採点します。',
          },
          {
            vi: 'Xuất ra đồng thời `grade + error mode` (ví dụ: sai định dạng, thiếu trích dẫn, quá dài) để dễ sửa prompt và dữ liệu.',
            en: 'Emit both `grade + error mode` (e.g., verbosity bias, missing citation) so failures are actionable.',
            ja: '`grade + error mode`（冗長バイアス、出典欠落など）をセットで出すと改善に直結します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: '3 thiên vị phổ biến của judge', en: 'Three classic judge biases', ja: 'Judgeの代表的な3バイアス' },
          body: {
            vi: 'Position bias (thích phương án đầu/cuối), verbosity bias (thích câu dài), và self-preference (thích model giống mình).',
            en: 'Position bias (favoring A vs B), verbosity bias (longer = better), and self-preference.',
            ja: '位置バイアス（提示順）、冗長さバイアス（長い方が高得点）、自己選好バイアス。',
          },
        },
      },
      {
        label: { vi: 'Siêu xác minh', en: 'Meta-verify', ja: 'メタ検証' },
        badge: { vi: 'META-VERIFIER', en: 'META-VERIFIER', ja: 'メタ検証' },
        badgeTone: 'amber',
        title: {
          vi: 'Đưa các ca chuẩn vào để kiểm thử chính grader',
          en: 'Test the grader itself on known cases',
          ja: '既知ケースでグレーダー自体をテスト',
        },
        body: [
          {
            vi: '**Meta-verifier** bơm vào một tập ca kiểm định: đáp án `known-good`, đáp án `known-bad`, và các cặp hoán đổi vị trí A↔B.',
            en: 'The **meta-verifier** injects canary cases: `known-good` outputs, `known-bad` outputs, and position-swapped A↔B pairs.',
            ja: '**メタ検証器**が `known-good`・`known-bad`・A↔B入れ替えペアなどの検証ケースを投入します。',
          },
          {
            vi: 'Trên sơ đồ, grader khớp với unit test (`✓`), chặn được ca xấu (`✓`), nhưng **bị phát hiện position bias (`✗`)** khi đổi thứ tự!',
            en: 'In the diagram, the grader matches deterministic tests (`✓`) and catches known-bad (`✓`), but **flags position bias (`✗`)** when order flips!',
            ja: '図ではテスト一致（`✓`）・悪例検知（`✓`）は通過しつつ、順序入替で**位置バイアスを検出（`✗`）**しています。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Ai kiểm tra người gác cổng?', en: 'Validate the validators', ja: '評価者を評価する' },
          body: {
            vi: 'Mọi nâng cấp mô hình sẽ vô nghĩa nếu thước đo (grader) bị lệch hoặc trôi theo thời gian.',
            en: 'Every optimization step drifts if the grader itself is noisy or biased.',
            ja: '評価基準そのものがブレていては、モデルの改善も意味を失ってしまいます。',
          },
        },
      },
      {
        label: { vi: 'Chỉnh chuẩn', en: 'Calibrate', ja: '校正完了' },
        badge: { vi: 'CALIBRATED', en: 'CALIBRATED', ja: '校正済' },
        badgeTone: 'green',
        title: {
          vi: 'Chỉ tin điểm số sau khi đã hiệu chuẩn',
          en: 'Trust grades only after calibration passes',
          ja: '校正に通過したスコアだけを信頼する',
        },
        body: [
          {
            vi: 'Sửa bias bằng cách **swap-test** (chấm cả A-B lẫn B-A), dùng binary pass/fail thay vì thang 1–10 mờ nhạt, và đối chiếu định kỳ với chuyên gia người thật.',
            en: 'Mitigate bias with **swap-testing** (grade A-B and B-A), binary pass/fail rubrics, and periodic human spot-checks.',
            ja: '**スワップテスト**（A-BとB-Aの両方を採点）、明確な二値判定、定期的な人間レビューでバイアスを補正します。',
          },
          {
            vi: 'Khi meta-verifier xanh hết, bạn mới có thước đo đủ tin cậy để chạy vòng eval và RLVR.',
            en: 'Once meta-verification is green, you have a trustworthy ruler for regression evals and RLVR.',
            ja: 'メタ検証がグリーンになれば、回帰評価やRLVRに耐える信頼できる評価軸が手に入ります。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Đo độ đồng thuận', en: 'Track agreement rate', ja: '一致率を計測する' },
          body: {
            vi: 'Theo dõi tỉ lệ đồng thuận (Cohen’s kappa / % agreement) giữa judge và tập nhãn người thật mỗi khi đổi rubric.',
            en: 'Log agreement rate between your judge and human labels whenever you change the rubric or judge model.',
            ja: 'ルーブリックやJudgeモデルを変えるたびに、人間ラベルとの一致率を記録しましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Meta-verification (siêu xác minh) giải quyết vấn đề gì trong hệ thống đánh giá agent?',
        en: 'What problem does meta-verification solve in an agent evaluation pipeline?',
        ja: '評価パイプラインにおいてメタ検証が解決する課題は何ですか？',
      },
      options: [
        {
          vi: 'Kiểm thử chính bộ chấm điểm (grader) để phát hiện bias và sai sót khi đánh giá.',
          en: 'Testing the grader itself to catch bias and grading errors.',
          ja: 'グレーダー自体を検証し、バイアスや誤採点を検知すること。',
        },
        {
          vi: 'Giảm số lượng token của system prompt xuống còn một nửa.',
          en: 'Cutting system prompt token count in half.',
          ja: 'システムプロンプトのトークン数を半減させること。',
        },
        {
          vi: 'Thay thế hoàn toàn compiler và unit test bằng LLM judge.',
          en: 'Replacing compilers and unit tests completely with an LLM judge.',
          ja: 'コンパイラと単体テストをLLM Judgeへ全面置換すること。',
        },
        {
          vi: 'Chạy song song nhiều agent trên nhiều máy khác nhau.',
          en: 'Running multiple agents in parallel across machines.',
          ja: '複数マシンでエージェントを並列実行すること。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Meta-verification đánh giá chính evaluator bằng các ca known-good/known-bad và đối chiếu với kiểm tra tất định, giúp phát hiện lỗi như position bias.',
        en: 'Meta-verification evaluates the evaluator using known-good/known-bad cases and deterministic checks to expose flaws like position bias.',
        ja: 'メタ検証は既知の良例・悪例と決定的チェックを用いて評価器そのものを検証し、位置バイアスなどの欠陥を明らかにします。',
      },
    },
  },

  {
    id: 'computer-use-agents',
    num: 5,
    moduleId: 'multi-agent',
    ext: 'jpg',
    tag: {
      vi: 'THỊ GIÁC – HÀNH ĐỘNG TRÊN GUI',
      en: 'GUI VISION-ACTION',
      ja: 'GUI視覚・行動',
    },
    title: {
      vi: 'Agent điều khiển máy tính (CUA)',
      en: 'Computer Use Agents (CUA)',
      ja: 'コンピュータ操作エージェント（CUA）',
    },
    caption: {
      vi: 'Agent đọc màn hình, xác định tọa độ mục tiêu, thao tác, rồi kiểm tra màn hình mới.',
      en: 'The agent reads the screen, grounds a target coordinate, acts, then checks the new screen.',
      ja: '画面を読み取り、操作座標をグラウンディングし、実行後に新しい画面を確認します。',
    },
    idea: {
      vi: 'Computer use agent vận hành phần mềm như một con người: nhìn màn hình, quyết định hành động tiếp theo rồi click, gõ phím hoặc cuộn. Vòng lặp này lặp lại cho đến khi xong việc hoặc cần một bước khôi phục.',
      en: 'A computer use agent operates software the way a person does: it looks at the screen, decides the next action, and clicks, types or scrolls. The loop repeats until the task is done or a recovery step is needed.',
      ja: 'CUA（コンピュータ操作エージェント）は人間のように画面を見て、次の操作を決め、クリック・入力・スクロールを実行します。完了するか回復ステップが必要になるまでこのループを繰り返します。',
    },
    points: [
      {
        title: {
          vi: 'Grounding biến ý định thành tọa độ.',
          en: 'Grounding turns intent into coordinates.',
          ja: 'グラウンディングが意図を座標へ変換する。',
        },
        detail: {
          vi: 'Mô hình phải ánh xạ "bấm submit" tới đúng pixel hoặc phần tử UI, và lỗi grounding nhỏ cũng làm hỏng tác vụ.',
          en: 'The model must map "click submit" to the right pixel or UI element, and small grounding errors break the task.',
          ja: '「submitを押す」という意図を正確なピクセルやUI要素へ対応付ける必要があり、わずかなズレで失敗します。',
        },
      },
      {
        title: {
          vi: 'Trình duyệt headless là môi trường chạy thông dụng.',
          en: 'Headless browsers are the usual runtime.',
          ja: 'ヘッドレスブラウザが定番ランタイム。',
        },
        detail: {
          vi: 'Trình duyệt dành cho agent cung cấp ảnh chụp màn hình, cây accessibility và thao tác nhập an toàn mà không cần màn hình hiển thị.',
          en: 'An agent browser gives screenshots, the accessibility tree and safe input without a visible desktop.',
          ja: '画面表示なしにスクリーンショット・アクセシビリティツリー・安全な入力操作を提供できます。',
        },
      },
      {
        title: {
          vi: 'Vòng khôi phục quan trọng hơn một cú click.',
          en: 'Recovery loops matter more than one click.',
          ja: '1回のクリックより回復ループが重要。',
        },
        detail: {
          vi: 'Sau mỗi hành động, hãy kiểm tra màn hình mới, phát hiện trạng thái kẹt rồi thử lại hoặc lùi ra.',
          en: 'After every action, check the new screen, detect stuck states and retry or back out.',
          ja: '各操作の後に新しい画面を確認し、スタック状態を検知して再試行や戻る判断を行います。',
        },
      },
    ],
    resources: [
      {
        title: 'Computer use documentation',
        source: 'Anthropic Docs',
        url: 'https://docs.anthropic.com/en/docs/agents-and-tools/computer-use',
      },
      {
        title: 'OSWorld: benchmarking multimodal agents',
        source: 'Xie et al.',
        url: 'https://os-world.github.io/',
      },
      {
        title: 'WebArena: realistic web environment',
        source: 'Zhou et al.',
        url: 'https://webarena.dev/',
      },
    ],
    paper: 'OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments, Xie et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2404.07972',
    steps: [
      {
        label: { vi: 'Nhìn màn hình', en: 'See screen', ja: '画面取得' },
        badge: { vi: 'OBSERVE', en: 'OBSERVE', ja: '観測' },
        badgeTone: 'blue',
        title: {
          vi: 'Thu thập ảnh chụp màn hình và cây UI',
          en: 'Capture screenshot and accessibility tree',
          ja: 'スクショとUIツリーを取得',
        },
        body: [
          {
            vi: 'Mỗi vòng lặp bắt đầu bằng bước `see`: môi trường headless chụp lại **screenshot** kèm **UI / accessibility tree** (nếu có) để mô hình hiểu cấu trúc trang.',
            en: 'Each cycle opens with `see`: the headless runtime captures a **screenshot** plus the **accessibility tree** when available.',
            ja: '各ループは `see` から始まります。ヘッドレス環境が**スクリーンショット**と**アクセシビリティツリー**を取得します。',
          },
          {
            vi: 'Kết hợp cả hình ảnh lẫn cây DOM/UI giúp nhận diện chính xác hơn hẳn so với chỉ nhìn pixel.',
            en: 'Pairing vision with structured UI nodes yields much higher reliability than pixels alone.',
            ja: '視覚情報と構造化UIノードを組み合わせると、ピクセル単体より認識精度が大きく向上します。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Ưu tiên API / CLI khi có', en: 'Prefer APIs over pixels', ja: 'APIがあればGUIより優先' },
          body: {
            vi: 'CUA dành cho phần mềm không có API; nếu đã có API hoặc MCP tool thì dùng trực tiếp sẽ nhanh và bền hơn rất nhiều.',
            en: 'Use CUA for legacy GUIs without APIs; if an API or structured tool exists, it is faster and far less brittle.',
            ja: 'CUAはAPIのないGUI向けです。APIや構造化ツールがある場合はそちらを使う方が高速で壊れにくいです。',
          },
        },
      },
      {
        label: { vi: 'Grounding', en: 'Grounding', ja: '座標特定' },
        badge: { vi: 'GROUND (X, Y)', en: 'GROUND (X, Y)', ja: '座標' },
        badgeTone: 'violet',
        title: {
          vi: 'Vision model ánh xạ ý định tới tọa độ (x, y)',
          en: 'Vision model maps intent to exact (x, y) target',
          ja: '視覚モデルが意図を座標 (x, y) へ変換',
        },
        body: [
          {
            vi: '**Vision model** đọc màn hình và chuyển ý định "bấm nút submit" thành tọa độ pixel `grounded (x, y)` hoặc mã phần tử UI.',
            en: 'The **vision model** translates "click submit" into a pixel target `grounded (x, y)` or element locator.',
            ja: '**ビジョンモデル**が「submitを押す」という意図を `grounded (x, y)` や要素ロケーターへ写像します。',
          },
          {
            vi: 'Bật chế độ **tình huống lỗi** để thấy lỗi lệch tọa độ nhỏ cũng có thể bấm trượt nút `submit`!',
            en: 'Toggle **failure mode** above to see how a tiny grounding offset misses the `submit` button completely!',
            ja: '障害ケース切替を押すと、わずかな座標ズレで `submit` を押し損ねる様子が見えます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Lỗi DPI và viewport', en: 'Watch scaling & popups', ja: '解像度・ポップアップ注意' },
          body: {
            vi: 'Cookie banner, modal che nút hoặc sai khác tỉ lệ màn hình là nguyên nhân số 1 gây trượt click.',
            en: 'Cookie banners, modals, and DPI scaling mismatches are the top causes of missed clicks.',
            ja: 'Cookieバナー、モーダル重なり、DPIスケール不一致はクリックミスの最大原因です。',
          },
        },
      },
      {
        label: { vi: 'Thao tác', en: 'Act', ja: '操作実行' },
        badge: { vi: 'ACTION', en: 'ACTION', ja: '実行' },
        badgeTone: 'amber',
        title: {
          vi: 'Thực thi click, gõ phím, cuộn hoặc phím tắt',
          en: 'Dispatch click, type, scroll, or key events',
          ja: 'クリック・入力・スクロールを実行',
        },
        body: [
          {
            vi: 'Bộ thực thi gửi thao tác `click`, `type`, `scroll`, `keys` vào sandbox trình duyệt an toàn — cô lập khỏi desktop thật của người dùng.',
            en: 'The runner dispatches `click`, `type`, `scroll`, and `keys` inside an isolated browser or sandbox desktop.',
            ja: 'ランナーが隔離されたブラウザや仮想デスクトップへ `click`・`type`・`scroll`・`keys` を送出します。',
          },
          {
            vi: 'Cần có xác nhận (confirmation gate) trước các thao tác rủi ro cao như xóa dữ liệu hoặc gửi tiền.',
            en: 'Always place a confirmation gate before irreversible actions like deleting data or sending payments.',
            ja: 'データ削除や送金などの不可逆操作の前には必ず承認ゲートを挟みます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Batch cẩn thận', en: 'Re-observe between shifts', ja: '画面変化ごとに再観測' },
          body: {
            vi: 'Không ghép quá nhiều cú click liên tiếp khi chưa kiểm tra DOM mới — trang web thay đổi liên tục.',
            en: 'Avoid blindly chaining clicks without re-observing; dynamic pages shift layout constantly.',
            ja: '動的ページはレイアウトが頻繁に変わるため、確認なしに複数クリックを連結しないようにします。',
          },
        },
      },
      {
        label: { vi: 'Xác minh & hồi phục', en: 'Verify / recover', ja: '確認・回復' },
        badge: { vi: 'VERIFY LOOP', en: 'VERIFY LOOP', ja: '再確認' },
        badgeTone: 'green',
        title: {
          vi: 'Kiểm tra màn hình mới và thoát nếu bị kẹt',
          en: 'Verify the new screen and recover if stuck',
          ja: '新画面を確認し、スタック時は回復',
        },
        body: [
          {
            vi: 'Sau mỗi hành động, agent quay lại kiểm tra màn hình mới: form đã gửi thật chưa? Có thông báo lỗi đỏ không? Màn hình có đứng yên 2 vòng không?',
            en: 'After every action, inspect the updated screen: did the form submit, did an error toast appear, or did the state freeze?',
            ja: '操作後に新しい画面を確認します。フォーム送信成功か、エラー表示か、2回連続で画面が固まっていないかを判定します。',
          },
          {
            vi: 'Nếu bị kẹt, vòng **recovery** thử chiến lược khác (đóng modal, cuộn lại, quay lại URL) thay vì click điên cuồng cùng tọa độ.',
            en: 'If stuck, the **recovery** loop backs out, closes blockers, or tries an alternate path instead of hammering the same pixel.',
            ja: 'スタックしたら同じ座標を連打せず、モーダルを閉じる・戻る・別経路を試すなど回復策を取ります。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Giá trị nằm ở vòng hồi phục', en: 'Recovery beats one-shot aim', ja: '精度より回復力が効く' },
          body: {
            vi: 'Một agent có độ chính xác click 90% kèm kiểm tra phục hồi tốt luôn vượt xa agent 95% nhưng mù sau thao tác.',
            en: 'A 90%-accurate agent with strong recovery crushes a 95%-accurate agent that never checks the outcome.',
            ja: 'クリック精度95%で確認しないエージェントより、精度90%でも結果を検証して回復できる方が圧倒的に安定します。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Trong Computer Use Agents (CUA), "grounding" có nghĩa là gì?',
        en: 'What does "grounding" mean in Computer Use Agents (CUA)?',
        ja: 'CUAにおける「グラウンディング（grounding）」とは何ですか？',
      },
      options: [
        {
          vi: 'Tắt màn hình máy tính để tiết kiệm điện.',
          en: 'Turning off the monitor to save power.',
          ja: '省電力のためにディスプレイを消すこと。',
        },
        {
          vi: 'Ánh xạ ý định (như "bấm submit") thành tọa độ pixel hoặc phần tử UI chính xác trên màn hình.',
          en: 'Mapping an intent (like "click submit") to the exact pixel coordinate or UI element on screen.',
          ja: '「submitを押す」等の意図を画面上の正確なピクセル座標やUI要素へ対応付けること。',
        },
        {
          vi: 'Gộp kết quả từ 4 agent chạy song song.',
          en: 'Merging outputs from 4 parallel agents.',
          ja: '4つの並列エージェントの出力を統合すること。',
        },
        {
          vi: 'Nén system prompt vào bộ nhớ cache.',
          en: 'Compressing the system prompt into cache.',
          ja: 'システムプロンプトをキャッシュに圧縮すること。',
        },
      ],
      correctIndex: 1,
      explanation: {
        vi: 'Grounding kết nối ngôn ngữ/ý định của mô hình với đúng vị trí trên GUI; sai lệch nhỏ có thể khiến click trượt mục tiêu.',
        en: 'Grounding binds language intent to a concrete GUI coordinate or element; even small errors can miss the button.',
        ja: 'グラウンディングは言語的な意図を具体的なGUI座標・要素に結び付ける工程であり、小さな誤差でも操作失敗につながります。',
      },
    },
  },
];
