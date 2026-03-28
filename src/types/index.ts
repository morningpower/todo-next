export type Priority = 'high' | 'medium' | 'low';

export type Filter = 'all' | 'active' | 'completed';

export interface List {
  id: number;
  name: string;
  created_at: string;
}

export interface Todo {
  id: number;
  list_id: number;
  text: string;
  completed: boolean;
  priority: Priority | null;
  due_date: string | null;
  created_at: string;
}
