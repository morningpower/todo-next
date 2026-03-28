'use server';

import { revalidatePath } from 'next/cache';
import { getDb } from '../db';
import type { Todo, Priority } from '@/types';

type RawTodo = Omit<Todo, 'completed'> & { completed: number };

function toTodo(row: RawTodo): Todo {
  return { ...row, completed: row.completed === 1 };
}

export async function getTodos(listId: number): Promise<Todo[]> {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM todos WHERE list_id = ? ORDER BY created_at ASC')
    .all(listId) as RawTodo[];
  return rows.map(toTodo);
}

export async function createTodo(
  listId: number,
  text: string,
  priority?: Priority,
  dueDate?: string
): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  const db = getDb();
  db.prepare(
    'INSERT INTO todos (list_id, text, priority, due_date) VALUES (?, ?, ?, ?)'
  ).run(listId, trimmed, priority ?? null, dueDate ?? null);
  revalidatePath('/');
}

export async function updateTodo(
  id: number,
  fields: { text?: string; priority?: Priority | null; due_date?: string | null }
): Promise<void> {
  const db = getDb();
  const sets: string[] = [];
  const values: unknown[] = [];

  if (fields.text !== undefined) {
    const trimmed = fields.text.trim();
    if (!trimmed) return;
    sets.push('text = ?');
    values.push(trimmed);
  }
  if ('priority' in fields) {
    sets.push('priority = ?');
    values.push(fields.priority ?? null);
  }
  if ('due_date' in fields) {
    sets.push('due_date = ?');
    values.push(fields.due_date ?? null);
  }

  if (sets.length === 0) return;

  values.push(id);
  db.prepare(`UPDATE todos SET ${sets.join(', ')} WHERE id = ?`).run(...values);
  revalidatePath('/');
}

export async function toggleTodo(id: number): Promise<void> {
  const db = getDb();
  db.prepare('UPDATE todos SET completed = NOT completed WHERE id = ?').run(id);
  revalidatePath('/');
}

export async function deleteTodo(id: number): Promise<void> {
  const db = getDb();
  db.prepare('DELETE FROM todos WHERE id = ?').run(id);
  revalidatePath('/');
}

export async function clearCompleted(listId: number): Promise<void> {
  const db = getDb();
  db.prepare('DELETE FROM todos WHERE list_id = ? AND completed = 1').run(listId);
  revalidatePath('/');
}
