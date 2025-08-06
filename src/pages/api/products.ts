import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const products = await prisma.product.findMany();
      res.status(200).json(products);
    } else if (req.method === 'POST') {
      const { name, description, price } = req.body;
      if (!name || !description || typeof price !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
      }
      const newProduct = await prisma.product.create({ data: { name, description, price } });
      res.status(201).json(newProduct);
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}