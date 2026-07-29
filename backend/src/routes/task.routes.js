import express from 'express';
import {
  getTasks,
  getTask,
  createTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
} from '../controllers/task.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { taskValidator } from '../validators/task.validator.js';

const router = express.Router();

router.get('/', protect, getTasks);
router.get('/:id', protect, getTask);
router.post('/', protect, taskValidator, validate, createTaskHandler);
router.put('/:id', protect, taskValidator, validate, updateTaskHandler);
router.delete('/:id', protect, deleteTaskHandler);

export default router;
