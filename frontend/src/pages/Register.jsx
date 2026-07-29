import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { register, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    await register(formData);
    navigate('/');
  };

  return (
    <div className="container" style={{ maxWidth: '480px', marginTop: '3rem' }}>
      <div className="card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input className="input" placeholder="Name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} required />
          {error ? <div className="card" style={{ color: '#b91c1c', background: '#fef2f2' }}>{error}</div> : null}
          <button className="button primary" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
