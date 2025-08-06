import pool from './database';

const seed = async () => {
  try {
    await pool.query(`INSERT INTO users (username, email, passwordHash, createdAt) VALUES
      ('admin', 'admin@example.com', 'hashedpassword', NOW()),
      ('user1', 'user1@example.com', 'hashedpassword', NOW());`);
    console.log('Seeding complete');
  } catch (error) {
    console.error('Seeding failed', error);
  } finally {
    pool.end();
  }
};

seed();