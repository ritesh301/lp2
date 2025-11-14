require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const Registration = require('./models/Registration');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ass5_db';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the demo form from ./public
app.use(express.static(path.join(__dirname, 'public')));

// Health route
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// POST /api/register - store registration
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, mobile } = req.body;

    const doc = new Registration({ name, email, mobile });
    const saved = await doc.save();

    res.status(201).json({ ok: true, id: saved._id });
  } catch (err) {
    // Handle validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ ok: false, errors });
    }
    console.error('Register error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// GET /api/registrations - fetch all registrations
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json({ ok: true, registrations });
  } catch (err) {
    console.error('Fetch error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// Connect DB and start server
async function start() {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Open the form at http://localhost:${PORT}/`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB. Set MONGO_URI in .env', err.message);
    process.exit(1);
  }
}

start();
