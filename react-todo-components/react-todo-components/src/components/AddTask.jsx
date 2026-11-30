export default function AddTask({ taskText, setTaskText, onAddTask }) {
  return (
    <form className="add-form" onSubmit={onAddTask}>
      <span className="plus-icon">＋</span>
      <input
        value={taskText}
        onChange={(event) => setTaskText(event.target.value)}
        placeholder="What needs to be done?"
        aria-label="Enter a new task"
      />
      <button type="submit" disabled={!taskText.trim()}>
        Add task <span>→</span>
      </button>
    </form>
  );
}
