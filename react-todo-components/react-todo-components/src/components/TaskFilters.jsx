export default function TaskFilters({
  filter,
  setFilter,
  searchText,
  setSearchText,
}) {
  const filters = [
    { value: 'all', label: 'All tasks' },
    { value: 'active', label: 'In progress' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className="list-toolbar">
      <div className="filters">
        {filters.map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? 'filter active-filter' : 'filter'}
            onClick={() => setFilter(item.value)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <label className="search-box">
        <span>⌕</span>
        <input
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search tasks"
          aria-label="Search tasks"
        />
      </label>
    </div>
  );
}
