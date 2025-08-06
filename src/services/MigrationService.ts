import { Client } from 'pg';
import { runMigrations } from '../lib/migrations';

class MigrationService {
  private client: Client;

  constructor() {
    this.client = new Client({
      connectionString: process.env.DATABASE_URL
    });
  }

  async migrate() {
    try {
      await this.client.connect();
      await runMigrations(this.client);
      console.log('Migrations completed successfully');
    } catch (err) {
      console.error('Migration Error', err);
      throw err;
    } finally {
      await this.client.end();
    }
  }
}

export default new MigrationService();
