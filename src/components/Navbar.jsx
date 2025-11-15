import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, logout } from '../services/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#f8f9fa',
      borderBottom: '1px solid #dee2e6'
    }}>
      {/* Left side - Logo / Home */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          BlogSpace
        </Link>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/blog">Blog</Link> {/* <-- new Blogs page */}
      </div>

      {/* Right side - Auth buttons */}
      <div>
        {authenticated ? (
          <>
            <button 
              onClick={handleLogout}
              style={{
                marginLeft: '1rem',
                padding: '0.5rem 1rem',
                border: '1px solid #333',
                borderRadius: '6px',
                cursor: 'pointer',
                background: 'black'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: '1rem' }}>Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
