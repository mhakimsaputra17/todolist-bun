-- Migration: Drop todos table (Rollback for 001_create_todos_table.sql)
-- Version: 001
-- Created: 2025-10-17

-- Drop trigger
DROP TRIGGER IF EXISTS update_todos_updated_at ON todos;

-- Drop function
DROP FUNCTION IF EXISTS update_updated_at_column();

-- Drop indexes
DROP INDEX IF EXISTS idx_todos_created_at;
DROP INDEX IF EXISTS idx_todos_completed;

-- Drop table
DROP TABLE IF EXISTS todos;
