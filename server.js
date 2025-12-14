const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'root',
  database: 'FoodDeliverySystem'
});

db.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err);
    return;
  }
  console.log('✅ Connected to MySQL database!');
});

// Customer Endpoints
app.post('/customers', (req, res) => {
  const { name, email, phone, address } = req.body;
  const sql = 'INSERT INTO Customer (Name, Email, PhoneNo, Address) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, phone, address], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, email, phone, address });
  });
});

app.get('/customers', (req, res) => {
  db.query('SELECT * FROM Customer', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get('/customers/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM Customer WHERE CustomerID = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json(results[0]);
  });
});

app.put('/customers/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, phone, address } = req.body;
  const sql = 'UPDATE Customer SET Name = ?, Email = ?, PhoneNo = ?, Address = ? WHERE CustomerID = ?';
  db.query(sql, [name, email, phone, address, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json({ id, name, email, phone, address });
  });
});

app.delete('/customers/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM Customer WHERE CustomerID = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json({ message: 'Customer deleted successfully' });
  });
});

// Restaurant Endpoints
app.post('/restaurants', (req, res) => {
  const { name, location, contactNo } = req.body;
  const sql = 'INSERT INTO Restaurant (Name, Location, ContactNo) VALUES (?, ?, ?)';
  db.query(sql, [name, location, contactNo], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, location, contactNo });
  });
});

app.get('/restaurants', (req, res) => {
  db.query('SELECT * FROM Restaurant', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Menu Items Endpoints
app.post('/menu-items', (req, res) => {
  const { restaurantId, itemName, price, availability } = req.body;
  const sql = 'INSERT INTO Menu_Items (RestaurantID, Item_Name, Price, Availability) VALUES (?, ?, ?, ?)';
  db.query(sql, [restaurantId, itemName, price, availability], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, restaurantId, itemName, price, availability });
  });
});

app.get('/menu-items', (req, res) => {
  db.query('SELECT * FROM Menu_Items', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Orders Endpoints
app.post('/orders', (req, res) => {
  const { customerId, restaurantId, totalAmount, status } = req.body;
  const sql = 'INSERT INTO Orders (CustomerID, RestaurantID, TotalAmount, Status) VALUES (?, ?, ?, ?)';
  db.query(sql, [customerId, restaurantId, totalAmount, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, customerId, restaurantId, totalAmount, status });
  });
});

app.get('/orders', (req, res) => {
  db.query('SELECT * FROM Orders', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});