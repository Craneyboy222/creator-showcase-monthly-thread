import { Client } from 'pg';
import { DATABASE_URL } from './env';
import path from 'path';
import { migrate } from 'postgres-migrations';

const client = new Client({ connectionString: DATABASE_URL });

client.connect();

migrate({ client }, path.resolve(__dirname, '../migrations')).then(() => {
  console.log('Migrations complete');
  client.end();
}).catch(error => {
  console.error('Migration failed', error);
  client.end();
});