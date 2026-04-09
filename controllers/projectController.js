const getAllProjects = async (req, res) => {
  res.json({ message: 'Get all projects endpoint' });
};

const getUserProjects = async (req, res) => {
  res.json({ message: 'Get user projects endpoint', userId: req.params.userId });
};

const getProjectById = async (req, res) => {
  res.json({ message: 'Get project by id', projectId: req.params.id });
};

const createProject = async (req, res) => {
  res.status(201).json({ message: 'Project created successfully' });
};

const updateProject = async (req, res) => {
  res.json({ message: 'Project updated successfully', projectId: req.params.id });
};

const deleteProject = async (req, res) => {
  res.json({ message: 'Project deleted successfully', projectId: req.params.id });
};

module.exports = {
  getAllProjects,
  getUserProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};