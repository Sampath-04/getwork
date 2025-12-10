const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { projectValidation } = require('../middleware/validate');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(protect, projectValidation, createProject)
  .get(protect, getProjects);

router.route('/:id')
  .get(protect, getProjectById)
  .put(protect, projectValidation, updateProject)
  .delete(protect, deleteProject);

module.exports = router;

