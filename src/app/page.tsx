import { getLists } from '@/lib/actions/lists';
import TodoApp from '@/components/TodoApp';

export default async function Home() {
  const lists = await getLists();

  return (
    <div className="container">
      <h1>TODO</h1>
      <TodoApp initialLists={lists} />
    </div>
  );
}
