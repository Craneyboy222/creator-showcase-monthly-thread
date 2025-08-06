import { EventEmitter } from 'events';
import { logger } from '../utils/logger';

class NotificationService extends EventEmitter {
  constructor() {
    super();
  }

  notifyUser(userId: number, message: string) {
    try {
      // Emit a notification event
      this.emit('notification', { userId, message });
    } catch (error) {
      logger.error('Error notifying user', error);
      throw new Error('Notification failed');
    }
  }

  onNotification(callback: (data: { userId: number; message: string }) => void) {
    this.on('notification', callback);
  }
}

export const notificationService = new NotificationService();