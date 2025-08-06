import { seedDatabase } from '../utils/seeding';

seedDatabase()
  .then(() => {
    console.log('Seeding completed');
  })
  .catch((error) => {
    console.error('Error during seeding', error);
  });