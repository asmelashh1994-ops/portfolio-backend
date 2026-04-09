const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllProjects,
  getUserProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

const { protect } = require('../middleware/auth');

// Routes
router.get('/', getAllProjects);
router.get('/user/:userId', getUserProjects);
router.get('/:id', getProjectById);
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;