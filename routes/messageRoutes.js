const express = require('express');
const router = express.Router();

const {
  createMessage,
  getAllMessages,
  deleteMessage
} = require('../controllers/messageController');

const { protect } = require('../middleware/auth');

router.post('/', createMessage);
router.get('/', protect, getAllMessages);
router.delete('/:id', protect, deleteMessage);

module.exports = router;