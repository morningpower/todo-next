'use client';

import type { Todo, Filter, Priority } from '@/types';
import TodoItem from './TodoItem';

interface Props {
  todos: Todo[];
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onToggle: (id: number) => void;
  onUpdate: (id: number, fields: { text?: string; priority?: Priority | null; due_date?: string | null }) => void;
  onDelete: (id: number) => void;
}

const FILTER_LABELS: Record<Filter, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了済み',
};

export default function TodoList({ todos, filter, onFilterChange, onToggle, onUpdate, onDelete }: Props) {
  const visible = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <>
      <div className="filters">
        {(['all', 'active', 'completed'] as Filter[]).map(f => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {visible.length === 0 ? (
          <li className="empty-message">タスクがありません</li>
        ) : (
          visible.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </ul>
    </>
  );
}
