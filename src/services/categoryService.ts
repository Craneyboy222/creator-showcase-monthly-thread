import { Category } from '../models/Category';
import { Database } from '../database';
import { logger } from '../utils/logger';

class CategoryService {
  async createCategory(name: string) {
    try {
      const category = await Database.categories.create({ name });
      return category;
    } catch (error) {
      logger.error('Error creating category', error);
      throw new Error('Category creation failed');
    }
  }

  async getCategoryById(categoryId: number) {
    try {
      const category = await Database.categories.findByPk(categoryId);
      if (!category) throw new Error('Category not found');
      return category;
    } catch (error) {
      logger.error('Error fetching category by ID', error);
      throw new Error('Failed to fetch category');
    }
  }

  async updateCategory(categoryId: number, updates: Partial<Category>) {
    try {
      const category = await this.getCategoryById(categoryId);
      Object.assign(category, updates);
      await category.save();
      return category;
    } catch (error) {
      logger.error('Error updating category', error);
      throw new Error('Category update failed');
    }
  }

  async deleteCategory(categoryId: number) {
    try {
      const category = await this.getCategoryById(categoryId);
      await category.destroy();
    } catch (error) {
      logger.error('Error deleting category', error);
      throw new Error('Category deletion failed');
    }
  }
}

export const categoryService = new CategoryService();