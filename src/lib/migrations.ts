import { Client } from 'pg';

export async function runMigrations(client: Client) {
  try {
    await client.query('BEGIN');
    // Add migration SQL statements here
    await client.query('CREATE TABLE IF NOT EXISTS example (id SERIAL PRIMARY KEY, name VARCHAR(100))');
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration Failed', err);
    throw err;
  }
}
