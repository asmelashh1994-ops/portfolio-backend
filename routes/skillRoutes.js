const express = require('express');
const router = express.Router();

// Import controller functions (make sure they exist)
const {
  getUserSkills,
  createSkill,
  updateSkill,
  deleteSkill
} = require('../controllers/skillController');

// Import middleware
const { protect } = require('../middleware/auth');

// Routes
router.get('/:userId', getUserSkills);
router.post('/', protect, createSkill);
router.put('/:id', protect, updateSkill);
router.delete('/:id', protect, deleteSkill);

module.exports = router;