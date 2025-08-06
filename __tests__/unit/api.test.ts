import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  it('should return 404 for unknown endpoint', async () => {
    const response = await request(app).get('/api/unknown');
    expect(response.status).toBe(404);
  });

  it('should return 200 for GET /api/threads', async () => {
    const response = await request(app).get('/api/threads');
    expect(response.status).toBe(200);
  });
});