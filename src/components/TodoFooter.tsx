'use client';

interface Props {
  activeCount: number;
  onClearCompleted: () => void;
}

export default function TodoFooter({ activeCount, onClearCompleted }: Props) {
  return (
    <div className="footer">
      <span>{activeCount} 件の未完了タスク</span>
      <button className="clear-btn" onClick={onClearCompleted}>
        完了済みを削除
      </button>
    </div>
  );
}
