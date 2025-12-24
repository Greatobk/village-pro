import { query } from './db';

// Seed initial data into the database
export const seedDatabase = async () => {
  try {
    // Check if products already exist
    const existingProducts = await query('SELECT COUNT(*) FROM products');
    if (parseInt(existingProducts.rows[0].count) > 0) {
      console.log('Database already seeded');
      return;
    }

    // Seed initial products
    await query(
      `INSERT INTO products (name, price, quantity, farmer_email) VALUES 
      ($1, $2, $3, $4),
      ($5, $6, $7, $8),
      ($9, $10, $11, $12)`,
      [
        'Yam', 500, '20 tubers', 'farmer@example.com',
        'Rice', 30000, '5 bags', 'farmer@example.com',
        'Cassava', 1000, '50kg', 'farmer@example.com'
      ]
    );

    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
};
