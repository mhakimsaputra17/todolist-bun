import type { Request, Response } from 'express';
import { TodoModel } from '../models/todoModel.js';
import type { CreateTodoDto, UpdateTodoDto } from '../types/todo.js';

export class TodoController {
  // Get all todos
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const completed = req.query.completed;
      
      let todos;
      if (completed !== undefined) {
        todos = await TodoModel.findByStatus(completed === 'true');
      } else {
        todos = await TodoModel.findAll();
      }

      res.json({
        success: true,
        data: todos,
        count: todos.length,
      });
    } catch (error) {
      console.error('Error getting todos:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch todos',
      });
    }
  }

  // Get todo by ID
  static async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid todo ID',
        });
        return;
      }

      const todo = await TodoModel.findById(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      res.json({
        success: true,
        data: todo,
      });
    } catch (error) {
      console.error('Error getting todo:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch todo',
      });
    }
  }

  // Create new todo
  static async create(req: Request, res: Response): Promise<void> {
    try {
      const { title, description } = req.body as CreateTodoDto;

      if (!title || title.trim().length === 0) {
        res.status(400).json({
          success: false,
          error: 'Title is required',
        });
        return;
      }

      const todo = await TodoModel.create({
        title: title.trim(),
        description: description?.trim(),
      });

      res.status(201).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      console.error('Error creating todo:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create todo',
      });
    }
  }

  // Update todo
  static async update(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid todo ID',
        });
        return;
      }

      const { title, description, completed } = req.body as UpdateTodoDto;

      const updateData: UpdateTodoDto = {};
      if (title !== undefined) updateData.title = title.trim();
      if (description !== undefined) updateData.description = description.trim();
      if (completed !== undefined) updateData.completed = completed;

      const todo = await TodoModel.update(id, updateData);

      if (!todo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      res.json({
        success: true,
        data: todo,
      });
    } catch (error) {
      console.error('Error updating todo:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update todo',
      });
    }
  }

  // Delete todo
  static async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid todo ID',
        });
        return;
      }

      const deleted = await TodoModel.delete(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      res.json({
        success: true,
        message: 'Todo deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting todo:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete todo',
      });
    }
  }

  // Toggle todo completion
  static async toggleComplete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid todo ID',
        });
        return;
      }

      const todo = await TodoModel.toggleComplete(id);

      if (!todo) {
        res.status(404).json({
          success: false,
          error: 'Todo not found',
        });
        return;
      }

      res.json({
        success: true,
        data: todo,
      });
    } catch (error) {
      console.error('Error toggling todo:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to toggle todo',
      });
    }
  }
}
