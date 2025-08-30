const Task = require("../models/Team.model");

// Add new task
const addTodo = async (req, res) => {
  try {
    const { name, description } = req.body;

    const newTask = new Task({
      name,
      description,
      completed: false,
      completedAt: "unknown",
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all tasks
const getDatatask = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Search by name
const searchName = async (req, res) => {
  try {
    const { name } = req.query;
    const tasks = await Task.find({ name: { $regex: name, $options: "i" } });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) return res.status(404).json({ message: "Task not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete task
const deleteData = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Task.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { addTodo, getDatatask, searchName, updateTask, deleteData };
