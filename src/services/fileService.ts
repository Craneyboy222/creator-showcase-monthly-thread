import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

class FileService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3();
  }

  async uploadFile(bucketName: string, key: string, body: Buffer) {
    try {
      const params = {
        Bucket: bucketName,
        Key: key,
        Body: body,
      };
      const data = await this.s3.upload(params).promise();
      logger.info('File uploaded successfully', data);
      return data.Location;
    } catch (error) {
      logger.error('Error uploading file:', error);
      throw error;
    }
  }
}

export const fileService = new FileService();