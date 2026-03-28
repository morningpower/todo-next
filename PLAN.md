# 実装計画 — todo-next リニューアル

## Phase 1: 環境・DBセットアップ ✅

- [x] `better-sqlite3` と `@types/better-sqlite3` をインストール
- [x] `data/` ディレクトリを作成し `.gitignore` に `data/` を追加
- [x] `src/lib/db.ts` を作成（DB接続・初期化、テーブル作成）
  - `lists` テーブル（id, name, created_at）
  - `todos` テーブル（id, list_id, text, completed, priority, due_date, created_at）

## Phase 2: 型定義 ✅

- [x] `src/types/index.ts` を作成
  - `List` 型（id, name, created_at）
  - `Todo` 型（id, list_id, text, completed, priority, due_date, created_at）
  - `Priority` 型（'high' | 'medium' | 'low'）
  - `Filter` 型（'all' | 'active' | 'completed'）

## Phase 3: Server Actions（DBアクセス層） ✅

- [x] `src/lib/actions/lists.ts` を作成
  - `getLists()` — 全リスト取得
  - `createList(name)` — リスト追加
  - `deleteList(id)` — リスト削除（cascadeでタスクも削除）

- [x] `src/lib/actions/todos.ts` を作成
  - `getTodos(listId)` — リスト内の全タスク取得
  - `createTodo(listId, text, priority?, dueDate?)` — タスク追加
  - `updateTodo(id, fields)` — タスク編集（text, priority, due_date）
  - `toggleTodo(id)` — 完了・未完了トグル
  - `deleteTodo(id)` — タスク削除
  - `clearCompleted(listId)` — 完了済みタスクを一括削除

## Phase 4: コンポーネント再構築 ✅

- [x] `src/components/ListTabs.tsx` を作成
  - リスト名をタブとして表示、クリックで切り替え
  - 「＋」ボタンでリスト追加（名前入力、Enterキー対応）
  - ×ボタンでリスト削除

- [x] `src/components/TodoForm.tsx` を作成（既存フォーム部分を分離・拡張）
  - テキスト入力（Enterキーで追加）
  - 優先度セレクト（任意：高・中・低）
  - 期限日ピッカー（任意）
  - 「追加」ボタン

- [x] `src/components/TodoItem.tsx` を作成（既存リストアイテムを分離・拡張）
  - 完了トグル（チェックボックス）
  - テキスト表示・編集モード切り替え（✎ボタン or ダブルクリック）
  - 優先度バッジ表示
  - 期限日表示
  - 削除ボタン

- [x] `src/components/TodoList.tsx` を作成
  - フィルター（すべて・未完了・完了済み）ボタン
  - フィルター適用済みタスク一覧を `TodoItem` で表示
  - タスクがない場合の空メッセージ

- [x] `src/components/TodoFooter.tsx` を作成
  - 未完了タスク件数表示
  - 「完了済みを削除」ボタン

- [x] `src/components/TodoApp.tsx` を全面書き直し
  - Server ComponentからPropsで初期データを受け取る
  - リスト選択状態（selectedListId）を管理
  - 各Server Actionを呼び出し、`router.refresh()` でUI更新

## Phase 5: ページ更新 ✅

- [x] `src/app/page.tsx` をServer Componentに変更
  - `getLists()` でリスト一覧を初期取得しPropsで渡す

## Phase 6: デザイン刷新 ✅

- [x] `src/app/globals.css` を更新
  - アクセントカラーを赤（#e74c3c）→ スレート（#334155）系に変更
  - タブUIのスタイル追加
  - 優先度バッジのスタイル追加（高:赤・中:黄・低:グレー）
  - 期限日表示のスタイル追加
  - 編集モード時のインラインフォームのスタイル追加

## Phase 7: 動作確認・仕上げ ✅

- [x] 各機能の手動動作確認
  - リストの追加・切り替え・削除
  - タスクの追加（Enterキー含む）・編集・削除・完了トグル
  - フィルター切り替え
  - 完了済み一括削除
- [x] `npm run build` でビルドエラーがないことを確認（exit code 0）
- [x] 型チェック（`tsc --noEmit`）でエラーがないことを確認
