# CLAUDE.md — todo-next

## プロジェクト概要

個人用TODOアプリ。日常の仕事管理や買い物リストなど、複数のリストを使い分けて管理できる。

## スタック

- **フレームワーク**: Next.js 15 + React 19 + TypeScript
- **DB**: SQLite（ローカルファイル、`better-sqlite3` 使用）
- **スタイル**: 既存CSSを継承しつつシックなカラーパレットに変更（赤→ダークグレー系）

## 機能仕様

### リスト管理

- タスクは「リスト」単位で管理する（例：仕事、買い物）
- リストはタブで切り替える
- リストはアプリ内で自由に追加・削除できる（名前は自由入力）
- デフォルトリストとして「すべて」は持たない（リストを明示的に作って使う）

### タスク

- **フィールド**: テキスト（必須）、優先度（任意）、期限日（任意）
- **優先度**: 高・中・低の3段階
- **期限日**: 日付ピッカーで入力
- タスクの追加はEnterキーでも可能
- 追加後にタスクの編集が可能（テキスト・優先度・期限日を変更できる）
- タスクの完了・未完了をトグルできる
- タスクの削除ができる

### フィルター

- 各リスト内で「すべて」「未完了」「完了済み」でフィルタリングできる
- 「完了済みを削除」ボタンは常に表示（完了タスクがなくても操作可）

### データ保存

- SQLite（ローカルファイル）に保存する
- ブラウザを閉じてもデータが消えない
- localStorageは使用しない

## デザイン方針

- シンプル・シックなレイアウトを維持
- カラーパレット: 赤系から落ち着いたダークグレー・スレート系に変更
- 余白を活かした清潔感のあるUI
- フォントは読みやすさ優先

## DB スキーマ（参考）

```sql
CREATE TABLE lists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  list_id INTEGER NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  priority TEXT CHECK(priority IN ('high', 'medium', 'low')),
  due_date TEXT,
  created_at TEXT NOT NULL
);
```

## 開発コマンド

```bash
npm run dev      # http://localhost:3000
npm run build
npm run lint     # next lint
```

## 実装上の注意

- Server Actionsを使ってSQLiteへのCRUD操作を行う
- `better-sqlite3` は同期APIなので Server Actions と相性が良い
- DBファイルのパスは `./data/todo.db`（`.gitignore` に追加すること）
- バニラ版 `todo/` の挙動（フィルター・完了トグル・削除）を基本の動作参照とする
