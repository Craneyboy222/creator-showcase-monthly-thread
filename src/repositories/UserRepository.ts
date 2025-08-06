import { Pool } from 'pg';
import { User } from '../models/User';

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createUser(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Users (username, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.username, user.email, user.passwordHash, new Date()]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating user: ' + error.message);
    }
  }

  async findUserById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error finding user by id: ' + error.message);
    }
  }

  async findUserByEmail(email: string): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error finding user by email: ' + error.message);
    }
  }

  // Additional methods for user management can be added here
}

export default UserRepository;