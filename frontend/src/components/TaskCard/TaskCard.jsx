export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ margin: 0 }}>{task.title}</h3>
          <p style={{ margin: '0.25rem 0', color: '#64748b' }}>{task.description}</p>
        </div>
        <div className="row">
          <span className="button secondary" style={{ padding: '0.35rem 0.7rem' }}>{task.status}</span>
          <span className="button secondary" style={{ padding: '0.35rem 0.7rem' }}>{task.priority}</span>
        </div>
      </div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: '0.75rem' }}>
        <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
        <div className="row">
          <button className="button secondary" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="button danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
