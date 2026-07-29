import Task from '../models/Task.js';
import ApiError from '../utils/ApiError.js';

export const listTasks = async ({ userId, search, status, priority, sort, page = 1, limit = 10 }) => {
  const query = { user: userId };

  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  if (status) {
    query.status = status;
  }

  if (priority) {
    query.priority = priority;
  }

  const sortOptions = {};
  if (sort) {
    const sortField = sort.startsWith('-') ? sort.slice(1) : sort;
    const sortOrder = sort.startsWith('-') ? -1 : 1;
    sortOptions[sortField] = sortOrder;
  } else {
    sortOptions.createdAt = -1;
  }

  const safePage = Math.max(1, Number(page));
  const safeLimit = Math.min(50, Math.max(1, Number(limit)));
  const skip = (safePage - 1) * safeLimit;

  const [tasks, totalTasks] = await Promise.all([
    Task.find(query).sort(sortOptions).skip(skip).limit(safeLimit),
    Task.countDocuments(query),
  ]);

  return {
    tasks,
    currentPage: safePage,
    totalPages: Math.ceil(totalTasks / safeLimit),
    totalTasks,
  };
};

export const getTaskById = async ({ userId, taskId }) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  if (task.user.toString() !== userId.toString()) {
    throw new ApiError(403, 'You are not allowed to access this task');
  }

  return task;
};

export const createTask = async ({ userId, taskData }) => {
  const task = await Task.create({ ...taskData, user: userId });
  return task;
};

export const updateTask = async ({ userId, taskId, taskData }) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  if (task.user.toString() !== userId.toString()) {
    throw new ApiError(403, 'You are not allowed to update this task');
  }

  Object.assign(task, taskData);
  await task.save();
  return task;
};

export const deleteTask = async ({ userId, taskId }) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  if (task.user.toString() !== userId.toString()) {
    throw new ApiError(403, 'You are not allowed to delete this task');
  }

  await task.deleteOne();
  return task;
};
