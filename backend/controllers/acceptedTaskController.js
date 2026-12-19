import AcceptedTask from "../models/acceptedtask.model.js";

export const getMyAcceptedTasks = async (req, res) => {
  try {
    const tasks = await AcceptedTask.find({ user_id: req.user._id }).populate("task_id");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const completeAcceptedTask = async (req, res) => {
  try {
    const task = await AcceptedTask.findOne({ _id: req.params.id, user_id: req.user._id });
    if (!task) return res.status(404).json({ error: "Accepted task not found" });
    task.status = "completed";
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};