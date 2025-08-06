import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const orders = await prisma.order.findMany();
      res.status(200).json(orders);
    } else if (req.method === 'POST') {
      const { userId, productId, quantity } = req.body;
      if (!userId || !productId || typeof quantity !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
      }
      const newOrder = await prisma.order.create({ data: { userId, productId, quantity } });
      res.status(201).json(newOrder);
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}