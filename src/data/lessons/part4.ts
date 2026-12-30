import type { LessonData } from '../../types';

export const LESSONS_PART4: LessonData[] = [
  {
    id: 'agent-skills',
    num: 16,
    moduleId: 'memory',
    ext: 'jpg',
    tag: {
      vi: 'SKILL.MD',
      en: 'SKILL.MD',
      ja: 'SKILL.MD',
    },
    title: {
      vi: 'Kỹ năng của agent (SKILL.md)',
      en: 'Agent Skills (SKILL.md)',
      ja: 'エージェント・スキル（SKILL.md）',
    },
    caption: {
      vi: 'Chỉ tên và mô tả nằm trong ngữ cảnh cho đến khi một tác vụ cần toàn bộ playbook của một kỹ năng.',
      en: 'Only names and descriptions stay in context until a task needs one skill’s full playbook.',
      ja: '通常は名前と説明だけをコンテキストに置き、必要なタスク時のみ完全なプレイブックを読み込みます。',
    },
    idea: {
      vi: 'Agent skill là một playbook di động, thường là một thư mục có tệp `SKILL.md`, hướng dẫn agent cách làm một công việc cụ thể. Skill được nạp dần (progressive): agent thấy tên trước và chỉ mở toàn bộ hướng dẫn khi một tác vụ cần đến.',
      en: 'An agent skill is a portable playbook, usually a folder with a `SKILL.md` file, that tells an agent how to do a specific job. Skills load progressively: the agent sees names first and opens the full instructions only when a task needs them.',
      ja: 'エージェント・スキルは、特定業務の手順をまとめた可搬プレイブック（通常 `SKILL.md` を含むフォルダ）です。段階的読み込み（プログレッシブ）により、まず名前と概要だけを見て、必要な時だけ全文を開きます。',
    },
    points: [
      {
        title: {
          vi: 'Skill giảm phình ngữ cảnh.',
          en: 'Skills cut context bloat.',
          ja: 'コンテキスト膨張を抑える。',
        },
        detail: {
          vi: 'Chỉ các mô tả ngắn được giữ trong ngữ cảnh, nên nhiều playbook cũng không làm đầy cửa sổ.',
          en: 'Only short descriptions stay loaded, so many playbooks do not fill the window.',
          ja: '常駐するのは短い説明文だけなので、プレイブックが増えてもコンテキスト窓を圧迫しません。',
        },
      },
      {
        title: {
          vi: 'Skill mang tính thủ tục.',
          en: 'A skill is procedural.',
          ja: 'スキルは手続き的知識を束ねる。',
        },
        detail: {
          vi: 'Nó chứa các bước, kiểm tra, script và tài liệu tham chiếu, không chỉ là một sở thích về phong cách.',
          en: 'It holds steps, checks, scripts and references, not just a style preference.',
          ja: '単なる文体の好みではなく、手順・検証項目・スクリプト・参照資料をひとまとめに保持します。',
        },
      },
      {
        title: {
          vi: 'Di động nghĩa là tái sử dụng được.',
          en: 'Portable means reusable.',
          ja: '可搬性があるから再利用できる。',
        },
        detail: {
          vi: 'Cùng một thư mục skill có thể chuyển giữa các dự án và công cụ agent hỗ trợ định dạng này.',
          en: 'The same skill folder can move across projects and agent tools that support the format.',
          ja: '同じスキルフォルダを複数プロジェクトや対応エージェントツール間でそのまま持ち運べます。',
        },
      },
    ],
    resources: [
      {
        title: 'Agent Skills specification',
        source: 'Agent Skills Docs',
        url: 'https://agentskills.io/',
      },
      {
        title: 'Equipping agents for the real world with Agent Skills',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills',
      },
      {
        title: 'Skill authoring best practices',
        source: 'Anthropic Docs',
        url: 'https://docs.anthropic.com/en/docs/agents-and-tools/agent-skills/best-practices',
      },
    ],
    paper: 'Voyager: An Open-Ended Embodied Agent with Large Language Models, Wang et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2305.16291',
    steps: [
      {
        label: { vi: 'Thư viện skill', en: 'Skill index', ja: '索引を見る' },
        badge: { vi: 'LEVEL 1', en: 'LEVEL 1', ja: '第1段階' },
        badgeTone: 'blue',
        title: {
          vi: 'Chỉ nạp danh mục tên + mô tả ngắn vào context',
          en: 'Keep only the lightweight skill index in context',
          ja: '名前と短い説明だけの索引を常駐させる',
        },
        body: [
          {
            vi: 'Thư viện có hàng chục skill (`pdf reports`, `deploys`, `data cleanup`, `incident review`). Nhưng trong cửa sổ ngữ cảnh lúc khởi động, agent chỉ giữ `system prompt + skill index`.',
            en: 'A library may hold dozens of folders (`pdf reports`, `deploys`, `data cleanup`, `incident review`). At startup, context only carries `system prompt + skill index`.',
            ja: 'ライブラリに多数のスキルがあっても、起動時のコンテキストには `system prompt + skill index` だけを載せます。',
          },
          {
            vi: 'Chi phí token gần như cố định dù đội bạn có 5 hay 50 playbook chuyên sâu.',
            en: 'Prompt overhead stays tiny whether you maintain 5 playbooks or 50.',
            ja: 'プレイブックが5個でも50個でも、初期トークン消費をごく小さく保てます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Viết description thật rõ trigger', en: 'Write sharp trigger descriptions', ja: '発火条件が明確な説明文' },
          body: {
            vi: 'Dòng `description` quyết định agent có chọn đúng skill không — hãy nêu rõ "dùng khi nào" và "không dùng khi nào".',
            en: 'The `description` drives routing — specify exact user intents and situations that should trigger it.',
            ja: 'どのタスクで選ぶかは `description` で決まるため、利用シーンを具体的に記述します。',
          },
        },
      },
      {
        label: { vi: 'Chọn 1 skill', en: 'Match & load', ja: '1件読込' },
        badge: { vi: 'LEVEL 2', en: 'LEVEL 2', ja: '第2段階' },
        badgeTone: 'violet',
        title: {
          vi: 'Khi tác vụ khớp, mở đúng SKILL.md của kỹ năng đó',
          en: 'Load only the matching SKILL.md playbook',
          ja: 'タスクに合致したSKILL.mdだけを読み込む',
        },
        body: [
          {
            vi: 'Người dùng yêu cầu "deploy bản mới lên production". Agent nhìn index, chọn **`deploys/SKILL.md`**, và nạp phần quy trình (`steps, checks, scripts`).',
            en: 'When asked to "deploy release v2", the agent picks **`deploys/SKILL.md`** and pulls in its procedural `steps, checks, scripts`.',
            ja: '「本番へデプロイして」と依頼された時だけ、**`deploys/SKILL.md`** の手順・確認・スクリプトを読み込みます。',
          },
          {
            vi: 'Các skill khác (`pdf reports`, `data cleanup`, `incident review`) **vẫn nằm yên trên ổ đĩa**.',
            en: 'Unrelated skills (`pdf reports`, `data cleanup`, `incident review`) **stay quietly on disk**.',
            ja: '関係ない他のスキルは**ディスク上に置いたまま**で、コンテキストを汚しません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Nạp dần = Progressive disclosure', en: 'Progressive disclosure', ja: '段階的開示の威力' },
          body: {
            vi: 'Giống cách con người tra mục lục trước rồi mới mở đúng chương cần đọc, agent tập trung cao hơn và đỡ bị nhiễu.',
            en: 'Just like humans check a table of contents before opening a chapter, lean context sharpens accuracy.',
            ja: '人間が目次から必要な章だけ開くのと同じで、余計なノイズが減り精度も上がります。',
          },
        },
      },
      {
        label: { vi: 'Mở tệp phụ', en: 'Open files', ja: '補助ファイル' },
        badge: { vi: 'LEVEL 3', en: 'LEVEL 3', ja: '第3段階' },
        badgeTone: 'amber',
        title: {
          vi: 'Chỉ đọc script / reference sâu khi bước đó yêu cầu',
          en: 'Open bundled scripts and references only when needed',
          ja: '必要な時だけ同梱スクリプト・参照を開く',
        },
        body: [
          {
            vi: 'Một thư mục skill có thể kèm `scripts/verify_deploy.sh` hoặc `references/rollback.md`. Agent chỉ chạy hoặc mở đúng tệp cần cho bước hiện tại.',
            en: 'Folders can bundle `scripts/verify_deploy.sh` or `references/rollback.md`. The agent executes or reads them on demand.',
            ja: 'フォルダ内の `scripts/` や `references/` も、その手順で本当に必要なファイルだけを実行・閲覧します。',
          },
          {
            vi: 'Việc gói script tất định vào trong skill giúp agent **chạy script có sẵn** thay vì tự viết lại lệnh sai sót.',
            en: 'Bundled scripts let the agent **run tested code** instead of reinventing fragile shell commands.',
            ja: '検証済みスクリプトを同梱すれば、毎回脆いシェルコマンドを書き直す必要がなくなります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Quy trình sống trong repo', en: 'Version skills like code', ja: 'スキルもコード管理' },
          body: {
            vi: 'Lưu thư mục skill trong git để team cùng review PR, viết changelog và kiểm thử hồi quy như code thật.',
            en: 'Commit skill folders in git so teams review updates, version changes, and reuse them across tools.',
            ja: 'スキルフォルダをGit管理すれば、PRレビュー・版管理・複数ツール間での再利用が容易です。',
          },
        },
      },
      {
        label: { vi: 'Tái sử dụng', en: 'Reuse everywhere', ja: '横断再利用' },
        badge: { vi: 'PORTABLE', en: 'PORTABLE', ja: '可搬性' },
        badgeTone: 'green',
        title: {
          vi: 'Di chuyển cùng playbook qua nhiều dự án và công cụ',
          en: 'Reuse one skill folder across projects and agents',
          ja: '同じスキルを複数プロジェクト・ツールで流用',
        },
        body: [
          {
            vi: 'Vì `SKILL.md` là định dạng văn bản + thư mục chuẩn mở, cùng một kỹ năng deploy hoặc review bảo mật có thể chia sẻ cho cả team lẫn nhiều CLI/IDE agent.',
            en: 'Because `SKILL.md` is a plain open folder format, one playbook works across teammates, repos, and compatible agent runtimes.',
            ja: 'オープンなフォルダ形式のため、一度磨いたスキルをチーム全体・複数リポジトリ・各種エージェントツールで共有できます。',
          },
          {
            vi: 'Đây cũng là cách an toàn nhất để **thực hiện continual learning** mà không phải huấn luyện lại trọng số!',
            en: 'It is also the cleanest vehicle for **continual learning** without ever touching model weights!',
            ja: 'モデル重みを触らずに**継続学習**を実現するための、最も実用的で安全な手段でもあります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Cảnh giác skill từ nguồn lạ', en: 'Audit third-party skills', ja: '外部スキルの監査' },
          body: {
            vi: 'Skill có thể chứa lệnh shell/script — luôn đọc kỹ trước khi cài vào agent có quyền ghi file hoặc mạng.',
            en: 'Skills can bundle executable scripts — always review them before trusting an agent with filesystem access.',
            ja: 'スキルには実行スクリプトが含まれ得るため、導入前に内容を必ずレビューしましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Lợi ích chính của cơ chế nạp dần (progressive loading) trong `SKILL.md` là gì?',
        en: 'What is the main advantage of progressive loading in `SKILL.md` agent skills?',
        ja: '`SKILL.md` の段階的読み込み（プログレッシブ・ローディング）の主な利点は？',
      },
      options: [
        {
          vi: 'Giảm phình ngữ cảnh vì ban đầu chỉ giữ tên + mô tả ngắn, và chỉ mở toàn bộ playbook khi tác vụ cần đến.',
          en: 'It cuts context bloat by loading only short names/descriptions until a task needs the full playbook.',
          ja: '通常は名前と概要だけを保持し、必要な時だけ全文を読み込むことでコンテキスト膨張を防げること。',
        },
        {
          vi: 'Tự động xóa toàn bộ file trên ổ cứng sau mỗi lần chạy.',
          en: 'It deletes all files on disk after every run.',
          ja: '実行後にディスク上の全ファイルを自動削除すること。',
        },
        {
          vi: 'Biến Markdown thành trọng số neural network.',
          en: 'It compiles Markdown directly into neural network weights.',
          ja: 'Markdownを直接ニューラルネットの重みに変換すること。',
        },
        {
          vi: 'Buộc agent nạp tất cả 100 skill vào mọi prompt.',
          en: 'It forces the agent to load all 100 skills into every prompt.',
          ja: '100個のスキルすべてを毎回プロンプトへ読み込ませること。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Nhờ progressive disclosure (index → SKILL.md → files phụ), hệ thống mở rộng hàng chục playbook mà không làm nghẽn cửa sổ ngữ cảnh.',
        en: 'Progressive disclosure (index → SKILL.md → bundled files) scales to dozens of playbooks without crowding the context window.',
        ja: '索引→SKILL.md→補助ファイルという段階読み込みにより、多数のプレイブックを持ってもコンテキスト窓を圧迫しません。',
      },
    },
  },

  {
    id: 'self-improving-memory',
    num: 17,
    moduleId: 'memory',
    ext: 'jpg',
    tag: {
      vi: 'KHAI THÁC TRACE',
      en: 'TRACE MINING',
      ja: 'トレースマイニング',
    },
    title: {
      vi: 'Bộ nhớ tự cải thiện và chắt lọc',
      en: 'Self-Improving Memory & Distillation',
      ja: '自己改善メモリと蒸留',
    },
    caption: {
      vi: 'Trace cho thấy lượt chạy thất bại ở đâu, và những bài học đó trở thành quy tắc bộ nhớ và quy tắc harness tốt hơn.',
      en: 'Traces show where runs fail, and those lessons become better memory rules and harness rules.',
      ja: '実行トレースから失敗箇所を分析し、その教訓をより良いメモリ・ハーネスルールへ蒸留します。',
    },
    idea: {
      vi: 'Agent tự cải thiện khai thác chính các execution trace của mình để học xem đã sai ở đâu. Bài học được chắt lọc thành chính sách bộ nhớ tốt hơn và quy tắc harness sắc bén hơn, để các lượt chạy sau ít lặp lại cùng lỗi.',
      en: 'Self-improving agents mine their own execution traces to learn what went wrong. The lessons are distilled into better memory policies and sharper harness rules, so later runs repeat fewer of the same failures.',
      ja: '自己改善エージェントは自身の実行トレースを掘り起こして失敗原因を学びます。得た教訓をメモリ方針とハーネスルールへ蒸留することで、以後の実行で同じ失敗を繰り返さないようにします。',
    },
    points: [
      {
        title: {
          vi: 'Trace là tín hiệu huấn luyện.',
          en: 'Traces are the training signal.',
          ja: '実行トレースこそが学習信号。',
        },
        detail: {
          vi: 'Việc thử lại, mất ràng buộc và chọn sai công cụ hiện ra trong log trước khi hiện ra trong phàn nàn của người dùng.',
          en: 'Retries, lost constraints and wrong tool choices show up in logs before they show up in user complaints.',
          ja: '再試行・制約欠落・ツール誤選択は、ユーザーの苦情になる前にまずログに現れます。',
        },
      },
      {
        title: {
          vi: 'Chắt lọc thành quy tắc, không phải bản ghi.',
          en: 'Distill rules, not transcripts.',
          ja: '生ログではなくルールへ蒸留する。',
        },
        detail: {
          vi: 'Biến các lỗi lặp lại thành bộ nhớ ngắn và quy tắc harness mà lượt chạy sau có thể làm theo.',
          en: 'Turn repeated failures into short memory and harness rules the next run can follow.',
          ja: '繰り返す失敗を、次の実行がそのまま従える短いメモリ方針とハーネスルールへ凝縮します。',
        },
      },
      {
        title: {
          vi: 'Đo lường sự thay đổi.',
          en: 'Measure the change.',
          ja: '変更効果を必ず計測する。',
        },
        detail: {
          vi: 'Một quy tắc đã chắt lọc chỉ thật sự tốt hơn nếu bộ eval cố định cải thiện.',
          en: 'A distilled rule is only better if the frozen eval set improves.',
          ja: '蒸留したルールが本当に有効かどうかは、固定評価セットが改善した時だけ認定します。',
        },
      },
    ],
    resources: [
      {
        title: 'Reflexion: language agents with verbal reinforcement',
        source: 'Shinn et al.',
        url: 'https://arxiv.org/abs/2303.11366',
      },
      {
        title: 'Voyager skill library',
        source: 'Wang et al.',
        url: 'https://arxiv.org/abs/2305.16291',
      },
      {
        title: 'Effective context engineering for AI agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
    ],
    paper: 'Reflexion: Language Agents with Verbal Reinforcement Learning, Shinn et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2303.11366',
    steps: [
      {
        label: { vi: 'Thu thập trace', en: 'Execution traces', ja: 'トレース収集' },
        badge: { vi: 'LOGS', en: 'LOGS', ja: '実行ログ' },
        badgeTone: 'blue',
        title: {
          vi: 'Log lưu lại cả lần thử lại, mất ràng buộc và chọn sai tool',
          en: 'Execution traces capture real failure patterns',
          ja: '再試行や制約欠落がトレースに記録される',
        },
        body: [
          {
            vi: 'Nhìn vào **EXECUTION TRACES**: `run 104: retried 3x`, `run 105: lost constraint`, `run 106: wrong tool`, `run 107: passed`.',
            en: 'Look at **EXECUTION TRACES**: `run 104: retried 3x`, `run 105: lost constraint`, `run 106: wrong tool`, `run 107: passed`.',
            ja: '実行トレースに `run 104: 3回再試行`・`run 105: 制約喪失`・`run 106: ツール誤選択`・`run 107: 合格` が並びます。',
          },
          {
            vi: 'Ngay cả những lượt cuối cùng vẫn `passed` cũng có thể chứa nhiều bước lãng phí đáng học hỏi.',
            en: 'Even passing runs hide extra retries and near-misses worth logging.',
            ja: '最終的に合格した実行であっても、無駄な再試行など改善のヒントが眠っています。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Dữ liệu vàng miễn phí', en: 'Your logs are your dataset', ja: 'ログは最大の資産' },
          body: {
            vi: 'Trace sản xuất thực tế phản ánh đúng phân bố lỗi khó mà benchmark công khai không bao giờ có.',
            en: 'Production traces expose the exact edge cases that generic public benchmarks never test.',
            ja: '本番トレースには公開ベンチマークに決して載らない現場固有の失敗が凝縮されています。',
          },
        },
      },
      {
        label: { vi: 'Khai thác lỗi', en: 'Mine failures', ja: '失敗分析' },
        badge: { vi: 'MINE', en: 'MINE', ja: '抽出' },
        badgeTone: 'violet',
        title: {
          vi: 'Gom cụm nguyên nhân gốc thay vì lưu nguyên bản ghi',
          en: 'Cluster root causes instead of saving raw transcripts',
          ja: '生ログを貼らず根本原因をクラスタリング',
        },
        body: [
          {
            vi: 'Bước **`mine failures`** tìm mẫu lỗi lặp lại xuyên suốt nhiều trace: vì sao `run 105` làm mất ràng buộc sau khi nén context? Vì sao `run 106` gọi nhầm tool?',
            en: '**`mine failures`** groups recurring root causes across runs — e.g., why did `run 105` drop a constraint after compaction, or why did `run 106` pick the wrong tool?',
            ja: '**`mine failures`** が複数トレースから頻発原因を抽出します（例：圧縮後に制約が落ちる、類似ツールを取り違える）。',
          },
          {
            vi: 'Đừng bao giờ nhét nguyên transcript dài 20 trang vào bộ nhớ — nó chỉ làm nhiễu lượt chạy sau!',
            en: 'Never dump 20-page raw transcripts into memory — noisy logs poison future prompts.',
            ja: '20ページの生トランスクリプトを丸ごとメモリに入れると、次回の推論にノイズが混入します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Cảnh giác học vẹt từ 1 ca lẻ', en: 'Don’t overfit one fluke', ja: '単発事故の過剰一般化注意' },
          body: {
            vi: 'Chỉ chắt lọc thành quy tắc chung khi lỗi có nguyên nhân rõ hoặc lặp lại trên nhiều lượt chạy.',
            en: 'Promote rules only when a failure has a clear root cause or recurs across traces.',
            ja: '偶然の1回だけでルールを増やさず、明確な原因や再現性がある失敗のみを昇格させます。',
          },
        },
      },
      {
        label: { vi: 'Chắt lọc quy tắc', en: 'Distill rules', ja: 'ルール蒸留' },
        badge: { vi: 'DISTILL', en: 'DISTILL', ja: '蒸留' },
        badgeTone: 'amber',
        title: {
          vi: 'Cập nhật Memory Policy và Harness Rules thật gọn',
          en: 'Distill into concise memory policies & harness rules',
          ja: '簡潔なメモリ方針とハーネスルールへ蒸留',
        },
        body: [
          {
            vi: 'Kết quả chắt lọc tách thành hai nơi rõ ràng: **Memory Policy** (`giữ ràng buộc và quyết định, bỏ tán gẫu`) và **Harness Rules** (`kiểm tra kết quả tool trước khi retry`).',
            en: 'Lessons split cleanly into two artifacts: **Memory Policy** (`keep constraints and decisions, drop chatter`) and **Harness Rules** (`check tool result before retrying`).',
            ja: '教訓は2箇所へ整理します：**Memory Policy**（制約と決定を保持、雑談を破棄）と **Harness Rules**（再試行前にツール結果を確認）。',
          },
          {
            vi: 'Quy tắc tốt thường chỉ dài 1–2 câu nhưng giải quyết dứt điểm một lớp lỗi lặp lại.',
            en: 'Great distilled rules are 1–2 sentences long yet permanently kill an entire class of bugs.',
            ja: '良い蒸留ルールはわずか1〜2文で、同種の失敗パターンをまとめて根絶します。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Bàn giao giữa prompt và code', en: 'Promote rules into code', ja: '可能ならコードへ昇格' },
          body: {
            vi: 'Nếu một bài học có thể kiểm tra bằng code (guardrail), đưa nó vào harness còn đáng tin hơn ghi trong memory text.',
            en: 'If a lesson can become a deterministic harness check, enforce it in code instead of prose.',
            ja: 'コードで強制できる教訓なら、テキストメモリに残すよりハーネス側のチェックにする方が確実です。',
          },
        },
      },
      {
        label: { vi: 'Kiểm chứng vòng sau', en: 'Eval feedback', ja: '効果検証' },
        badge: { vi: 'FEED FORWARD', en: 'FEED FORWARD', ja: '次回改善' },
        badgeTone: 'green',
        title: {
          vi: 'Đưa quy tắc mới vào lượt chạy kế tiếp và đo bằng eval',
          en: 'Feed distilled rules forward and verify on frozen evals',
          ja: '新ルールを次回へ適用し固定評価で効果確認',
        },
        body: [
          {
            vi: 'Đường phản hồi nét đứt ở trên đưa `distilled rules` vào các lượt chạy sau — **nhưng chỉ được giữ lại nếu bộ eval cố định tăng điểm!**',
            en: 'The top feedback arc feeds `distilled rules` into future runs — **kept only when your frozen eval set measurably improves!**',
            ja: '上部のフィードバック線で `distilled rules` を次回以降へ反映しますが、**固定評価が実際に改善した時だけ採用**します。',
          },
          {
            vi: 'Quy tắc cũ hết hạn hoặc gây mâu thuẫn cũng phải được dọn dẹp định kỳ (pruning).',
            en: 'Prune stale or conflicting rules periodically so memory stays sharp and lean.',
            ja: '陳腐化・矛盾したルールを定期的に剪定し、メモリを鋭く簡潔に保ちましょう。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Vòng lặp tự cải thiện khép kín', en: 'The compounding loop', ja: '複利的に賢くなるループ' },
          body: {
            vi: 'Run → Trace → Mine → Distill → Eval Gate → Better next run. Đó là cách agent trưởng thành theo thời gian.',
            en: 'Run → Trace → Mine → Distill → Eval Gate → Next Run. That is how agents genuinely compound.',
            ja: '実行 → トレース → 分析 → 蒸留 → 評価ゲート → 次回。これがエージェントを進化させる黄金ループです。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Khi nào nên chính thức giữ lại một quy tắc bộ nhớ vừa chắt lọc từ trace?',
        en: 'When should a newly distilled memory or harness rule be permanently kept?',
        ja: 'トレースから蒸留した新しいメモリ・ハーネスルールを正式採用すべき条件は？',
      },
      options: [
        {
          vi: 'Chỉ khi nó làm cải thiện kết quả trên bộ eval cố định (golden set).',
          en: 'Only when it demonstrably improves scores on the frozen eval set.',
          ja: '固定評価セット（ゴールデンセット）のスコアが明確に改善した時だけ。',
        },
        {
          vi: 'Ngay lập tức sau khi thấy 1 dòng log lỗi bất kỳ.',
          en: 'Immediately after seeing any single error line.',
          ja: '単発のエラーログを1行見た瞬間に無条件で。',
        },
        {
          vi: 'Khi quy tắc đó dài hơn toàn bộ transcript gốc.',
          en: 'When the rule is longer than the raw transcript.',
          ja: '元の生ログよりも長文になった時。',
        },
        {
          vi: 'Không bao giờ cần đo lại vì agent tự biết cái nào tốt.',
          en: 'Never measure — the agent always knows what helps.',
          ja: '計測は不要で、エージェント自身の判断に任せればよい。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Đôi khi quy tắc thêm vào giúp ca này nhưng lại làm hỏng ca khác; luôn phải đo bằng golden set cố định trước khi giữ lại.',
        en: 'A rule that fixes one trace can silently regress others; the frozen eval gate proves whether it is a net win.',
        ja: 'ある失敗を直すルールが別ケースを壊すことがあるため、固定評価セットで総合的な改善を実証して初めて採用します。',
      },
    },
  },

  {
    id: 'long-horizon-reliability',
    num: 18,
    moduleId: 'memory',
    ext: 'jpg',
    tag: {
      vi: 'TRÔI MỤC TIÊU',
      en: 'GOAL DRIFT',
      ja: '目標ドリフト',
    },
    title: {
      vi: 'Độ tin cậy tầm xa',
      en: 'Long-Horizon Reliability',
      ja: '長期実行の信頼性',
    },
    caption: {
      vi: 'Sai sót nhỏ cộng dồn qua nhiều giờ, nên các checkpoint nhắc lại mục tiêu và xác minh trạng thái thật.',
      en: 'Small errors compound over hours, so checkpoints restate the goal and verify the real state.',
      ja: '小さな誤差が数時間で累積するため、チェックポイントで目標を再確認し実状態を検証します。',
    },
    idea: {
      vi: 'Độ tin cậy tầm xa (long-horizon reliability) là giữ cho agent đúng hướng trong các lượt chạy tự động kéo dài nhiều giờ. Lỗi nhỏ cộng dồn, mục tiêu trôi đi, và thất bại có thể im lặng cho đến cuối.',
      en: 'Long-horizon reliability is about keeping an agent correct across multi-hour autonomous runs. Small mistakes compound, goals drift, and failures can stay silent until the end.',
      ja: '長期実行の信頼性とは、数時間に及ぶ自律実行でエージェントを正しい軌道に保ち続けることです。小さな誤りが累積し、目標がズレ、失敗が最後まで表面化しない危険に対処します。',
    },
    points: [
      {
        title: {
          vi: 'Lỗi cộng dồn.',
          en: 'Errors compound.',
          ja: '誤差は複利で累積する。',
        },
        detail: {
          vi: 'Một giả định sai từ sớm trở thành nhiều bước sai về sau.',
          en: 'A wrong assumption early becomes many wrong steps later.',
          ja: '序盤の小さな誤った前提が、終盤には多数の誤った手順へと膨れ上がります。',
        },
      },
      {
        title: {
          vi: 'Nhắc lại mục tiêu ở các checkpoint.',
          en: 'Restate the goal at checkpoints.',
          ja: 'チェックポイントで目標を再宣言する。',
        },
        detail: {
          vi: 'Các kiểm tra định kỳ so sánh trạng thái hiện tại với mục tiêu ban đầu.',
          en: 'Periodic checks compare current state with the original objective.',
          ja: '定期的な検査で、現在の状態と当初の目標とのズレを突き合わせます。',
        },
      },
      {
        title: {
          vi: 'Tìm các thất bại im lặng.',
          en: 'Look for silent failures.',
          ja: 'サイレント障害を探し出す。',
        },
        detail: {
          vi: 'Hãy xác minh trạng thái thật, như tệp, test và đầu ra, thay vì tin vào báo cáo trạng thái của chính agent.',
          en: 'Verify real state, such as files, tests and outputs, instead of trusting the agent’s own status report.',
          ja: 'エージェントの自己申告ではなく、実際のファイル・テスト・出力結果を直接検証します。',
        },
      },
    ],
    resources: [
      {
        title: 'Measuring AI Ability to Complete Long Tasks',
        source: 'METR',
        url: 'https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/',
      },
      {
        title: 'Effective harnesses for long-running agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
      },
      {
        title: 'Lost in the Middle',
        source: 'Liu et al.',
        url: 'https://arxiv.org/abs/2307.03172',
      },
    ],
    paper: 'Measuring AI Ability to Complete Long Tasks, Kwa et al., METR (2025)',
    paperUrl: 'https://arxiv.org/abs/2503.14499',
    steps: [
      {
        label: { vi: 'Lỗi cộng dồn', en: 'Small drift', ja: '小さなズレ' },
        badge: { vi: 'COMPOUNDING', en: 'COMPOUNDING', ja: '誤差累積' },
        badgeTone: 'amber',
        title: {
          vi: 'Một giả định sai nhỏ ban đầu làm lệch cả quỹ đạo',
          en: 'Early micro-mistakes compound across hours',
          ja: '序盤の小さな誤りが数時間後に大きく乖離',
        },
        body: [
          {
            vi: 'Đường xanh nét đứt là mục tiêu gốc (`goal`). Trong lượt chạy kéo dài nhiều giờ, nếu không có điểm neo, một giả định sai ở phút thứ 10 kéo đường đỏ rời xa dần mục tiêu.',
            en: 'The dashed green line marks the original `goal`. Over multi-hour runs without anchors, a tiny assumption at minute 10 bends the red path steadily off course.',
            ja: '緑の破線が本来の `goal`。アンカーのない長時間実行では、序盤の小さな思い込みが赤い軌道を徐々に逸脱させます。',
          },
          {
            vi: 'Với 95% chính xác mỗi bước, sau 20 bước liên tiếp xác suất còn đúng cả chuỗi chỉ còn `0.95^20 ≈ 36%`!',
            en: 'At 95% per-step accuracy, 20 chained steps leave only `0.95^20 ≈ 36%` chance the whole run stays right!',
            ja: '1ステップ95%の精度でも、20ステップ連続すれば全体正解率は `0.95^20 ≒ 36%` まで低下します。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Hiệu ứng Lost in the Middle', en: 'Goal fades in long logs', ja: '中間情報の忘却' },
          body: {
            vi: 'Sau hàng chục lượt tool call, yêu cầu gốc trôi tuột vào giữa ngữ cảnh và dễ bị mô hình lờ đi.',
            en: 'As tool output piles up, the original objective sinks into the middle of context and loses attention.',
            ja: 'ツール出力が積み重なるにつれ、当初の指示がコンテキストの中央に埋もれて見落とされやすくなります。',
          },
        },
      },
      {
        label: { vi: 'Checkpoint mục tiêu', en: 'Restate goal', ja: '目標再確認' },
        badge: { vi: 'ANCHOR', en: 'ANCHOR', ja: '軌道修正' },
        badgeTone: 'blue',
        title: {
          vi: 'Nhắc lại mục tiêu gốc tại các checkpoint định kỳ',
          en: 'Restate the original goal at periodic checkpoints',
          ja: '定期チェックポイントで元の目標を再宣言',
        },
        body: [
          {
            vi: 'Đặt các **checkpoint kim cương** định kỳ để bơm lại mục tiêu gốc và ràng buộc bất biến lên cuối context, so sánh trực tiếp tiến độ hiện tại với `goal`.',
            en: 'Insert periodic diamond **checkpoints** that re-inject the original goal and constraints at the end of context, comparing real progress against `goal`.',
            ja: '定期的な**チェックポイント**で元の目標と不変条件を末尾へ再注入し、現状と `goal` の差を確認します。',
          },
          {
            vi: 'Nhấn nút **Có checkpoint / Không checkpoint** ở góc trên để xem quỹ đạo được kéo về sát đường mục tiêu!',
            en: 'Toggle the scenario button above to compare unanchored **drift** vs. **checkpoint recovery** directly on the chart!',
            ja: '右上の切替ボタンで、チェックポイント有無による軌道の違いをグラフ上で比較できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Giữ danh sách TODO sống', en: 'Persistent checklist anchor', ja: '永続チェックリスト' },
          body: {
            vi: 'Lưu một tệp tiến độ nhỏ (`progress.md` / `features.json`) ngoài chat để mọi checkpoint đối chiếu khách quan.',
            en: 'Maintain a concise external checklist (`progress.json`) so every wake-up checks concrete remaining items.',
            ja: '外部に短い進捗ファイル（`progress.json`）を持ち、起動のたびに客観的な残タスクを照合します。',
          },
        },
      },
      {
        label: { vi: 'Thất bại im lặng', en: 'Silent failure', ja: 'サイレント失敗' },
        badge: { vi: 'SILENT BUG', en: 'SILENT BUG', ja: '無言の障害' },
        badgeTone: 'red',
        title: {
          vi: 'Agent tự báo "xong rồi" trong khi trạng thái thật đã hỏng',
          en: 'Silent failures look "done" in the agent’s summary',
          ja: '自己報告は「完了」でも実状態は破損している',
        },
        body: [
          {
            vi: 'Cuối đường đỏ là **`silent failure`**: agent tin rằng mọi thứ ổn và viết báo cáo tự tin, nhưng thực tế tệp thiếu, test chưa chạy hoặc database sai schema.',
            en: 'At the bottom of the red curve lies **`silent failure`**: the agent confidently reports success while files are broken or tests never actually ran.',
            ja: '赤い線の終着点は **`silent failure`**。ファイル欠損やテスト未実行のまま、エージェントが自信満々に完了報告します。',
          },
          {
            vi: 'Không bao giờ coi lời khẳng định của LLM là bằng chứng hoàn thành!',
            en: 'Never accept the model’s own status summary as proof of completion!',
            ja: 'モデル自身の完了宣言を絶対に証拠として鵜呑みにしてはいけません！',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Kiểm chứng trạng thái thật', en: 'Verify ground truth', ja: '実状態を直接確認' },
          body: {
            vi: 'Harness phải tự chạy test, kiểm tra `git diff`, đo exit code và kiểm tra output trên đĩa.',
            en: 'Have the harness independently verify files on disk, `git diff`, exit codes, and live test runs.',
            ja: 'ハーネスが独立してディスク上のファイル・`git diff`・終了コード・テスト結果を直接確認します。',
          },
        },
      },
      {
        label: { vi: 'Bám sát quỹ đạo', en: 'Verified run', ja: '軌道維持' },
        badge: { vi: 'ON TRACK', en: 'ON TRACK', ja: '安定維持' },
        badgeTone: 'green',
        title: {
          vi: 'Checkpoint + xác minh thật kéo đường chạy bám mục tiêu',
          en: 'Checkpoints + real verification hold the run on target',
          ja: '再確認＋実検証で長距離実行を目標へ固定',
        },
        body: [
          {
            vi: 'Khi kết hợp **restate goal** (kéo nhận thức về đích) + **verify real state** (bắt thất bại im lặng sớm), độ lệch được sửa ngay khi còn nhỏ thay vì đổ sập ở giờ thứ 4.',
            en: 'Pairing **restate goal** with **verify real state** snaps small deviations back before they snowball into hour-4 failures.',
            ja: '**目標再確認**と**実状態検証**を組み合わせれば、小さなズレを早期に引き戻し、長時間の自律実行でも崩壊を防げます。',
          },
          {
            vi: 'Nếu checkpoint phát hiện trôi quá xa, rollback về snapshot sạch trước đó thay vì cố vá tiếp.',
            en: 'If drift crosses a threshold, roll back to the last clean snapshot rather than patching on top.',
            ja: 'ズレが許容幅を超えたら無理に継ぎ足さず、直前のクリーンスナップショットへ戻します。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Đọc báo cáo METR (2025)', en: 'Track your time horizon', ja: '時間軸ごとの成功率' },
          body: {
            vi: 'Đừng chỉ đo tác vụ 2 phút — hãy đo xem tỉ lệ thành công của agent giảm thế nào ở các tác vụ 15 phút, 1 giờ và 4 giờ.',
            en: 'Measure success rate across task durations (5m vs 30m vs 2h) to know your agent’s true reliable horizon.',
            ja: '2分の課題だけでなく、15分・1時間・4時間と長さ別に成功率を測り、自社の信頼限界を把握しましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Cách tốt nhất để phát hiện "silent failure" (thất bại im lặng) trong lượt chạy kéo dài nhiều giờ là gì?',
        en: 'What is the best way to catch "silent failures" during multi-hour autonomous agent runs?',
        ja: '数時間に及ぶ自律実行で「サイレント障害」を検知する最良の方法は？',
      },
      options: [
        {
          vi: 'Xác minh trực tiếp trạng thái thật (tệp, test, exit code, output) thay vì tin vào báo cáo trạng thái của agent.',
          en: 'Independently verify real state (files, tests, exit codes, outputs) instead of trusting the agent’s status report.',
          ja: '自己報告を信じず、実際のファイル・テスト・終了コード・出力を直接検証すること。',
        },
        {
          vi: 'Hỏi agent "bạn có chắc chắn 100% là làm đúng không?" ở cuối phiên.',
          en: 'Ask the agent "are you 100% sure it worked?" at the end.',
          ja: '最後に「100%大丈夫ですか？」とエージェントに尋ねること。',
        },
        {
          vi: 'Tăng số bước tối đa lên gấp 10 lần mà không thêm checkpoint.',
          en: 'Increase max steps 10x without adding checkpoints.',
          ja: 'チェックポイントなしで最大ステップ数を10倍にすること。',
        },
        {
          vi: 'Ẩn toàn bộ kết quả stderr và test failure.',
          en: 'Hide stderr and failing test logs from the harness.',
          ja: '標準エラー出力やテスト失敗ログを非表示にすること。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Agent có thể rất tự tin nhưng vẫn sai; xác minh trạng thái khách quan trên môi trường thật là cách duy nhất bắt trọn thất bại im lặng.',
        en: 'Confident self-reports can mask broken code; inspecting real external state is the only reliable ground truth.',
        ja: 'エージェントは誤ったまま自信満々に報告し得るため、実環境の状態を客観的に検査することが唯一確実な検知策です。',
      },
    },
  },

  {
    id: 'context-engineering',
    num: 19,
    moduleId: 'memory',
    ext: 'png',
    tag: {
      vi: 'NGỮ CẢNH NHƯ RAM',
      en: 'CONTEXT AS RAM',
      ja: 'RAMとしての文脈',
    },
    title: {
      vi: 'Kỹ thuật ngữ cảnh và nén',
      en: 'Context Engineering & Compaction',
      ja: 'コンテキスト設計と圧縮',
    },
    caption: {
      vi: 'Giữ prefix ổn định trong cache, giữ nguyên các ràng buộc, và loại bỏ những gì có thể lấy lại.',
      en: 'Keep the stable prefix cached, keep constraints intact, and evict what can be fetched again.',
      ja: '安定した先頭部はキャッシュし、制約条件は無損失で保持し、再取得可能な古い情報は退避します。',
    },
    idea: {
      vi: 'Context engineering coi cửa sổ ngữ cảnh như RAM: hạn chế, đắt đỏ và dùng chung. Prefix caching tái sử dụng phần đầu ổn định của prompt, loại bỏ có chọn lọc (eviction) bỏ những gì có thể lấy lại, và nén (compaction) giữ nguyên các ràng buộc.',
      en: 'Context engineering treats the context window like RAM: limited, expensive and shared. Prefix caching reuses the stable start of a prompt, selective eviction drops what can be fetched again, and compaction keeps constraints intact.',
      ja: 'コンテキスト設計はコンテキスト窓をRAM（有限・高価・共有資源）として扱います。プレフィックスキャッシュで先頭を再利用し、再取得可能な出力を選択的に退避し、制約条件だけは絶対に損なわず圧縮します。',
    },
    points: [
      {
        title: {
          vi: 'Cache phần prefix ổn định.',
          en: 'Cache the stable prefix.',
          ja: '安定した先頭部分をキャッシュする。',
        },
        detail: {
          vi: 'System prompt và định nghĩa công cụ không đổi có thể được tái sử dụng thay vì tính lại.',
          en: 'System prompts and tool definitions that do not change can be reused instead of recomputed.',
          ja: '変化しないシステムプロンプトやツール定義は再計算せず再利用します。',
        },
      },
      {
        title: {
          vi: 'Loại bỏ có chọn lọc.',
          en: 'Evict selectively.',
          ja: '選択的に退避（エヴィクト）する。',
        },
        detail: {
          vi: 'Đầu ra công cụ cũ có thể chuyển sang tệp, miễn là agent lấy lại được sau này.',
          en: 'Old tool outputs can move to files, as long as the agent can retrieve them later.',
          ja: '古いツール出力は、後から再取得できる限り外部ファイルへ退避して構いません。',
        },
      },
      {
        title: {
          vi: 'Không bao giờ nén mất các ràng buộc.',
          en: 'Never compact away constraints.',
          ja: '制約条件は絶対に圧縮で落とさない。',
        },
        detail: {
          vi: 'Bản tóm tắt phải giữ nguyên văn các yêu cầu, quyết định và việc còn dở ở những chỗ quan trọng.',
          en: 'Summaries must keep requirements, decisions and open tasks word for word where it matters.',
          ja: '要約しても、重要な要件・決定事項・未完了タスクは一言一句落とさず保持します。',
        },
      },
    ],
    resources: [
      {
        title: 'Effective context engineering for AI agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
      {
        title: 'Prompt caching',
        source: 'Anthropic Docs',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
      },
      {
        title: 'MemGPT: Towards LLMs as Operating Systems',
        source: 'Packer et al.',
        url: 'https://arxiv.org/abs/2310.08560',
      },
    ],
    paper: 'MemGPT: Towards LLMs as Operating Systems, Packer et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2310.08560',
    steps: [
      {
        label: { vi: 'Cache prefix', en: 'Prefix cache', ja: '先頭キャッシュ' },
        badge: { vi: 'CACHE HIT', en: 'CACHE HIT', ja: 'キャッシュ' },
        badgeTone: 'blue',
        title: {
          vi: 'Giữ nguyên thứ tự phần đầu để tái sử dụng KV cache',
          en: 'Pin system prompt & tools for prefix cache reuse',
          ja: 'システム指示とツール定義を固定しキャッシュ再利用',
        },
        body: [
          {
            vi: 'Đặt **`cached prefix: system + tools`** ở trên cùng và **không chèn timestamp hay dữ liệu động** vào trước nó.',
            en: 'Place **`cached prefix: system + tools`** at the top — and **never inject timestamps or dynamic fields** ahead of it.',
            ja: '変化しない **`cached prefix: system + tools`** を最上部に固定し、手前に現在時刻などの動的値を混ぜないようにします。',
          },
          {
            vi: 'Một cache hit giúp giảm mạnh cả độ trễ lẫn chi phí token đầu vào (thường tiết kiệm 70–90% trên phần prefix).',
            en: 'Prefix cache hits dramatically cut both time-to-first-token and input cost (often 70–90% off cached tokens).',
            ja: 'プレフィックスキャッシュが効くと、応答速度と入力トークン費用の双方を大幅に削減できます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Thứ tự = tiền bạc', en: 'Append-only discipline', ja: '追記型で並べる' },
          body: {
            vi: 'Chỉ sửa/thêm ở cuối prompt để không vô tình phá vỡ KV cache của hàng chục nghìn token phía trước.',
            en: 'Keep changes append-only at the tail so you never bust the KV cache for tens of thousands of earlier tokens.',
            ja: '変更は常に末尾へ追記し、数万トークン分の先頭キャッシュを壊さないのが鉄則です。',
          },
        },
      },
      {
        label: { vi: 'Bảo vệ ràng buộc', en: 'Lossless rules', ja: '無損失保持' },
        badge: { vi: 'LOSSLESS', en: 'LOSSLESS', ja: '無損失' },
        badgeTone: 'violet',
        title: {
          vi: 'Đánh dấu khối constraints là vùng cấm nén',
          en: 'Keep constraints & decisions lossless',
          ja: '制約事項・決定事項は絶対に削らない',
        },
        body: [
          {
            vi: 'Khối **`constraints: must keep`** (`lossless`) chứa các yêu cầu cứng, quy định cấm và quyết định đã chốt — **không được tóm tắt mơ hồ**.',
            en: 'The **`constraints: must keep`** block (`lossless`) holds exact rules, prohibitions, and locked decisions — **never paraphrased away**.',
            ja: '**`constraints: must keep`**（無損失領域）には厳密な要件・禁止事項・合意済み決定を原文のまま保持します。',
          },
          {
            vi: 'Rất nhiều lỗi "quên yêu cầu của user" sau 30 lượt chat đến từ việc bộ nén tự viết lại `must not delete prod` thành câu chung chung.',
            en: 'Many late-session bugs happen because a summarizer softened an exact rule like `must not touch prod`.',
            ja: '終盤で要件を破る事故の多くは、圧縮時に `本番は触るな` といった制約が丸められて消えるのが原因です。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Không tóm tắt chồng tóm tắt mãi', en: 'Avoid lossy re-summarizing', ja: '要約の多重圧縮に注意' },
          body: {
            vi: 'Nén lặp lại nhiều lần gây hiệu ứng "tam sao thất bản" — luôn giữ phần constraints tách biệt và nguyên văn.',
            en: 'Repeatedly summarizing a summary causes telephone-game decay; keep constraints pinned verbatim.',
            ja: '要約を何度も再要約すると情報が劣化します。制約領域は分離して原文のまま固定しましょう。',
          },
        },
      },
      {
        label: { vi: 'Đẩy ra ngoài', en: 'Selective evict', ja: '選択退避' },
        badge: { vi: 'EVICT → DISK', en: 'EVICT → DISK', ja: '外部退避' },
        badgeTone: 'amber',
        title: {
          vi: 'Loại bỏ đầu ra tool cũ sang kho ngoài có thể lấy lại',
          en: 'Evict old tool outputs to retrievable outside storage',
          ja: '再取得可能な古い出力を外部ストアへ退避',
        },
        body: [
          {
            vi: 'Log đọc tệp hoặc output API dài hàng nghìn dòng từ 10 lượt trước là ứng viên lý tưởng để **`evict`** khỏi RAM và cất vào **OUTSIDE STORE** (`evicted outputs`, `files, retrievable`).',
            en: 'Giant tool outputs from 10 turns ago are prime candidates to **`evict`** from RAM into the **OUTSIDE STORE** (`evicted outputs`, `files, retrievable`).',
            ja: '10ターン前の巨大なログやAPI応答はRAMから **`evict`** し、再取得可能な **外部ストア**へ逃がします。',
          },
          {
            vi: 'Thay vì giữ toàn bộ 15k token rác, trong RAM chỉ giữ 1 dòng con trỏ: `[saved at /tmp/run_12.log — call read_file to inspect]`.',
            en: 'Replace 15k stale tokens with a 1-line pointer: `[saved at /tmp/run_12.log — retrieve if needed]`.',
            ja: '1.5万トークンの代わりに1行のポインタ（保存先パス）だけを残せば、必要な時だけ再読込できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Tư duy phân cấp như HĐH (MemGPT)', en: 'OS memory hierarchy', ja: 'OSのメモリ階層と同じ' },
          body: {
            vi: 'Context = RAM nhanh nhưng nhỏ; file/vector DB = ổ đĩa chậm nhưng rộng. Agent chủ động page-in / page-out.',
            en: 'Context is fast scarce RAM; disk/vector stores are cheap capacity. Page details in only when active.',
            ja: 'コンテキスト＝高速で狭いRAM、ファイル・DB＝安価で広いディスク。必要な時だけページインします。',
          },
        },
      },
      {
        label: { vi: 'Nén phần lịch sử', en: 'Compact cleanly', ja: '圧縮完了' },
        badge: { vi: 'COMPACTED', en: 'COMPACTED', ja: '最適化済' },
        badgeTone: 'green',
        title: {
          vi: 'Giữ recent turns nguyên vẹn + compacted summary gọn gàng',
          en: 'Keep recent turns + crisp compacted summary',
          ja: '直近ターンと簡潔な要約で空き容量を回復',
        },
        body: [
          {
            vi: 'Kết quả sau khi quản trị bộ nhớ: **`cached prefix`** nóng, **`constraints`** nguyên văn, **`recent turns`** đầy đủ, và lịch sử cũ cô đọng thành **`compacted summary`**.',
            en: 'After housekeeping: hot **`cached prefix`**, verbatim **`constraints`**, crisp **`recent turns`**, and older context folded into a **`compacted summary`**.',
            ja: '整理後の構成：ホットな**先頭キャッシュ**・原文の**制約条件**・直近の**会話**・過去履歴の**圧縮要約**。',
          },
          {
            vi: 'Context vừa thông thoáng hơn (tăng chất lượng suy luận), vừa rẻ và nhanh hơn rõ rệt!',
            en: 'The window stays roomy, reasoning stays sharper, and latency plus token bills drop sharply.',
            ja: 'コンテキストに余裕が生まれ、推論品質が保たれつつ速度とコストも劇的に改善します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Context ít nhiễu thắng context to', en: 'Signal density beats size', ja: '量より信号密度' },
          body: {
            vi: 'Cửa sổ 1 triệu token không miễn dịch với nhiễu — chọn lọc thứ đưa vào mới quyết định trí thông minh thực tế.',
            en: 'Even a 1M-token window degrades under clutter — high signal density beats dumping everything in.',
            ja: '100万トークン窓でもノイズ過多は精度を落とします。何を入れるかより何を抜くかが重要です。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Nguyên tắc nào cần tuân thủ TUYỆT ĐỐI khi nén ngữ cảnh (compaction) cho agent?',
        en: 'Which rule must NEVER be broken when compacting an agent’s context window?',
        ja: 'エージェントのコンテキスト圧縮で絶対に守るべき原則は？',
      },
      options: [
        {
          vi: 'Không bao giờ nén làm mất các ràng buộc, quyết định quan trọng và việc còn dở.',
          en: 'Never compact away critical constraints, locked decisions, or open tasks.',
          ja: '重要な制約条件・決定事項・未完了タスクを圧縮で欠落させないこと。',
        },
        {
          vi: 'Xóa sạch system prompt sau mỗi lượt gọi tool.',
          en: 'Delete the system prompt after every tool call.',
          ja: 'ツール呼び出しのたびにシステムプロンプトを削除すること。',
        },
        {
          vi: 'Chèn timestamp ngẫu nhiên vào đầu prefix để tránh cache.',
          en: 'Insert a changing timestamp at the start of the prefix to bust caching.',
          ja: 'キャッシュを防ぐため先頭に毎秒変わる時刻を入れること。',
        },
        {
          vi: 'Giữ nguyên toàn bộ log lỗi cũ thay vì đẩy ra tệp ngoài.',
          en: 'Keep every giant stale log inline instead of offloading to files.',
          ja: '巨大な古いログを外部退避せず常に全文保持すること。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Đầu ra cũ có thể lấy lại từ file (evict), nhưng ràng buộc nghiệp vụ và quyết định đã chốt phải được giữ nguyên văn (lossless).',
        en: 'Stale outputs can always be re-fetched from disk, but constraints and key decisions must remain verbatim.',
        ja: '古い出力は外部ファイルから再取得できますが、制約や決定事項は圧縮で失うと致命的な誤動作につながります。',
      },
    },
  },

  {
    id: 'model-token-routing',
    num: 20,
    moduleId: 'compute',
    ext: 'jpg',
    tag: {
      vi: 'CHI PHÍ VÀ CHẤT LƯỢNG',
      en: 'COST AND QUALITY',
      ja: 'コストと品質',
    },
    title: {
      vi: 'Định tuyến mô hình và token',
      en: 'Model & Token Routing',
      ja: 'モデル＆トークン・ルーティング',
    },
    caption: {
      vi: 'Đưa khối lượng việc dễ cho mô hình rẻ và các phán đoán khó cho mô hình frontier.',
      en: 'Send easy volume to cheap models and hard judgment to frontier models.',
      ja: '簡単で大量の処理は安価なモデルへ、難度の高い判断はフロンティアモデルへ振り分けます。',
    },
    idea: {
      vi: 'Model routing gửi mỗi yêu cầu tới mô hình phù hợp với nó. Việc dễ khối lượng lớn đi tới mô hình nhanh và rẻ, còn việc cần phán đoán khó đi tới mô hình frontier, nhờ đó giảm chi phí mà vẫn bảo vệ độ chính xác.',
      en: 'Model routing sends each request to the model that fits it. High-volume easy work goes to fast cheap models, and hard judgment goes to frontier models, which cuts cost while protecting accuracy.',
      ja: 'モデル・ルーティングは各リクエストを最適なモデルへ振り分ける設計です。大量の簡単な処理は高速・安価なモデルに、高度な判断が必要な処理はフロンティアモデルに送り、精度を守りながらコストを下げます。',
    },
    points: [
      {
        title: {
          vi: 'Định tuyến theo độ khó và rủi ro.',
          en: 'Route on difficulty and risk.',
          ja: '難易度とリスクで振り分ける。',
        },
        detail: {
          vi: 'Phân loại và trích xuất có thể dùng mô hình rẻ, còn các quyết định mơ hồ hoặc rủi ro cao cần mô hình mạnh hơn.',
          en: 'Classification and extraction can be cheap, while ambiguous or high-stakes decisions need a stronger model.',
          ja: '分類や抽出は軽量モデルで十分ですが、曖昧または高リスクな判断には強いモデルが必要です。',
        },
      },
      {
        title: {
          vi: 'Tính chi phí trên mỗi tác vụ thành công.',
          en: 'Count cost per successful task.',
          ja: '成功タスクあたりのコストで測る。',
        },
        detail: {
          vi: 'Một mô hình rẻ phải thử lại nhiều lần có thể đắt hơn một mô hình mạnh hơn làm xong ngay lần đầu.',
          en: 'A cheap model that retries often can cost more than a stronger model that finishes once.',
          ja: '何度も再試行する安価なモデルは、一発で完了する上位モデルより結果的に高くなることがあります。',
        },
      },
      {
        title: {
          vi: 'Luôn có phương án dự phòng.',
          en: 'Keep a fallback.',
          ja: 'フォールバック経路を必ず備える。',
        },
        detail: {
          vi: 'Nếu mô hình rẻ không qua được một kiểm tra, hãy chuyển cùng yêu cầu đó lên mô hình frontier.',
          en: 'If the cheap model fails a check, escalate the same request to a frontier model.',
          ja: '軽量モデルが検証に落ちた場合は、同じリクエストをフロンティアモデルへ自動昇格します。',
        },
      },
    ],
    resources: [
      {
        title: 'RouteLLM: learning to route',
        source: 'Ong et al., LMSYS',
        url: 'https://arxiv.org/abs/2406.18665',
      },
      {
        title: 'FrugalGPT',
        source: 'Chen et al.',
        url: 'https://arxiv.org/abs/2305.05176',
      },
      {
        title: 'OpenTelemetry semantic conventions for generative AI',
        source: 'OpenTelemetry',
        url: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
      },
    ],
    paper: 'RouteLLM: Learning to Route LLMs with Preference Data, Ong et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2406.18665',
    steps: [
      {
        label: { vi: 'Phân loại độ khó', en: 'Router difficulty', ja: '難易度判定' },
        badge: { vi: 'ROUTER', en: 'ROUTER', ja: '振分器' },
        badgeTone: 'blue',
        title: {
          vi: 'Bộ định tuyến đánh giá độ khó và rủi ro từng yêu cầu',
          en: 'Router classifies difficulty and stakes upfront',
          ja: 'ルーターが難易度とリスクを事前に判定',
        },
        body: [
          {
            vi: 'Mọi `incoming requests` đi qua hình thoi **`router (difficulty)`** — có thể là classifier nhỏ, luật heuristic hoặc điểm tin cậy.',
            en: 'Every batch of `incoming requests` enters the **`router (difficulty)`** — a lightweight classifier, heuristic rules, or confidence score.',
            ja: 'すべての `incoming requests` は **`router (difficulty)`**（軽量分類器やルール、信頼度スコア）を通ります。',
          },
          {
            vi: 'Không có lý do gì phải đốt giá frontier cho tác vụ "phân loại ticket này là billing hay bug".',
            en: 'There is no reason to pay frontier prices for "is this ticket billing or a bug?".',
            ja: '「問い合わせが請求かバグか分類する」だけの仕事にフロンティア単価を払う必要はありません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Chi phí + độ trễ đi cùng nhau', en: 'Latency drops too', ja: '遅延も同時に短縮' },
          body: {
            vi: 'Mô hình nhỏ nhanh hơn 5–10× và rẻ hơn 10–30× — giúp cả UX lẫn hóa đơn cloud đều đẹp hơn.',
            en: 'Small models are often 5–10× faster and 10–30× cheaper, lifting both UX and margins.',
            ja: '軽量モデルは5〜10倍速く10〜30倍安いことも多く、UXと利益率の両方を改善します。',
          },
        },
      },
      {
        label: { vi: 'Phân 3 tầng', en: '3-tier dispatch', ja: '3階層振分' },
        badge: { vi: 'TIERED', en: 'TIERED', ja: '階層実行' },
        badgeTone: 'violet',
        title: {
          vi: 'Đưa việc dễ xuống tầng rẻ, việc khó lên frontier',
          en: 'Dispatch easy volume low, hard judgment high',
          ja: '簡単業務は下位へ、高難度判断は最上位へ',
        },
        body: [
          {
            vi: 'Ba làn rõ ràng: **`fast cheap model`** (`easy, high volume` → `low cost`), **`mid model`** (`medium` → `balanced`), và **`frontier model`** (`hard judgment` → `high accuracy`).',
            en: 'Three clean lanes: **`fast cheap model`** (`easy, high volume` → `low cost`), **`mid model`** (`medium` → `balanced`), and **`frontier model`** (`hard judgment` → `high accuracy`).',
            ja: '3つのレーン：**`fast cheap`**（低コスト）・**`mid model`**（バランス）・**`frontier model`**（高精度）。',
          },
          {
            vi: 'Trong hệ thống thực tế, 70–85% lượng request thường rơi gọn vào tầng cheap hoặc mid.',
            en: 'In real production traffic, 70–85% of volume often clears comfortably on the cheap or mid tiers.',
            ja: '本番トラフィックでは70〜85%程度が軽量〜中量モデルで十分に処理できるケースが多いです。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Đừng quên gắn trace OpenTelemetry', en: 'Instrument token telemetry', ja: 'テレメトリ計測' },
          body: {
            vi: 'Ghi `model`, `tokens`, `latency` và `tier` bằng OpenTelemetry GenAI conventions để nhìn rõ tiền chảy đi đâu.',
            en: 'Tag every call with `model`, `tokens`, `latency`, and `route_tier` using OpenTelemetry GenAI conventions.',
            ja: 'OpenTelemetry GenAI規約でモデル・トークン・遅延・階層を記録し、費用内訳を可視化します。',
          },
        },
      },
      {
        label: { vi: 'Bẫy retry rẻ', en: 'Cost per win', ja: '再試行コスト' },
        badge: { vi: 'GOTCHA', en: 'GOTCHA', ja: '注意点' },
        badgeTone: 'amber',
        title: {
          vi: 'Đo chi phí trên mỗi tác vụ THÀNH CÔNG, không chỉ giá/token',
          en: 'Measure cost per successful task, not $/1M tokens',
          ja: 'トークン単価ではなく成功1件あたり費用で測る',
        },
        body: [
          {
            vi: 'Một mô hình rẻ thất bại và phải **thử lại 4–5 lần** kèm ngữ cảnh phình to có thể **đắt hơn và chậm hơn** một lần gọi model frontier làm xong ngay!',
            en: 'A cheap model that retries 4–5 times with growing context can **cost more and finish slower** than one frontier call!',
            ja: '安価なモデルが膨らむ文脈を抱えて4〜5回やり直すと、上位モデルの一発成功より**高く遅く**なり得ます。',
          },
          {
            vi: 'Hãy bấm **Tình huống lỗi** trên sơ đồ để thấy luồng fallback khi tầng rẻ không vượt qua kiểm tra.',
            en: 'Toggle **failure mode** above to see cascading fallback when the cheap tier fails verification.',
            ja: '障害ケース切替を押すと、軽量モデルが検証に落ちて上位へ昇格する流れが確認できます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Công thức chuẩn', en: 'Track effective unit cost', ja: '実効単価の式' },
          body: {
            vi: '`Cost per success = Tổng chi phí token (kể cả retry + fallback) / Số tác vụ pass`.',
            en: '`Cost per success = Total spend (including retries + fallbacks) / Passed tasks`.',
            ja: '`成功単価 = 総消費費用（再試行＋昇格込み） ÷ 成功タスク数`。',
          },
        },
      },
      {
        label: { vi: 'Dự phòng frontier', en: 'Fallback up', ja: '上位昇格' },
        badge: { vi: 'CASCADE', en: 'CASCADE', ja: '昇格保証' },
        badgeTone: 'green',
        title: {
          vi: 'Thử rẻ trước, trượt kiểm tra thì tự nâng lên frontier',
          en: 'Cascade upward whenever a check fails',
          ja: '検証失敗時は自動でフロンティアへ昇格',
        },
        body: [
          {
            vi: 'Kết hợp routing + **fallback cascade**: thử `fast cheap` trước, chạy verifier tất định; nếu trượt, **chuyển tiếp ngay yêu cầu đó lên `frontier model`**.',
            en: 'Combine routing with a **fallback cascade**: try `fast cheap`, run a fast check, and if it fails, **escalate the exact same request to `frontier`**.',
            ja: '**カスケード昇格**と併用し、まず軽量モデルで試行→検証落ちなら同じ要求を **`frontier model`** へ自動昇格します。',
          },
          {
            vi: 'Bạn giữ được **chất lượng tiệm cận frontier** trong khi chỉ trả hóa đơn trung bình thấp hơn rất nhiều!',
            en: 'You preserve **near-frontier accuracy** at a fraction of the blended invoice.',
            ja: 'フロンティア級の高精度を維持しながら、全体の平均コストを大幅に圧縮できます。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Kết thúc bức tranh 20 khái niệm', en: 'Tying all 20 concepts together', ja: '20概念の総まとめ' },
          body: {
            vi: 'Routing tốt cần **grader** (04), **evals** (09), **bounded loop** (15), và **context gọn** (19) — mọi mảnh ghép cùng phối hợp!',
            en: 'Smart routing builds on **graders** (04), **evals** (09), **bounded loops** (15), and **lean context** (19) — every concept fits together!',
            ja: '優れたルーティングは**グレーダー**(04)・**評価**(09)・**上限ループ**(15)・**文脈圧縮**(19)の上で真価を発揮します。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Khi tối ưu hóa chi phí bằng Model Routing, chỉ số nào phản ánh chính xác nhất hiệu quả thực tế?',
        en: 'Which metric best measures real efficiency when optimizing cost with Model Routing?',
        ja: 'モデル・ルーティングの費用対効果を最も正確に表す指標はどれですか？',
      },
      options: [
        {
          vi: 'Chi phí trên mỗi tác vụ thành công (bao gồm cả retry và fallback).',
          en: 'Cost per successful task (including retries and fallbacks).',
          ja: '成功タスクあたりの総コスト（再試行と上位昇格を含む）。',
        },
        {
          vi: 'Giá mỗi 1 triệu token đầu vào của mô hình rẻ nhất.',
          en: 'Headline $/1M input tokens of the cheapest model alone.',
          ja: '最安モデルの100万入力トークン単価だけ。',
        },
        {
          vi: 'Tổng số lần gọi API mỗi ngày.',
          en: 'Total number of API calls per day.',
          ja: '1日あたりのAPI呼び出し総数。',
        },
        {
          vi: 'Số lượng mô hình khác nhau được cấu hình trong file YAML.',
          en: 'How many different models are listed in the config file.',
          ja: '設定ファイルに登録したモデルの数。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Mô hình rẻ nhưng hay lỗi và phải retry nhiều lần có thể tốn tổng chi phí cao hơn mô hình mạnh hoàn thành ngay lần đầu.',
        en: 'A cheap model stuck retrying burns more tokens and latency than a stronger model that succeeds in one pass.',
        ja: '単価が安くても何度も再試行するモデルは、上位モデルで一発成功させるより総額も時間も悪化し得ます。',
      },
    },
  },
];
