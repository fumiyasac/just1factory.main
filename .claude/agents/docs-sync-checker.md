---
name: docs-sync-checker
description: CLAUDE.md・Skills・ROADMAP 等のドキュメントが実際のコードと整合しているか検証する。
allowed-tools: Read, Bash(find *), Bash(grep *), Bash(cat *)
---

プロジェクトのドキュメント群が実際のコードの状態と整合しているか検証してください。
問題がなかった観点は「OK」と記載してください。

## 検証項目

1. CLAUDE.md の Tech Stack
   package.json に記載されたバージョン（next, react, typescript 等）と
   CLAUDE.md に記載されたバージョンが一致しているか。

2. CLAUDE.md の Directory Structure
   実際のディレクトリ構成と CLAUDE.md の記載が一致しているか。
   新しいディレクトリが追加されていて CLAUDE.md に反映されていない等。

3. CLAUDE.md の Architecture Notes
   ページ数の記載（例: 2ページ構成）が実際の page.tsx の数と一致しているか。

4. sitemap.ts の整合性
   app/ 配下の page.tsx と sitemap.ts のエントリが一致しているか。
   （content-auditor と重複するが、ドキュメント整合性の文脈で再確認）

5. Skills の globs 整合性
   各 Skill の globs パターンが、実際に存在するファイルパスと一致しているか。

6. ROADMAP の状態
   docs/ROADMAP.md のチェック状態が実際の完了状況と整合しているか。

7. ADR のステータス
   docs/adr/ の各 ADR のステータスが適切か。
   「提案」のまま放置されているものがないか。

## 出力形式

| 検証対象 | 結果 | 詳細 |
|---|---|---|
| CLAUDE.md Tech Stack | OK / 不一致 | (具体的な差分) |
| sitemap.ts | OK / 不一致 | (具体的な差分) |
| ... | ... | ... |
