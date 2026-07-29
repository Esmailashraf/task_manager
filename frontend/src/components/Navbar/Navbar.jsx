import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
        Task Manager
      </Link>
      <div className="row">
        {user ? (
          <>
            <span>Welcome, {user.name}</span>
            <button className="button secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="button secondary">
              Login
            </Link>
            <Link to="/register" className="button primary">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
