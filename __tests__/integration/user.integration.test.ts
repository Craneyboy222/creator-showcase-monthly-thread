import request from 'supertest';
import app from '../../app';

describe('User Integration Tests', () => {
  it('should fetch user profile', async () => {
    const registerResponse = await request(app).post('/api/register').send({ username: 'profileUser', email: 'profile@example.com', password: 'Password123' });
    const userId = registerResponse.body.id;

    const profileResponse = await request(app).get(`/api/user/${userId}/profile`);
    expect(profileResponse.status).toBe(200);
    expect(profileResponse.body).toHaveProperty('username', 'profileUser');
  });
});