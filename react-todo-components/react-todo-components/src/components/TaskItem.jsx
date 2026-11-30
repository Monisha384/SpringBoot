export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <article className={task.completed ? 'task-row is-complete' : 'task-row'}>
      <button
        className="check-button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Undo completion' : 'Complete task'}
        type="button"
      >
        {task.completed ? '✓' : ''}
      </button>

      <span className="task-label">{task.text}</span>

      <span className={task.completed ? 'status status-done' : 'status status-pending'}>
        {task.completed ? 'Completed' : 'Pending'}
      </span>

      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        type="button"
      >
        ×
      </button>
    </article>
  );
}
