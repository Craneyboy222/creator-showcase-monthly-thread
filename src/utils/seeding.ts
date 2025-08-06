import { Client } from 'pg';
import { logError } from './logger';

export async function seedDatabase(seedData: any[], tableName: string, client: Client): Promise<void> {
  try {
    for (const data of seedData) {
      const keys = Object.keys(data).join(', ');
      const values = Object.values(data);
      const query = `INSERT INTO ${tableName} (${keys}) VALUES (${values.map((v, i) => '$' + (i + 1)).join(', ')})`;
      await client.query(query, values);
    }
    console.log('Seeding successful');
  } catch (error) {
    logError('Seeding failed', error);
    throw new Error('Seeding failed');
  }
}