const express = require('express');
const router = express.Router();

const getAllBlogs = (req, res) => {
  res.json({ message: 'Get all blogs endpoint' });
};

const getUserBlogs = (req, res) => {
  res.json({ message: 'Get user blogs endpoint', userId: req.params.userId });
};

const getBlogById = (req, res) => {
  res.json({ message: 'Get blog by id endpoint', blogId: req.params.id });
};

const createBlog = (req, res) => {
  res.status(201).json({ message: 'Create blog endpoint' });
};

const updateBlog = (req, res) => {
  res.json({ message: 'Update blog endpoint', blogId: req.params.id });
};

const deleteBlog = (req, res) => {
  res.json({ message: 'Delete blog endpoint', blogId: req.params.id });
};

const protect = (req, res, next) => {
  req.user = { id: 1 };
  next();
};

router.get('/', getAllBlogs);
router.get('/user/:userId', getUserBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);

module.exports = router;