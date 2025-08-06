import { Queue, Worker } from 'bull';
import { logger } from './logger';

const queue = new Queue('taskQueue');

export const addToQueue = async (jobName: string, data: any) => {
  try {
    await queue.add(jobName, data);
    logger.info(`Added job to queue: ${jobName}`);
  } catch (error) {
    logger.error(`Error adding job to queue ${jobName}: ${error.message}`);
    throw error;
  }
};

export const processQueue = (jobName: string, processor: Function) => {
  const worker = new Worker(jobName, async job => {
    try {
      await processor(job.data);
      logger.info(`Processed job: ${jobName}`);
    } catch (error) {
      logger.error(`Error processing job ${jobName}: ${error.message}`);
      throw error;
    }
  });
};