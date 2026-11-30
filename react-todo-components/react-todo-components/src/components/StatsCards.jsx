const stats = [
  { key: 'total', label: 'TOTAL TASKS', icon: '▤', className: 'stat-total' },
  { key: 'completed', label: 'COMPLETED', icon: '✓', className: 'stat-done' },
  { key: 'pending', label: 'IN PROGRESS', icon: '◷', className: 'stat-pending' },
];

export default function StatsCards({
  totalCount,
  completedCount,
  pendingCount,
}) {
  const values = {
    total: totalCount,
    completed: completedCount,
    pending: pendingCount,
  };

  return (
    <section className="stats-grid">
      {stats.map((stat) => (
        <article className={`stat-card ${stat.className}`} key={stat.key}>
          <div className="stat-icon">{stat.icon}</div>
          <div>
            <p>{stat.label}</p>
            <strong>{values[stat.key]}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
