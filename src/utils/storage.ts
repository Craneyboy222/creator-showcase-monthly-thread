import AWS from 'aws-sdk';
import { logger } from './logger';

const s3 = new AWS.S3();

export const uploadToS3 = async (bucket: string, key: string, body: Buffer) => {
  try {
    await s3.putObject({ Bucket: bucket, Key: key, Body: body }).promise();
    logger.info(`Uploaded to S3: ${bucket}/${key}`);
  } catch (error) {
    logger.error(`Error uploading to S3 ${bucket}/${key}: ${error.message}`);
    throw error;
  }
};

export const getFromS3 = async (bucket: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    logger.info(`Retrieved from S3: ${bucket}/${key}`);
    return data.Body;
  } catch (error) {
    logger.error(`Error retrieving from S3 ${bucket}/${key}: ${error.message}`);
    throw error;
  }
};