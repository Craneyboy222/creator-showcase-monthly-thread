import { Pool } from 'pg';
import { Post } from '../models/Post';

class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createPost(post: Post): Promise<Post> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Posts (userId, threadId, title, description, createdAt) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [post.userId, post.threadId, post.title, post.description, new Date()]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating post: ' + error.message);
    }
  }

  async findPostById(id: number): Promise<Post | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Posts WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error finding post by id: ' + error.message);
    }
  }

  // Additional methods for post management can be added here
}

export default ProductRepository;