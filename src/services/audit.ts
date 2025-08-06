import fs from 'fs';
import path from 'path';

const logFile = path.join(__dirname, '../../logs/audit.log');

export const logSecurityEvent = (event: string) => {
  const logEntry = `${new Date().toISOString()} - ${event}\n`;
  fs.appendFileSync(logFile, logEntry);
};