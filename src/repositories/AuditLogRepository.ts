import { Pool } from 'pg';
import { Notification } from '../models/Notification';

class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Notifications (userId, type, message, createdAt) VALUES ($1, $2, $3, $4) RETURNING *',
        [notification.userId, notification.type, notification.message, new Date()]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Error creating notification: ' + error.message);
    }
  }

  async findNotificationsByUserId(userId: number): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Notifications WHERE userId = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error('Error finding notifications by user id: ' + error.message);
    }
  }

  // Additional methods for notification management can be added here
}

export default AuditLogRepository;