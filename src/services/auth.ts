import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/security';
import { getUserByUsername } from '../database/users';

export const login = async (username: string, password: string) => {
  const user = await getUserByUsername(username);
  if (user && bcrypt.compareSync(password, user.passwordHash)) {
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    return { token };
  }
  throw new Error('Invalid username or password');
};

export const getUserById = async (id: string) => {
  // Fetch user from database
};