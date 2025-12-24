import type { Product } from '../App';
import { useAuth } from '../context/AuthContext';

// Interface for Products component props
interface ProductsProps {
  products: Product[]; // Array of products to display
}

// Products component to display a list of products
const Products = ({ products }: ProductsProps) => {
  // Access current user from AuthContext
  const { user } = useAuth();

  // Handle contact farmer action
  const handleContact = (product: Product) => {
    alert(`Contacting farmer for ${product.name}...\n(Simulation: Email sent to ${product.farmerEmail || 'farmer'})`);
  };

  // Filter products based on user role
  // If user is a farmer, show only their products
  // If user is a buyer (or other), show all products
  const filteredProducts = user?.role === 'farmer'
    ? products.filter(p => p.farmerEmail === user.email)
    : products;

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        {/* Dynamic title based on user role */}
        <h2 className="page-title" style={{ margin: 0, textAlign: 'left' }}>
          {user?.role === 'farmer' ? 'My Produce' : 'Marketplace'}
        </h2>
        {/* Show total items count for farmers */}
        {user?.role === 'farmer' && (
          <div style={{ color: 'var(--text-light)' }}>
            Total Items: {filteredProducts.length}
          </div>
        )}
      </div>

      {/* Conditional rendering based on product availability */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-light)' }}>
          <p style={{ fontSize: '1.2rem' }}>No products found.</p>
        </div>
      ) : (
        <div className="grid grid-3">
          {/* Map through filtered products and render each one */}
          {filteredProducts.map((product) => (
            <div key={product.id} className="card">
              {/* Product placeholder image/icon */}
              <div style={{ 
                height: '150px', 
                backgroundColor: '#e8f5e9', 
                borderRadius: '4px', 
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary-color)',
                fontSize: '3rem',
                fontWeight: 'bold'
              }}>
                {product.name.charAt(0).toUpperCase()}
              </div>
              
              <h3 style={{ marginBottom: '10px', fontSize: '1.4rem' }}>{product.name}</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--primary-color)', fontSize: '1.2rem' }}>
                  ₦{product.price.toLocaleString()}
                </span>
                <span style={{ backgroundColor: '#f5f5f5', padding: '2px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>
                  {product.quantity}
                </span>
              </div>
              
              {/* Show 'Contact Farmer' button only for buyers */}
              {user?.role === 'buyer' && (
                <button 
                  onClick={() => handleContact(product)}
                  className="btn btn-secondary"
                  style={{ width: '100%', marginTop: '10px' }}
                >
                  Contact Farmer
                </button>
              )}
              
              {/* Show status for farmers */}
              {user?.role === 'farmer' && (
                <div style={{ marginTop: '10px', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                  Listed: Active
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
