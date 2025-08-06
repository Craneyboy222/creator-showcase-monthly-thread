import request from 'supertest';
import app from '../app';
import { pool } from '../db';

beforeAll(async () => {
  await pool.query('BEGIN');
});

afterAll(async () => {
  await pool.query('ROLLBACK');
  pool.end();
});

describe('API Endpoints', () => {
  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/register')
      .send({ username: 'testuser', email: 'test@example.com', password: 'password123' });
    expect(response.statusCode).toBe(201);
  });

  it('should authenticate user', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
  // More integration tests for other endpoints
});
