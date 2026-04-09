const express = require('express');
const router = express.Router();

// Import controller functions
const { getUserProfile, updateUserProfile, getUserDashboard } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'User routes are working!' });
});

// Actual routes
router.get('/profile/:id', getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/dashboard', protect, getUserDashboard);

module.exports = router;