import { pool } from '../config/database.js';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface Migration {
  id: number;
  name: string;
  executed_at: Date;
}

// Create migrations tracking table
const createMigrationsTable = async (): Promise<void> => {
  const query = `
    CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  try {
    await pool.query(query);
    console.log('✅ Migrations table ready');
  } catch (error) {
    console.error('❌ Error creating migrations table:', error);
    throw error;
  }
};

// Get executed migrations
const getExecutedMigrations = async (): Promise<string[]> => {
  try {
    const result = await pool.query<Migration>(
      'SELECT name FROM migrations ORDER BY id ASC'
    );
    return result.rows.map(row => row.name);
  } catch (error) {
    console.error('❌ Error getting migrations:', error);
    return [];
  }
};

// Record migration
const recordMigration = async (name: string): Promise<void> => {
  await pool.query('INSERT INTO migrations (name) VALUES ($1)', [name]);
};

// Available migrations
const migrations = [
  {
    name: '001_create_todos_table',
    up: async () => {
      const sql = readFileSync(
        join(__dirname, '001_create_todos_table.sql'),
        'utf-8'
      );
      await pool.query(sql);
    },
  },
];

// Run migrations
const runMigrations = async (): Promise<void> => {
  try {
    console.log('🚀 Starting database migrations...\n');

    // Create migrations table
    await createMigrationsTable();

    // Get executed migrations
    const executedMigrations = await getExecutedMigrations();
    console.log(`📋 Executed migrations: ${executedMigrations.length}\n`);

    // Run pending migrations
    let migrationCount = 0;
    for (const migration of migrations) {
      if (!executedMigrations.includes(migration.name)) {
        console.log(`⏳ Running migration: ${migration.name}`);
        
        try {
          await migration.up();
          await recordMigration(migration.name);
          console.log(`✅ Completed: ${migration.name}\n`);
          migrationCount++;
        } catch (error) {
          console.error(`❌ Failed: ${migration.name}`);
          console.error(error);
          throw error;
        }
      } else {
        console.log(`⏭️  Skipped (already executed): ${migration.name}`);
      }
    }

    if (migrationCount === 0) {
      console.log('\n✨ No new migrations to run. Database is up to date!');
    } else {
      console.log(`\n✅ Successfully ran ${migrationCount} migration(s)!`);
    }

  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
};

// Rollback last migration
const rollbackMigration = async (): Promise<void> => {
  try {
    console.log('🔄 Rolling back last migration...\n');

    await createMigrationsTable();
    const executedMigrations = await getExecutedMigrations();

    if (executedMigrations.length === 0) {
      console.log('ℹ️  No migrations to rollback');
      return;
    }

    const lastMigration = executedMigrations[executedMigrations.length - 1];
    console.log(`⏳ Rolling back: ${lastMigration}`);

    // Read and execute rollback SQL
    const sql = readFileSync(
      join(__dirname, `${lastMigration.split('_')[0]}_rollback.sql`),
      'utf-8'
    );
    
    await pool.query(sql);
    await pool.query('DELETE FROM migrations WHERE name = $1', [lastMigration]);

    console.log(`✅ Rolled back: ${lastMigration}`);

  } catch (error) {
    console.error('\n❌ Rollback failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
};

// Show migration status
const showStatus = async (): Promise<void> => {
  try {
    await createMigrationsTable();
    const executedMigrations = await getExecutedMigrations();

    console.log('\n📊 Migration Status\n');
    console.log('Available Migrations:');
    
    for (const migration of migrations) {
      const isExecuted = executedMigrations.includes(migration.name);
      const status = isExecuted ? '✅' : '⏳';
      console.log(`  ${status} ${migration.name}`);
    }

    console.log(`\nTotal: ${migrations.length} | Executed: ${executedMigrations.length} | Pending: ${migrations.length - executedMigrations.length}`);

  } catch (error) {
    console.error('❌ Error showing status:', error);
  } finally {
    await pool.end();
  }
};

// Main
const main = async () => {
  const command = process.argv[2];

  switch (command) {
    case 'up':
      await runMigrations();
      break;
    case 'down':
      await rollbackMigration();
      break;
    case 'status':
      await showStatus();
      break;
    default:
      console.log('Usage:');
      console.log('  bun migrate up      - Run pending migrations');
      console.log('  bun migrate down    - Rollback last migration');
      console.log('  bun migrate status  - Show migration status');
      process.exit(1);
  }
};

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
