const db = require('../models');

exports.getAllProjects = async (req, res) => {
  try {
    const projects = await db.Project.findAll({
      include: [{ model: db.Client, as: 'client' }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await db.Project.findByPk(req.params.id, {
      include: [{ model: db.Client, as: 'client' }]
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const project = await db.Project.create(req.body);
    res.status(201).json({ success: true, data: project, message: 'Project created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating project', error: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await db.Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    await project.update(req.body);
    res.json({ success: true, data: project, message: 'Project updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating project', error: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await db.Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    await project.destroy();
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
