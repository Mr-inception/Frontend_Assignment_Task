import express from 'express';
import { checkAuth } from '../middleware/checkAuth.js';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/task.controller.js';

const taskRouter = express.Router();

taskRouter.use(checkAuth);

taskRouter.post('/', createTask);
taskRouter.get('/', getTasks);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

export default taskRouter;
