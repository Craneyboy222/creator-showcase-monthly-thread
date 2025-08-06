import { Request, Response } from 'express';
import { getReports, resolveReport } from '../services/adminService';
import { logger } from '../utils/logger';

export const getReportsController = async (req: Request, res: Response) => {
  try {
    const reports = await getReports();
    res.status(200).json(reports);
  } catch (error) {
    logger.error('Error fetching reports', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const resolveReportController = async (req: Request, res: Response) => {
  try {
    const { reportId } = req.params;
    await resolveReport(parseInt(reportId, 10));

    res.status(200).json({ message: 'Report resolved' });
  } catch (error) {
    logger.error('Error resolving report', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};