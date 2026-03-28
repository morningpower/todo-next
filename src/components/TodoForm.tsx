'use client';

import { useState } from 'react';
import type { Priority } from '@/types';

interface Props {
  onAdd: (text: string, priority?: Priority, dueDate?: string) => void;
}

export default function TodoForm({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority | ''>('');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority || undefined, dueDate || undefined);
    setText('');
    setPriority('');
    setDueDate('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form-main">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="新しいタスクを追加..."
          autoComplete="off"
        />
        <button type="submit">追加</button>
      </div>
      <div className="todo-form-options">
        <select
          value={priority}
          onChange={e => setPriority(e.target.value as Priority | '')}
        >
          <option value="">優先度なし</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
      </div>
    </form>
  );
}
