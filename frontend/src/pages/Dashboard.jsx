import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import TaskForm from '../components/TaskForm/TaskForm';
import SearchBar from '../components/SearchBar/SearchBar';
import Filters from '../components/Filters/Filters';
import TaskCard from '../components/TaskCard/TaskCard';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import EmptyState from '../components/EmptyState/EmptyState';
import { useAuth } from '../hooks/useAuth';
import { useTasks } from '../hooks/useTasks';

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, loading, error, pagination, search, status, priority, sort, fetchTasks, createTask, updateTask, deleteTask, dispatch } = useTasks();
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks(1);
  }, []);

  const handleCreateOrUpdate = async (formData) => {
    if (editingTask) {
      await updateTask(editingTask._id, formData);
      setEditingTask(null);
    } else {
      await createTask(formData);
    }
    fetchTasks(1);
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      await deleteTask(taskId);
      fetchTasks(1);
    }
  };

  const stats = {
    total: tasks.length,
    done: tasks.filter((task) => task.status === 'Done').length,
    overdue: tasks.filter((task) => new Date(task.dueDate) < new Date() && task.status !== 'Done').length,
  };

  return (
    <div className="container">
      <Navbar />
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2>Welcome back, {user?.name}</h2>
        <div className="row">
          <span className="button secondary">Total Tasks: {stats.total}</span>
          <span className="button secondary">Completed: {stats.done}</span>
          <span className="button secondary">Overdue: {stats.overdue}</span>
        </div>
      </div>
      <TaskForm task={editingTask} onSubmit={handleCreateOrUpdate} onCancel={() => setEditingTask(null)} />
      <SearchBar value={search} onChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })} onSearch={() => fetchTasks(1)} />
      <Filters
        status={status}
        priority={priority}
        sort={sort}
        onChange={(field, value) => dispatch({ type: 'SET_FILTER', payload: { field, value } })}
        onApply={() => fetchTasks(1)}
      />
      {loading ? <Loader /> : null}
      {error ? <ErrorMessage message={error} /> : null}
      {!loading && !error && tasks.length === 0 ? <EmptyState title="No tasks yet" message="Create your first task to get started." /> : null}
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={() => setEditingTask(task)} onDelete={handleDelete} />
      ))}
      {pagination && pagination.totalPages > 1 ? (
        <div className="row" style={{ justifyContent: 'center', marginTop: '1rem' }}>
          {Array.from({ length: pagination.totalPages }, (_, index) => index + 1).map((page) => (
            <button key={page} className="button secondary" onClick={() => fetchTasks(page)}>
              {page}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
