import { Router } from 'express';
import { query } from '../db';

const router = Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const result = await query('SELECT * FROM products');
    // Map database fields to frontend expected format if necessary
    // Database: farmer_email, Frontend: farmerEmail
    const products = result.rows.map(row => ({
      id: row.id.toString(),
      name: row.name,
      price: row.price,
      quantity: row.quantity,
      farmerEmail: row.farmer_email
    }));
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add product
router.post('/', async (req, res) => {
  const { name, price, quantity, farmerEmail } = req.body;

  try {
    const newProduct = await query(
      'INSERT INTO products (name, price, quantity, farmer_email) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, quantity, farmerEmail]
    );

    const row = newProduct.rows[0];
    const product = {
      id: row.id.toString(),
      name: row.name,
      price: row.price,
      quantity: row.quantity,
      farmerEmail: row.farmer_email
    };

    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
