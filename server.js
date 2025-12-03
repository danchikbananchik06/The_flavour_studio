const express = require('express');
const path = require('path');
const cors = require('cors');
const mysql = require('mysql2');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- MySQL Connection ---
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "reservations_db"
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection error:", err);
    return;
  }
  console.log("MySQL Connected!");
});

// --- Save Reservation API ---
app.post('/api/reserve', (req, res) => {
  console.log("📥 Incoming reservation:", req.body);
  const { name, email, phone, date, time, guests } = req.body;

  const sql = `
    INSERT INTO reservations (name, email, phone, date, time, guests, status)
    VALUES (?, ?, ?, ?, ?, ?, 'pending')
  `;

  db.query(sql, [name, email, phone, date, time, guests], (err, result) => {
    if (err) {
      console.error("DB Insert Error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Reservation saved successfully!" });
  });
});

// --- Get all reservations (for employee dashboard) ---
app.get('/api/reservations', (req, res) => {
  const deleteOldSql = "DELETE FROM reservations WHERE date < CURDATE()";
  db.query(deleteOldSql, (deleteErr) => {
    if (deleteErr) {
      console.error("Error deleting old reservations:", deleteErr);
      return res.status(500).json({ message: "Error cleaning old reservations" });
    }

    const fetchSql = "SELECT * FROM reservations ORDER BY date, time";
    db.query(fetchSql, (err, results) => {
      if (err) {
        console.error("Error fetching reservations:", err);
        return res.status(500).json({ message: "Error fetching reservations" });
      }
      res.json(results);
    });
  });
});

// --- Accept reservation ---
app.patch('/api/reservations/:id/accept', (req, res) => {
  const { id } = req.params;
  const sql = "UPDATE reservations SET status = 'accepted' WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error accepting reservation:", err);
      return res.status(500).json({ message: "Error updating reservation" });
    }
    res.json({ success: true });
  });
});

// --- Decline reservation ---
app.patch('/api/reservations/:id/decline', (req, res) => {
  const { id } = req.params;
  const sql = "UPDATE reservations SET status = 'declined' WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error declining reservation:", err);
      return res.status(500).json({ message: "Error updating reservation" });
    }
    res.json({ success: true });
  });
});

// --- Delete reservation manually ---
app.delete('/api/reservations/:id', (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM reservations WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting reservation:", err);
      return res.status(500).json({ message: "Error deleting reservation" });
    }
    res.json({ success: true });
  });
});

// --- Save Order API ---
app.post('/api/orders', (req, res) => {
  const { email, phone, address, lat, lng, cart, total_price } = req.body;

  if (!email || !phone || !address || !cart || !total_price) {
    return res.status(400).json({ message: "Missing required order fields" });
  }

  const sql = `
    INSERT INTO orders (email, phone, address, lat, lng, cart, total_price, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
  `;

  db.query(
    sql,
    [email, phone, address, lat || null, lng || null, JSON.stringify(cart), total_price],
    (err, result) => {
      if (err) {
        console.error("DB Order Insert Error:", err);
        return res.status(500).json({ message: "Database error saving order" });
      }
      res.json({ message: "Order saved successfully!", orderId: result.insertId });
    }
  );
});

// --- Get all orders (for employee dashboard) ---
app.get('/api/orders', (req, res) => {
  const sql = "SELECT * FROM orders ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching orders:", err);
      return res.status(500).json({ message: "Database error fetching orders" });
    }

    const orders = results.map(order => {
      let items = [];
      if (typeof order.cart === 'string') {
        try {
          items = JSON.parse(order.cart);
        } catch (parseErr) {
          console.warn("Invalid JSON in cart for order", order.id, parseErr);
          items = []; 
        }
      } else if (Array.isArray(order.cart)) {
        items = order.cart; 
      }

      return {
        ...order,
        items,
        status: order.status || 'pending'
      };
    });

    res.json(orders);
  });
});

app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM orders WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting order:", err);
      return res.status(500).json({ message: "Error deleting order" });
    }
    res.json({ success: true });
  });
});


// --- Example API route ---
app.get('/api', (req, res) => {
  res.json({ message: 'Hello from backend!' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
