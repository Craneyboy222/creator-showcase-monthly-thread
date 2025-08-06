import { registerUser, loginUser } from '../services/authService';
import { Users } from '../database/models';

describe('Authentication Unit Tests', () => {
  it('should register a new user', async () => {
    const mockUser = { username: 'testuser', email: 'test@example.com', password: 'Password123' };
    const result = await registerUser(mockUser);
    expect(result).toHaveProperty('id');
  });

  it('should not register a user with existing email', async () => {
    const mockUser = { username: 'testuser', email: 'test@example.com', password: 'Password123' };
    await registerUser(mockUser);
    await expect(registerUser(mockUser)).rejects.toThrow('Email already in use');
  });

  it('should login a user with correct credentials', async () => {
    const mockUser = { email: 'test@example.com', password: 'Password123' };
    await registerUser({ username: 'testuser', email: 'test@example.com', password: 'Password123' });
    const result = await loginUser(mockUser);
    expect(result).toHaveProperty('token');
  });

  it('should not login a user with incorrect password', async () => {
    const mockUser = { email: 'test@example.com', password: 'WrongPassword' };
    await registerUser({ username: 'testuser', email: 'test@example.com', password: 'Password123' });
    await expect(loginUser(mockUser)).rejects.toThrow('Invalid credentials');
  });
});