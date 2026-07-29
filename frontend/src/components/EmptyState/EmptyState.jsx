export default function EmptyState({ title, message }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
