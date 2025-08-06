/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily',
  retentionPeriod: 30, // days
  storage: 'AWS_S3',
  bucketName: process.env.BACKUP_BUCKET_NAME || 'myapp-backup',
  region: process.env.AWS_REGION || 'us-east-1',
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
};