import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 className="page-title" style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
          Village Market Connect
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '700px', margin: '0 auto 30px' }}>
          Bridging the gap between local farmers and buyers. Access fresh produce directly from the source or reach a wider market for your harvest.
        </p>
        
        {!isAuthenticated && (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/signup" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '12px 30px' }}>
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '12px 30px' }}>
              Login
            </Link>
          </div>
        )}
        
        {isAuthenticated && (
          <Link to="/products" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '12px 30px' }}>
            Go to {user?.role === 'farmer' ? 'My Products' : 'Marketplace'}
          </Link>
        )}
      </div>

      <div className="grid grid-2" style={{ gap: '40px' }}>
        <div className="card" style={{ padding: '40px' }}>
          <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>For Farmers</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--secondary-color)' }}>✓</span>
              Manage your farm produce inventory easily
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--secondary-color)' }}>✓</span>
              Set your own prices and quantities
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--secondary-color)' }}>✓</span>
              Reach more buyers without middlemen
            </li>
          </ul>
        </div>

        <div className="card" style={{ padding: '40px' }}>
          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '20px' }}>For Buyers</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary-color)' }}>✓</span>
              View available fresh produce directly from farmers
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary-color)' }}>✓</span>
              See transparent pricing and availability
            </li>
            <li style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
              <span style={{ marginRight: '10px', color: 'var(--primary-color)' }}>✓</span>
              Support local agriculture
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
