export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="row" style={{ marginBottom: '1rem' }}>
      <input
        className="input"
        placeholder="Search tasks"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={{ maxWidth: '280px' }}
      />
      <button className="button primary" onClick={onSearch}>
        Search
      </button>
    </div>
  );
}
