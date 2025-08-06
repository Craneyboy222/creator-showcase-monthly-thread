import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export function getConnection() {
  return pool.connect();
}

export async function closePool() {
  await pool.end();
  console.log('Connection pool closed');
}