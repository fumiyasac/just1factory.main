---
name: firestore-migration
description: data.ts から Firestore への移行パターン。Phase 3 の Firestore CMS 化に関する作業時に適用する。
globs:
  - "scripts/seed-firestore.ts"
  - "firestore.rules"
  - "firestore.indexes.json"
  - "docs/firestore-migration-spec.md"
  - "docs/adr/001-*.md"
---

# Firestore 移行ガイド

## 移行元と移行先

現在のデータ: components/<section>/data.ts（TypeScript 配列）
移行先: Firebase Firestore のコレクション

詳細なフィールドマッピングは docs/firestore-migration-spec.md を参照。
意思決定の根拠は docs/adr/001-why-firestore.md を参照。

## コレクション一覧

- talks: 登壇・技術記事（176件+）
- books: 技術書
- design: デザイン制作物
- manuscript: 執筆・寄稿
- showcase: GitHub作品集
- timeline: キャリア年表
- admins: 管理者UID

## セキュリティルール

firestore.rules で定義済み:
- read: 全員許可
- write: admins コレクションに UID が登録されたユーザーのみ

## シーディング

scripts/seed-firestore.ts で data.ts → Firestore への一括投入が可能。
- npm run seed:dry でドライラン
- npm run seed で実行

## 移行時の注意

- data.ts の id フィールドをドキュメント ID として使用する
- 日付フィールドは Firestore の Timestamp 型に変換する
- タグ配列はそのまま配列フィールドとして格納
- 画像パスは文字列として格納（public/ からの相対パス）
- 移行後も data.ts は残しておく（フォールバック用）
