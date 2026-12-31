const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config();
const bookingsApi = require('./bookings-api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
// Add cache-busting headers to prevent caching
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
});
app.use(express.static(__dirname));

// The admin password comes from the environment so it never lives in the code
app.post('/api/admin-login', (req, res) => {
  const { username, password } = req.body || {};
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return res.status(503).json({ error: 'Admin password has not been set up yet.' });
  }
  const hash = value => crypto.createHash('sha256').update(String(value)).digest();
  const passwordMatches = crypto.timingSafeEqual(hash(password), hash(expected));
  if (String(username).trim().toLowerCase() !== 'admin' || !passwordMatches) {
    return res.status(401).json({ error: 'Incorrect username or password.' });
  }
  res.json({ ok: true, token: bookingsApi.createToken() });
});

app.use('/api', bookingsApi.router);

// Serve index.html for all routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 African Vineyard Spa Booking System`);
  console.log(`📍 Server running on http://localhost:${PORT}`);
  console.log(`✅ App is ready to book!`);
});
