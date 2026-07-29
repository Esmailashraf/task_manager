import {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../services/task.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getTasks = asyncHandler(async (req, res) => {
  const result = await listTasks({
    userId: req.user._id,
    search: req.query.search,
    status: req.query.status,
    priority: req.query.priority,
    sort: req.query.sort,
    page: req.query.page,
    limit: req.query.limit,
  });

  res.status(200).json(result);
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await getTaskById({ userId: req.user._id, taskId: req.params.id });
  res.status(200).json(task);
});

export const createTaskHandler = asyncHandler(async (req, res) => {
  const task = await createTask({ userId: req.user._id, taskData: req.body });
  res.status(201).json(task);
});

export const updateTaskHandler = asyncHandler(async (req, res) => {
  const task = await updateTask({ userId: req.user._id, taskId: req.params.id, taskData: req.body });
  res.status(200).json(task);
});

export const deleteTaskHandler = asyncHandler(async (req, res) => {
  await deleteTask({ userId: req.user._id, taskId: req.params.id });
  res.status(200).json({ success: true, message: 'Task deleted successfully' });
});
