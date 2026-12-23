# Just1factory Roadmap

CLAUDE.md から `@docs/ROADMAP.md` で参照する。
全セッションでは不要だが、計画系タスクの際に読み込む。

## Phase 1: 足場固め（現在）

- [x] CLAUDE.md 整備
- [x] GitHub Actions CI 導入（Lint + Build チェック）
- ~~[] Firebase Hosting Preview Channels でPRプレビュー~~ 👉 現在は検討中
- [x] Renovate / Dependabot で依存パッケージ管理
- [x] メタデータ・OGP・Twitterカード設定
- [x] Dependabot 導入（npm + GitHub Actions）
- [x] robots.txt / sitemap.xml 生成設定
- [x] カスタム404ページ

## Claude Code カスタムコマンド

利用可能なスラッシュコマンド:
- `/add-page <ページ名>`: 新しいページを雛形から作成
- `/pre-deploy`: デプロイ前のチェックを実行
- `/update-roadmap <タスク名>`: ROADMAP のタスクを完了にする
- `/validate-data`: 全 data.ts ファイルのデータ品質を検証
- `/sync-check`: ドキュメントとコードの整合性を検証

## Phase 2: コンテンツ拡充

- [x] 登壇 & 技術記事ページ（`/talks`）追加 ※「登壇アーカイブ」と「執筆・寄稿一覧」を統合
- [x] Design ページ（`/design`）追加 ※技書博チラシ・親方 Project 寄稿等のグラフィック制作をまとめる
- [x] Manuscript ページ（`/manuscript`）追加 ※iOSDC 原稿・書籍寄稿・翻訳レビュー・DroidKaigi Contribution・テックブログ・自筆ノートを統合
- [x] Showcase ページ（`/showcase`）追加 ※UI 実装サンプル GitHub リポジトリ群 + 技書博公式サイト運用保守を統合
- [x] Timeline ページ（`/timeline`）追加 ※2003年からの越境キャリアを年別に振り返る年表

## Phase 3: CMS 化

### Phase 3 準備（完了済み）

- [x] data.ts と Firestore 設計の突き合わせ仕様書（docs/firestore-migration-spec.md, PR #75）
- [x] ISR/SSG 切り替え影響範囲分析（docs/isr-migration-impact.md, PR #76）
- [x] Firestore セキュリティルール・インデックス・Emulator 設定（PR #77）
- [x] ADR 3本（001-why-firestore / 002-hosting-strategy / 003-isr-migration, PR #79）
- [x] 開発ハーネス強化: Hooks・Skill・Subagents・Commands（PR #134）
- [ ] firebase-admin・tsx の devDependencies 追加 + .gitignore・npm scripts 整備
- [ ] シーディングスクリプト（scripts/seed-firestore.ts）+ 管理画面フォーム仕様書

### Phase 3 本体（未着手）

- [ ] Firebase Firestore でコンテンツ管理（data/*.json → Firestore 移行）
- [ ] 簡易管理画面（React + Firebase Auth）
- [ ] `output: 'export'` → ISR/SSG 切り替え + Cloud Run ホスティング
- [ ] CI/CD ワークフロー更新（deploy-preview.yml / deploy-production.yml）
- [ ] CLAUDE.md / Skills / Commands の一斉更新

## Phase 4: デザインリニューアル

- ~~[] Bootstrap 4.6 → Tailwind CSS 移行~~ 👉 現在は検討中
- [ ] Framer Motion によるインタラクション追加
- [ ] レスポンシブ改善・モバイル最適化
- [ ] OGP / SEO 強化
