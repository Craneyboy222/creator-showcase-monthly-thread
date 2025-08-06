import Queue from 'bull';
import { logger } from '../utils/logger';

class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');
    this.processJobs();
  }

  addJob(data: any) {
    this.jobQueue.add(data);
    logger.info('Job added to queue');
  }

  private processJobs() {
    this.jobQueue.process(async (job) => {
      try {
        logger.info('Processing job', job.data);
        // Job processing logic here
      } catch (error) {
        logger.error('Error processing job:', error);
        throw error;
      }
    });
  }
}

export const queueService = new QueueService();