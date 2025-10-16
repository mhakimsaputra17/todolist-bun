import { pool } from '../config/database.js';
import type { Todo, CreateTodoDto, UpdateTodoDto } from '../types/todo.js';

export class TodoModel {
  // Get all todos
  static async findAll(): Promise<Todo[]> {
    const query = 'SELECT * FROM todos ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  // Get todo by ID
  static async findById(id: number): Promise<Todo | null> {
    const query = 'SELECT * FROM todos WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Create new todo
  static async create(data: CreateTodoDto): Promise<Todo> {
    const query = `
      INSERT INTO todos (title, description)
      VALUES ($1, $2)
      RETURNING *
    `;
    const result = await pool.query(query, [data.title, data.description || null]);
    return result.rows[0];
  }

  // Update todo
  static async update(id: number, data: UpdateTodoDto): Promise<Todo | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.title !== undefined) {
      fields.push(`title = $${paramCount++}`);
      values.push(data.title);
    }
    if (data.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(data.description);
    }
    if (data.completed !== undefined) {
      fields.push(`completed = $${paramCount++}`);
      values.push(data.completed);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE todos
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }

  // Delete todo
  static async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM todos WHERE id = $1 RETURNING id';
    const result = await pool.query(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Get todos by completion status
  static async findByStatus(completed: boolean): Promise<Todo[]> {
    const query = 'SELECT * FROM todos WHERE completed = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [completed]);
    return result.rows;
  }

  // Toggle todo completion
  static async toggleComplete(id: number): Promise<Todo | null> {
    const query = `
      UPDATE todos
      SET completed = NOT completed,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }
}
