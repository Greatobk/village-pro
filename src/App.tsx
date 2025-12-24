import { useState, useEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Product';
import Navbar from './component/NavBar';
import AddProduce from './pages/AddProduce';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider, useAuth, type UserRole } from './context/AuthContext';
import { API_ENDPOINTS } from './config/api';

// Define the Product type used throughout the application
export type Product = {
  id: string;
  name: string;
  price: number;
  quantity: string;
  farmerEmail?: string; // To link product to farmer
};

// Protected Route Component
// This component wraps routes that require authentication
// It checks if the user is authenticated and has the required role
const ProtectedRoute = ({ children, allowedRoles }: { children: ReactNode, allowedRoles?: UserRole[] }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  // If not authenticated, redirect to login page, preserving the location they were trying to access
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If authenticated but doesn't have the required role, redirect to home page
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // If authenticated and authorized, render the child component
  return children;
};

// Main content component that uses the AuthContext
function AppContent() {
  // State to manage the list of products
  const [products, setProducts] = useState<Product[]>([]);
  const { user } = useAuth();

  // Effect to load products from API on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCTS.GET_ALL);
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // Function to add a new product
  const addProduct = async (newProduct: Product) => {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCTS.CREATE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          farmerEmail: user?.email
        }),
      });

      if (response.ok) {
        const savedProduct = await response.json();
        setProducts([...products, savedProduct]);
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ paddingBottom: '50px' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Protected Routes */}
          {/* Only buyers and farmers can view products */}
          <Route 
            path="/products" 
            element={
              <ProtectedRoute allowedRoles={['buyer', 'farmer']}>
                <Products products={products} />
              </ProtectedRoute>
            } 
          />
          
          {/* Only farmers can add produce */}
          <Route 
            path="/add-produce" 
            element={
              <ProtectedRoute allowedRoles={['farmer']}>
                <AddProduce onAddProduct={addProduct} />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </>
  );
}

// Root App component
// Wraps the application with BrowserRouter and AuthProvider
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
