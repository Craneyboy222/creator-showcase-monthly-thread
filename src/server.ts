import app from './app';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { AddressInfo } from 'net';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;

const server = createServer(app);

server.listen(PORT, () => {
  const address = server.address() as AddressInfo;
  console.log(`Server running on port: ${address.port}`);
});