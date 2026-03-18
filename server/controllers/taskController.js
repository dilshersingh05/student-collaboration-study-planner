const Task = require('../models/Task');

// Task Priority Algorithm
// Calculates a priority score based on deadline urgency, priority level, and completion status
const calculatePriorityScore = (task) => {
  const now = new Date();
  const deadline = new Date(task.deadline);
  const daysUntilDeadline = Math.max(0, (deadline - now) / (1000 * 60 * 60 * 24));

  // Deadline urgency: closer deadlines get higher urgency (lower score = more urgent)
  const deadlineUrgency = daysUntilDeadline;

  // Priority weight: higher priority (5) = more important
  const priorityWeight = 6 - task.priority; // Invert so priority 5 becomes 1 (most urgent)

  // Completion penalty: completed tasks get pushed to the bottom
  let completionPenalty = 0;
  if (task.status === 'completed') completionPenalty = 1000;
  if (task.status === 'in-progress') completionPenalty = -5; // Boost in-progress tasks

  // Final score: lower score = higher priority
  const score = (deadlineUrgency * 2) + (priorityWeight * 3) + completionPenalty;
  return score;
};

// Get all tasks for a user (sorted by priority algorithm)
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id });

    // Apply priority algorithm sorting
    const sortedTasks = tasks.sort((a, b) => {
      return calculatePriorityScore(a) - calculatePriorityScore(b);
    });

    res.json(sortedTasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority, status } = req.body;

    const task = await Task.create({
      userId: req.user._id,
      title,
      description,
      deadline,
      priority: priority || 3,
      status: status || 'pending',
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
