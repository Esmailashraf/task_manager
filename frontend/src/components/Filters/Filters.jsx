export default function Filters({ status, priority, sort, onChange, onApply }) {
  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <div className="row">
        <select className="select" value={status} onChange={(event) => onChange('status', event.target.value)}>
          <option value="">All Status</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <select className="select" value={priority} onChange={(event) => onChange('priority', event.target.value)}>
          <option value="">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <select className="select" value={sort} onChange={(event) => onChange('sort', event.target.value)}>
          <option value="-createdAt">Newest</option>
          <option value="createdAt">Oldest</option>
          <option value="dueDate">Due Date</option>
          <option value="-dueDate">Due Date Desc</option>
          <option value="priority">Priority</option>
          <option value="-priority">Priority Desc</option>
        </select>
        <button className="button primary" onClick={onApply}>
          Apply
        </button>
      </div>
    </div>
  );
}
