import { Pool } from 'pg';
import { Thread } from '../models/Thread';

class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createThread(thread: Thread): Promise<Thread> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Threads (title, createdAt, isPinned) VALUES ($1, $2, $3) RETURNING *',
        [thread.title, new Date(), thread.isPinned]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating thread: ' + error.message);
    }
  }

  async findThreadById(id: number): Promise<Thread | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Threads WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error finding thread by id: ' + error.message);
    }
  }

  // Additional methods for thread management can be added here
}

export default OrderRepository;