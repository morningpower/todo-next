'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { List, Todo, Filter, Priority } from '@/types';
import { createList, deleteList } from '@/lib/actions/lists';
import { getTodos, createTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted } from '@/lib/actions/todos';
import ListTabs from './ListTabs';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoFooter from './TodoFooter';

interface Props {
  initialLists: List[];
}

export default function TodoApp({ initialLists }: Props) {
  const router = useRouter();
  const [lists, setLists] = useState<List[]>(initialLists);
  const [selectedId, setSelectedId] = useState<number | null>(initialLists[0]?.id ?? null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  const refreshTodos = useCallback(async (listId: number) => {
    const data = await getTodos(listId);
    setTodos(data);
  }, []);

  useEffect(() => {
    if (selectedId !== null) {
      refreshTodos(selectedId);
    } else {
      setTodos([]);
    }
  }, [selectedId, refreshTodos]);

  async function handleAddList(name: string) {
    await createList(name);
    router.refresh();
  }

  async function handleDeleteList(id: number) {
    await deleteList(id);
    if (selectedId === id) {
      const remaining = lists.filter(l => l.id !== id);
      setSelectedId(remaining[0]?.id ?? null);
    }
    router.refresh();
  }

  async function handleAddTodo(text: string, priority?: Priority, dueDate?: string) {
    if (selectedId === null) return;
    await createTodo(selectedId, text, priority, dueDate);
    await refreshTodos(selectedId);
  }

  async function handleToggle(id: number) {
    await toggleTodo(id);
    if (selectedId !== null) await refreshTodos(selectedId);
  }

  async function handleUpdate(
    id: number,
    fields: { text?: string; priority?: Priority | null; due_date?: string | null }
  ) {
    await updateTodo(id, fields);
    if (selectedId !== null) await refreshTodos(selectedId);
  }

  async function handleDelete(id: number) {
    await deleteTodo(id);
    if (selectedId !== null) await refreshTodos(selectedId);
  }

  async function handleClearCompleted() {
    if (selectedId === null) return;
    await clearCompleted(selectedId);
    await refreshTodos(selectedId);
  }

  // lists を initialLists の変化に追従させる
  useEffect(() => {
    setLists(initialLists);
    // 未選択 or 選択中リストが削除された場合、先頭リストを選択
    if (selectedId === null || !initialLists.find(l => l.id === selectedId)) {
      setSelectedId(initialLists[0]?.id ?? null);
    }
  }, [initialLists, selectedId]);

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <>
      <ListTabs
        lists={lists}
        selectedId={selectedId}
        onSelect={id => { setSelectedId(id); setFilter('all'); }}
        onAdd={handleAddList}
        onDelete={handleDeleteList}
      />

      {selectedId === null ? (
        <p className="empty-message">リストを作成してください</p>
      ) : (
        <>
          <TodoForm onAdd={handleAddTodo} />
          <TodoList
            todos={todos}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
          <TodoFooter activeCount={activeCount} onClearCompleted={handleClearCompleted} />
        </>
      )}
    </>
  );
}
