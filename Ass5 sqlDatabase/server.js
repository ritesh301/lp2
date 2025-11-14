require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3001; // different from Mongo app (3000)

// Read MySQL config
const MYSQL_HOST = process.env.MYSQL_HOST || '127.0.0.1';
const MYSQL_USER = process.env.MYSQL_USER || 'root';
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || '';
const MYSQL_DB = process.env.MYSQL_DB || 'ass5_sql_db';
const MYSQL_PORT = Number(process.env.MYSQL_PORT || 3306);

let pool; // MySQL pool

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Simple validators
function validateName(name){
  if(!name || !String(name).trim()) return 'Name is required';
  if(!/^[A-Za-z ]{2,}$/.test(String(name).trim())) return 'Use letters/spaces (min 2)';
  return null;
}
function validateEmail(email){
  if(!email || !String(email).trim()) return 'Email is required';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return 'Invalid email';
  return null;
}
function validateMobile(mobile){
  const digits = String(mobile || '').replace(/\D/g,'');
  if(digits.length !== 10) return 'Mobile must be exactly 10 digits';
  return null;
}

app.get('/api/health', (req,res)=>{
  res.json({ ok:true, db: MYSQL_DB, time:new Date().toISOString() });
});

app.post('/api/register', async (req,res)=>{
  try {
    const { name, email, mobile } = req.body;

    const nErr = validateName(name);
    const eErr = validateEmail(email);
    const mErr = validateMobile(mobile);
    const errors = [nErr, eErr, mErr].filter(Boolean);
    if(errors.length){
      return res.status(400).json({ ok:false, errors });
    }

    const [result] = await pool.execute(
      'INSERT INTO registrations (name, email, mobile) VALUES (?, ?, ?)',
      [String(name).trim(), String(email).trim().toLowerCase(), String(mobile).trim()]
    );

    return res.status(201).json({ ok:true, id: result.insertId });
  } catch (err) {
    console.error('Register error:', err);
    // Handle duplicate email
    if(err && err.code === 'ER_DUP_ENTRY'){
      return res.status(400).json({ ok:false, errors:['Email already exists'] });
    }
    res.status(500).json({ ok:false, error:'Server error' });
  }
});

app.get('/api/registrations', async (req,res)=>{
  try {
    const [rows] = await pool.execute('SELECT id, name, email, mobile, created_at FROM registrations ORDER BY id DESC');
    res.json({ ok:true, registrations: rows });
  } catch (err) {
    console.error('Fetch error:', err);
    res.status(500).json({ ok:false, error:'Server error' });
  }
});

async function ensureDatabaseAndTable(){
  // First, connect without db to ensure db exists
  const root = await mysql.createConnection({
    host: MYSQL_HOST, user: MYSQL_USER, password: MYSQL_PASSWORD, port: MYSQL_PORT
  });
  await root.query(`CREATE DATABASE IF NOT EXISTS \`${MYSQL_DB}\``);
  await root.end();

  // Now create pool bound to DB
  pool = mysql.createPool({
    host: MYSQL_HOST, user: MYSQL_USER, password: MYSQL_PASSWORD,
    database: MYSQL_DB, port: MYSQL_PORT, connectionLimit: 10
  });

  // Ensure table exists
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      mobile VARCHAR(20) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

async function start(){
  try {
    await ensureDatabaseAndTable();
    console.log('Connected to MySQL and ensured schema.');
    app.listen(PORT, ()=>{
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Open the form at http://localhost:${PORT}/`);
    });
  } catch (err) {
    console.error('Failed to initialize database:', err.message);
    process.exit(1);
  }
}

start();
