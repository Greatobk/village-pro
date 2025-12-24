import { useState } from 'react';
import type { Product } from '../App';
import { useNavigate } from 'react-router-dom';

interface AddProduceProps {
  onAddProduct: (product: Product) => void;
}

const AddProduce = ({ onAddProduct }: AddProduceProps) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // We cast to Product here, but the parent component will overwrite id and farmerEmail
    // This is a bit of a hack to satisfy the type system without changing the App.tsx signature too much
    // Ideally we would change the prop type to Omit<Product, 'id' | 'farmerEmail'>
    const newProduct = {
      id: '', // Placeholder
      name: formData.name,
      price: Number(formData.price),
      quantity: formData.quantity,
      farmerEmail: '' // Placeholder
    } as Product;

    onAddProduct(newProduct);
    alert(`Product "${formData.name}" added successfully!`);
    
    // Reset form and navigate to products
    setFormData({ name: '', price: '', quantity: '' });
    navigate('/products');
  };

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '40px' }}>
      <div className="card">
        <h2 className="page-title" style={{ fontSize: '2rem' }}>Add New Produce</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Produce Name:</label>
            <input 
              type="text" 
              name="name" 
              className="form-input"
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Yam" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₦):</label>
            <input 
              type="number" 
              name="price" 
              className="form-input"
              value={formData.price} 
              onChange={handleChange} 
              placeholder="e.g. 500" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Quantity:</label>
            <input 
              type="text" 
              name="quantity" 
              className="form-input"
              value={formData.quantity} 
              onChange={handleChange} 
              placeholder="e.g. 20 tubers" 
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
            Add Produce
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduce;
