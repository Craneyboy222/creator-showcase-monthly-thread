import { Client } from 'pg';
import { logError } from './logger';

export async function runMigration(query: string, client: Client): Promise<void> {
  try {
    await client.query(query);
    console.log('Migration successful');
  } catch (error) {
    logError('Migration failed', error);
    throw new Error('Migration failed');
  }
}

export async function createTable(query: string, client: Client): Promise<void> {
  await runMigration(query, client);
}