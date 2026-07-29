import { useState, useEffect } from 'react';

const initialState = {
  title: '',
  description: '',
  status: 'To Do',
  priority: 'Medium',
  dueDate: '',
};

export default function TaskForm({ task, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        dueDate: new Date(task.dueDate).toISOString().slice(0, 10),
      });
    }
  }, [task]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <h3>{task ? 'Edit Task' : 'Create Task'}</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <input className="input" placeholder="Title" value={formData.title} onChange={(event) => setFormData({ ...formData, title: event.target.value })} required />
        <textarea className="textarea" placeholder="Description" value={formData.description} onChange={(event) => setFormData({ ...formData, description: event.target.value })} required />
        <div className="row">
          <select className="select" value={formData.status} onChange={(event) => setFormData({ ...formData, status: event.target.value })}>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          <select className="select" value={formData.priority} onChange={(event) => setFormData({ ...formData, priority: event.target.value })}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <input className="input" type="date" value={formData.dueDate} onChange={(event) => setFormData({ ...formData, dueDate: event.target.value })} required />
        </div>
        <div className="row">
          <button className="button primary" type="submit">
            {task ? 'Save Changes' : 'Create Task'}
          </button>
          {onCancel ? (
            <button className="button secondary" type="button" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
