import { fetchUserProfile } from '../services/userService';
import { Users } from '../database/models';

describe('User Unit Tests', () => {
  it('should fetch user profile', async () => {
    const mockUserId = 1;
    const result = await fetchUserProfile(mockUserId);
    expect(result).toHaveProperty('username');
    expect(result).toHaveProperty('email');
  });

  it('should throw error for non-existent user', async () => {
    const mockUserId = 999;
    await expect(fetchUserProfile(mockUserId)).rejects.toThrow('User not found');
  });
});