import { Pool } from 'pg';
import { Vote } from '../models/Vote';

class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createVote(vote: Vote): Promise<Vote> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Votes (userId, postId, commentId, type) VALUES ($1, $2, $3, $4) RETURNING *',
        [vote.userId, vote.postId, vote.commentId, vote.type]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating vote: ' + error.message);
    }
  }

  async findVotesByPostId(postId: number): Promise<Vote[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Votes WHERE postId = $1', [postId]);
      return result.rows;
    } catch (error) {
      throw new Error('Error finding votes by post id: ' + error.message);
    }
  }

  // Additional methods for vote management can be added here
}

export default ReviewRepository;