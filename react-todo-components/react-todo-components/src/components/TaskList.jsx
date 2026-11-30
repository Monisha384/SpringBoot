import TaskItem from './TaskItem.jsx';

export default function TaskList({
  tasks,
  totalTasks,
  pendingCount,
  completedCount,
  onToggle,
  onDelete,
  onClearCompleted,
}) {
  return (
    <>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}

        {tasks.length === 0 && (
          <div className="empty-state">
            <div className="empty-illustration">✦</div>
            <h3>{totalTasks === 0 ? 'Your space is clear' : 'No tasks found'}</h3>
            <p>
              {totalTasks === 0
                ? 'Add your first task above and make today productive.'
                : 'Try another search or switch the task filter.'}
            </p>
          </div>
        )}
      </div>

      {totalTasks > 0 && (
        <footer className="list-footer">
          <span>{pendingCount} task{pendingCount === 1 ? '' : 's'} left to do</span>
          {completedCount > 0 && (
            <button className="text-button" onClick={onClearCompleted} type="button">
              Clear completed
            </button>
          )}
        </footer>
      )}
    </>
  );
}
