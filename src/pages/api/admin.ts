import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const reports = await prisma.report.findMany();
      res.status(200).json(reports);
    } else if (req.method === 'POST') {
      const { reportId, action } = req.body;
      if (!reportId || !action) {
        return res.status(400).json({ error: 'Invalid input' });
      }
      // Example of handling a report action
      const report = await prisma.report.update({
        where: { id: reportId },
        data: { status: action },
      });
      res.status(200).json(report);
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}