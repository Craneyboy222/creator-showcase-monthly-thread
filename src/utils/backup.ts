import { exec } from 'child_process';
import { logError } from './logger';

export function backupDatabase(databaseUrl: string, backupPath: string): void {
  const command = `pg_dump ${databaseUrl} > ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Backup failed', error);
      throw new Error('Backup failed');
    }
    console.log('Backup successful');
  });
}