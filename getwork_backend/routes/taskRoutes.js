const express = require('express');
const router = express.Router({ mergeParams: true });
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { taskValidation, taskQueryValidation } = require('../middleware/validate');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(protect, taskValidation, createTask)
  .get(protect, taskQueryValidation, getTasks);

router.route('/:taskId')
  .put(protect, taskValidation, updateTask)
  .delete(protect, deleteTask);

module.exports = router;

