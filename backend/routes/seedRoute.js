import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Seed data
const seedProducts = [
  {
    name: 'Wireless Headphones',
    category: 'Electronics',
    short_desc: 'Noise-cancelling headphones',
    long_desc: 'High-quality wireless headphones with active noise cancellation and 20 hours battery life.',
    price: 99.99,
    image_url: 'https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/33692325/2025/5/6/3799ac8c-aa01-46bd-a913-d9fe81405d1a1746509140385-Realme-Buds-Air7-Low-Latency-Bluetooth-Wireless-Headphones-9-1.jpg'
  },
  {
    name: 'Smartphone X200',
    category: 'Electronics',
    short_desc: 'Latest smartphone model',
    long_desc: 'Smartphone with 6.5-inch display, 128GB storage, and dual cameras.',
    price: 699.00,
    image_url: 'https://m.media-amazon.com/images/I/71zDpnT2fiL._SX679_.jpg'
  },
  {
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    short_desc: 'Portable speaker',
    long_desc: 'Compact Bluetooth speaker with deep bass and waterproof design.',
    price: 49.50,
    image_url: 'https://swissmilitaryaudio.com/cdn/shop/files/Ancha-Mi-Black-01.png?v=1764228023&width=1000'
  },
  {
    name: 'Learning React',
    category: 'Books',
    short_desc: 'React guidebook',
    long_desc: 'Comprehensive book for mastering React.js with hands-on projects.',
    price: 29.99,
    image_url: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR3GAFGdR6kRZahPb7cYLJan60fGvFaBauNGm0DjJrbe7-nT9y2GEhrT4teY6cza1o7_5IAiGb6yuOmMeyy11_mxYBLBMVM0l1h87e1yU8o5OAPtx2XhLgR-g&usqp=CAc'
  },
  {
    name: 'Air Fryer Pro',
    category: 'Home Appliances',
    short_desc: 'Healthy cooking appliance',
    long_desc: 'Digital air fryer with multiple presets and 4L capacity.',
    price: 120.00,
    image_url: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQqnuPvWKrphAUfA0r6RR9SJcGR2PVP6h2LpxMT5x_-WoYzVVv83CpyRU2Jp5NiolJueTGxpM3-nWuUePYr6iFzOJN6IoYfGUgMZFKNjBd767U3SkL2m-M8OVV_Vw&usqp=CAc'
  }
];

// Route to insert seed data
router.post('/seed-products', async (req, res) => {
  try {
    for (const product of seedProducts) {
      await pool.query(
        `INSERT INTO products (name, category, short_desc, long_desc, price, image_url) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          product.category,
          product.short_desc,
          product.long_desc,
          product.price,
          product.image_url
        ]
      );
    }
    res.json({ success: true, message: 'Seed products inserted successfully!' });
  } catch (err) {
    console.error('Error inserting seed data:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;