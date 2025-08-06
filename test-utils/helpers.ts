import { Pool } from 'pg';

export const setupDatabase = async () => {
  const pool = new Pool();
  await pool.query('BEGIN');
  // Setup initial data
  await pool.query('COMMIT');
  await pool.end();
};