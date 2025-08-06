import { Pool } from 'pg';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL
    });
  }

  async query(text: string, params: any[]) {
    try {
      const start = Date.now();
      const res = await this.pool.query(text, params);
      const duration = Date.now() - start;
      console.log('executed query', { text, duration, rows: res.rowCount });
      return res;
    } catch (err) {
      console.error('Query Error', err);
      throw err;
    }
  }

  async validateAndQuery(schema: any, data: any, text: string, params: any[]) {
    const isValid = validateData(schema, data);
    if (!isValid) {
      throw new Error('Validation failed');
    }
    return this.query(text, params);
  }
}

export default new DatabaseService();
