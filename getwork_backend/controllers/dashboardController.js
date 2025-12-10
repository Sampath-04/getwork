const Task = require('../models/Task');

const getSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({ user: userId, status: 'done' });
    const pendingTasks = await Task.countDocuments({ 
      user: userId, 
      status: { $in: ['todo', 'in-progress'] } 
    });

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary };

