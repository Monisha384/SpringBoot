import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Welcome from './components/Welcome.jsx';
import StatsCards from './components/StatsCards.jsx';
import AddTask from './components/AddTask.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');
  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState('all');

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch = task.text.toLowerCase().includes(query);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !task.completed) ||
        (filter === 'completed' && task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchText, filter]);

  function addTask(event) {
    event.preventDefault();
    const text = taskText.trim();

    if (!text) return;

    setTasks((current) => [
      ...current,
      { id: crypto.randomUUID(), text, completed: false },
    ]);
    setTaskText('');
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearAll() {
    setTasks([]);
    setTaskText('');
    setSearchText('');
    setFilter('all');
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
  }

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <section className="dashboard">
        <Header />
        <Welcome
          progress={progress}
          completedCount={completedCount}
          totalCount={tasks.length}
        />
        <StatsCards
          totalCount={tasks.length}
          completedCount={completedCount}
          pendingCount={pendingCount}
        />

        <section className="task-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">YOUR LIST</p>
              <h2>My tasks <span>{tasks.length}</span></h2>
            </div>

            {tasks.length > 0 && (
              <button className="text-button" onClick={clearAll}>
                Clear all
              </button>
            )}
          </div>

          <AddTask
            taskText={taskText}
            setTaskText={setTaskText}
            onAddTask={addTask}
          />

          <TaskFilters
            filter={filter}
            setFilter={setFilter}
            searchText={searchText}
            setSearchText={setSearchText}
          />

          <TaskList
            tasks={filteredTasks}
            totalTasks={tasks.length}
            pendingCount={pendingCount}
            completedCount={completedCount}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onClearCompleted={clearCompleted}
          />
        </section>

        <p className="footer-note">
          ONE TASK AT A TIME <span>✦</span> YOU'VE GOT THIS
        </p>
      </section>
    </main>
  );
}
