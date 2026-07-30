const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock database (use real DB like MongoDB/PostgreSQL in production)
const users = [];
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// ========== SIGNUP ENDPOINT ==========
app.post('/api/signup', (req, res) => {
  const { firstName, lastName, email, mobile, board, class: studentClass, stream, category, disability, password } = req.body;

  // Validate input
  if (!firstName || !lastName || !email || !mobile || !board || !studentClass || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  // Create new user
  const newUser = {
    id: Date.now().toString(),
    firstName,
    lastName,
    email,
    mobile,
    board,
    class: studentClass,
    stream: stream || null,
    category: category || null,
    disability: disability || null,
    password, // In production, hash this with bcrypt!
    createdAt: new Date()
  };

  users.push(newUser);

  // Generate JWT token
  const token = jwt.sign({ userId: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({
    message: 'Account created successfully',
    token,
    user: {
      id: newUser.id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      board: newUser.board,
      class: newUser.class,
      disability: newUser.disability
    }
  });
});

// ========== LOGIN ENDPOINT ==========
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  // Find user
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Generate JWT token
  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

  res.json({
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      board: user.board,
      class: user.class,
      disability: user.disability
    }
  });
});

// ========== MIDDLEWARE TO VERIFY TOKEN ==========
function verifyToken(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.userId = decoded.userId;
    next();
  });
}

// ========== GET USER PROFILE ==========
app.get('/api/profile', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    mobile: user.mobile,
    board: user.board,
    class: user.class,
    stream: user.stream,
    category: user.category,
    disability: user.disability,
    createdAt: user.createdAt
  });
});

// ========== UPDATE USER PROFILE ==========
app.put('/api/profile', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Update fields
  if (req.body.firstName) user.firstName = req.body.firstName;
  if (req.body.lastName) user.lastName = req.body.lastName;
  if (req.body.mobile) user.mobile = req.body.mobile;
  if (req.body.board) user.board = req.body.board;
  if (req.body.class) user.class = req.body.class;

  res.json({
    message: 'Profile updated successfully',
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile,
      board: user.board,
      class: user.class
    }
  });
});

// ========== ERROR HANDLING ==========
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

// ========== START SERVER ==========
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SpecLearn API server running on port ${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`POST /api/signup - Register new user`);
  console.log(`POST /api/login - Login user`);
  console.log(`GET /api/profile - Get user profile (requires token)`);
  console.log(`PUT /api/profile - Update user profile (requires token)`);
});

module.exports = app;
