import { Pool } from 'pg';
import { Comment } from '../models/Comment';

class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createComment(comment: Comment): Promise<Comment> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Comments (postId, userId, content, createdAt) VALUES ($1, $2, $3, $4) RETURNING *',
        [comment.postId, comment.userId, comment.content, new Date()]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating comment: ' + error.message);
    }
  }

  async findCommentById(id: number): Promise<Comment | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Comments WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error('Error finding comment by id: ' + error.message);
    }
  }

  // Additional methods for comment management can be added here
}

export default CategoryRepository;