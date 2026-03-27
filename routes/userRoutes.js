const express = require('express');
const router = express.Router();

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'User routes are working!' });
});

// Placeholder functions
const getUserProfile = (req, res) => {
  res.json({ message: 'Get user profile', userId: req.params.id });
};

const updateUserProfile = (req, res) => {
  res.json({ message: 'Update user profile' });
};

const getUserDashboard = (req, res) => {
  res.json({ message: 'Get user dashboard' });
};

const protect = (req, res, next) => {
  req.user = { id: 1 };
  next();
};

router.get('/profile/:id', getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/dashboard', protect, getUserDashboard);

module.exports = router;