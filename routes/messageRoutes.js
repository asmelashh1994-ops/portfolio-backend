const express = require('express');
const router = express.Router();

const createMessage = (req, res) => {
  res.status(201).json({ message: 'Message sent successfully' });
};

const getAllMessages = (req, res) => {
  res.json({ message: 'Get all messages endpoint' });
};

const deleteMessage = (req, res) => {
  res.json({ message: 'Message deleted successfully', messageId: req.params.id });
};

const protect = (req, res, next) => {
  req.user = { id: 1 };
  next();
};

router.post('/', createMessage);
router.get('/', protect, getAllMessages);
router.delete('/:id', protect, deleteMessage);

module.exports = router;