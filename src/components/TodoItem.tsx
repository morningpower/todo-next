'use client';

import { useState } from 'react';
import type { Todo, Priority } from '@/types';

const PRIORITY_LABEL: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onUpdate: (id: number, fields: { text?: string; priority?: Priority | null; due_date?: string | null }) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState<Priority | ''>(todo.priority ?? '');
  const [editDueDate, setEditDueDate] = useState(todo.due_date ?? '');

  function handleSave() {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onUpdate(todo.id, {
      text: trimmed,
      priority: editPriority || null,
      due_date: editDueDate || null,
    });
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditPriority(todo.priority ?? '');
      setEditDueDate(todo.due_date ?? '');
      setEditing(false);
    }
  }

  if (editing) {
    return (
      <li className="todo-item editing">
        <input
          type="text"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <select
          value={editPriority}
          onChange={e => setEditPriority(e.target.value as Priority | '')}
        >
          <option value="">優先度なし</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
        <input
          type="date"
          value={editDueDate}
          onChange={e => setEditDueDate(e.target.value)}
        />
        <button onClick={handleSave}>保存</button>
        <button onClick={() => setEditing(false)}>キャンセル</button>
      </li>
    );
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label="完了にする"
      />
      <span className="todo-text" onDoubleClick={() => setEditing(true)}>
        {todo.text}
      </span>
      <div className="todo-meta">
        {todo.priority && (
          <span className={`priority-badge priority-${todo.priority}`}>
            {PRIORITY_LABEL[todo.priority]}
          </span>
        )}
        {todo.due_date && (
          <span className="due-date">{todo.due_date}</span>
        )}
      </div>
      <button
        className="edit-btn"
        onClick={() => setEditing(true)}
        aria-label="編集"
      >
        ✎
      </button>
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label="削除"
      >
        &#x2715;
      </button>
    </li>
  );
}
