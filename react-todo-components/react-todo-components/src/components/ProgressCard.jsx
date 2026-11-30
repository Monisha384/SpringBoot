export default function ProgressCard({
  progress,
  completedCount,
  totalCount,
}) {
  return (
    <div className="progress-card">
      <div className="progress-heading">
        <span>YOUR PROGRESS</span>
        <strong>{progress}%</strong>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p>{completedCount} of {totalCount} tasks completed</p>
    </div>
  );
}
