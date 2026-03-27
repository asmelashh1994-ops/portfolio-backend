const express = require('express');
const router = express.Router();

const getUserSkills = (req, res) => {
  res.json({ message: 'Get user skills endpoint', userId: req.params.userId });
};

const createSkill = (req, res) => {
  res.status(201).json({ message: 'Create skill endpoint' });
};

const updateSkill = (req, res) => {
  res.json({ message: 'Update skill endpoint', skillId: req.params.id });
};

const deleteSkill = (req, res) => {
  res.json({ message: 'Delete skill endpoint', skillId: req.params.id });
};

const protect = (req, res, next) => {
  req.user = { id: 1 };
  next();
};

router.get('/:userId', getUserSkills);
router.post('/', protect, createSkill);
router.put('/:id', protect, updateSkill);
router.delete('/:id', protect, deleteSkill);

module.exports = router;