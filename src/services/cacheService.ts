import Redis from 'ioredis';
import { logger } from '../utils/logger';

class CacheService {
  private redis: Redis.Redis;

  constructor() {
    this.redis = new Redis();
  }

  async setCache(key: string, value: string, ttl: number) {
    try {
      await this.redis.set(key, value, 'EX', ttl);
      logger.info(`Cache set for key ${key}`);
    } catch (error) {
      logger.error('Error setting cache:', error);
      throw error;
    }
  }

  async getCache(key: string) {
    try {
      const value = await this.redis.get(key);
      logger.info(`Cache retrieved for key ${key}`);
      return value;
    } catch (error) {
      logger.error('Error retrieving cache:', error);
      throw error;
    }
  }
}

export const cacheService = new CacheService();