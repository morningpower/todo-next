'use client';

import { useState } from 'react';
import type { List } from '@/types';

interface Props {
  lists: List[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onAdd: (name: string) => void;
  onDelete: (id: number) => void;
}

export default function ListTabs({ lists, selectedId, onSelect, onAdd, onDelete }: Props) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');

  function handleAdd() {
    const name = newName.trim();
    if (name) {
      onAdd(name);
      setNewName('');
    }
    setAdding(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleAdd();
    if (e.key === 'Escape') { setAdding(false); setNewName(''); }
  }

  return (
    <div className="list-tabs">
      {lists.map(list => (
        <div
          key={list.id}
          className={`list-tab${list.id === selectedId ? ' active' : ''}`}
        >
          <button className="list-tab-btn" onClick={() => onSelect(list.id)}>
            {list.name}
          </button>
          <button
            className="list-tab-delete"
            onClick={() => onDelete(list.id)}
            aria-label={`${list.name}を削除`}
          >
            &#x2715;
          </button>
        </div>
      ))}

      {adding ? (
        <div className="list-tab-add-form">
          <input
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="リスト名..."
            autoFocus
          />
          <button onClick={handleAdd}>追加</button>
          <button onClick={() => { setAdding(false); setNewName(''); }}>キャンセル</button>
        </div>
      ) : (
        <button className="list-tab-new" onClick={() => setAdding(true)}>
          ＋
        </button>
      )}
    </div>
  );
}
