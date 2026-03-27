const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  technologies: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  github_link: {
    type: DataTypes.STRING,
    validate: {
      isUrl: true
    }
  },
  demo_link: {
    type: DataTypes.STRING,
    validate: {
      isUrl: true
    }
  },
  image: {
    type: DataTypes.STRING,
    defaultValue: 'default-project.jpg'
  }
}, {
  tableName: 'projects',
  timestamps: true
});

module.exports = Project;