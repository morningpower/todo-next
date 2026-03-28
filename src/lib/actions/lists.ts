'use server';

import { revalidatePath } from 'next/cache';
import { getDb } from '../db';
import type { List } from '@/types';

export async function getLists(): Promise<List[]> {
  const db = getDb();
  return db.prepare('SELECT * FROM lists ORDER BY created_at ASC').all() as List[];
}

export async function createList(name: string): Promise<void> {
  const trimmed = name.trim();
  if (!trimmed) return;

  const db = getDb();
  db.prepare('INSERT INTO lists (name) VALUES (?)').run(trimmed);
  revalidatePath('/');
}

export async function deleteList(id: number): Promise<void> {
  const db = getDb();
  db.prepare('DELETE FROM lists WHERE id = ?').run(id);
  revalidatePath('/');
}
