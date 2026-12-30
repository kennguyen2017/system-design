import type { ModuleDef } from '../../types';

export const SD_MODULES: ModuleDef[] = [
  {
    id: 'core-infra',
    num: '01',
    color: 'blue',
    title: { vi: 'Hạ tầng lõi & Gateway', en: 'Core Infra & Gateways', ja: '基盤インフラとゲートウェイ' },
    description: {
      vi: 'Rút gọn URL, giới hạn tốc độ, sinh ID, cache hot key và API gateway — những khối nền mà mọi hệ thống khác dựa vào.',
      en: 'URL shortener, rate limiter, ID generator, hot-key cache and API gateway — the building blocks every other system leans on.',
      ja: 'URL短縮、レート制限、ID生成、ホットキーキャッシュ、APIゲートウェイ——他のすべてを支える基礎部品。',
    },
    lessonIds: ['url-shortener', 'rate-limiter', 'id-generator', 'distributed-cache', 'api-gateway'],
  },
  {
    id: 'social',
    num: '02',
    color: 'green',
    title: { vi: 'Mạng xã hội, Feed & Nhắn tin', en: 'Social, Feeds & Messaging', ja: 'ソーシャル・フィード・メッセージ' },
    description: {
      vi: 'Chat thời gian thực, news feed push/pull, feed ảnh, hệ thống thông báo và trình soạn thảo cộng tác.',
      en: 'Real-time chat, push/pull news feeds, photo feeds, notification engines and collaborative editing.',
      ja: 'リアルタイムチャット、プッシュ/プル型フィード、写真フィード、通知エンジン、共同編集。',
    },
    lessonIds: ['chat-messaging', 'news-feed', 'photo-feed', 'notifications', 'collab-editor'],
  },
  {
    id: 'video-search',
    num: '03',
    color: 'violet',
    title: { vi: 'Video, Tìm kiếm & Khám phá', en: 'Video, Search & Discovery', ja: '動画・検索・発見' },
    description: {
      vi: 'Nền tảng video, livestream kèm chat, autocomplete, web crawler và công cụ tìm kiếm toàn văn.',
      en: 'Video platforms, live streaming with chat, autocomplete, web crawling and full-text search.',
      ja: '動画配信、ライブ配信とチャット、オートコンプリート、ウェブクローラー、全文検索。',
    },
    lessonIds: ['video-platform', 'live-streaming', 'autocomplete', 'web-crawler', 'search-engine'],
  },
  {
    id: 'commerce',
    num: '04',
    color: 'orange',
    title: { vi: 'Thương mại, Thanh toán & Vị trí', en: 'Commerce, Payments & Geo', ja: 'コマース・決済・位置情報' },
    description: {
      vi: 'Thanh toán không trừ tiền hai lần, flash sale không bán quá vé, điều phối xe, tìm quanh đây và checkout.',
      en: 'Payments with zero double charges, flash sales with zero oversells, ride dispatch, nearby search and checkout.',
      ja: '二重課金ゼロの決済、売り越しゼロのフラッシュセール、配車、周辺検索、チェックアウト。',
    },
    lessonIds: ['payments', 'flash-sale', 'ride-dispatch', 'nearby-search', 'checkout'],
  },
  {
    id: 'data-streaming',
    num: '05',
    color: 'teal',
    title: { vi: 'Dữ liệu, Streaming & Giám sát', en: 'Data, Streaming & Observability', ja: 'データ・ストリーミング・監視' },
    description: {
      vi: 'Message log kiểu Kafka, kho key-value kiểu Dynamo, top-K thời gian thực, tổng hợp click quảng cáo và giám sát metric.',
      en: 'Kafka-style logs, Dynamo-style key-value stores, real-time top-K, ad click aggregation and metrics monitoring.',
      ja: 'Kafka型ログ、Dynamo型KVストア、リアルタイムTop-K、広告クリック集計、メトリクス監視。',
    },
    lessonIds: ['message-log', 'kv-store', 'top-k-trending', 'ad-click-aggregator', 'monitoring'],
  },
  {
    id: 'storage-ai',
    num: '06',
    color: 'red',
    title: { vi: 'Lưu trữ, Tính toán & AI', en: 'Storage, Compute & AI', ja: 'ストレージ・計算・AI' },
    description: {
      vi: 'Đồng bộ tệp, lập lịch job, dịch vụ khóa/cấu hình đồng thuận, cổng suy luận LLM và nền tảng RAG production.',
      en: 'File sync, job scheduling, consensus-backed locks and config, LLM inference gateways and production RAG.',
      ja: 'ファイル同期、ジョブスケジューラ、合意ベースのロック/設定、LLM推論ゲートウェイ、本番RAG。',
    },
    lessonIds: ['file-sync', 'job-scheduler', 'lock-service', 'llm-gateway', 'rag-platform'],
  },
];
