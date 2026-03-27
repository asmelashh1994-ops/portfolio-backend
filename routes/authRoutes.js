const express = require('express');
const router = express.Router();

const register = (req, res) => {
  res.status(201).json({ 
    message: 'Register endpoint',
    user: req.body 
  });
};

const login = (req, res) => {
  res.json({ 
    message: 'Login endpoint',
    token: 'fake-jwt-token'
  });
};

const getMe = (req, res) => {
  res.json({ 
    message: 'Get current user',
    user: req.user 
  });
};

const protect = (req, res, next) => {
  req.user = { id: 1, name: 'Test User' };
  next();
};

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;