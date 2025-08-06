import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query(text: string, params: any[]): Promise<any> {
    try {
      const result = await this.pool.query(text, params);
      return result;
    } catch (error) {
      throw new Error('Database query error: ' + error.message);
    }
  }

  // Additional shared utility methods for repositories can be added here
}

export default BaseRepository;