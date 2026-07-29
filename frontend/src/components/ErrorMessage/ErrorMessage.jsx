export default function ErrorMessage({ message }) {
  return (
    <div className="card" style={{ border: '1px solid #fecaca', background: '#fef2f2', color: '#b91c1c' }}>
      {message}
    </div>
  );
}
