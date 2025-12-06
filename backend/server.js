import express from 'express';
import pool from './db.js';
import router from './routes/seedRoute.js';
import cors from 'cors'
// Ensure database schema is created on startup
import './schema.js';
import admin from './routes/AdminRoute.js';

const app = express();
app.use(express.json());
app.use(cors())

app.get('/',(req,res)=>{
    res.send("hello")
})

// GET all products
app.get('/api/products', async (req, res) => {
  const { search, category, page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  let query = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND name LIKE ?';
    params.push(`%${search}%`);
  }
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' LIMIT ? OFFSET ?';
  params.push(Number(limit), Number(offset));

  try {
    const [rows] = await pool.query(query, params);
    res.json({ products: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//seed data 

app.use('/api',router)

// GET product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST enquiry
app.post('/api/enquiries', async (req, res) => {
  const { product_id, name, email, phone, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)',
      [product_id, name, email, phone, message]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/delete', async (req, res) => {
  const {product_id} = req.body
  try {
    await pool.query(
      'DELETE FROM products where id = ?',
    ),[product_id];
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//admin enquery

app.use('/api/',admin)




app.listen(process.env.PORT || 3001, () => {
  console.log('Server running at 3001');
});