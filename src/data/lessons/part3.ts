import type { LessonData } from '../../types';

export const LESSONS_PART3: LessonData[] = [
  {
    id: 'continual-learning',
    num: 11,
    moduleId: 'compute',
    ext: 'png',
    tag: {
      vi: 'SAU TRIỂN KHAI',
      en: 'POST-DEPLOYMENT',
      ja: 'デプロイ後学習',
    },
    title: {
      vi: 'Học liên tục',
      en: 'Continual Learning',
      ja: '継続学習（Continual Learning）',
    },
    caption: {
      vi: 'Kỹ năng mới được thêm sau khi triển khai, và kỹ năng cũ được kiểm thử lại để hồi quy không lọt ra ngoài.',
      en: 'New skills are added after deployment, and old skills are retested so regressions do not slip out.',
      ja: 'デプロイ後に新スキルを追加しつつ、既存スキルを再テストして性能劣化の流出を防ぎます。',
    },
    idea: {
      vi: 'Học liên tục (continual learning) cập nhật năng lực của agent sau khi triển khai, từ dữ liệu mới, phản hồi hoặc kinh nghiệm được chắt lọc. Phần khó là thêm kỹ năng mới mà không âm thầm đánh mất những kỹ năng đã hoạt động.',
      en: 'Continual learning updates an agent’s capabilities after deployment, from new data, feedback or distilled experience. The hard part is adding new skills without silently losing skills that already worked.',
      ja: '継続学習はデプロイ後のエージェントに、新しいデータ・フィードバック・蒸留された経験から能力を追加する仕組みです。難所は、既に動いていたスキルを気づかないうちに失わないことです。',
    },
    points: [
      {
        title: {
          vi: 'Học cái mới có thể ghi đè cái cũ.',
          en: 'New learning can overwrite old skills.',
          ja: '新規学習は既存スキルを上書きし得る。',
        },
        detail: {
          vi: 'Catastrophic forgetting (quên thảm họa) thể hiện bằng sự sụt giảm âm thầm ở các tác vụ không ai kiểm thử lại.',
          en: 'Catastrophic forgetting shows up as a quiet drop on tasks nobody retested.',
          ja: '破滅的忘却は、誰も再テストしていないタスクでの静かな性能低下として現れます。',
        },
      },
      {
        title: {
          vi: 'Kiểm thử lại kỹ năng cũ ở mỗi lần cập nhật.',
          en: 'Retest prior skills on every update.',
          ja: '更新のたびに旧スキルを再テストする。',
        },
        detail: {
          vi: 'Giữ một bộ tác vụ cũ cố định và chặn bản phát hành làm hồi quy chúng.',
          en: 'Keep a frozen suite of old tasks and block a release that regresses them.',
          ja: '過去の主要タスク群を固定保持し、それを劣化させるリリースをブロックします。',
        },
      },
      {
        title: {
          vi: 'Tách bộ nhớ khỏi trọng số khi có thể.',
          en: 'Separate memory from weights when you can.',
          ja: '可能な限りメモリと重みを分離する。',
        },
        detail: {
          vi: 'Nhiều bản cập nhật cho agent an toàn hơn khi làm qua bộ nhớ, kỹ năng hoặc thay đổi harness so với cập nhật trọng số.',
          en: 'Many agent updates are safer as memory, skills or harness changes than as weight updates.',
          ja: '多くの更新はモデル重みを触るより、メモリ・スキル・ハーネス変更として行う方がはるかに安全です。',
        },
      },
    ],
    resources: [
      {
        title: 'Continual Learning of Large Language Models: A Comprehensive Survey',
        source: 'Wu et al.',
        url: 'https://arxiv.org/abs/2402.01364',
      },
      {
        title: 'Overcoming catastrophic forgetting',
        source: 'Kirkpatrick et al.',
        url: 'https://arxiv.org/abs/1612.00796',
      },
      {
        title: 'Voyager: open-ended skill library',
        source: 'Wang et al.',
        url: 'https://arxiv.org/abs/2305.16291',
      },
    ],
    paper: 'Overcoming Catastrophic Forgetting in Neural Networks, Kirkpatrick et al. (2017)',
    paperUrl: 'https://arxiv.org/abs/1612.00796',
    steps: [
      {
        label: { vi: 'Phát hành v1', en: 'v1 shipped', ja: 'v1出荷' },
        badge: { vi: 'BASELINE', en: 'BASELINE', ja: '基準' },
        badgeTone: 'blue',
        title: {
          vi: 'Bắt đầu với agent v1 đã nắm vững kỹ năng A',
          en: 'Ship v1 with a verified baseline on skill A',
          ja: 'スキルAを検証したベースラインでv1を出荷',
        },
        body: [
          {
            vi: 'Khi `v1 shipped`, bạn cần khóa lại **bộ test hồi quy cho kỹ năng A**. Đó là chuẩn mốc để mọi bản cập nhật sau này phải vượt qua.',
            en: 'When `v1 shipped`, freeze the **regression suite for skill A** as the baseline every future update must clear.',
            ja: '`v1 shipped` の時点で、**スキルAの回帰テスト**を固定します。以降の全更新が必ず通過すべき基準線になります。',
          },
          {
            vi: 'Không có baseline đóng băng, bạn sẽ không bao giờ biết bản mới "thông minh hơn thật" hay chỉ "giỏi chỗ mới, hỏng chỗ cũ".',
            en: 'Without a frozen suite, you cannot tell real progress from trading old competence for new tricks.',
            ja: '固定基準がなければ、本当の進化なのか「新機能と引き換えに旧機能を壊した」のか判別できません。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Ổn định trước, mở rộng sau', en: 'Lock stability before growth', ja: '拡張前に安定性を固定' },
          body: {
            vi: 'Mỗi khi thêm kỹ năng mới, số bài kiểm tra giữ lại cũng phải tăng theo (`A` → `A, B` → `A, B, C`).',
            en: 'The retest suite grows monotonically with every capability shipped (`A` → `A, B` → `A, B, C`).',
            ja: '能力が増えるたびに再テスト集合も単調増加させます（`A` → `A, B` → `A, B, C`）。',
          },
        },
      },
      {
        label: { vi: 'Thêm B & C', en: 'Learn B → C', ja: 'スキル追加' },
        badge: { vi: 'REGRESSION', en: 'REGRESSION', ja: '忘却検知' },
        badgeTone: 'red',
        title: {
          vi: 'Học kỹ năng C vô tình làm suy giảm kỹ năng B',
          en: 'Learning skill C silently regresses skill B',
          ja: 'スキルCの学習でスキルBが静かに劣化',
        },
        body: [
          {
            vi: 'Khi agent học `skill C`, hiện tượng **catastrophic forgetting** có thể ghi đè lên các mẫu hành vi của `skill B`.',
            en: 'While learning `skill C`, **catastrophic forgetting** quietly overwrites representations or prompt rules needed for `skill B`.',
            ja: '`skill C` を学ぶ過程で、**破滅的忘却**により `skill B` に必要な重みやルールが上書きされることがあります。',
          },
          {
            vi: 'Nhờ kiểm thử lại `[A, B]`, lỗi `skill B regressed` bị **chặn ngay trước khi phát hành**!',
            en: 'Because you retest `[A, B]`, `skill B regressed` is **caught before release**!',
            ja: '`[A, B]` を再テストしていたおかげで、`skill B` の劣化を**リリース前に捕捉**できます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Quên thảm họa thường im lặng', en: 'Forgetting is silent', ja: '忘却は静かに進行する' },
          body: {
            vi: 'Điểm số trên tác vụ mới (C) vẫn tăng đẹp — chỉ khi khách hàng phàn nàn về tác vụ cũ (B) mới lộ ra nếu thiếu retest.',
            en: 'New-task metrics look green while old workflows quietly break unless you actively retest them.',
            ja: '新タスクのスコアは伸びて見えるため、再テストがないと既存業務の破損に気づけません。',
          },
        },
      },
      {
        label: { vi: 'Tách bộ nhớ', en: 'Memory > weights', ja: '重みと分離' },
        badge: { vi: 'ARCHITECTURE', en: 'ARCHITECTURE', ja: '分離設計' },
        badgeTone: 'violet',
        title: {
          vi: 'Ưu tiên cập nhật memory / skill / harness thay vì trọng số',
          en: 'Update memory, skills, or harness before weights',
          ja: '重み更新よりメモリ・スキル・ハーネス更新を優先',
        },
        body: [
          {
            vi: 'Sửa trực tiếp trọng số (fine-tuning liên tục) dễ gây quên, khó rollback từng phần và tốn kém.',
            en: 'Continuously fine-tuning weights risks forgetting, is costly, and cannot easily roll back one skill.',
            ja: '重みの継続ファインチューニングは忘却リスクが高く、特定スキルだけ戻すことも困難です。',
          },
          {
            vi: 'Khi tách tri thức ra **skill library (`SKILL.md`)**, **memory store** hoặc **harness rules**, bạn có thể bật/tắt, review git diff và rollback từng kỹ năng tức thì.',
            en: 'Storing new skills in a **skill library**, **memory store**, or **harness config** gives clean diffs, isolation, and instant rollback.',
            ja: '新能力を**スキルライブラリ**・**メモリ**・**ハーネス**に分離すれば、差分管理や個別ロールバックが容易になります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Khi nào mới fine-tune?', en: 'When to touch weights', ja: '重みを更新すべき場面' },
          body: {
            vi: 'Chỉ fine-tune khi cần thay đổi phong cách suy luận/tốc độ ở quy mô lớn và đã có replay buffer + bộ eval chặt.',
            en: 'Only update weights when prompt/memory/harness cannot meet latency or behavior goals — with replay buffers ready.',
            ja: 'メモリやハーネスでは性能・速度要件を満たせない時だけ、リプレイバッファと厳密評価を揃えて行います。',
          },
        },
      },
      {
        label: { vi: 'Phát hành D', en: 'Ship skill D', ja: 'vD安全出荷' },
        badge: { vi: 'VERIFIED', en: 'VERIFIED', ja: '全検証通過' },
        badgeTone: 'green',
        title: {
          vi: 'Kỹ năng A, B, C đều xanh khi thêm kỹ năng D',
          en: 'Prior skills A, B, and C all pass before shipping D',
          ja: 'A・B・C全通過を確認してからDを出荷',
        },
        body: [
          {
            vi: 'Sau khi sửa nguyên nhân xung đột (cô lập quy tắc hoặc thêm replay), toàn bộ dãy kiểm thử `[A, B, C]` đều **xanh**, cho phép phát hành `skill D` an toàn.',
            en: 'After fixing the conflict (rule isolation or replay data), the full `[A, B, C]` suite turns **green** — unlocking safe rollout of `skill D`.',
            ja: '競合を解消したあと `[A, B, C]` が**全てグリーン**になったことを確認し、`skill D` を安全に展開します。',
          },
          {
            vi: 'Mỗi vòng triển khai đều để lại di sản là một hệ thống **vừa giỏi hơn vừa không quên việc cũ**.',
            en: 'Every deployment cycle compounds capability without erasing past wins.',
            ja: '更新のたびに、過去の強みを損なわず能力を積み上げることができます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Replay buffer trong thực tế', en: 'Keep a replay buffer', ja: 'リプレイバッファ活用' },
          body: {
            vi: 'Nếu bắt buộc phải train lại trọng số, trộn lại dữ liệu đại diện của kỹ năng cũ để giữ cân bằng.',
            en: 'When retraining weights, mix in representative examples from older skills to prevent drift.',
            ja: '重みを再学習する際は、旧スキルの代表サンプルを混ぜて忘却を抑え込みます。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Cách nào thường AN TOÀN và dễ rollback hơn khi bổ sung kỹ năng mới cho agent sau triển khai?',
        en: 'Which approach is usually safer and easier to roll back when adding post-deployment skills?',
        ja: 'デプロイ後に新スキルを追加する際、より安全でロールバックしやすい方法は？',
      },
      options: [
        {
          vi: 'Tách tri thức thành bộ nhớ, kỹ năng (SKILL.md) hoặc quy tắc harness thay vì sửa thẳng trọng số.',
          en: 'Updating external memory, skills (SKILL.md), or harness rules instead of overwriting model weights.',
          ja: '重みを直接上書きせず、外部メモリ・スキル（SKILL.md）・ハーネスルールとして追加すること。',
        },
        {
          vi: 'Fine-tune lại toàn bộ mô hình mỗi ngày mà không cần chạy lại test cũ.',
          en: 'Retraining all weights daily without retesting old tasks.',
          ja: '旧タスクを再テストせずに毎日全重みを再学習すること。',
        },
        {
          vi: 'Xóa bỏ các bài kiểm tra của kỹ năng A để tốc độ CI nhanh hơn.',
          en: 'Deleting tests for skill A so CI runs faster.',
          ja: 'CI高速化のためにスキルAのテストを削除すること。',
        },
        {
          vi: 'Gộp toàn bộ dữ liệu lỗi mới vào system prompt dài vô hạn.',
          en: 'Dumping all raw failure logs into an unbounded system prompt.',
          ja: '生の失敗ログをすべて上限なくシステムプロンプトへ詰め込むこと。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Tách bộ nhớ/kỹ năng khỏi trọng số tránh quên thảm họa (catastrophic forgetting), cho phép kiểm thử cô lập và rollback từng phần rất dễ dàng.',
        en: 'Decoupling memory and skills from model weights prevents catastrophic forgetting and allows isolated testing and instant rollbacks.',
        ja: 'メモリやスキルを重みから分離することで破滅的忘却を避け、個別のテスト・差分管理・ロールバックが可能になります。',
      },
    },
  },

  {
    id: 'software-factories',
    num: 12,
    moduleId: 'control',
    ext: 'png',
    tag: {
      vi: 'TỪ ĐẶC TẢ ĐẾN PR',
      en: 'SPEC-TO-PR',
      ja: '仕様からPRへ',
    },
    title: {
      vi: 'Nhà máy phần mềm (Dark Factory)',
      en: 'Software Factories (Dark Factories)',
      ja: 'ソフトウェア工場（ダークファクトリー）',
    },
    caption: {
      vi: 'Đặc tả đi vào, agent xây dựng, kiểm tra tự động quyết định, và công việc đạt yêu cầu đi ra dưới dạng pull request.',
      en: 'Specs go in, agents build, automated checks decide, and passing work leaves as a pull request.',
      ja: '仕様を入れるとエージェントが実装し、自動検証を通過した成果物だけがPRとして出荷されます。',
    },
    idea: {
      vi: 'Nhà máy phần mềm (software factory), đôi khi gọi là dark factory, là một pipeline chạy 24/7 biến đặc tả thành pull request với agent đảm nhiệm việc xây dựng. Xác minh tự động thay cho việc review thủ công từng dòng, trở thành cổng quyết định thứ gì được phát hành.',
      en: 'A software factory, sometimes called a dark factory, is a 24/7 pipeline that turns specs into pull requests with agents doing the building. Automated verification replaces manual line-by-line review as the gate that decides what ships.',
      ja: 'ソフトウェア工場（ダークファクトリー）は、仕様書からPRまでをエージェントが24時間体制で自動生成するパイプラインです。人間の1行ずつのレビューの代わりに、自動検証が出荷ゲートを担います。',
    },
    points: [
      {
        title: {
          vi: 'Đặc tả là đầu vào.',
          en: 'The spec is the input.',
          ja: '仕様がファクトリーへの入力。',
        },
        detail: {
          vi: 'Tiêu chí chấp nhận rõ ràng cho phép agent lập kế hoạch, xây dựng và kiểm tra mà không cần người dẫn dắt từng bước.',
          en: 'Clear acceptance criteria let agents plan, build and check without a person steering every step.',
          ja: '明確な受け入れ条件があれば、人間が逐一指示しなくてもエージェントが計画・実装・確認を進められます。',
        },
      },
      {
        title: {
          vi: 'Xác minh là nút thắt cổ chai.',
          en: 'Verification is the bottleneck.',
          ja: '最大のボトルネックは検証品質。',
        },
        detail: {
          vi: 'Test, kiểu dữ liệu, linter và review agent phải đủ mạnh để tin được đầu ra không ai giám sát.',
          en: 'Tests, types, linters and review agents must be strong enough to trust unattended output.',
          ja: '無人で生成された出力を信頼するには、テスト・型検査・Lint・レビューエージェントの強固さが不可欠です。',
        },
      },
      {
        title: {
          vi: 'Con người duyệt kết quả, không duyệt từng dòng.',
          en: 'Humans review outcomes, not every line.',
          ja: '人間は1行ずつではなく成果をレビューする。',
        },
        detail: {
          vi: 'Con người đặt đặc tả, kiểm tra các lỗi và phê duyệt merge, trong khi pipeline chạy liên tục.',
          en: 'People set specs, inspect failures and approve merges, while the pipeline runs continuously.',
          ja: 'パイプラインを回し続けながら、人間は仕様策定・失敗分析・マージ承認に集中します。',
        },
      },
    ],
    resources: [
      {
        title: 'SWE-agent: Agent-Computer Interfaces',
        source: 'Yang et al.',
        url: 'https://swe-agent.com/',
      },
      {
        title: 'SWE-bench',
        source: 'Jimenez et al.',
        url: 'https://www.swebench.com/',
      },
      {
        title: 'Building effective agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
    ],
    paper: 'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering, Yang et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2405.15793',
    steps: [
      {
        label: { vi: 'Đầu vào spec', en: 'Spec intake', ja: '仕様投入' },
        badge: { vi: 'SPEC → PLAN', en: 'SPEC → PLAN', ja: '仕様入力' },
        badgeTone: 'blue',
        title: {
          vi: 'Đặc tả rõ ràng khởi động dây chuyền 24/7',
          en: 'Clear specs feed the 24/7 build pipeline',
          ja: '明確な仕様書が24時間パイプラインを起動',
        },
        body: [
          {
            vi: 'Đầu vào của nhà máy không phải chat mơ hồ mà là **spec có tiêu chí chấp nhận**: input, output, ràng buộc bảo mật và điều kiện test.',
            en: 'A dark factory consumes **specs with acceptance criteria** — exact inputs, outputs, constraints, and non-goals — not vague chat pings.',
            ja: '工場への入力は曖昧なチャットではなく、入出力・制約・受け入れ条件を備えた**仕様書**です。',
          },
          {
            vi: 'Từ spec, pipeline tự động chuyển sang bước `plan` để chia tệp cần sửa và kế hoạch kiểm thử.',
            en: 'The `plan` stage converts the spec into concrete file edits and verification steps.',
            ja: '`plan` フェーズが仕様を具体的な変更ファイルと検証手順へ分解します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Spec xấu → PR rác hàng loạt', en: 'Garbage specs scale bugs', ja: '曖昧な仕様はバグを量産' },
          body: {
            vi: 'Tự động hóa khuếch đại chất lượng đầu vào: càng chạy nhanh, đầu tư vào spec càng sinh lời.',
            en: 'Automation amplifies input quality — tight specs turn speed into reliable features instead of noise.',
            ja: '自動化は入力品質を増幅します。仕様を磨くほど速度がそのまま価値へ変わります。',
          },
        },
      },
      {
        label: { vi: 'Agent xây dựng', en: 'Agents build', ja: '自動実装' },
        badge: { vi: 'BUILD', en: 'BUILD', ja: '実装' },
        badgeTone: 'violet',
        title: {
          vi: 'Các agent viết code và cập nhật test trong sandbox',
          en: 'Agents implement changes and tests in sandboxes',
          ja: 'エージェントが隔離環境で実装・テスト作成',
        },
        body: [
          {
            vi: 'Trong công đoạn `agents build`, nhiều tác vụ có thể chạy xuyên đêm trong microVM sandbox tách biệt — sinh mã, migration và unit test.',
            en: 'In `agents build`, unattended workers write code, migrations, and tests inside isolated sandboxes overnight.',
            ja: '`agents build` では、隔離サンドボックス内でエージェントがコード・マイグレーション・テストを自動作成します。',
          },
          {
            vi: 'Chừng nào các cổng kiểm tra tự động chưa xanh, kết quả chưa được phép rời khỏi nhà máy.',
            en: 'Nothing leaves the floor until every automated check turns green.',
            ja: '自動検証ゲートが全て通るまで、成果物は絶対に工場から出荷されません。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Giữ phạm vi PR nhỏ', en: 'Keep PRs atomic', ja: 'PR粒度を小さく保つ' },
          body: {
            vi: 'Một đặc tả nhỏ → một PR gọn giúp cả kiểm tra tự động lẫn con người phê duyệt nhanh hơn gấp nhiều lần.',
            en: 'Small scoped specs yield focused PRs that pass checks faster and are effortless to audit.',
            ja: '小さな仕様→小さなPRにすると、自動検証も人間の最終承認も圧倒的に速く確実になります。',
          },
        },
      },
      {
        label: { vi: 'Kiểm tra tự động', en: 'Auto verify', ja: '自動検証' },
        badge: { vi: 'BOTTLENECK', en: 'BOTTLENECK', ja: '検証ゲート' },
        badgeTone: 'amber',
        title: {
          vi: 'Tests, types, lint và review agent làm người gác cổng',
          en: 'Tests, types, lint, and review agents gate quality',
          ja: 'テスト・型・Lint・レビューエージェントが関門',
        },
        body: [
          {
            vi: 'Khối **AUTOMATED VERIFICATION** chạy đồng thời `tests`, `types`, `lint` và `review agent`. Nếu bất kỳ cổng nào đỏ, nó trả lỗi **về lại bước `plan / build`**.',
            en: '**AUTOMATED VERIFICATION** runs `tests`, `types`, `lint`, and a `review agent`. Any red check routes feedback **straight back to build**.',
            ja: '**自動検証**で `tests`・`types`・`lint`・`review agent` を実行します。どれか1つでも失敗すれば `plan/build` へ差し戻します。',
          },
          {
            vi: 'Đây chính là **nút thắt cổ chai** thật sự của nhà máy phần mềm: năng lực kiểm chứng giới hạn tốc độ tin cậy!',
            en: 'This is the true **bottleneck** of software factories: verification strength caps how fast you can safely ship.',
            ja: 'こここそがソフトウェア工場の真の**ボトルネック**です。検証の強さがそのまま安全な出荷速度の上限になります。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đừng tắt test để chạy nhanh', en: 'Never weaken the gate', ja: 'ゲートを緩めない' },
          body: {
            vi: 'Phải khóa quyền không cho build agent tự ý xóa hoặc làm yếu test suite để "vượt rào".',
            en: 'Prevent build agents from weakening or deleting existing assertions just to pass CI.',
            ja: '実装エージェントがテストを削ったり緩めたりして強引に通せないよう権限制御します。',
          },
        },
      },
      {
        label: { vi: 'Xuất PR', en: 'Pull request', ja: 'PR出力' },
        badge: { vi: 'PR READY', en: 'PR READY', ja: 'PR完成' },
        badgeTone: 'green',
        title: {
          vi: 'Chỉ công việc vượt cổng mới ra thành Pull Request',
          en: 'Passing work exits as a review-ready pull request',
          ja: '通過した成果物のみPRとして出力',
        },
        body: [
          {
            vi: 'Khi tất cả kiểm tra xanh, nhà máy mở **pull request** kèm tóm tắt kết quả test, diff ảnh/benchmark và bằng chứng nghiệm thu.',
            en: 'Once all gates pass, the factory emits a **pull request** bundled with test evidence, screenshots, and spec traceability.',
            ja: '全検証通過後、テスト結果・差分・仕様適合エビデンスを添えた**Pull Request**が作成されます。',
          },
          {
            vi: 'Kỹ sư chuyển vai trò từ "gõ từng dòng" sang **viết đặc tả, thiết kế kiểm tra, soi thất bại và nhấn Merge**.',
            en: 'Engineers shift up the stack: **authoring specs, hardening gates, triaging failures, and approving merges**.',
            ja: '人間は1行ずつ書く役割から、**仕様設計・検証強化・失敗分析・マージ判断**へとシフトします。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Mô hình dark factory', en: 'The dark factory analogy', ja: 'ダークファクトリーの由来' },
          body: {
            vi: 'Lấy cảm hứng từ nhà máy sản xuất chạy đèn tắt 24/7 — nhưng chất lượng đầu ra vẫn do kỹ sư thiết kế dây chuyền quyết định.',
            en: 'Named after lights-out factories — human leverage moves entirely into designing specs and verification lines.',
            ja: '照明を落として24時間稼働する工場になぞらえ、人間の力を仕様と検証ライン設計に集中させる概念です。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Trong mô hình Nhà máy phần mềm (Dark Factory), đâu là nút thắt cổ chai quyết định tốc độ phát hành an toàn?',
        en: 'In a Software Factory (Dark Factory), what is the main bottleneck that determines safe shipping speed?',
        ja: 'ソフトウェア工場（ダークファクトリー）において、安全な出荷速度を決める最大のボトルネックは？',
      },
      options: [
        {
          vi: 'Độ mạnh của xác minh tự động (test, kiểu dữ liệu, linter, review agent).',
          en: 'The strength of automated verification (tests, types, linters, review agents).',
          ja: '自動検証（テスト・型検査・Lint・レビューエージェント）の強固さ。',
        },
        {
          vi: 'Tốc độ gõ phím cơ học của lập trình viên.',
          en: 'Human typing speed on the keyboard.',
          ja: '開発者のタイピング速度。',
        },
        {
          vi: 'Màu nền giao diện IDE.',
          en: 'The IDE color theme.',
          ja: 'IDEの背景テーマ色。',
        },
        {
          vi: 'Số lượng cuộc họp đứng mỗi sáng.',
          en: 'The number of daily standup meetings.',
          ja: '毎朝のスタンドアップ会議の回数。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Agent có thể viết code rất nhanh 24/7; thứ giới hạn tốc độ merge an toàn chính là độ tin cậy của cổng xác minh tự động.',
        en: 'Agents can draft code continuously; automated verification is the gate that limits how much unattended output you can safely ship.',
        ja: 'エージェントは24時間高速にコードを生成できます。無人で出たコードの安全性を保証できるかは自動検証の品質にかかっています。',
      },
    },
  },

  {
    id: 'harness-engineering',
    num: 13,
    moduleId: 'control',
    ext: 'jpg',
    tag: {
      vi: 'GIÀN GIÁO (SCAFFOLDING)',
      en: 'SCAFFOLDING',
      ja: 'スキャフォールディング',
    },
    title: {
      vi: 'Kỹ thuật harness',
      en: 'Harness Engineering',
      ja: 'ハーネス・エンジニアリング',
    },
    caption: {
      vi: 'Độ tin cậy thường đến từ harness: trạng thái, công cụ và giới hạn thử lại bao quanh một mô hình không đổi.',
      en: 'Reliability often comes from the harness: state, tools and retry limits around an unchanged model.',
      ja: '信頼性はモデル本体ではなく、その周囲の状態・ツール・再試行上限（ハーネス）から生まれます。',
    },
    idea: {
      vi: 'Harness engineering cải thiện độ tin cậy của agent bằng cách thay đổi phần giàn giáo (scaffolding) quanh mô hình, chứ không đổi mô hình nền. Công thái học công cụ (tool ergonomics), ranh giới thử lại và máy trạng thái tường minh quyết định cách agent đi qua một tác vụ.',
      en: 'Harness engineering improves agent reliability by changing the scaffolding around the model, not the base model. Tool ergonomics, retry boundaries and explicit state machines decide how the agent moves through a task.',
      ja: 'ハーネス・エンジニアリングは、基盤モデルを変更せず周囲のスキャフォールディング（足場）を改善して信頼性を高める技術です。ツールの使いやすさ、再試行の上限、明示的な状態機械が成否を左右します。',
    },
    points: [
      {
        title: {
          vi: 'Làm cho công cụ dễ dùng đúng.',
          en: 'Make tools easy to use correctly.',
          ja: 'ツールを「正しく使いやすい」形にする。',
        },
        detail: {
          vi: 'Tên rõ ràng, đầu ra ngắn và lỗi có kiểu giúp giảm các bước lãng phí.',
          en: 'Clear names, short outputs and typed errors reduce wasted steps.',
          ja: '明確な名前・短い出力・型付きエラーにより、無駄なステップを大幅に減らせます。',
        },
      },
      {
        title: {
          vi: 'Giới hạn mọi lần thử lại.',
          en: 'Bound every retry.',
          ja: 'あらゆる再試行に上限を設ける。',
        },
        detail: {
          vi: 'Giới hạn số lần thử và quy tắc dừng giúp vòng lặp thất bại không đốt hết ngân sách.',
          en: 'A retry limit and a stop rule keep a failing loop from burning the budget.',
          ja: '回数制限と停止ルールを設けることで、失敗ループによる予算の枯渇を防ぎます。',
        },
      },
      {
        title: {
          vi: 'Dùng máy trạng thái cho luồng chạy.',
          en: 'Use a state machine for the flow.',
          ja: '実行フローに状態機械を使う。',
        },
        detail: {
          vi: 'Các trạng thái tường minh như `plan`, `act`, `check` và `done` làm cho lỗi dễ thấy và có thể khôi phục.',
          en: 'Explicit states like `plan`, `act`, `check` and `done` make failures visible and recoverable.',
          ja: '`plan`・`act`・`check`・`done` の明示的な状態を持つことで、失敗箇所の可視化と復旧が可能になります。',
        },
      },
    ],
    resources: [
      {
        title: 'SWE-agent: Agent-Computer Interfaces',
        source: 'Yang et al.',
        url: 'https://swe-agent.com/',
      },
      {
        title: 'Effective harnesses for long-running agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
      },
      {
        title: 'Building effective agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
    ],
    paper: 'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering, Yang et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2405.15793',
    steps: [
      {
        label: { vi: 'Mô hình giữ nguyên', en: 'Same base model', ja: '同一モデル' },
        badge: { vi: 'SCAFFOLDING', en: 'SCAFFOLDING', ja: '周辺設計' },
        badgeTone: 'blue',
        title: {
          vi: 'Nâng cấp độ tin cậy mà không đổi model nền',
          en: 'Boost reliability around an unchanged base model',
          ja: '基盤モデルを変えずに信頼性を引き上げる',
        },
        body: [
          {
            vi: 'Cùng một **base model**, chỉ cần cải thiện **harness** (interface công cụ, kiểm soát vòng lặp, máy trạng thái) có thể kéo điểm SWE-bench tăng vọt hàng chục phần trăm.',
            en: 'Keeping the exact same **base model**, upgrading the **harness** (tool interfaces, loop guards, state machine) can jump benchmark scores dramatically.',
            ja: 'まったく同じ**基盤モデル**でも、**ハーネス**（ツールUI・ループ制御・状態機械）を整えるだけで成功率が大きく跳ね上がります。',
          },
          {
            vi: 'Trước khi chờ model thế hệ mới ra mắt, hãy kiểm tra xem harness hiện tại có đang làm khó agent không!',
            en: 'Before waiting for the next frontier model, check whether your harness is tripping up the current one.',
            ja: '次世代モデルを待つ前に、今のハーネスがエージェントの足を引っ張っていないか確認しましょう。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'ACI quan trọng như UX', en: 'ACI is UX for models', ja: 'ACIはモデルのためのUX' },
          body: {
            vi: 'Agent-Computer Interface (ACI) tốt giúp mô hình gọi đúng ngay lần đầu giống như UX tốt giúp người dùng khỏi bấm nhầm.',
            en: 'Good Agent-Computer Interfaces guide models to the right call on the first try, just like clean UI helps humans.',
            ja: '優れたACI（Agent-Computer Interface）は、人間の良いUIと同様にモデルを初回成功へ導きます。',
          },
        },
      },
      {
        label: { vi: 'Máy trạng thái', en: 'State machine', ja: '状態機械' },
        badge: { vi: 'STATES', en: 'STATES', ja: '明示状態' },
        badgeTone: 'violet',
        title: {
          vi: 'Khóa luồng qua plan → act → check → done',
          en: 'Structure execution into plan → act → check → done',
          ja: 'plan → act → check → done の明示的遷移',
        },
        body: [
          {
            vi: 'Thay vì để một vòng `while True` mơ hồ tự quyết mọi thứ, harness ép luồng qua 4 trạng thái tường minh: **`plan` → `act` → `check` → `done`**.',
            en: 'Instead of an unstructured `while True` loop, the harness enforces explicit states: **`plan` → `act` → `check` → `done`**.',
            ja: '曖昧な `while True` ループではなく、**`plan` → `act` → `check` → `done`** という明示的状態機械で制御します。',
          },
          {
            vi: 'Mỗi trạng thái có thể giới hạn đúng bộ công cụ được phép dùng (ví dụ: ở `plan` không được ghi tệp).',
            en: 'Each state can even expose only allowed tools (e.g., read-only during `plan`).',
            ja: '状態ごとに利用可能なツールも絞れます（例：`plan` 中はファイル書き込み不可）。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Dễ quan sát & khôi phục', en: 'Visible & recoverable', ja: '可視化と復旧が容易' },
          body: {
            vi: 'Nhìn log biết ngay agent đang kẹt ở `check` hay làm sai ở `plan` để sửa đúng chỗ.',
            en: 'Logs instantly show whether the agent stalled in `plan`, failed a tool in `act`, or flunked `check`.',
            ja: 'ログを見るだけで `plan`・`act`・`check` のどこで詰まったかを即座に特定できます。',
          },
        },
      },
      {
        label: { vi: 'Giới hạn retry', en: 'Retry bound', ja: '再試行上限' },
        badge: { vi: 'MAX 3', en: 'MAX 3', ja: '上限3回' },
        badgeTone: 'amber',
        title: {
          vi: 'Mọi vòng thử lại đều phải có ngưỡng dừng cứng',
          en: 'Cap retries hard: max 3, then stop',
          ja: '再試行は最大3回などハード上限を設定',
        },
        body: [
          {
            vi: 'Khi `check` thất bại, harness cho phép quay về `plan` tối đa **3 lần** (`retry, max 3, then stop`).',
            en: 'When `check` fails, the harness loops back to `plan` with a hard ceiling: **`retry, max 3, then stop`**.',
            ja: '`check` が失敗した場合、`plan` への戻りを**最大3回**までに制限し、超過したら確実に停止します。',
          },
          {
            vi: 'Nhờ đó một bug khó hiểu không thể âm thầm đốt 50 đô token trong một đêm.',
            en: 'A weird environment error can never silently burn $50 of tokens overnight.',
            ja: '想定外の環境エラーで一晩中トークンを燃やし続ける事故を確実に防げます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Dừng đẹp hơn đoán mò', en: 'Fail loud & cleanly', ja: '推測し続けず明示停止' },
          body: {
            vi: 'Khi chạm giới hạn, hãy trả về tóm tắt trạng thái và lỗi cụ thể để con người hoặc model mạnh hơn tiếp quản.',
            en: 'On cap hit, return a structured failure summary so a human or stronger model can step in.',
            ja: '上限到達時は状態と具体的なエラー要約を返し、人間または上位モデルへ引き継ぎます。',
          },
        },
      },
      {
        label: { vi: 'Công thái học tool', en: 'Tool ergonomics', ja: 'ツール設計' },
        badge: { vi: 'ERGONOMICS', en: 'ERGONOMICS', ja: '使いやすさ' },
        badgeTone: 'green',
        title: {
          vi: 'Tên rõ, đầu ra ngắn và lỗi có kiểu',
          en: 'Clear names, short outputs, and typed errors',
          ja: '明確な名前・短い出力・型付きエラー',
        },
        body: [
          {
            vi: 'Ba trụ cột **tool ergonomics**: (1) **clear tool names** không mơ hồ, (2) **short outputs** cắt bớt log rác tránh tràn context, (3) **typed errors** chỉ rõ nguyên nhân + gợi ý sửa.',
            en: 'Three pillars of **tool ergonomics**: (1) **clear tool names**, (2) **short outputs** that don’t flood context, and (3) **typed errors** telling the agent how to fix it.',
            ja: '**ツール人間工学**の3本柱：(1) **明確なツール名**、(2) コンテキストを汚さない**短い出力**、(3) 修正方法が分かる**型付きエラー**。',
          },
          {
            vi: 'Thay vì trả về stacktrace 200 dòng, một lỗi ngắn dạng `{ code: "FILE_NOT_FOUND", hint: "use search_files" }` giúp agent sửa ngay bước sau.',
            en: 'A crisp `{ code: "FILE_NOT_FOUND", hint: "try search_files" }` beats a 200-line stack trace every time.',
            ja: '200行のスタックトレースより、`{ code: "FILE_NOT_FOUND", hint: "search_files を使用" }` の方が確実に直せます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Trả kèm ngữ cảnh hữu ích', en: 'Make success unambiguous', ja: '成功応答も分かりやすく' },
          body: {
            vi: 'Ví dụ sau khi sửa file, tự động trả về diff 5 dòng và trạng thái syntax check để agent khỏi tốn thêm 1 lượt gọi.',
            en: 'Returning a compact diff or syntax status right after an edit saves an entire follow-up round trip.',
            ja: '編集直後に短いdiffと構文チェック結果を一緒に返せば、余計な確認呼び出しを1回減らせます。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Ví dụ nào thể hiện đúng nguyên tắc "tool ergonomics" trong Harness Engineering?',
        en: 'Which example best demonstrates good "tool ergonomics" in Harness Engineering?',
        ja: 'ハーネス・エンジニアリングの「ツール人間工学」に合致する例はどれですか？',
      },
      options: [
        {
          vi: 'Đặt tên tool rõ nghĩa, cắt ngắn output dư thừa và trả về lỗi có kiểu kèm gợi ý khắc phục.',
          en: 'Clear tool names, concise outputs, and typed errors with actionable hints.',
          ja: '明確なツール名、簡潔な出力、対処ヒント付きの型付きエラーを返すこと。',
        },
        {
          vi: 'Trả về toàn bộ log raw dài 50.000 dòng để mô hình tự lọc.',
          en: 'Returning 50,000 raw log lines so the model filters them itself.',
          ja: '5万行の生ログをそのまま返してモデルに探させること。',
        },
        {
          vi: 'Gộp tất cả 30 chức năng vào một tool duy nhất tên là `do_stuff`.',
          en: 'Packing 30 actions into one tool called `do_stuff`.',
          ja: '30個の操作を `do_stuff` という1つのツールに押し込むこと。',
        },
        {
          vi: 'Tắt giới hạn retry để agent thử lại mãi cho tới khi thành công.',
          en: 'Removing retry limits so the agent loops forever until it works.',
          ja: '成功するまで無限にリトライできるよう上限を外すこと。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Tool ergonomics giảm gánh nặng suy luận và ngăn lỗi lặp lại nhờ tên trực quan, output ngắn gọn và mã lỗi có cấu trúc.',
        en: 'Clear naming, compact outputs, and typed errors cut wasted steps and keep context clean around an unchanged model.',
        ja: '分かりやすい名前・短い出力・型付きエラーによって、無駄な試行錯誤を減らしコンテキストも清潔に保てます。',
      },
    },
  },

  {
    id: 'spec-driven-engineering',
    num: 14,
    moduleId: 'verification',
    ext: 'png',
    tag: {
      vi: 'HỢP ĐỒNG NGHIỆM THU',
      en: 'ACCEPTANCE CONTRACTS',
      ja: '受け入れ契約',
    },
    title: {
      vi: 'Kỹ thuật dựa trên đặc tả / brief',
      en: 'Spec-Driven / Brief Engineering',
      ja: '仕様駆動 / ブリーフ設計',
    },
    caption: {
      vi: 'Đặc tả nói rõ thế nào là xong, và các kiểm tra ẩn quyết định agent có thật sự làm được hay không.',
      en: 'The spec says what done means, and hidden checks decide whether the agent actually got there.',
      ja: '仕様書で「完了の定義」を明記し、隠し検証で本当に要件を満たしたかを判定します。',
    },
    idea: {
      vi: 'Spec-driven engineering thay prompt một dòng bằng một đặc tả thực thi được: mục tiêu, đầu vào, ràng buộc và hợp đồng nghiệm thu. Sau đó các kiểm tra xác minh ẩn quyết định kết quả có thật sự đáp ứng brief hay không.',
      en: 'Spec-driven engineering replaces a one-line prompt with an executable spec: the goal, inputs, constraints and acceptance contract. Hidden verification checks then decide whether the result actually meets the brief.',
      ja: '仕様駆動エンジニアリングは、1行プロンプトの代わりに実行可能な仕様書（目標・入力・制約・受け入れ契約）を定義します。その後、エージェントに見せない隠し検証で本当に満たしたかを判定します。',
    },
    points: [
      {
        title: {
          vi: 'Viết rõ thế nào là xong.',
          en: 'Write what done means.',
          ja: '完了の定義を明文化する。',
        },
        detail: {
          vi: 'Tiêu chí nghiệm thu biến một yêu cầu mơ hồ thành thứ mà cả agent lẫn bộ kiểm tra đều dùng được.',
          en: 'Acceptance criteria turn a vague request into something an agent and a checker can both use.',
          ja: '受け入れ条件を書けば、曖昧な依頼がエージェントにも検証器にも扱える契約へ変わります。',
        },
      },
      {
        title: {
          vi: 'Nêu rõ những điều cấm.',
          en: 'State the must-nots.',
          ja: '禁止事項（must-not）を明記する。',
        },
        detail: {
          vi: 'Các ràng buộc như "không được làm lộ email" bắt được những lỗi mà bản demo đường chạy lý tưởng bỏ sót.',
          en: 'Constraints like "do not leak emails" catch failures a happy-path demo misses.',
          ja: '「メールを漏らさない」などの禁止条件が、正常系デモでは見えない致命的欠陥を防ぎます。',
        },
      },
      {
        title: {
          vi: 'Giữ một số kiểm tra ở chế độ ẩn.',
          en: 'Keep some checks hidden.',
          ja: '一部の検証を隠しテストにする。',
        },
        detail: {
          vi: 'Các kiểm tra mà agent không bao giờ thấy sẽ cho biết nó đã giải được bài toán hay chỉ giải các ví dụ nhìn thấy.',
          en: 'Checks the agent never sees reveal whether it solved the task or only the visible examples.',
          ja: 'エージェントが見られない検証を用意すると、課題の本質を解いたのか見えている例だけ合わせたのか判明します。',
        },
      },
    ],
    resources: [
      {
        title: 'Spec-driven development guides',
        source: 'GitHub Spec Kit',
        url: 'https://github.com/github/spec-kit',
      },
      {
        title: 'Property-based testing',
        source: 'Hypothesis Docs',
        url: 'https://hypothesis.readthedocs.io/',
      },
      {
        title: 'SWE-bench',
        source: 'Jimenez et al.',
        url: 'https://www.swebench.com/',
      },
    ],
    paper: 'SWE-bench: Can Language Models Resolve Real-World GitHub Issues?, Jimenez et al. (2024)',
    paperUrl: 'https://arxiv.org/abs/2310.06770',
    steps: [
      {
        label: { vi: 'Soạn spec', en: 'Executable spec', ja: '実行可能仕様' },
        badge: { vi: 'BRIEF', en: 'BRIEF', ja: '仕様書' },
        badgeTone: 'blue',
        title: {
          vi: 'Thay prompt 1 dòng bằng bản đặc tả 5 mục',
          en: 'Replace vague prompts with a 5-part executable spec',
          ja: '1行プロンプトを5項目の仕様契約に置き換える',
        },
        body: [
          {
            vi: 'Thay vì bảo "viết tính năng xuất hóa đơn", bản **EXECUTABLE SPEC** nêu rõ: `goal: export invoices`, `inputs: date range`, `must: totals match ledger`, **`must not: leak emails`**, và `done when: checks pass`.',
            en: 'Instead of "build invoice export", the **EXECUTABLE SPEC** pins down: `goal`, `inputs`, `must`, **`must not: leak emails`**, and `done when: checks pass`.',
            ja: '「請求書出力を作って」の代わりに、`goal`・`inputs`・`must`・**`must not: leak emails`**・`done when` の5項目を明記します。',
          },
          {
            vi: 'Chỉ riêng dòng **must-not** đã ngăn được hàng loạt lỗ hổng rò rỉ dữ liệu hoặc phá API cũ.',
            en: 'The **must-not** clause alone prevents silent regressions and data-leak bugs.',
            ja: '**must-not** の1行だけでも、データ漏洩や後方互換破壊を未然に防げます。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Cả agent lẫn checker cùng đọc', en: 'Shared by agent & grader', ja: '実装と検証で共有' },
          body: {
            vi: 'Một bản spec tốt vừa định hướng lúc agent viết code, vừa là nguồn sinh ra các test kiểm chứng.',
            en: 'One crisp spec guides the builder and directly drives the verification checks.',
            ja: '良い仕様書は実装時の道標になると同時に、検証テストの直接の設計図になります。',
          },
        },
      },
      {
        label: { vi: 'Agent xây dựng', en: 'Agent builds', ja: '実装フェーズ' },
        badge: { vi: 'BUILD', en: 'BUILD', ja: '実装' },
        badgeTone: 'violet',
        title: {
          vi: 'Agent triển khai dựa trên brief mà không thấy test ẩn',
          en: 'Agent builds against the brief without seeing hidden checks',
          ja: '隠しテストを見せずに仕様に沿って実装',
        },
        body: [
          {
            vi: 'Trong pha xây dựng, agent thấy đầy đủ mục tiêu, ví dụ cơ bản và điều cấm — nhưng **không được đọc trước các kiểm tra ẩn**.',
            en: 'The agent receives the full brief and visible examples, but **cannot peek at the hidden acceptance tests**.',
            ja: 'エージェントには仕様と公開例を渡しますが、**隠し受け入れテストは閲覧不可**にします。',
          },
          {
            vi: 'Điều này ngăn việc học tủ (overfitting) hoặc viết nhánh `if input == example` gian lận.',
            en: 'That removes any chance of overfitting or hardcoding to visible test fixtures.',
            ja: 'これにより公開例だけ通すハードコードや過学習を防ぎます。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Công khai yêu cầu, ẩn test case', en: 'Public contract, hidden cases', ja: '契約は公開、事例は非公開' },
          body: {
            vi: 'Đừng giấu quy tắc nghiệp vụ (agent cần biết `must not`); chỉ ẩn các test case biên cụ thể để kiểm chứng tổng quát.',
            en: 'Never hide requirements (the agent must know the rules) — only hide specific edge-case inputs.',
            ja: '業務ルール自体は隠さず、具体的なエッジケース入力だけを非公開にして汎化力を確かめます。',
          },
        },
      },
      {
        label: { vi: 'Kiểm tra công khai', en: 'Visible checks', ja: '公開条件確認' },
        badge: { vi: 'PUBLIC ✓', en: 'PUBLIC ✓', ja: '公開通過' },
        badgeTone: 'green',
        title: {
          vi: 'Hợp đồng nghiệm thu xác nhận các điều kiện cơ bản',
          en: 'Acceptance contract confirms visible must/must-not rules',
          ja: '受け入れ契約で基本要件と禁止事項を確認',
        },
        body: [
          {
            vi: 'Hai kiểm tra đầu tiên đều xanh: **`✓ totals match ledger`** và **`✓ no emails in output`**. Demo bình thường trông như đã hoàn hảo!',
            en: 'The first two checks pass cleanly: **`✓ totals match ledger`** and **`✓ no emails in output`**. A happy-path demo looks complete!',
            ja: '基本検証は両方合格：**`✓ totals match ledger`**・**`✓ no emails in output`**。デモ上は完成して見えます。',
          },
          {
            vi: 'Nhưng hệ thống thực chiến không dừng lại ở demo đường chạy lý tưởng.',
            en: 'Production reliability, however, is won in the edge cases beyond the demo.',
            ja: 'しかし本番の信頼性は、デモには出ないエッジケースで決まります。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Nghĩ theo property-based testing', en: 'Think in properties', ja: '性質ベースで考える' },
          body: {
            vi: 'Dùng Hypothesis/property tests để tự sinh hàng trăm khoảng ngày, ký tự lạ và giá trị biên.',
            en: 'Use property-based generators to fuzz date ranges, locales, and extreme boundaries automatically.',
            ja: 'プロパティベーステストで日付範囲や境界値を自動生成し、漏れなく検証します。',
          },
        },
      },
      {
        label: { vi: 'Kiểm tra ẩn', en: 'Hidden checks', ja: '隠しエッジ検証' },
        badge: { vi: 'EDGE CAUGHT', en: 'EDGE CAUGHT', ja: '欠陥検出' },
        badgeTone: 'red',
        title: {
          vi: 'Kiểm tra ẩn bắt trúng lỗi khoảng ngày rỗng!',
          en: 'Hidden checks catch the empty-range edge bug',
          ja: '隠しテストが空範囲のバグを捕捉',
        },
        body: [
          {
            vi: 'Ở phần ẩn: `✓ hidden check: timezone edge` qua được, nhưng **`✗ hidden check: empty range`** báo đỏ — xuất hiện lỗi chia 0 hoặc crash khi tháng không có hóa đơn!',
            en: 'Under the hood: `✓ hidden check: timezone edge` passes, but **`✗ hidden check: empty range`** fails — exposing a crash when a period has zero invoices!',
            ja: '隠し検証では `timezone edge` は通りましたが、**`✗ empty range`** が失敗。該当0件時のクラッシュが発覚しました。',
          },
          {
            vi: 'Nhờ kiểm tra ẩn, ta biết ngay agent mới giải được đường chạy chính chứ chưa bao phủ hết biên thực tế.',
            en: 'Hidden checks instantly reveal whether the agent truly generalized or only passed the happy path.',
            ja: '隠しテストがあることで、エージェントが本当にエッジケースまで解決できたか見抜けます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Không lộ lỗi chi tiết ngược lại nếu dùng làm eval', en: 'Protect eval holdouts', ja: 'ホールドアウトを保護' },
          body: {
            vi: 'Nếu dùng bộ ẩn làm benchmark, tránh nhét đáp án test ẩn vào prompt vòng sau.',
            en: 'Keep holdout suites strictly quarantined so you measure true generalization, not memorization.',
            ja: 'ベンチマーク用途なら隠しテストの中身を次回のプロンプトへ漏らさないよう隔離します。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Vì sao nên giữ một số kiểm tra nghiệm thu ở chế độ ẩn đối với agent?',
        en: 'Why should some acceptance checks stay hidden from the building agent?',
        ja: '受け入れ検証の一部をエージェントから隠しておく理由は？',
      },
      options: [
        {
          vi: 'Để biết agent thật sự giải được bài toán tổng quát hay chỉ đối phó với các ví dụ nhìn thấy.',
          en: 'To verify the agent solved the underlying task rather than overfitting to visible examples.',
          ja: '見えている例に合わせただけの過学習ではなく、本当に課題を解決したか確認するため。',
        },
        {
          vi: 'Để agent không biết mình cần làm tính năng gì.',
          en: 'So the agent has no idea what feature to build.',
          ja: 'エージェントに何を作るべきか分からなくするため。',
        },
        {
          vi: 'Để tăng thời gian chạy build cho an toàn hơn.',
          en: 'To deliberately slow down the build pipeline.',
          ja: 'ビルド時間を意図的に遅くするため。',
        },
        {
          vi: 'Vì máy tính không thể chạy kiểm tra công khai và kiểm tra ẩn cùng lúc.',
          en: 'Because computers cannot run visible and hidden checks together.',
          ja: '公開テストと隠しテストは同時に実行できないから。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Đặc tả và yêu cầu nghiệp vụ luôn công khai, nhưng test case kiểm chứng ẩn giúp phát hiện ngay các lỗi biên hoặc giải pháp "học tủ".',
        en: 'Keep rules public, but hold out hidden test cases to expose overfitting and missed edge cases.',
        ja: '要件ルールは公開しつつ具体的な検証ケースを非公開にすることで、ハードコードや境界値漏れを暴けます。',
      },
    },
  },

  {
    id: 'graph-loop-engineering',
    num: 15,
    moduleId: 'control',
    ext: 'jpg',
    tag: {
      vi: 'ĐỒ THỊ ĐIỀU KHIỂN',
      en: 'CONTROL GRAPHS',
      ja: '制御グラフ',
    },
    title: {
      vi: 'Kỹ thuật đồ thị và vòng lặp',
      en: 'Graph & Loop Engineering',
      ja: 'グラフ＆ループ設計',
    },
    caption: {
      vi: 'Các cạnh và kiểm tra tất định bao quanh các lệnh gọi mô hình, và mọi vòng lặp đều có giới hạn cứng.',
      en: 'Deterministic edges and checks surround model calls, and every loop has a hard bound.',
      ja: '決定的なエッジと検証でモデル呼び出しを囲み、あらゆるループにハード上限を設定します。',
    },
    idea: {
      vi: 'Graph engineering ghép luồng điều khiển tất định quanh các lệnh gọi mô hình mang tính xác suất. Loop engineering thêm các vòng xác minh có giới hạn cứng, để một kiểm tra thất bại sẽ thử lại, chuyển cấp hoặc dừng thay vì quay vòng mãi.',
      en: 'Graph engineering composes deterministic control flow around probabilistic model calls. Loop engineering adds verification loops with a hard bound, so a failed check retries, escalates or stops instead of spinning.',
      ja: 'グラフ設計は確率的なモデル呼び出しを決定的な制御フローで包む手法です。ループ設計はハード上限付きの検証ループを加え、失敗時に無限回転せず再試行・エスカレーション・停止へ分岐させます。',
    },
    points: [
      {
        title: {
          vi: 'Đặt tính tất định ở các cạnh.',
          en: 'Put determinism on the edges.',
          ja: 'エッジ（遷移）は決定的にする。',
        },
        detail: {
          vi: 'Định tuyến, xác thực và chuyển trạng thái nên là code, còn mô hình xử lý bước không chắc chắn.',
          en: 'Routing, validation and state transitions should be code, while the model handles the uncertain step.',
          ja: 'ルーティング・検証・状態遷移はコードで実装し、不確実な判断だけモデルに任せます。',
        },
      },
      {
        title: {
          vi: 'Mọi vòng lặp cần một giới hạn.',
          en: 'Every loop needs a bound.',
          ja: '全ループに上限を設定する。',
        },
        detail: {
          vi: 'Đặt số lần thử tối đa và một lối thoát rõ ràng khi chạm giới hạn.',
          en: 'Set a maximum number of attempts and a clear exit when the bound is hit.',
          ja: '最大試行回数と、上限到達時の明確な出口を必ず定義します。',
        },
      },
      {
        title: {
          vi: 'Chuyển cấp thay vì đoán mò.',
          en: 'Escalate instead of guessing.',
          ja: '当て推量せずエスカレーションする。',
        },
        detail: {
          vi: 'Khi xác minh liên tục thất bại, hãy giao tác vụ cho mô hình mạnh hơn hoặc cho con người.',
          en: 'When verification keeps failing, hand the task to a stronger model or a human.',
          ja: '検証が連続して落ちる場合は、より強力なモデルか人間へ引き継ぎます。',
        },
      },
    ],
    resources: [
      {
        title: 'LangGraph concepts: graphs and cycles',
        source: 'LangChain Docs',
        url: 'https://langchain-ai.github.io/langgraph/concepts/low_level/',
      },
      {
        title: 'Building effective agents',
        source: 'Anthropic Engineering',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'Reflexion: language agents with verbal reinforcement',
        source: 'Shinn et al.',
        url: 'https://arxiv.org/abs/2303.11366',
      },
    ],
    paper: 'Reflexion: Language Agents with Verbal Reinforcement Learning, Shinn et al. (2023)',
    paperUrl: 'https://arxiv.org/abs/2303.11366',
    steps: [
      {
        label: { vi: 'Định tuyến code', en: 'Deterministic edge', ja: '決定的遷移' },
        badge: { vi: 'CODE EDGES', en: 'CODE EDGES', ja: '決定的制御' },
        badgeTone: 'blue',
        title: {
          vi: 'Đặt model xác suất vào bên trong khung đồ thị cứng',
          en: 'Wrap probabilistic model calls in deterministic code',
          ja: '確率的なLLM呼び出しを決定的なコードで包む',
        },
        body: [
          {
            vi: 'Từ `intake`, code tất định chuẩn hóa đầu vào rồi mới chuyển vào **`model call (probabilistic)`** — không để LLM tự quyết thứ tự toàn hệ thống.',
            en: 'From `intake`, deterministic code validates input and enters **`model call (probabilistic)`** — keeping control flow predictable.',
            ja: '`intake` から決定的コードで入力を検証した上で **`model call (確率的)`** を呼び出し、制御の流れを予測可能に保ちます。',
          },
          {
            vi: 'LLM chỉ làm đúng việc nó giỏi: sinh nội dung, suy luận hoặc điền cấu trúc ở bên trong một node.',
            en: 'Let the LLM handle ambiguity inside nodes; let regular code own routing, retries, and transitions.',
            ja: '曖昧な処理はノード内のLLMへ、ルーティングや状態遷移は通常のコードへ明確に分担します。',
          },
        ],
        callout: {
          kind: 'key',
          title: { vi: 'Graph > prompt dài', en: 'Control flow beats prose', ja: '文章指示より制御グラフ' },
          body: {
            vi: 'Đừng viết "nếu lỗi thì nhớ thử lại tối đa 3 lần nhé" trong prompt — hãy cài cứng nó thành một cạnh `if/else`!',
            en: 'Never beg the prompt "please retry at most 3 times" — enforce it with a real `if` branch in code.',
            ja: 'プロンプトに「失敗したら3回まで試して」と書くのではなく、コードの分岐として強制します。',
          },
        },
      },
      {
        label: { vi: 'Kiểm tra & đạt', en: 'Verify → ship', ja: '検証・出荷' },
        badge: { vi: 'PASS', en: 'PASS', ja: '通過' },
        badgeTone: 'green',
        title: {
          vi: 'Node verify tất định quyết định pass để ship',
          en: 'Deterministic verify node gates the ship edge',
          ja: '決定的verifyノードが出荷エッジを制御',
        },
        body: [
          {
            vi: 'Kết quả đi qua hình thoi **`verify (deterministic)`** (JSON schema, test, rule nghiệp vụ). Nếu đạt (`pass`), đồ thị đi thẳng sang **`ship`**.',
            en: 'Output flows into **`verify (deterministic)`** (schema, tests, policy rules). On `pass`, execution exits cleanly to **`ship`**.',
            ja: '出力は決定的 **`verify`**（スキーマ・テスト・規約）へ進みます。`pass` ならそのまま **`ship`** へ出荷されます。',
          },
          {
            vi: 'Tách rõ bước sinh và bước kiểm tra giúp hệ thống cực dễ test từng node độc lập.',
            en: 'Separating generation from verification lets you unit-test every edge deterministically.',
            ja: '生成と検証をノード分離することで、各エッジを単体テストしやすくなります。',
          },
        ],
        callout: {
          kind: 'tip',
          title: { vi: 'Thay đổi cạnh dễ hơn đổi model', en: 'Easy to audit & evolve', ja: '監査・改修が容易' },
          body: {
            vi: 'Thêm bước phê duyệt hay logging chỉ là chèn thêm 1 node vào đồ thị mà không đụng prompt lõi.',
            en: 'Adding approvals, caching, or rate limits is just inserting one node without touching core prompts.',
            ja: '承認やキャッシュの追加も、コアプロンプトを壊さず1ノード挿し込むだけで実現できます。',
          },
        },
      },
      {
        label: { vi: 'Vòng lặp giới hạn', en: 'Bounded loop', ja: '上限付きループ' },
        badge: { vi: 'BOUND = 3', en: 'BOUND = 3', ja: '上限=3' },
        badgeTone: 'amber',
        title: {
          vi: 'Thất bại thì lặp lại trong ngân sách cứng',
          en: 'Failed checks loop back with a hard attempt cap',
          ja: '検証失敗時はハード上限付きで再試行ループ',
        },
        body: [
          {
            vi: 'Khi `verify` trượt, cạnh nét đứt `fail: loop, bound 3` gửi kèm lỗi quay lại `model call`. Bảng **LOOP BUDGET** đếm rành mạch: `attempt 1: fail`, `attempt 2: fail`.',
            en: 'On failure, the dashed edge `fail: loop, bound 3` feeds errors back into `model call` while **LOOP BUDGET** counts: `attempt 1: fail`, `attempt 2: fail`.',
            ja: '失敗時は `fail: loop, bound 3` に沿ってエラー情報をモデルへ返し、予算表が `attempt 1`・`2` を厳格に数えます。',
          },
          {
            vi: 'Mỗi vòng phải đính kèm **lý do thất bại cụ thể**, nếu không model chỉ lặp lại đúng lỗi cũ.',
            en: 'Always inject the concrete failure reason into the next attempt — otherwise it repeats the same mistake.',
            ja: '必ず具体的な失敗理由を次回へ渡します。渡さなければ同じミスを繰り返すだけです。',
          },
        ],
        callout: {
          kind: 'pattern',
          title: { vi: 'Chống quay vòng vô hạn', en: 'Kill spin loops early', ja: '無限ループを根絶' },
          body: {
            vi: 'Kết hợp cả `max_attempts` lẫn kiểm tra lặp lại đầu ra giống hệt nhau để thoát sớm nếu agent kẹt.',
            en: 'Pair `max_attempts` with duplicate-output detection so stalled loops exit early.',
            ja: '回数上限に加え、同一エラーの重複検知も入れるとスタックを早期に断てます。',
          },
        },
      },
      {
        label: { vi: 'Chuyển cấp', en: 'Escalate', ja: '上位エスカレ' },
        badge: { vi: 'ESCALATE', en: 'ESCALATE', ja: '停止・委譲' },
        badgeTone: 'red',
        title: {
          vi: 'Chạm attempt 3 thì dừng và escalate lên cấp cao hơn',
          en: 'At bound 3, stop guessing and escalate',
          ja: '3回目到達で推測を止めエスカレーション',
        },
        body: [
          {
            vi: 'Khi chạm **`attempt 3: stop`**, đồ thị không thử lần 4 vô ích mà rẽ lên node đỏ **`escalate`** — giao cho mô hình frontier mạnh hơn hoặc con người.',
            en: 'At **`attempt 3: stop`**, the graph exits cleanly upward to **`escalate`** — handing off to a frontier model or human operator.',
            ja: '**`attempt 3: stop`** に達したら4回目を無駄打ちせず、赤い **`escalate`** ノードへ分岐して上位モデルや人間へ渡します。',
          },
          {
            vi: 'Người nhận escalation được cung cấp đầy đủ 3 lần thử + lỗi của từng vòng để xử lý cực nhanh.',
            en: 'The escalator receives all 3 attempts plus exact verifier errors for instant triage.',
            ja: '引き継ぎ先には3回分の試行と検証エラーが渡るため、即座に原因を特定できます。',
          },
        ],
        callout: {
          kind: 'warn',
          title: { vi: 'Đừng im lặng trả bản lỗi', en: 'Never ship failed output', ja: '失敗出力を黙って出さない' },
          body: {
            vi: 'Khi hết ngân sách vòng lặp, trả trạng thái `needs_review` rõ ràng thay vì phát hành kết quả chưa pass verify.',
            en: 'When loop budget expires, emit an explicit `needs_review` state — never quietly ship unverified output.',
            ja: '上限切れで未検証出力をそのまま返さず、明確に `needs_review` として扱いましょう。',
          },
        },
      },
    ],
    quiz: {
      question: {
        vi: 'Khi bước `verify` trong đồ thị liên tục thất bại đến giới hạn `bound 3`, hệ thống nên làm gì?',
        en: 'When the `verify` node keeps failing until hitting `bound 3`, what should the graph do?',
        ja: '制御グラフの `verify` が上限 `bound 3` まで連続失敗した時、どうすべきですか？',
      },
      options: [
        {
          vi: 'Dừng vòng lặp và chuyển cấp (`escalate`) lên mô hình mạnh hơn hoặc con người kèm ngữ cảnh lỗi.',
          en: 'Stop looping and escalate to a stronger model or human with the failure trace.',
          ja: 'ループを停止し、失敗ログを添えて上位モデルや人間へエスカレーションする。',
        },
        {
          vi: 'Tăng giới hạn lên vô hạn cho tới khi gặp may.',
          en: 'Raise the bound to infinity until it gets lucky.',
          ja: '偶然通るまで上限を無限に引き上げる。',
        },
        {
          vi: 'Bỏ qua bước `verify` và đi thẳng sang `ship`.',
          en: 'Bypass `verify` and route straight to `ship`.',
          ja: '`verify` を飛ばして直接 `ship` へ流す。',
        },
        {
          vi: 'Xóa sạch log lỗi của 3 lần trước rồi chạy lại từ đầu.',
          en: 'Wipe the error logs from prior attempts and restart blindly.',
          ja: '過去3回のエラーログを消して闇雲にやり直す。',
        },
      ],
      correctIndex: 0,
      explanation: {
        vi: 'Dừng cứng ở `bound` và escalate giúp bảo vệ ngân sách, tránh phát hành đầu ra sai và cung cấp đủ thông tin cho cấp cao hơn xử lý.',
        en: 'Stopping at the bound and escalating protects budget, prevents unverified shipping, and gives the reviewer full error context.',
        ja: '上限で確実に止めてエスカレーションすることで、予算を守りつつ未検証出力の流出を防ぎ、迅速な調査が可能になります。',
      },
    },
  },
];
