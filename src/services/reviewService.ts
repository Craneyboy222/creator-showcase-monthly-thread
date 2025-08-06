import { Review } from '../models/Review';
import { Database } from '../database';
import { logger } from '../utils/logger';

class ReviewService {
  async createReview(userId: number, productId: number, content: string, rating: number) {
    try {
      // Validate product existence
      const product = await Database.products.findByPk(productId);
      if (!product) throw new Error('Product not found');

      const review = await Database.reviews.create({ userId, productId, content, rating });
      return review;
    } catch (error) {
      logger.error('Error creating review', error);
      throw new Error('Review creation failed');
    }
  }

  async getReviewById(reviewId: number) {
    try {
      const review = await Database.reviews.findByPk(reviewId);
      if (!review) throw new Error('Review not found');
      return review;
    } catch (error) {
      logger.error('Error fetching review by ID', error);
      throw new Error('Failed to fetch review');
    }
  }

  async updateReview(reviewId: number, updates: Partial<Review>) {
    try {
      const review = await this.getReviewById(reviewId);
      Object.assign(review, updates);
      await review.save();
      return review;
    } catch (error) {
      logger.error('Error updating review', error);
      throw new Error('Review update failed');
    }
  }

  async deleteReview(reviewId: number) {
    try {
      const review = await this.getReviewById(reviewId);
      await review.destroy();
    } catch (error) {
      logger.error('Error deleting review', error);
      throw new Error('Review deletion failed');
    }
  }
}

export const reviewService = new ReviewService();