import { Router } from 'express';
import { TodoController } from '../controllers/todoController.js';

const router = Router();

// Get all todos (with optional filter by completion status)
router.get('/', TodoController.getAll);

// Get todo by ID
router.get('/:id', TodoController.getById);

// Create new todo
router.post('/', TodoController.create);

// Update todo
router.put('/:id', TodoController.update);

// Delete todo
router.delete('/:id', TodoController.delete);

// Toggle todo completion
router.patch('/:id/toggle', TodoController.toggleComplete);

export default router;
