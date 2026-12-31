---
name: content-count-sync
description: data/*.json にエントリを追加・削除した際に、UI・ドキュメントに残るハードコードされた件数を同期する。content-entry の作業後に必ず確認する。
globs:
  - "data/*.json"
  - "components/talks/data.ts"
  - "components/talks/TalksHeadline.tsx"
  - "components/showcase/ShowcaseRepos.tsx"
  - "docs/firestore-migration-spec.md"
---

# コンテンツ件数の同期ガイド

`data/*.json` にエントリを追加・削除・並び替えした際、**件数を参照している箇所が自動導出なのか手動かを必ず区別**し、手動のものは全て更新する。更新漏れがあると live サイトや仕様書で実態と食い違う。

## セクション別の件数参照一覧

### talks
| 場所 | 種別 | 更新要否 |
|---|---|---|
| `data/talks.json` の配列長 | — | （自動） |
| `components/talks/data.ts` の `STATS[1].num`(合計本数) | **手動** | 要更新 |
| `components/talks/data.ts` の `PLATFORMS[].count`(Speaker Deck / Zenn / Qiita / SlideShare) | **手動** | 対応 platform の追加/削除時に要更新 |
| `components/talks/TalksHeadline.tsx` の `年別・全N本のアーカイブ` | **手動** | 要更新 |
| `docs/firestore-migration-spec.md` の `talks 行` および `talks の エントリ数:` | **手動** | 仕様書整合性を保つなら要更新 |

### showcase
| 場所 | 種別 | 更新要否 |
|---|---|---|
| `data/showcase.json` の `repos` 配列長 | — | （自動） |
| `components/showcase/ShowcaseRepos.tsx` の `全{REPOS.length}件` | 自動導出 | 不要 |
| `docs/firestore-migration-spec.md` の `showcase.repos` 行および `エントリ数: repos N 件` | **手動** | 要更新 |

### timeline
| 場所 | 種別 | 更新要否 |
|---|---|---|
| `data/timeline.json` の `timeline` 配列長 | — | （自動） |
| `docs/firestore-migration-spec.md` の `timeline` 行および `エントリ数:` | **手動** | 要更新 |

### books / design / manuscript
| 場所 | 種別 | 更新要否 |
|---|---|---|
| `data/<section>.json` の配列長 | — | （自動） |
| `docs/firestore-migration-spec.md` の該当行 | **手動** | 要更新（スナップショット値） |

## 作業フロー

1. `data/<section>.json` を編集した直後、本 Skill の表に沿って各参照箇所を grep する:
   ```bash
   # talks の例
   grep -n "num:.*\"[0-9]*\"\|年別・全[0-9]\+\|count:.*[0-9]" components/talks/data.ts components/talks/TalksHeadline.tsx
   # showcase の例
   grep -n "showcase\.repos\|repos.*[0-9]\+ 件" docs/firestore-migration-spec.md
   ```
2. **手動** 列の該当値を実数(JSON の配列長)に合わせて修正する。
3. `npm run build` 後に SSR 出力(`out/<section>/index.html`)の chip / 件数表示が期待値になっているか確認する。
4. PR 本文の「検証」節に、更新した件数と反映先ファイルを明記する。

## 設計方針

**新規のハードコード値は追加しない**。合計本数や件数を画面に出す必要があれば `配列.length` で導出する。
現状手動なのは `components/talks/data.ts` の `STATS` / `PLATFORMS` のように、chip ラベル・集計説明・発信開始年など配列長以外の情報と一緒に保持している箇所に限られる。
