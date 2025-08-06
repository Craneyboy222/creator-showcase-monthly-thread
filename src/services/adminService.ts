import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { logger } from '../utils/logger';

class AdminService {
  async assignRole(userId: string, roleName: string) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      const role = await Role.findOne({ name: roleName });
      if (!role) {
        throw new Error('Role not found');
      }
      user.roles.push(role);
      await user.save();
      logger.info(`Role ${roleName} assigned to user ${userId}`);
    } catch (error) {
      logger.error('Error assigning role:', error);
      throw error;
    }
  }

  async removeRole(userId: string, roleName: string) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      user.roles = user.roles.filter(role => role.name !== roleName);
      await user.save();
      logger.info(`Role ${roleName} removed from user ${userId}`);
    } catch (error) {
      logger.error('Error removing role:', error);
      throw error;
    }
  }
}

export const adminService = new AdminService();