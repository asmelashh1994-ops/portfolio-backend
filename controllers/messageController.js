const createMessage = async (req, res) => {
  res.status(201).json({ message: 'Message sent successfully' });
};

const getAllMessages = async (req, res) => {
  res.json({ message: 'Get all messages endpoint' });
};

const deleteMessage = async (req, res) => {
  res.json({ message: 'Message deleted successfully', messageId: req.params.id });
};

module.exports = {
  createMessage,
  getAllMessages,
  deleteMessage
};