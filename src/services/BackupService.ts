import schedule from 'node-schedule';
import { exec } from 'child_process';
import { logger } from '../utils/logger';

class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  scheduleBackup() {
    schedule.scheduleJob('0 0 * * *', () => {
      this.performBackup();
    });
  }

  performBackup() {
    try {
      logger.info('Starting database backup');
      exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
        if (error) {
          logger.error('Error during backup:', error);
          return;
        }
        logger.info('Backup completed successfully');
      });
    } catch (error) {
      logger.error('Error performing backup:', error);
      throw error;
    }
  }
}

export const backupService = new BackupService();