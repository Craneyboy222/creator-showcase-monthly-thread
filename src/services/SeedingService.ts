import DatabaseService from './DatabaseService';

class SeedingService {
  async seed() {
    try {
      console.log('Seeding data...');
      // Add your seeding logic here
      await DatabaseService.query('INSERT INTO Users (username, email, passwordHash) VALUES ($1, $2, $3)', ['admin', 'admin@example.com', 'hashed_password']);
      console.log('Seeding completed');
    } catch (err) {
      console.error('Seeding Error', err);
      throw err;
    }
  }
}

export default new SeedingService();
