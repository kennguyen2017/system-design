import type { LessonData } from '../../types';

export const LESSONS_PART2: LessonData[] = [
  {
    id: 'cross-session-a2a',
    num: 6,
    moduleId: 'multi-agent',
    ext: 'jpg',
    tag: {
      vi: 'NHẮN TIN A2A',
      en: 'A2A MESSAGING',
      ja: 'A2Aメッセージング',
    },
    title: {
      vi: 'Phối hợp liên phiên và A2A',
      en: 'Cross-Session & A2A Coordination',
      ja: 'セッション横断協調とA2A',
    },
    caption: {
      vi: 'Các phiên bàn giao qua một bảng chung và tin nhắn A2A, kể cả khi khác thiết bị và khác thời điểm.',
      en: 'Sessions hand off through a shared board and A2A messages, even across devices and time.',
      ja: '異なるデバイス・時間帯をまたいでも、共有ボードとA2Aメッセージでセッション間を引き継ぎます。',
    },
    idea: {
      vi: 'Công việc thường trải qua nhiều phiên, nhiều thiết bị và nhiều agent không chạy cùng lúc. Phối hợp liên phiên (cross-session) truyền trạng thái qua bảng tác vụ chung và ghi chú bàn giao, còn nhắn tin giữa agent với agent (A2A) cho phép một agent kích hoạt hoặc thông báo cho agent khác từ xa.',
      en: 'Work often spans sessions, devices and agents that are not running at the same time. Cross-session coordination passes state through shared task boards and handoff notes, and agent-to-agent messaging lets one agent trigger or inform another remotely.',
      ja: '実務の作業は複数のセッション・デバイス・非同期なエージェントにまたがります。セッション横断協調は共有ボードと引き継ぎメモで状態をつなぎ、A2Aメッセージングで別のエージェントを遠隔起動・通知します。',
    },
    points: [
      {
        title: {
          vi: 'Bàn giao phải sống sót qua lần khởi động lại.',
          en: 'Handoffs must survive a restart.',
          ja: '引き継ぎは再起動後も残す。',
        },
        detail: {
          vi: 'Ghi mục tiêu, tiến độ, artifact và bước tiếp theo vào nơi bền vững trước khi phiên kết thúc.',
          en: 'Write the goal, progress, artifacts and next step somewhere durable before a session ends.',
          ja: 'セッション終了前に、目標・進捗・成果物・次の手順を永続的な場所へ書き出します。',
        },
      },
      {
        title: {
          vi: 'Bảng chung là bộ nhớ chia sẻ giữa các agent.',
          en: 'The board is shared memory between agents.',
          ja: '共有ボードがエージェント間の共通記憶。',
        },
        detail: {
          vi: 'Mỗi tác vụ có người phụ trách, trạng thái và liên kết tới artifact, để agent kế tiếp biết đã làm được gì.',
          en: 'Tasks carry an owner, status and links to artifacts, so the next agent knows what is done.',
          ja: '各タスクに担当者・状態・成果物リンクを持たせ、次のエージェントが完了状況を一目で把握できるようにします。',
        },
      },
      {
        title: {
          vi: 'Tin nhắn A2A là trigger từ xa.',
          en: 'A2A messages are remote triggers.',
          ja: 'A2Aメッセージは遠隔トリガー。',
        },
        detail: {
          vi: 'Một agent có thể đánh thức agent khác bằng một yêu cầu có cấu trúc, và phản hồi được gửi về bất đồng bộ.',
          en: 'One agent can wake another with a structured request, and the reply comes back asynchronously.',
          ja: '構造化リクエストで別エージェントを起動し、応答は非同期で受け取ります。',
        },
      },
    ],
    resources: [
      {
        title: 'Agent2Agent (A2A) protocol specification',
        source: 'A2A Project',
        url: 'https://a2a-protocol.org/',
      },
      {
        title: 'Multi-agent orchestration patterns',
        source: 'Microsoft AutoGen Docs',
        url: 'https://microsoft.github.io/autogen/',
      },
      {
        title: 'How we built our multi-agent research system',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/multi-agent-research-system',
      },
    ],
    paper: 'AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation, Wu et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2308.08155',
    steps: [
      {
        label: { vi: 'Phiên A bàn giao', en: 'Session A posts', ja: 'セッションA記録' },
        badge: { vi: 'HANDOFF', en: 'HANDOFF', ja: '引き継ぎ' },
        badgeTone: 'blue',
        title: {
          vi: 'Phiên A ghi kết quả và artifact trước khi đóng',
          en: 'Session A writes handoff notes and artifact links',
          ja: 'セッションAが終了前に引き継ぎメモと成果物を保存',
        },
        body: [
          {
            vi: 'Agent A chạy trên laptop hoàn thành bước thiết kế schema, sau đó **post** ghi chú bàn giao (`schema done`), cập nhật trạng thái việc và đính kèm liên kết `api_v2.diff`.',
            en: 'Agent A on a laptop finishes the schema step, then **posts** a handoff note (`schema done`), updates task rows, and links `api_v2.diff`.',
            ja: 'ノートPC上のAgent Aがスキーマ作業を終え、`schema done` の引き継ぎメモと `api_v2.diff` へのリンクをボードへ投稿します。',
          },
          {
            vi: 'Không có bước này, phiên kế tiếp phải đoán lại từ đầu hoặc đọc lại toàn bộ log chat dài.',
            en: 'Without durable handoffs, the next session must guess or re-read giant raw transcripts.',
            ja: 'これがないと次のセッションはゼロから推測したり、巨大なログを読み直す羽目になります。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: '4 mục tối thiểu của handoff', en: 'Minimum handoff fields', ja: '引き継ぎ必須4項目' },
          body: {
            vi: 'Gồm: `goal` (mục tiêu), `done` (đã xong), `artifacts` (tệp/link), và `next_step` (bước tiếp theo).',
            en: 'Include `goal`, `done`, `artifacts` (files/URLs), and `next_step`.',
            ja: '`goal`・`done`・`artifacts`・`next_step` の4項目を必ず残します。',
          },
        },
      },
      {
        label: { vi: 'Bảng lưu bền', en: 'Shared board', ja: '共有ボード' },
        badge: { vi: 'SHARED MEMORY', en: 'SHARED MEMORY', ja: '共有記憶' },
        badgeTone: 'violet',
        title: {
          vi: 'Bảng tác vụ giữ nguyên ngữ cảnh xuyên thời gian',
          en: 'Shared task board bridges devices and time',
          ja: '共有ボードがデバイスと時間の壁を越える',
        },
        body: [
          {
            vi: 'Dù Session A tắt máy hoàn toàn, bảng chung vẫn giữ rõ: `schema done` (từ A), `migrate API` (chờ người nhận), `write tests` (`open`), và artifact `api_v2.diff`.',
            en: 'Even after Session A closes completely, the board preserves `schema done` (from A), `migrate API`, `write tests` (`open`), and `api_v2.diff`.',
            ja: 'Session Aが完全に閉じても、`schema done`・`migrate API`・`write tests`（open）・`api_v2.diff` がボード上に残ります。',
          },
          {
            vi: 'Trạng thái và **artifact** tách khỏi hội thoại riêng giúp nhiều đội và nhiều công cụ cùng đọc được.',
            en: 'Decoupling state and **artifacts** from private chat history lets any authorized agent pick up the work.',
            ja: '状態と**成果物**を個別チャット履歴から分離することで、どの権限付きエージェントでも引き継げます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Liên kết thay vì sao chép', en: 'Link artifacts, don’t paste', ja: '貼付ではなくリンク共有' },
          body: {
            vi: 'Đặt link tới diff, commit SHA hoặc báo cáo thay vì nhét toàn bộ nội dung vào tin nhắn bàn giao.',
            en: 'Store pointers (commit SHAs, diff URLs, IDs) rather than pasting giant blobs into messages.',
            ja: '巨大な本文を貼らず、コミットSHAやdiff URLなどのポインタを記載します。',
          },
        },
      },
      {
        label: { vi: 'Kích hoạt A2A', en: 'A2A trigger', ja: 'A2A起動' },
        badge: { vi: 'REMOTE A2A', en: 'REMOTE A2A', ja: '遠隔トリガー' },
        badgeTone: 'amber',
        title: {
          vi: 'Tin nhắn A2A đánh thức Agent B ở cloud',
          en: 'A2A message remotely wakes Agent B in the cloud',
          ja: 'A2AメッセージがクラウドのAgent Bを起動',
        },
        body: [
          {
            vi: 'Một **A2A message** có cấu trúc được gửi bất đồng bộ tới Agent B đang chạy ở môi trường khác (cloud, CI runner, hoặc dịch vụ đối tác).',
            en: 'A structured **A2A message** travels asynchronously to wake Agent B on another runtime (cloud worker, CI, or external service).',
            ja: '構造化された**A2Aメッセージ**が非同期で送信され、別環境（クラウド・CI・外部サービス）のAgent Bを起こします。',
          },
          {
            vi: 'Hai agent không cần online cùng lúc — phản hồi sẽ quay lại khi Agent B hoàn tất.',
            en: 'Neither agent has to stay online simultaneously — the reply arrives asynchronously when ready.',
            ja: '両者が同時にオンラインである必要はなく、完了時に非同期で応答が返ります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Hợp đồng giao tiếp chuẩn', en: 'Standardized envelope', ja: '標準化された契約' },
          body: {
            vi: 'Mỗi gói A2A mang `task_id`, payload mục tiêu, quyền truy cập và callback để tránh thông báo mồ côi.',
            en: 'Every A2A request carries a `task_id`, scoped payload, permissions, and reply channel.',
            ja: '各A2Aリクエストに `task_id`・対象データ・権限・応答先を持たせます。',
          },
        },
      },
      {
        label: { vi: 'Phiên B tiếp tục', en: 'Session B resumes', ja: 'セッションB続行' },
        badge: { vi: 'CLAIMED B', en: 'CLAIMED B', ja: '続行完了' },
        badgeTone: 'green',
        title: {
          vi: 'Agent B nhận việc và tiếp nối mượt mà',
          en: 'Agent B claims migrate API and continues',
          ja: 'Agent Bがタスクを取得し作業を継続',
        },
        body: [
          {
            vi: 'Agent B đọc bảng chung, **claim** tác vụ `migrate API` (`claimed B`), mở `api_v2.diff` và làm tiếp đúng chỗ Agent A dừng lại.',
            en: 'Agent B reads the board, **claims** `migrate API` (`claimed B`), opens `api_v2.diff`, and picks up seamlessly where A stopped.',
            ja: 'Agent Bはボードを読み、`migrate API` を取得（`claimed B`）して `api_v2.diff` を開き、Aの続きからスムーズに進めます。',
          },
          {
            vi: 'Sau khi xong, B lại cập nhật bảng và có thể bắn A2A ngược lại cho phiên kiểm thử.',
            en: 'When finished, B updates the board again and can fire another A2A trigger for testing.',
            ja: '完了後、Bはボードを更新し、必要ならテスト用エージェントへ次のA2Aトリガーを送ります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Xác thực & phân quyền liên agent', en: 'Scope cross-agent auth', ja: '権限スコープを絞る' },
          body: {
            vi: 'Chỉ cấp cho Agent B đúng quyền cần thiết cho tác vụ được bàn giao, không chuyển tiếp token quản trị.',
            en: 'Grant Agent B only the permissions needed for that task; never forward broad admin credentials.',
            ja: 'Agent Bには該当タスクに必要な最小権限のみを渡し、管理者トークンを丸ごと転送しないようにします。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Điểm khác biệt cốt lõi giữa việc bàn giao qua bảng chung và tin nhắn A2A là gì?',
        en: 'How do a shared task board and A2A messaging complement each other?',
        ja: '共有タスクボードとA2Aメッセージングの役割分担として正しいものは？',
      },
      options: [
        {
          vi: 'Bảng chung là bộ nhớ chia sẻ bền vững giữ trạng thái/artifact; A2A là trigger có cấu trúc đánh thức agent từ xa.',
          en: 'The board stores durable shared state and artifacts; A2A sends structured remote triggers between agents.',
          ja: '共有ボードは永続的な状態・成果物を保持し、A2Aは別エージェントへの遠隔トリガーを送る。',
        },
        {
          vi: 'Bảng chung chỉ dùng cho hình ảnh, còn A2A chỉ dùng để xóa tệp.',
          en: 'The board only holds images, while A2A only deletes files.',
          ja: 'ボードは画像専用で、A2Aはファイル削除専用。',
        },
        {
          vi: 'A2A yêu cầu cả hai agent phải chạy trên cùng một tiến trình CPU.',
          en: 'A2A requires both agents to run inside the same CPU process.',
          ja: 'A2Aは両エージェントが同一プロセス上で動く必要がある。',
        },
        {
          vi: 'Dùng A2A thì không cần lưu artifact hay tiến độ nữa.',
          en: 'Using A2A removes the need to persist artifacts or progress.',
          ja: 'A2Aを使えば進捗や成果物の保存は一切不要になる。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Hai cơ chế bổ trợ nhau: bảng chung giữ trạng thái bền vững xuyên phiên, còn A2A giúp agent này đánh thức hoặc thông báo cho agent khác bất đồng bộ từ xa.',
        en: 'They complement each other: the shared board holds durable cross-session state while A2A triggers remote agents asynchronously.',
        ja: '共有ボードがセッション横断の永続記憶を担い、A2Aが遠隔エージェントを非同期に起動・通知することで協調が成立します。',
      },
    },
  },

  {
    id: 'agent-sandboxes',
    num: 7,
    moduleId: 'control',
    ext: 'jpg',
    tag: {
      vi: 'CÔ LẬP MICROVM',
      en: 'MICROVM ISOLATION',
      ja: 'MICROVM分離',
    },
    title: {
      vi: 'Sandbox cho agent',
      en: 'Agent Sandboxes',
      ja: 'エージェント・サンドボックス',
    },
    caption: {
      vi: 'Code không đáng tin chạy trong một máy cô lập dùng một lần, và lượt chạy hỏng sẽ được khôi phục về snapshot sạch.',
      en: 'Untrusted code runs in a throwaway isolated machine, and a bad run rolls back to a clean snapshot.',
      ja: '信頼できないコードを使い捨ての隔離環境で実行し、失敗時はクリーンなスナップショットへ巻き戻します。',
    },
    idea: {
      vi: 'Agent sandbox là một máy cô lập dùng một lần, nơi code do agent sinh ra và các lệnh gọi công cụ có thể chạy an toàn. MicroVM và container tạm thời giữ code của agent tách khỏi máy chủ, tệp, mạng và các bí mật của nó.',
      en: 'An agent sandbox is a throwaway isolated machine where generated code and tool calls can run safely. MicroVMs and ephemeral containers keep the agent’s code away from the host, its files, its network and its secrets.',
      ja: 'エージェント・サンドボックスは、生成コードやツール実行を安全に行うための使い捨て隔離マシンです。MicroVMや一時コンテナにより、ホスト・ファイル・ネットワーク・機密情報から隔離します。',
    },
    points: [
      {
        title: {
          vi: 'MicroVM cô lập ở ranh giới phần cứng.',
          en: 'MicroVMs isolate at the hardware boundary.',
          ja: 'MicroVMはハードウェア境界で分離する。',
        },
        detail: {
          vi: 'Các sandbox kiểu Firecracker, E2B và Modal khởi động nhanh và cho mỗi lượt chạy một ranh giới kernel riêng.',
          en: 'Firecracker, E2B and Modal style sandboxes boot fast and give each run its own kernel boundary.',
          ja: 'Firecracker・E2B・Modal型サンドボックスは高速起動しつつ、実行ごとに独立したカーネル境界を与えます。',
        },
      },
      {
        title: {
          vi: 'Giới hạn tệp và mạng.',
          en: 'Limit files and network.',
          ja: 'ファイルとネットワークを制限する。',
        },
        detail: {
          vi: 'Cấp cho lượt chạy một bản sao hệ thống tệp cô lập và một danh sách cho phép (allowlist) các đích mạng.',
          en: 'Give the run an isolated filesystem copy and an allowlist of network destinations.',
          ja: '隔離されたファイルシステムコピーと、許可リスト（allowlist）で制限された通信先のみを与えます。',
        },
      },
      {
        title: {
          vi: 'Snapshot rồi khôi phục.',
          en: 'Snapshot, then roll back.',
          ja: 'スナップショットで即座に巻き戻す。',
        },
        detail: {
          vi: 'Bắt đầu từ một snapshot sạch, và nếu lượt chạy làm hỏng trạng thái thì khôi phục snapshot thay vì gỡ lỗi một máy đã bẩn.',
          en: 'Start from a clean snapshot, and if a run breaks its state, restore the snapshot instead of debugging a dirty machine.',
          ja: 'クリーンなスナップショットから起動し、状態が壊れたら汚れた環境をデバッグせず丸ごと復元します。',
        },
      },
    ],
    resources: [
      {
        title: 'Firecracker microVM design',
        source: 'Firecracker Docs',
        url: 'https://firecracker-microvm.github.io/',
      },
      {
        title: 'Secure sandboxing for AI agents',
        source: 'E2B Docs',
        url: 'https://e2b.dev/docs',
      },
      {
        title: 'gVisor: application kernel isolation',
        source: 'gVisor Docs',
        url: 'https://gvisor.dev/docs/',
      },
    ],
    paper: 'Firecracker: Lightweight Virtualization for Serverless Applications, Agache et al. (2020)',
    paperUrl: 'https://www.usenix.org/conference/nsdi20/presentation/agache',
    steps: [
      {
        label: { vi: 'Code không tin cậy', en: 'Untrusted code', ja: 'コード生成' },
        badge: { vi: 'UNTRUSTED', en: 'UNTRUSTED', ja: '非信頼' },
        badgeTone: 'blue',
        title: {
          vi: 'Agent sinh code và lệnh công cụ có rủi ro',
          en: 'Agent produces code and shell tool calls',
          ja: 'エージェントがコードとツール呼び出しを生成',
        },
        body: [
          {
            vi: 'Agent viết script Python, cài package hoặc chạy lệnh shell tùy ý. Kể cả khi không cố ý phá hoại, nó vẫn có thể chạy nhầm `rm -rf`, đọc `.env` hoặc gặp prompt injection.',
            en: 'An agent writes scripts, installs packages, or runs shell commands. Even without malice, bugs or prompt injection can wipe files or exfiltrate `.env`.',
            ja: 'エージェントはスクリプト実行やパッケージ導入を自由に行います。悪意がなくても、バグやプロンプト注入でファイル削除や `.env` 流出が起こり得ます。',
          },
          {
            vi: 'Vì thế, code do model sinh ra **phải được xem là không đáng tin cậy** (untrusted).',
            en: 'Treat all model-generated code and tool commands as **untrusted** by default.',
            ja: 'モデルが生成したコードは原則として**信頼できない入力**として扱います。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đừng chạy trên máy chủ thật', en: 'Never exec on the host', ja: 'ホスト直実行は厳禁' },
          body: {
            vi: 'Container Docker mặc định vẫn chia sẻ chung kernel Linux với máy chủ; MicroVM hoặc gVisor bảo vệ mạnh hơn.',
            en: 'Standard containers share the host kernel; microVMs (Firecracker) or gVisor provide stronger boundaries.',
            ja: '通常のコンテナはホストカーネルを共有します。MicroVMやgVisorの方が強固な隔離境界を提供します。',
          },
        },
      },
      {
        label: { vi: 'Cô lập MicroVM', en: 'Ephemeral VM', ja: 'MicroVM隔離' },
        badge: { vi: 'ISOLATION', en: 'ISOLATION', ja: '隔離実行' },
        badgeTone: 'violet',
        title: {
          vi: 'Chạy trong sandbox với FS & mạng bị khóa chặt',
          en: 'Execute inside an isolated microVM boundary',
          ja: 'FSと通信を制限したMicroVM内で実行',
        },
        body: [
          {
            vi: '**Ephemeral sandbox** cung cấp kernel riêng, **isolated filesystem copy**, **network allowlist only**, và đảm bảo `no host secrets, no host processes`.',
            en: 'The **ephemeral sandbox** gives each run its own kernel, **isolated filesystem copy**, **network allowlist only**, and `no host secrets, no host processes`.',
            ja: '**一時サンドボックス**は独立カーネル・**隔離FSコピー**・**許可リストのみの通信**を提供し、ホストの機密やプロセスを遮断します。',
          },
          {
            vi: 'Nếu agent cần gọi API có khóa bí mật, proxy bên ngoài sẽ gắn token thay vì đưa key trực tiếp vào sandbox.',
            en: 'If an external API needs credentials, inject them at an egress proxy — never put raw keys inside the VM.',
            ja: '外部API鍵が必要な場合はVM内に置かず、外側のプロキシ経由で付与します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Ranh giới phòng thủ nhiều lớp', en: 'Defense in depth', ja: '多層防御の徹底' },
          body: {
            vi: 'Cô lập phần cứng + allowlist mạng + không gắn secret giúp giới hạn tối đa bán kính thiệt hại.',
            en: 'Hardware isolation + egress allowlist + zero secrets inside shrinks blast radius near zero.',
            ja: 'ハードウェア隔離＋通信許可リスト＋機密非配置で、被害範囲を極小化します。',
          },
        },
      },
      {
        label: { vi: 'Hỏng trạng thái', en: 'State breaks', ja: '環境破損' },
        badge: { vi: 'DIRTY STATE', en: 'DIRTY STATE', ja: '状態破損' },
        badgeTone: 'red',
        title: {
          vi: 'Lượt chạy lỗi làm bẩn môi trường',
          en: 'A bad run corrupts filesystem or package state',
          ja: '失敗実行で環境が汚れる',
        },
        body: [
          {
            vi: 'Trong quá trình thử nghiệm, agent có thể cài xung đột dependency, ghi đè config hoặc treo process nền.',
            en: 'During exploration, an agent can break dependencies, overwrite configs, or leak runaway background processes.',
            ja: '試行錯誤中に依存関係が壊れたり、設定を上書きしたり、暴走プロセスが残ることがあります。',
          },
          {
            vi: 'Thay vì mất thời gian dọn tay một máy đã bẩn, ta **vứt bỏ luôn** trạng thái hỏng đó.',
            en: 'Never waste steps debugging or manually cleaning a dirty machine — discard it cleanly.',
            ja: '汚れた環境を手作業で修復せず、**丸ごと破棄**するのが正解です。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Coi sandbox như gia súc, không phải thú cưng', en: 'Cattle, not pets', ja: '使い捨て前提の設計' },
          body: {
            vi: 'Môi trường tái tạo được trong vài trăm ms giúp mỗi thử nghiệm công bằng và lặp lại được 100%.',
            en: 'Disposable sub-second VMs keep every agent run reproducible and free of hidden residue.',
            ja: '数百ミリ秒で作り直せる環境なら、毎回の実行が再現可能で前回残骸の影響を受けません。',
          },
        },
      },
      {
        label: { vi: 'Rollback sạch', en: 'Clean rollback', ja: '復元完了' },
        badge: { vi: 'SNAPSHOT', en: 'SNAPSHOT', ja: '復元' },
        badgeTone: 'green',
        title: {
          vi: 'Khôi phục tức thì về snapshot sạch ban đầu',
          en: 'Roll back instantly to the clean snapshot',
          ja: 'クリーンスナップショットへ即座に復元',
        },
        body: [
          {
            vi: 'Hệ thống nạp lại **snapshot: clean** — giống hệt trạng thái trước khi chạy lệnh lỗi — để agent thử nhánh giải pháp khác hoặc chạy bài eval tiếp theo.',
            en: 'The runtime restores **snapshot: clean** in milliseconds so the agent can retry a new branch or start the next eval task cleanly.',
            ja: '**snapshot: clean** をミリ秒単位で復元し、別アプローチの再試行や次の評価タスクを真っ新な状態から開始します。',
          },
          {
            vi: 'Nhờ snapshot/branching, ta thậm chí có thể **chạy song song 10 giả thuyết** từ cùng một trạng thái!',
            en: 'Snapshots also unlock parallel branching — fork 10 attempts from the exact same filesystem state!',
            ja: 'スナップショットは並列分岐にも有効で、同一状態から10通りの仮説を同時実験できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Snapshot cho eval công bằng', en: 'Ideal for eval harnesses', ja: '評価ハーネスに最適' },
          body: {
            vi: 'SWE-bench và các bộ eval thực chiến đều dựa vào snapshot để không rò rỉ kết quả giữa các test case.',
            en: 'Benchmarks like SWE-bench rely on clean snapshots so one task cannot leak state into the next.',
            ja: 'SWE-bench等の実践評価は、タスク間の状態リークを防ぐためクリーンなスナップショットを活用しています。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao MicroVM (như Firecracker) thường được ưu tiên hơn container Docker mặc định cho sandbox của agent?',
        en: 'Why are microVMs (like Firecracker) often preferred over default Docker containers for agent sandboxes?',
        ja: 'エージェント・サンドボックスで標準DockerよりMicroVMが好まれる理由は？',
      },
      options: [
        {
          vi: 'Vì MicroVM cấp cho mỗi lượt chạy một ranh giới kernel riêng ở mức phần cứng và hỗ trợ snapshot/rollback nhanh.',
          en: 'Because microVMs give each run a hardware-isolated kernel boundary and fast snapshot/rollback.',
          ja: '実行ごとにハードウェア分離された独立カーネル境界と高速スナップショット復元を提供するから。',
        },
        {
          vi: 'Vì MicroVM tự động sửa lỗi code cho agent mà không cần LLM.',
          en: 'Because microVMs automatically fix bugs without an LLM.',
          ja: 'LLMなしでMicroVMがコードを自動修正するから。',
        },
        {
          vi: 'Vì MicroVM cho phép agent đọc toàn bộ tệp bí mật trên host cho tiện.',
          en: 'Because microVMs let the agent read host secrets freely.',
          ja: 'ホストの機密ファイルへ自由にアクセスできるから。',
        },
        {
          vi: 'Vì container Docker không thể chạy ngôn ngữ Python.',
          en: 'Because Docker containers cannot run Python.',
          ja: 'DockerコンテナではPythonを実行できないから。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'MicroVM cô lập ở ranh giới phần cứng với kernel riêng thay vì dùng chung kernel với host, kết hợp snapshot sạch để rollback tức thì.',
        en: 'MicroVMs isolate at the hardware boundary with a dedicated kernel and support fast clean snapshots and rollback.',
        ja: 'MicroVMは専用カーネルを持つハードウェア境界で分離でき、クリーンなスナップショットからの即座のロールバックも可能です。',
      },
    },
  },

  {
    id: 'test-time-compute',
    num: 8,
    moduleId: 'compute',
    ext: 'jpg',
    tag: {
      vi: 'SUY LUẬN LẶP',
      en: 'LOOPED REASONING',
      ja: '反復推論',
    },
    title: {
      vi: 'Mở rộng tính toán lúc suy luận',
      en: 'Test-Time Compute Scaling',
      ja: 'テスト時計算スケーリング',
    },
    caption: {
      vi: 'Dùng thêm tính toán lúc suy luận: lấy mẫu song song, để verifier chọn, hoặc lặp lại quá trình suy luận.',
      en: 'Spend more compute at inference: sample in parallel, let a verifier pick, or loop the reasoning.',
      ja: '推論時に計算資源を追加投入します：並列サンプリング＋検証器選択、または同じ重みでの反復推論。',
    },
    idea: {
      vi: 'Test-time compute dành thêm tính toán trong lúc trả lời, thay vì chỉ huấn luyện một mô hình lớn hơn. Các dạng phổ biến là lấy nhiều lần thử song song rồi để verifier xếp hạng lại, hoặc lặp các bước suy luận qua cùng bộ trọng số.',
      en: 'Test-time compute spends more computation while answering, instead of only training a bigger model. Common forms are sampling many attempts in parallel and letting a verifier rerank them, or looping reasoning steps through the same weights.',
      ja: 'テスト時計算は、より巨大なモデルを学習する代わりに回答時の計算量を増やす戦略です。複数案を並列生成して検証器で再ランク付けする方法や、同じ重みで推論ステップを反復する方法が代表的です。',
    },
    points: [
      {
        title: {
          vi: 'Thử nhiều lần chỉ có ích khi có bộ chọn.',
          en: 'More attempts help only with a selector.',
          ja: '多数試行は選択器があって初めて効く。',
        },
        detail: {
          vi: 'Mẫu song song hữu ích khi verifier hoặc reranker phân biệt được lần thử tốt với lần thử xấu.',
          en: 'Parallel samples are useful when a verifier or reranker can tell the good ones from the bad ones.',
          ja: '検証器やリランカーが良い案と悪い案を識別できて初めて、並列サンプリングが効果を発揮します。',
        },
      },
      {
        title: {
          vi: 'Suy luận lặp tái sử dụng mô hình.',
          en: 'Looped reasoning reuses the model.',
          ja: '反復推論は同じモデルを再利用する。',
        },
        detail: {
          vi: 'Các lượt chạy thêm tinh chỉnh câu trả lời mà không thêm tham số.',
          en: 'Extra passes refine an answer without adding parameters.',
          ja: 'パラメータを増やさずに、追加パスで回答を洗練できます。',
        },
      },
      {
        title: {
          vi: 'Tính toán là một khoản ngân sách.',
          en: 'Compute is a budget.',
          ja: '計算量は予算として配分する。',
        },
        detail: {
          vi: 'Suy luận thêm tốn độ trễ và token, nên hãy dùng cho bài toán khó, không dùng cho bài dễ.',
          en: 'Extra inference costs latency and tokens, so spend it on hard problems, not easy ones.',
          ja: '追加推論は遅延とトークンを消費するため、易しい問題ではなく難問に集中投下します。',
        },
      },
    ],
    resources: [
      {
        title: 'Scaling LLM Test-Time Compute Optimally',
        source: 'Snell et al.',
        url: 'https://arxiv.org/abs/2408.03314',
      },
      {
        title: "Let's Verify Step by Step",
        source: 'Lightman et al.',
        url: 'https://arxiv.org/abs/2305.20050',
      },
      {
        title: 'Chain-of-Thought Prompting',
        source: 'Wei et al.',
        url: 'https://arxiv.org/abs/2201.11903',
      },
    ],
    paper: 'Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters, Snell et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2408.03314',
    steps: [
      {
        label: { vi: 'Bài toán khó', en: 'Hard problem', ja: '難問投入' },
        badge: { vi: 'BUDGET', en: 'BUDGET', ja: '予算配分' },
        badgeTone: 'blue',
        title: {
          vi: 'Chỉ mở rộng suy luận khi bài toán đáng chi',
          en: 'Spend extra inference only on hard prompts',
          ja: '難しい問題にだけ追加計算を割り当てる',
        },
        body: [
          {
            vi: 'Đổi từ "mô hình lớn hơn lúc train" sang "suy nghĩ lâu hơn lúc inference". Với câu hỏi phân loại dễ, 1 lượt gọi nhanh đã đủ.',
            en: 'Shift effort from "bigger model at train time" to "longer thought at inference time". Trivial queries only need one cheap pass.',
            ja: '「学習時に巨大化する」代わりに「推論時に長く考える」アプローチです。簡単な分類なら1回の高速推論で十分です。',
          },
          {
            vi: 'Với bài toán khó (kiến trúc, toán, sửa bug phức tạp), ta cấp thêm **test-time compute budget**.',
            en: 'For hard reasoning (math, architecture, subtle bugs), allocate a larger **test-time compute budget**.',
            ja: '数学・設計・難バグ修正などには、より大きな**テスト時計算予算**を配分します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Mô hình nhỏ nghĩ lâu có thể thắng', en: 'Smaller model + compute wins', ja: '小モデルでも難問で勝てる' },
          body: {
            vi: 'Nghiên cứu Snell et al. (2024) cho thấy phân bổ tính toán lúc suy luận tối ưu có thể hiệu quả hơn tăng tham số 14×.',
            en: 'Snell et al. (2024) showed optimal test-time compute can beat scaling model parameters in many regimes.',
            ja: 'Snell et al. (2024) は最適なテスト時計算配分がパラメータ拡大より効率的になり得ることを示しました。',
          },
        },
      },
      {
        label: { vi: 'Lấy mẫu song song', en: 'Parallel sample', ja: '並列生成' },
        badge: { vi: 'BEST-OF-N', en: 'BEST-OF-N', ja: '並列候補' },
        badgeTone: 'violet',
        title: {
          vi: 'Sinh nhiều lời giải ứng viên cùng lúc',
          en: 'Generate multiple candidate attempts in parallel',
          ja: '複数の回答候補を並列生成する',
        },
        body: [
          {
            vi: 'Chiến lược **parallel samples** sinh `attempt 1..4` đồng thời từ cùng bài toán khó, tăng xác suất ít nhất một nhánh đi đúng hướng.',
            en: '**Parallel sampling** spawns `attempt 1..4` concurrently, boosting the odds that at least one trajectory solves it.',
            ja: '**並列サンプリング**で `attempt 1..4` を同時生成し、少なくとも1案が正解に到達する確率を高めます。',
          },
          {
            vi: 'Các nhánh chạy song song nên tốn thêm token nhưng không nhân độ trễ lên 4 lần.',
            en: 'Because attempts run concurrently, latency stays close to one pass while token cost scales by N.',
            ja: '並列実行のためトークン消費はN倍でも、待ち時間は1回分に近い水準に保てます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đa dạng hóa nhiệt độ', en: 'Watch sample diversity', ja: '多様性に注意' },
          body: {
            vi: 'Nếu temperature = 0, cả 4 mẫu sẽ giống hệt nhau — vô ích khi muốn tìm lời giải tốt hơn.',
            en: 'Sampling at temperature 0 produces identical copies — you need diversity for Best-of-N to help.',
            ja: 'temperature=0 では4案とも同一になり意味がありません。候補の多様性が必要です。',
          },
        },
      },
      {
        label: { vi: 'Verifier xếp hạng', en: 'Verifier picks', ja: '検証器選択' },
        badge: { vi: 'RERANK', en: 'RERANK', ja: '再ランク' },
        badgeTone: 'green',
        title: {
          vi: 'Verifier chấm và chọn lời giải tốt nhất',
          en: 'Verifier reranks candidates and selects the best',
          ja: '検証器が候補を採点し最良案を選ぶ',
        },
        body: [
          {
            vi: 'Không có **verifier / reranker** (bộ test, proof checker, hoặc PRM), ta không biết chọn `attempt 2` hay `attempt 3`!',
            en: 'Without a **verifier / reranker** (tests, proof checker, or PRM), you cannot tell whether `attempt 2` beats `attempt 3`!',
            ja: '**検証器／リランカー**（テスト・証明検証・PRM）がなければ、どの候補が最良か判別できません。',
          },
          {
            vi: 'Verifier biến bài toán "tạo đúng ngay lần đầu" dễ hơn thành "chọn đúng trong N lần thử".',
            en: 'Verification is often much easier than generation — picking the winner turns exploration into accuracy.',
            ja: '多くの領域では「生成」より「検証」が容易なため、最良案選択で精度が大きく伸びます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Định luật bất đối xứng', en: 'Generation vs verification', ja: '生成と検証の非対称性' },
          body: {
            vi: 'Tìm lời giải khó hơn nhiều so với kiểm tra lời giải — tận dụng ưu thế này bất cứ khi nào có verifier.',
            en: 'Exploit tasks where checking an answer is far cheaper than discovering it.',
            ja: '解答を見つけるより検証する方が安いタスクでは、特に大きな効果が得られます。',
          },
        },
      },
      {
        label: { vi: 'Suy luận lặp', en: 'Looped passes', ja: '反復推論' },
        badge: { vi: 'REFINE', en: 'REFINE', ja: '反復洗練' },
        badgeTone: 'amber',
        title: {
          vi: 'Lặp các bước suy luận qua cùng bộ trọng số',
          en: 'Refine sequentially across looped reasoning steps',
          ja: '同じ重みで推論ステップを反復洗練',
        },
        body: [
          {
            vi: 'Chiến lược thứ hai là **looped reasoning**: `step 1 → step 2 → step 3 → step 4` chạy qua cùng bộ trọng số để tự phản biện và tinh chỉnh lời giải.',
            en: 'The second lever is **looped reasoning**: running `step 1 → step 2 → step 3 → step 4` through the same weights to refine instead of growing parameters.',
            ja: 'もう一つの軸は**反復推論**です。同じモデル重みで `step 1 → 2 → 3 → 4` と回し、パラメータを増やさず精度を高めます。',
          },
          {
            vi: 'Thực tế thường kết hợp cả hai: song song nhiều hướng + mỗi hướng được tinh chỉnh tuần tự.',
            en: 'Top systems combine both: sequential refinement inside each branch plus verifier selection across branches.',
            ja: '実際の高性能システムでは、並列探索と逐次洗練の両方を組み合わせます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Đo chi phí trên mỗi lời giải đúng', en: 'Track cost per win', ja: '正答あたりコストで計測' },
          body: {
            vi: 'Luôn vẽ đường cong accuracy vs tokens để biết điểm dừng tối ưu (diminishing returns).',
            en: 'Plot accuracy vs. token budget so you stop where marginal gains flatten out.',
            ja: '精度とトークン予算の曲線を描き、収穫逓減する最適停止点を見つけましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Điều kiện bắt buộc để lấy mẫu song song (parallel sampling / Best-of-N) mang lại hiệu quả thực sự là gì?',
        en: 'What is required for parallel sampling (Best-of-N) to actually improve final accuracy?',
        ja: '並列サンプリング（Best-of-N）が最終精度を高めるために不可欠な要素は？',
      },
      options: [
        {
          vi: 'Phải có một verifier hoặc reranker đủ tốt để phân biệt lần thử đúng với lần thử sai.',
          en: 'A reliable verifier or reranker that can distinguish good attempts from bad ones.',
          ja: '良い候補と悪い候補を見分けられる信頼できる検証器・リランカー。',
        },
        {
          vi: 'Phải đặt temperature = 0 cho mọi lần lấy mẫu.',
          en: 'Setting temperature = 0 across all samples.',
          ja: '全サンプルで temperature=0 に固定すること。',
        },
        {
          vi: 'Phải tăng số tham số của mô hình gấp đôi sau mỗi lần thử.',
          en: 'Doubling model parameters between attempts.',
          ja: '試行ごとにモデルパラメータを倍増させること。',
        },
        {
          vi: 'Chọn ngẫu nhiên một mẫu bất kỳ trong N mẫu.',
          en: 'Picking one random sample from the N candidates.',
          ja: 'N個の候補からランダムに1つ選ぶこと。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Sinh ra nhiều câu trả lời chỉ giúp tăng tỉ lệ xuất hiện đáp án đúng; bạn bắt buộc cần verifier/reranker để chọn đúng đáp án đó.',
        en: 'Multiple attempts raise the chance a good answer exists, but only a verifier/reranker can reliably pick it out.',
        ja: '複数生成は正解候補が混ざる確率を上げるだけであり、それを確実に選び出す検証器・リランカーが必須です。',
      },
    },
  },

  {
    id: 'agent-evals',
    num: 9,
    moduleId: 'verification',
    ext: 'jpg',
    tag: {
      vi: 'CHẤM ĐIỂM QUỸ ĐẠO',
      en: 'TRAJECTORY GRADING',
      ja: '軌跡評価',
    },
    title: {
      vi: 'Đánh giá agent và chấm điểm quỹ đạo',
      en: 'Agent Evals & Trajectory Grading',
      ja: 'エージェント評価と軌跡グレーディング',
    },
    caption: {
      vi: 'Chấm điểm toàn bộ quỹ đạo, đo độ tin cậy qua các lượt chạy lặp lại, và chạy lại một golden set cố định.',
      en: 'Grade the whole trajectory, measure reliability across repeated runs, and rerun a frozen golden set.',
      ja: '全実行軌跡を採点し、反復実行で信頼性を測り、固定ゴールデンセットを再実行します。',
    },
    idea: {
      vi: 'Agent eval chấm toàn bộ con đường agent đi: kế hoạch, lệnh gọi công cụ, chỉnh sửa và câu trả lời cuối. Chấm điểm quỹ đạo (trajectory grading) tìm ra bước đi sai, còn các chỉ số độ tin cậy cho biết thành công có lặp lại được hay không.',
      en: 'Agent evals grade the whole path an agent takes: plans, tool calls, edits and the final answer. Trajectory grading finds the step that went wrong, and reliability metrics show whether success repeats.',
      ja: 'エージェント評価は、計画・ツール呼び出し・編集・最終回答という全経路を採点します。軌跡評価で誤りのステップを特定し、信頼性指標で成功の再現性を測ります。',
    },
    points: [
      {
        title: {
          vi: 'Câu trả lời cuối có thể che giấu một con đường tồi.',
          en: 'The final answer can hide a bad path.',
          ja: '最終回答だけでは悪質な経路を見逃す。',
        },
        detail: {
          vi: 'Agent có thể ra kết quả đúng qua tệp sai, lệnh gọi lãng phí hoặc hành động không an toàn.',
          en: 'An agent can reach the right result through wrong files, wasted calls or unsafe actions.',
          ja: '誤ったファイル編集や無駄なツール呼び出し、危険な操作を経ても偶々正解に達することがあります。',
        },
      },
      {
        title: {
          vi: 'pass@k không phải là độ tin cậy.',
          en: 'pass@k is not reliability.',
          ja: 'pass@k は信頼性ではない。',
        },
        detail: {
          vi: 'pass@k hỏi liệu có lần nào trong k lần thử thành công. pass^k hỏi liệu cả k lượt chạy đều thành công — và đó mới là điều người dùng cảm nhận.',
          en: 'pass@k asks whether any of k tries worked. pass^k asks whether all k runs worked, which is what users feel.',
          ja: 'pass@k は「k回中1回でも成功」、pass^k は「k回すべて成功」。ユーザーが体感するのは後者です。',
        },
      },
      {
        title: {
          vi: 'Đóng băng một golden set và chạy lại.',
          en: 'Freeze a golden set and rerun it.',
          ja: 'ゴールデンセットを固定し再実行する。',
        },
        detail: {
          vi: 'Một bộ hồi quy (regression harness) trên các ca cố định sẽ bắt được sự sụt giảm sau khi đổi prompt, công cụ hoặc mô hình.',
          en: 'A regression harness on fixed cases catches drops after a prompt, tool or model change.',
          ja: '固定ケースの回帰ハーネスがあれば、プロンプト・ツール・モデル変更後の劣化を確実に捕捉できます。',
        },
      },
    ],
    resources: [
      {
        title: 'tau-bench: tool-agent-user interaction',
        source: 'Yao et al.',
        url: 'https://arxiv.org/abs/2406.12045',
      },
      {
        title: 'SWE-bench',
        source: 'Jimenez et al.',
        url: 'https://www.swebench.com/',
      },
      {
        title: 'Demystifying evals for AI agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents',
      },
    ],
    paper: 'tau-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains, Yao et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2406.12045',
    steps: [
      {
        label: { vi: 'Soi quỹ đạo', en: 'Trajectory', ja: '軌跡の確認' },
        badge: { vi: 'PATH AUDIT', en: 'PATH AUDIT', ja: '経路監査' },
        badgeTone: 'red',
        title: {
          vi: 'Tìm bước đi sai ẩn dưới câu trả lời đúng',
          en: 'Catch bad intermediate steps hidden by a good answer',
          ja: '最終結果に隠れた途中ステップの誤りを検出',
        },
        body: [
          {
            vi: 'Nhìn chuỗi `plan → search → edit file → run tests → report`: dù bước cuối báo cáo đẹp, agent đã **sửa nhầm tệp** (`wrong file edited`) ở bước 3!',
            en: 'Look at `plan → search → edit file → run tests → report`: even if tests somehow pass, step 3 hit `wrong file edited`!',
            ja: '`plan → search → edit file → run tests → report` の途中、ステップ3で `wrong file edited` が起きています。',
          },
          {
            vi: '**Trajectory grading** kiểm tra từng lệnh gọi công cụ, đối số và tác dụng phụ thay vì chỉ chấm output cuối.',
            en: '**Trajectory grading** inspects tool choices, arguments, and side effects — not just the final message.',
            ja: '**軌跡評価**は最終出力だけでなく、ツール選択・引数・副作用まで全ステップを監査します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đúng vì ăn may rất nguy hiểm', en: 'Lucky passes hide debt', ja: 'まぐれ当たりは危険' },
          body: {
            vi: 'Một agent bypass unit test hoặc hardcode giá trị vẫn pass output check nếu không soi quỹ đạo.',
            en: 'An agent that skips a check or edits the test file can look "green" without trajectory grading.',
            ja: 'テストファイルを書き換えたり検証を飛ばしたりしても、最終結果だけでは緑に見えてしまいます。',
          },
        },
      },
      {
        label: { vi: 'pass@k vs pass^k', en: 'pass@k vs ^k', ja: '信頼性指標' },
        badge: { vi: 'RELIABILITY', en: 'RELIABILITY', ja: '再現性' },
        badgeTone: 'amber',
        title: {
          vi: 'Phân biệt khả năng tối đa với độ tin cậy thực tế',
          en: 'Separate capability (pass@k) from reliability (pass^k)',
          ja: '能力上限（pass@k）と信頼性（pass^k）を分ける',
        },
        body: [
          {
            vi: 'Dải `pass@k` ở trên chỉ cần **1/4 lượt đạt** là xanh (nó đo năng lực tối đa khi được thử lại). Nhưng người dùng thật chỉ chạy 1 lần!',
            en: '`pass@k` counts success if **at least 1 of k runs** passes (upper-bound capability). Real users only see one run!',
            ja: '`pass@k` は**k回中1回でも成功**ならOK（能力上限）。しかし実際のユーザーは1回しか実行しません！',
          },
          {
            vi: 'Dải `pass^k` đòi hỏi **cả k lượt đều đạt**. Nếu pass@1 = 75%, thì `pass^4` tụt xuống chỉ còn ~32%!',
            en: '`pass^k` demands **all k runs succeed**. Even at 75% per run, `pass^4` drops to roughly 32%!',
            ja: '`pass^k` は**k回すべて成功**を要求します。単発75%でも `pass^4` は約32%まで急落します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Dùng pass^k cho production', en: 'Ship on pass^k, not @k', ja: '本番判断は pass^k で' },
          body: {
            vi: 'Benchmark học thuật hay khoe `pass@k`; sản phẩm thật cần tối ưu `pass^k` để khách hàng tin tưởng.',
            en: 'Research papers highlight `pass@k`; customer-facing workflows live and die by `pass^k`.',
            ja: '論文は `pass@k` を強調しがちですが、製品品質を決めるのは `pass^k` です。',
          },
        },
      },
      {
        label: { vi: 'Golden set', en: 'Golden set', ja: '回帰セット' },
        badge: { vi: 'REGRESSION', en: 'REGRESSION', ja: '回帰検証' },
        badgeTone: 'blue',
        title: {
          vi: 'Chạy lại tập ca chuẩn cố định sau mỗi thay đổi',
          en: 'Rerun a frozen golden set after every change',
          ja: '変更のたびに固定ゴールデンセットを再実行',
        },
        body: [
          {
            vi: 'Bảng **golden set + regression** so sánh `before` và `after`: `long ticket` vừa cải thiện (`✗ → ✓`), nhưng `csv export` lại bị tụt hạng (`✓ → ✗`)!',
            en: 'The **golden set + regression** table compares `before` vs `after`: `long ticket` improved (`✗ → ✓`), yet `csv export` silently regressed (`✓ → ✗`)!',
            ja: '比較表で `before` と `after` を見ると、`long ticket` は改善（`✗ → ✓`）した一方、`csv export` が劣化（`✓ → ✗`）しています。',
          },
          {
            vi: 'Đóng băng đề thi giúp bạn biết chính xác thay đổi nào thực sự tiến bộ và thay đổi nào làm hỏng ca cũ.',
            en: 'Freezing the cases exposes real regressions caused by prompt tweaks, tool edits, or model swaps.',
            ja: '問題セットを固定すれば、プロンプト修正・ツール改修・モデル更新による回帰を即座に発見できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Đưa bug thật vào golden set', en: 'Harvest production failures', ja: '本番障害を問題化' },
          body: {
            vi: 'Mỗi khi khách hàng gặp lỗi mới, biến nó thành 1 ca hồi quy cố định để lỗi đó không bao giờ quay lại.',
            en: 'Every real user bug should graduate into a permanent regression test case.',
            ja: '本番で起きた不具合はすべて永久的な回帰ケースへ昇格させ、再発を防ぎます。',
          },
        },
      },
      {
        label: { vi: 'Cổng phát hành', en: 'Release gate', ja: '出荷ゲート' },
        badge: { vi: 'GATE', en: 'GATE', ja: '判定' },
        badgeTone: 'green',
        title: {
          vi: 'Chặn merge nếu độ tin cậy tụt dưới ngưỡng',
          en: 'Block releases when regression tests drop',
          ja: '劣化があればリリースを自動ブロック',
        },
        body: [
          {
            vi: 'Gắn eval harness vào CI: chỉ phát hành prompt/harness mới khi **không tụt các ca cốt lõi** và chỉ số `pass^k` đạt ngưỡng.',
            en: 'Wire the eval suite into CI so changes ship only when core golden cases hold and `pass^k` clears the threshold.',
            ja: '評価ハーネスをCIへ組み込み、主要ケースの非劣化と `pass^k` 基準達成を出荷条件にします。',
          },
          {
            vi: 'Đo song song chất lượng, độ trễ, số bước gọi công cụ và chi phí trên mỗi tác vụ.',
            en: 'Track quality alongside latency, tool-call count, and cost per completed task.',
            ja: '品質だけでなく、レイテンシ・ツール呼び出し回数・タスクあたりコストも併せて監視します。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Nhỏ mà sắc hơn to mà mờ', en: 'Start with 20 sharp cases', ja: 'まず鋭い20件から' },
          body: {
            vi: 'Không cần đợi 1.000 ca eval; 20–50 tác vụ thật đại diện có grader tốt đã phát hiện phần lớn hồi quy.',
            en: '20–50 real, representative tasks with strict graders catch most regressions long before 1,000 noisy ones.',
            ja: 'ノイズの多い1000件より、厳密な評価器が付いた実務20〜50件の方がはるかに多くの回帰を捉えます。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Điểm khác nhau giữa `pass@k` và `pass^k` là gì?',
        en: 'What is the difference between `pass@k` and `pass^k`?',
        ja: '`pass@k` と `pass^k` の違いとして正しいものはどれですか？',
      },
      options: [
        {
          vi: '`pass@k` là ít nhất 1 trong k lượt thành công; `pass^k` là cả k lượt chạy đều thành công.',
          en: '`pass@k` checks if at least 1 of k tries succeeds; `pass^k` checks if all k runs succeed.',
          ja: '`pass@k` はk回中1回以上成功、`pass^k` はk回すべて成功する確率。',
        },
        {
          vi: '`pass@k` chỉ dùng cho tiếng Anh, còn `pass^k` dùng cho mọi ngôn ngữ.',
          en: '`pass@k` is for English only, `pass^k` is multilingual.',
          ja: '`pass@k` は英語専用、`pass^k` は多言語用。',
        },
        {
          vi: '`pass^k` luôn lớn hơn hoặc bằng `pass@k`.',
          en: '`pass^k` is always greater than or equal to `pass@k`.',
          ja: '`pass^k` は常に `pass@k` 以上になる。',
        },
        {
          vi: 'Cả hai đều chỉ đo tốc độ sinh token trên giây.',
          en: 'Both only measure token generation speed per second.',
          ja: 'どちらも1秒あたりのトークン生成速度のみを測る。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Người dùng thực tế cảm nhận độ ổn định qua `pass^k` (thành công lặp lại ở mọi lượt), còn `pass@k` đo khả năng đạt được ít nhất một lần khi thử k lần.',
        en: 'Users experience consistency (`pass^k`, every run passing), whereas `pass@k` measures whether any of k attempts worked.',
        ja: '実際の利用者が感じる安定性は全回成功の `pass^k` であり、`pass@k` はk回試行して1回でも当たれば合格になる上限指標です。',
      },
    },
  },

  {
    id: 'rlvr-grpo-prm',
    num: 10,
    moduleId: 'compute',
    ext: 'jpg',
    tag: {
      vi: 'PHẦN THƯỞNG KIỂM CHỨNG ĐƯỢC',
      en: 'VERIFIABLE REWARDS',
      ja: '検証可能報酬',
    },
    title: {
      vi: 'RLVR, GRPO và Process Reward Model',
      en: 'RLVR, GRPO & Process Reward Models',
      ja: 'RLVR・GRPO・プロセス報酬モデル',
    },
    caption: {
      vi: 'Bộ kiểm tra chấm từng đầu ra, GRPO so sánh điểm trong nhóm, và PRM chấm từng bước.',
      en: 'A checker scores each output, GRPO compares scores within the group, and a PRM scores each step.',
      ja: '検証器が各出力を採点し、GRPOがグループ内比較で更新し、PRMが各推論ステップを評価します。',
    },
    idea: {
      vi: 'RLVR huấn luyện mô hình bằng những phần thưởng mà bộ kiểm tra xác minh được, như đáp án đúng hoặc vượt qua test. GRPO so sánh một nhóm đầu ra cho cùng một prompt và cập nhật policy dựa trên điểm tương đối, không cần critic riêng. Process reward model (PRM) chấm từng bước suy luận.',
      en: 'RLVR trains a model with rewards a checker can verify, such as a correct answer or passing tests. GRPO compares a group of outputs to the same prompt and updates the policy from relative scores, without a separate critic. Process reward models score individual reasoning steps.',
      ja: 'RLVRは正解一致やテスト通過など、検証器で確認可能な報酬を使ってモデルを強化学習します。GRPOは同一プロンプトに対する出力群を相対評価し、別個のCriticなしで方策を更新します。PRMは個々の推論ステップを採点します。',
    },
    points: [
      {
        title: {
          vi: 'Phần thưởng kiểm chứng được khó bị lách hơn.',
          en: 'Verifiable rewards resist gaming better.',
          ja: '検証可能報酬は報酬ハッキングに強い。',
        },
        detail: {
          vi: 'Bộ kiểm tra gắn với tác vụ khó đánh lừa hơn điểm ưu tiên do mô hình học ra, nhưng chỉ khi bộ kiểm tra đáng tin.',
          en: 'A checker tied to the task is harder to fool than a learned preference score, but only if the checker is sound.',
          ja: 'タスクに紐付いた検証器は学習済み選好モデルより騙しにくいですが、検証器自体の健全性が条件です。',
        },
      },
      {
        title: {
          vi: 'GRPO không cần critic.',
          en: 'GRPO is critic-free.',
          ja: 'GRPOはCriticモデルが不要。',
        },
        detail: {
          vi: 'Phần thưởng trung bình của nhóm làm đường cơ sở, nên mỗi đầu ra được đánh giá so với các đầu ra cùng nhóm.',
          en: 'The group’s average reward is the baseline, so each output is judged relative to its siblings.',
          ja: 'グループ内の平均報酬をベースラインに使い、各出力を同じグループの兄弟出力との相対値で評価します。',
        },
      },
      {
        title: {
          vi: 'PRM chấm từng bước.',
          en: 'PRMs grade the steps.',
          ja: 'PRMは各ステップを採点する。',
        },
        detail: {
          vi: 'Phần thưởng cấp bước cho thấy suy luận sai ở đâu và giúp xếp hạng lại các lời giải ứng viên.',
          en: 'Step-level rewards show where reasoning went wrong and help rerank candidate solutions.',
          ja: 'ステップ単位の報酬で推論のどこで誤ったかが分かり、候補解のリランキングにも役立ちます。',
        },
      },
    ],
    resources: [
      {
        title: 'DeepSeekMath and GRPO',
        source: 'Shao et al.',
        url: 'https://arxiv.org/abs/2402.03300',
      },
      {
        title: 'DeepSeek-R1',
        source: 'DeepSeek-AI',
        url: 'https://arxiv.org/abs/2501.12948',
      },
      {
        title: "Let's Verify Step by Step",
        source: 'Lightman et al.',
        url: 'https://arxiv.org/abs/2305.20050',
      },
    ],
    paper: 'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models, Shao et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2402.03300',
    steps: [
      {
        label: { vi: 'Nhóm đầu ra', en: 'Group outputs', ja: '出力グループ' },
        badge: { vi: 'ROLLOUT', en: 'ROLLOUT', ja: 'サンプル群' },
        badgeTone: 'blue',
        title: {
          vi: 'Từ 1 prompt sinh ra một nhóm K đầu ra',
          en: 'Sample a group of outputs for the same prompt',
          ja: '同じプロンプトから複数の出力群を生成',
        },
        body: [
          {
            vi: 'Từ một bài toán có thể kiểm chứng (math, code, SQL), mô hình sinh ra một nhóm `output 1..4` — tạo ra các cách giải đa dạng để so sánh.',
            en: 'For one verifiable prompt (math, code, SQL), sample a group `output 1..4` so the training signal can contrast wins and losses.',
            ja: '検証可能な1問（数学・コード・SQLなど）に対し、`output 1..4` のグループを生成し、勝ち案と負け案を比較できるようにします。',
          },
          {
            vi: 'Khác với RLHF truyền thống dùng người chấm sự "ưa thích", RLVR bám vào **tính đúng khách quan**.',
            en: 'Unlike preference-based RLHF, RLVR anchors training on **objective correctness**.',
            ja: '主観的好みを学ぶRLHFと異なり、RLVRは**客観的な正誤**を学習信号にします。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Sức mạnh của bài toán kiểm chứng được', en: 'Why verifiable tasks shine', ja: '検証可能タスクの強み' },
          body: {
            vi: 'Unit test, trình biên dịch hoặc đáp án số tạo ra tín hiệu thưởng gần như vô hạn mà không cần gán nhãn thủ công đắt đỏ.',
            en: 'Tests, compilers, and exact answers generate massive reward signal without expensive human labeling.',
            ja: 'テスト・コンパイラ・数値正解があれば、高価な人手ラベルなしで大量の報酬を得られます。',
          },
        },
      },
      {
        label: { vi: 'Verifier chấm điểm', en: 'Verify rewards', ja: '報酬判定' },
        badge: { vi: 'RLVR', en: 'RLVR', ja: 'RLVR' },
        badgeTone: 'amber',
        title: {
          vi: 'Bộ kiểm tra gán phần thưởng 1 hoặc 0 cho từng mẫu',
          en: 'Verifier assigns binary verifiable rewards (1 / 0)',
          ja: '検証器が各出力に 1 / 0 の報酬を付与',
        },
        body: [
          {
            vi: '**Verifier** chấm trực tiếp: `output 1` → `reward 1`, `output 2` → `reward 0`, `output 3` → `reward 1`, `output 4` → `reward 0`.',
            en: 'The **verifier** checks objectively: `output 1` → `reward 1`, `output 2` → `reward 0`, `output 3` → `reward 1`, `output 4` → `reward 0`.',
            ja: '**検証器**が客観的に採点します：`output 1`→`1`、`output 2`→`0`、`output 3`→`1`、`output 4`→`0`。',
          },
          {
            vi: 'Mô hình khó "nói khéo để lấy điểm cao" (reward hacking) hơn so với reward model neural.',
            en: 'Fluent bluffing cannot fool a sound verifier — cutting down reward hacking dramatically.',
            ja: '健全な検証器は流暢なハッタリで騙せないため、報酬ハッキングを大幅に抑えられます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Vẫn có thể lách test yếu', en: 'Weak checkers still get gamed', ja: '弱い検証器は悪用される' },
          body: {
            vi: 'Nếu verifier chỉ chạy 1 test dễ, mô hình sẽ học cách hardcode đúng ca đó để kiếm `reward 1`.',
            en: 'If a code grader misses edge cases, RL will quickly discover shortcuts and hardcoded outputs.',
            ja: 'エッジケースが抜けたテストだと、RLは近道やハードコードを素早く学習してしまいます。',
          },
        },
      },
      {
        label: { vi: 'GRPO cập nhật', en: 'GRPO update', ja: 'GRPO更新' },
        badge: { vi: 'CRITIC-FREE', en: 'CRITIC-FREE', ja: 'Critic不要' },
        badgeTone: 'violet',
        title: {
          vi: 'Tính lợi thế tương đối trong nhóm, không cần critic',
          en: 'Compute group-relative advantage without a critic',
          ja: 'Criticなしでグループ相対アドバンテージを計算',
        },
        body: [
          {
            vi: 'Thay vì nuôi thêm một **critic model** tốn gấp đôi VRAM (như PPO), **GRPO** lấy điểm trung bình của chính nhóm đó (ví dụ `(1+0+1+0)/4 = 0.5`) làm đường cơ sở.',
            en: 'Instead of training a heavy separate **critic model** (as in PPO), **GRPO** uses the group mean (`(1+0+1+0)/4 = 0.5`) as its baseline.',
            ja: 'PPOのように巨大な**Criticモデル**を別途持つ代わりに、**GRPO**はグループ平均（`0.5`）をベースラインにします。',
          },
          {
            vi: 'Các mẫu vượt trung bình (`+advantage`) được khuếch đại; các mẫu dưới trung bình (`-advantage`) bị giảm xác suất trong bước **policy update**.',
            en: 'Above-average outputs receive positive advantage; below-average ones are pushed down during **policy update**.',
            ja: '平均より高い出力は強化し、平均未満の出力は確率を下げるよう**方策更新**します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Đơn giản & tiết kiệm bộ nhớ', en: 'Huge VRAM savings', ja: '大幅なメモリ節約' },
          body: {
            vi: 'Loại bỏ critic model giúp đơn giản hóa pipeline RL và rất phù hợp huấn luyện mô hình suy luận lớn như DeepSeek-R1.',
            en: 'Removing the critic halves value-network memory and scales cleanly for reasoning models like DeepSeek-R1.',
            ja: 'Criticを省くことでメモリ負担が減り、DeepSeek-R1のような推論モデル学習で大規模化しやすくなります。',
          },
        },
      },
      {
        label: { vi: 'PRM từng bước', en: 'PRM steps', ja: 'PRM段階評価' },
        badge: { vi: 'STEP CREDIT', en: 'STEP CREDIT', ja: '段階報酬' },
        badgeTone: 'green',
        title: {
          vi: 'Process Reward Model chỉ rõ bước suy luận sai',
          en: 'PRM scores every individual reasoning step',
          ja: 'PRMが推論の各ステップを個別に採点',
        },
        body: [
          {
            vi: 'Outcome reward chỉ báo đúng/sai ở cuối. **PRM** chấm chi tiết từng bước: `step 1 (+)` tốt, `step 2 (+)` tốt, **`step 3 (-)` rẽ sai!**',
            en: 'Outcome rewards only judge the final answer. A **PRM** pinpoints credit per step: `step 1 (+)`, `step 2 (+)`, **`step 3 (-)` went wrong!**',
            ja: '結果報酬は最終正誤しか分かりませんが、**PRM**は `step 1 (+)`・`step 2 (+)`・**`step 3 (-)`** と誤り箇所を特定します。',
          },
          {
            vi: 'Tín hiệu dày đặc này vừa giúp quá trình học dễ hơn, vừa dùng trực tiếp làm **verifier** khi mở rộng test-time compute!',
            en: 'Dense step credit speeds training and doubles as a strong reranker for test-time compute scaling!',
            ja: '密なステップ報酬は学習効率を上げ、そのままテスト時計算のリランカーとしても活躍します。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'ORM vs PRM', en: 'Outcome vs. process', ja: 'ORMとPRMの使い分け' },
          body: {
            vi: 'Dùng outcome reward (ORM/RLVR) khi có test cuối sạch và rẻ; dùng thêm PRM khi chuỗi suy luận dài dễ mất dấu lỗi.',
            en: 'Use outcome rewards when end-state checks are cheap and clean; add PRM when long chains need step localization.',
            ja: '最終判定が安価で正確ならORM/RLVRを、長い推論で途中ミスを特定したいならPRMを併用します。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao GRPO tiết kiệm tài nguyên hơn PPO trong huấn luyện suy luận?',
        en: 'Why is GRPO lighter to train than traditional PPO?',
        ja: 'GRPOが従来のPPOより学習負荷を抑えられる理由は？',
      },
      options: [
        {
          vi: 'Vì GRPO không cần critic model riêng, mà dùng điểm thưởng trung bình của nhóm đầu ra làm đường cơ sở.',
          en: 'Because GRPO eliminates the separate critic model by using the group’s mean reward as the baseline.',
          ja: '別個のCriticモデルを廃止し、出力グループの平均報酬をベースラインに使うから。',
        },
        {
          vi: 'Vì GRPO chỉ huấn luyện trên đúng 1 token mỗi prompt.',
          en: 'Because GRPO trains on only 1 token per prompt.',
          ja: 'プロンプトごとに1トークンしか学習しないから。',
        },
        {
          vi: 'Vì GRPO không cần verifier hay phần thưởng nào cả.',
          en: 'Because GRPO needs no verifier or reward at all.',
          ja: '検証器も報酬も一切不要だから。',
        },
        {
          vi: 'Vì GRPO biến mô hình thành dạng rule-based không có trọng số.',
          en: 'Because GRPO converts the model into weightless rules.',
          ja: 'モデルを重みのないルールベースへ変換するから。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'GRPO bỏ mạng critic riêng vốn rất tốn VRAM, thay bằng việc so sánh tương đối mỗi đầu ra với trung bình của cả nhóm cho cùng prompt.',
        en: 'GRPO drops the separate value/critic network and computes each output’s advantage relative to the sampled group mean.',
        ja: 'GRPOはVRAM消費の大きいCriticネットワークを持たず、同一プロンプトのサンプル群平均との相対比較で更新します。',
      },
    },
  },
];
