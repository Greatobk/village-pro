import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">Village Pro</Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          
          {isAuthenticated ? (
            <>
              {user?.role === 'farmer' && (
                <>
                  <Link to="/add-produce" className="nav-link">Add Produce</Link>
                  <Link to="/products" className="nav-link">My Products</Link>
                </>
              )}
              
              {user?.role === 'buyer' && (
                <Link to="/products" className="nav-link">Marketplace</Link>
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                  Hello, {user?.name} ({user?.role})
                </span>
                <button 
                  onClick={handleLogout} 
                  className="btn btn-secondary"
                  style={{ padding: '5px 15px', fontSize: '0.9rem' }}
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 20px' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
