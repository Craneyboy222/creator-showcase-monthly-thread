import request from 'supertest';
import app from '../../app';

describe('Authentication Integration Tests', () => {
  it('should register and login a user', async () => {
    const userData = { username: 'newuser', email: 'new@example.com', password: 'Password123' };
    const registerResponse = await request(app).post('/api/register').send(userData);
    expect(registerResponse.status).toBe(201);

    const loginResponse = await request(app).post('/api/login').send({ email: userData.email, password: userData.password });
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body).toHaveProperty('token');
  });
});