import { Pool } from 'pg';
import { Report } from '../models/Report';

class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createReport(report: Report): Promise<Report> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Reports (userId, postId, commentId, reason, createdAt) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [report.userId, report.postId, report.commentId, report.reason, new Date()]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating report: ' + error.message);
    }
  }

  async findReportsByPostId(postId: number): Promise<Report[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Reports WHERE postId = $1', [postId]);
      return result.rows;
    } catch (error) {
      throw new Error('Error finding reports by post id: ' + error.message);
    }
  }

  // Additional methods for report management can be added here
}

export default NotificationRepository;